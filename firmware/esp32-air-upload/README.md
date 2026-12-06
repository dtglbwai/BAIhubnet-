# ESP32 Air Upload (ESP-IDF)

Wireless firmware updates for an ESP32 kit: no USB cable after the first flash.
Behaviour: joins WiFi, serves `GET /` (status) and `POST /update` (raw `.bin` upload)
into the inactive A/B OTA slot, and rolls back to the previous image if the new one
does not reach WiFi within `CONFIG_AIR_ROLLBACK_TIMEOUT_S` seconds.

Target: classic **ESP32**. Other ESP32 variants need a different `sdkconfig.defaults`.

## Build (ESP-IDF v5.4.x)

```bash
git clone -b v5.4.5 --depth 1 https://github.com/espressif/esp-idf.git ~/esp-idf
(cd ~/esp-idf && ./install.sh esp32)          # downloads the xtensa toolchain
. ~/esp-idf/export.sh

cd firmware/esp32-air-upload
idf.py set-target esp32
idf.py menuconfig                              # Air Upload Configuration: SSID, password
idf.py build
```

Build output: `build/esp32_air_upload.bin`, and `build/bootloader/` plus
`build/partition_table/` for the first flash.

## First flash (USB, once)

```bash
idf.py -p /dev/ttyUSB0 flash monitor          # Windows: COMx; macOS: /dev/cu.usbserial-*
```

The serial monitor prints the board IP after it joins WiFi.

## Wireless update (every later build)

```bash
curl --data-binary @build/esp32_air_upload.bin http://<board-ip>/update
curl http://<board-ip>/                        # check version and running slot
```

## Partition layout

`partitions.csv` uses two 1500 KB app slots (`ota_0`, `ota_1`) on a 4 MB flash. Each
upload goes to the slot that is not running. The board boots into it in "pending
verify" state; it is confirmed once WiFi connects, otherwise it rolls back.

## Limits

- The upload must fit in one slot (1500 KB).
- Only the first WiFi network in `menuconfig` is supported.
- No authentication on `/update`: use it on a trusted LAN only, or add a token check
  before deploying.
