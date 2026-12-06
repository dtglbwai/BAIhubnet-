/*
 * ESP32 Air Upload: wireless firmware updates over WiFi, no USB cable.
 *
 * Boot flow
 *   1. Start WiFi (station mode) with the SSID/password from menuconfig.
 *   2. Once connected, start an HTTP server on port 80.
 *        GET  /        status (version, running and next OTA slot, free heap)
 *        POST /update  raw firmware .bin in the body; written to the inactive slot
 *   3. A freshly uploaded image boots in "pending verify" state. If it reaches
 *      WiFi, it is confirmed. If it does not within AIR_ROLLBACK_TIMEOUT_S, the
 *      bootloader reverts to the previous image and reboots.
 *
 * Upload example (from a computer on the same network):
 *   curl --data-binary @build/esp32_air_upload.bin http://<board-ip>/update
 */

#include <string.h>
#include <stdlib.h>

#include "freertos/FreeRTOS.h"
#include "freertos/event_groups.h"
#include "freertos/task.h"

#include "esp_app_desc.h"
#include "esp_event.h"
#include "esp_http_server.h"
#include "esp_log.h"
#include "esp_netif.h"
#include "esp_ota_ops.h"
#include "esp_system.h"
#include "esp_wifi.h"
#include "nvs_flash.h"

static const char *TAG = "air_upload";

#define WIFI_CONNECTED_BIT BIT0
#define UPLOAD_CHUNK_SIZE  4096

static EventGroupHandle_t s_wifi_events;
static httpd_handle_t s_server = NULL;

/* ---------- WiFi ---------- */

static void wifi_event_handler(void *arg, esp_event_base_t base, int32_t id, void *data)
{
    if (base == WIFI_EVENT && id == WIFI_EVENT_STA_START) {
        esp_wifi_connect();
    } else if (base == WIFI_EVENT && id == WIFI_EVENT_STA_DISCONNECTED) {
        ESP_LOGW(TAG, "WiFi lost, reconnecting");
        esp_wifi_connect();
    } else if (base == IP_EVENT && id == IP_EVENT_STA_GOT_IP) {
        ip_event_got_ip_t *event = (ip_event_got_ip_t *)data;
        ESP_LOGI(TAG, "Connected. Upload to http://" IPSTR "/update", IP2STR(&event->ip_info.ip));
        xEventGroupSetBits(s_wifi_events, WIFI_CONNECTED_BIT);
    }
}

static void wifi_start(void)
{
    s_wifi_events = xEventGroupCreate();

    ESP_ERROR_CHECK(esp_netif_init());
    ESP_ERROR_CHECK(esp_event_loop_create_default());
    esp_netif_create_default_wifi_sta();

    wifi_init_config_t init_cfg = WIFI_INIT_CONFIG_DEFAULT();
    ESP_ERROR_CHECK(esp_wifi_init(&init_cfg));

    ESP_ERROR_CHECK(esp_event_handler_instance_register(WIFI_EVENT, ESP_EVENT_ANY_ID,
                                                        &wifi_event_handler, NULL, NULL));
    ESP_ERROR_CHECK(esp_event_handler_instance_register(IP_EVENT, IP_EVENT_STA_GOT_IP,
                                                        &wifi_event_handler, NULL, NULL));

    wifi_config_t wifi_cfg = { 0 };
    strncpy((char *)wifi_cfg.sta.ssid, CONFIG_AIR_WIFI_SSID, sizeof(wifi_cfg.sta.ssid) - 1);
    strncpy((char *)wifi_cfg.sta.password, CONFIG_AIR_WIFI_PASSWORD, sizeof(wifi_cfg.sta.password) - 1);
    wifi_cfg.sta.threshold.authmode = WIFI_AUTH_WPA2_PSK;

    ESP_ERROR_CHECK(esp_wifi_set_mode(WIFI_MODE_STA));
    ESP_ERROR_CHECK(esp_wifi_set_config(WIFI_IF_STA, &wifi_cfg));
    ESP_ERROR_CHECK(esp_wifi_start());
}

/* ---------- Rollback watchdog ---------- */

/* Confirms a freshly flashed image once it has reached the network. */
static void confirm_image_if_pending(void)
{
    const esp_partition_t *running = esp_ota_get_running_partition();
    esp_ota_img_states_t state;
    if (esp_ota_get_state_partition(running, &state) == ESP_OK &&
        state == ESP_OTA_IMG_PENDING_VERIFY) {
        ESP_LOGI(TAG, "New image confirmed, rollback cancelled");
        esp_ota_mark_app_valid_cancel_rollback();
    }
}

static void rollback_watchdog_task(void *arg)
{
    const TickType_t timeout = pdMS_TO_TICKS(CONFIG_AIR_ROLLBACK_TIMEOUT_S * 1000);
    EventBits_t bits = xEventGroupWaitBits(s_wifi_events, WIFI_CONNECTED_BIT,
                                           pdFALSE, pdTRUE, timeout);
    if (bits & WIFI_CONNECTED_BIT) {
        confirm_image_if_pending();
    } else {
        const esp_partition_t *running = esp_ota_get_running_partition();
        esp_ota_img_states_t state;
        if (esp_ota_get_state_partition(running, &state) == ESP_OK &&
            state == ESP_OTA_IMG_PENDING_VERIFY) {
            ESP_LOGE(TAG, "No WiFi within %d s, rolling back", CONFIG_AIR_ROLLBACK_TIMEOUT_S);
            esp_ota_mark_app_invalid_rollback_and_reboot();
        }
    }
    vTaskDelete(NULL);
}

/* ---------- HTTP server ---------- */

static esp_err_t send_text(httpd_req_t *req, const char *status, const char *body)
{
    httpd_resp_set_status(req, status);
    httpd_resp_set_type(req, "text/plain");
    return httpd_resp_sendstr(req, body);
}

static esp_err_t status_get_handler(httpd_req_t *req)
{
    const esp_app_desc_t *app = esp_app_get_description();
    const esp_partition_t *running = esp_ota_get_running_partition();
    const esp_partition_t *next = esp_ota_get_next_update_partition(NULL);

    char body[256];
    snprintf(body, sizeof(body),
             "version: %s\nbuilt: %s %s\nrunning: %s\nnext upload slot: %s\nfree heap: %u bytes\n",
             app->version, app->date, app->time,
             running ? running->label : "?",
             next ? next->label : "none",
             (unsigned)esp_get_free_heap_size());
    return send_text(req, "200 OK", body);
}

static void reboot_later_task(void *arg)
{
    vTaskDelay(pdMS_TO_TICKS(1000));
    esp_restart();
}

static esp_err_t update_post_handler(httpd_req_t *req)
{
    const esp_partition_t *update = esp_ota_get_next_update_partition(NULL);
    if (!update) {
        return send_text(req, "500 Internal Server Error", "no OTA slot available\n");
    }
    if (req->content_len <= 0) {
        return send_text(req, "400 Bad Request", "send the firmware .bin as the request body\n");
    }
    if ((size_t)req->content_len > update->size) {
        return send_text(req, "413 Payload Too Large", "firmware is larger than the OTA slot\n");
    }

    char *buf = malloc(UPLOAD_CHUNK_SIZE);
    if (!buf) {
        return send_text(req, "500 Internal Server Error", "out of memory\n");
    }

    esp_ota_handle_t handle = 0;
    esp_err_t err = esp_ota_begin(update, (size_t)req->content_len, &handle);
    if (err != ESP_OK) {
        free(buf);
        ESP_LOGE(TAG, "esp_ota_begin failed: %s", esp_err_to_name(err));
        return send_text(req, "500 Internal Server Error", "could not start update\n");
    }

    int remaining = req->content_len;
    while (remaining > 0) {
        int received = httpd_req_recv(req, buf, remaining < UPLOAD_CHUNK_SIZE ? remaining : UPLOAD_CHUNK_SIZE);
        if (received == HTTPD_SOCK_ERR_TIMEOUT) {
            continue;
        }
        if (received <= 0) {
            esp_ota_abort(handle);
            free(buf);
            return send_text(req, "400 Bad Request", "upload interrupted\n");
        }
        err = esp_ota_write(handle, buf, received);
        if (err != ESP_OK) {
            esp_ota_abort(handle);
            free(buf);
            ESP_LOGE(TAG, "esp_ota_write failed: %s", esp_err_to_name(err));
            return send_text(req, "500 Internal Server Error", "flash write failed\n");
        }
        remaining -= received;
    }
    free(buf);

    err = esp_ota_end(handle);  /* validates the image header and checksum */
    if (err != ESP_OK) {
        return send_text(req, "400 Bad Request", "image failed validation\n");
    }
    err = esp_ota_set_boot_partition(update);
    if (err != ESP_OK) {
        return send_text(req, "500 Internal Server Error", "could not select new image\n");
    }

    ESP_LOGI(TAG, "Update written to %s, rebooting", update->label);
    send_text(req, "200 OK", "update written, rebooting into the new image\n");
    xTaskCreate(reboot_later_task, "reboot", 2048, NULL, 5, NULL);
    return ESP_OK;
}

static void http_start(void)
{
    httpd_config_t cfg = HTTPD_DEFAULT_CONFIG();
    cfg.server_port = 80;
    cfg.stack_size = 8192;  /* the upload handler needs headroom */
    ESP_ERROR_CHECK(httpd_start(&s_server, &cfg));

    httpd_uri_t status_uri = { .uri = "/", .method = HTTP_GET, .handler = status_get_handler };
    httpd_uri_t update_uri = { .uri = "/update", .method = HTTP_POST, .handler = update_post_handler };
    httpd_register_uri_handler(s_server, &status_uri);
    httpd_register_uri_handler(s_server, &update_uri);
}

/* ---------- Entry point ---------- */

void app_main(void)
{
    esp_err_t ret = nvs_flash_init();
    if (ret == ESP_ERR_NVS_NO_FREE_PAGES || ret == ESP_ERR_NVS_NEW_VERSION_FOUND) {
        ESP_ERROR_CHECK(nvs_flash_erase());
        ret = nvs_flash_init();
    }
    ESP_ERROR_CHECK(ret);

    ESP_LOGI(TAG, "Air Upload firmware %s", esp_app_get_description()->version);

    wifi_start();
    http_start();
    xTaskCreate(rollback_watchdog_task, "rollback_wd", 3072, NULL, 5, NULL);
}
