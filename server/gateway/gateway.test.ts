import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createGateway, inferProvider, GatewayError } from './index';
import { createGeminiProvider } from './gemini';
import { createAnthropicProvider } from './anthropic';
import { createOllamaProvider } from './ollama';

const jsonResponse = (body: unknown, status = 200) =>
    new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } });

test('gemini adapter maps roles, system prompt and config', async () => {
    let seen: unknown;
    const client = {
        models: {
            async generateContent(params: unknown) {
                seen = params;
                return { text: 'hello from gemini' };
            },
        },
    };
    const provider = createGeminiProvider(client);
    const res = await provider.chat({
        model: 'gemini-3.5-flash',
        system: 'be brief',
        messages: [
            { role: 'user', content: 'hi' },
            { role: 'assistant', content: 'hey' },
        ],
        temperature: 0.2,
        maxTokens: 50,
    });

    assert.equal(res.text, 'hello from gemini');
    assert.equal(res.provider, 'gemini');
    assert.deepEqual(seen, {
        model: 'gemini-3.5-flash',
        contents: [
            { role: 'user', parts: [{ text: 'hi' }] },
            { role: 'model', parts: [{ text: 'hey' }] },
        ],
        config: { systemInstruction: 'be brief', temperature: 0.2, maxOutputTokens: 50 },
    });
});

test('anthropic adapter sends headers and joins text blocks', async () => {
    let url = '';
    let init: RequestInit | undefined;
    const fetchImpl = (async (input: RequestInfo | URL, i?: RequestInit) => {
        url = String(input);
        init = i;
        return jsonResponse({
            content: [
                { type: 'text', text: 'Hello ' },
                { type: 'tool_use', id: 'x' },
                { type: 'text', text: 'world' },
            ],
        });
    }) as typeof fetch;

    const provider = createAnthropicProvider({ apiKey: 'key-123', fetchImpl });
    const res = await provider.chat({
        model: 'claude-sonnet-5-5',
        system: 'sys',
        messages: [{ role: 'user', content: 'ping' }],
    });

    assert.equal(url, 'https://api.anthropic.com/v1/messages');
    assert.equal(res.text, 'Hello world');
    const headers = init?.headers as Record<string, string>;
    assert.equal(headers['x-api-key'], 'key-123');
    assert.equal(headers['anthropic-version'], '2023-06-01');
    const body = JSON.parse(String(init?.body));
    assert.equal(body.model, 'claude-sonnet-5-5');
    assert.equal(body.max_tokens, 1024);
    assert.equal(body.system, 'sys');
});

test('anthropic adapter surfaces HTTP errors as GatewayError', async () => {
    const fetchImpl = (async () => new Response('rate limited', { status: 429 })) as typeof fetch;
    const provider = createAnthropicProvider({ apiKey: 'k', fetchImpl });
    await assert.rejects(
        provider.chat({ model: 'claude-haiku-5-5', messages: [{ role: 'user', content: 'x' }] }),
        (err: unknown) => err instanceof GatewayError && err.status === 429 && err.provider === 'anthropic',
    );
});

test('ollama adapter puts system prompt first and calls /api/chat without streaming', async () => {
    let url = '';
    let body: Record<string, unknown> = {};
    const fetchImpl = (async (input: RequestInfo | URL, init?: RequestInit) => {
        url = String(input);
        body = JSON.parse(String(init?.body));
        return jsonResponse({ message: { role: 'assistant', content: 'local answer' } });
    }) as typeof fetch;

    const provider = createOllamaProvider({ baseUrl: 'http://ollama.internal:11434/', fetchImpl });
    const res = await provider.chat({
        model: 'llama3.2',
        system: 'sys',
        messages: [{ role: 'user', content: 'q' }],
        maxTokens: 64,
    });

    assert.equal(url, 'http://ollama.internal:11434/api/chat');
    assert.equal(res.text, 'local answer');
    assert.equal(body.stream, false);
    assert.deepEqual(body.messages, [
        { role: 'system', content: 'sys' },
        { role: 'user', content: 'q' },
    ]);
});

test('gateway only exposes configured providers and rejects unknown ones', async () => {
    const gateway = createGateway({ anthropicApiKey: 'k' });
    assert.deepEqual(gateway.available(), ['anthropic']);
    await assert.rejects(
        gateway.chat('gemini', { model: 'gemini-3.5-flash', messages: [] }),
        (err: unknown) => err instanceof GatewayError && err.status === 503,
    );
});

test('inferProvider recognises gemini and claude model ids', () => {
    assert.equal(inferProvider('gemini-3.5-flash'), 'gemini');
    assert.equal(inferProvider('claude-sonnet-5-5'), 'anthropic');
    assert.equal(inferProvider('llama3.2'), undefined);
});
