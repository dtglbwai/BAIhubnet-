import { GatewayError, type ChatProvider, type ChatRequest, type ChatResponse } from './types';

export interface AnthropicOptions {
    apiKey: string;
    baseUrl?: string;
    fetchImpl?: typeof fetch;
}

interface AnthropicMessageResponse {
    content: { type: string; text?: string }[];
}

export function createAnthropicProvider(opts: AnthropicOptions): ChatProvider {
    const baseUrl = (opts.baseUrl ?? 'https://api.anthropic.com').replace(/\/$/, '');
    const fetchImpl = opts.fetchImpl ?? fetch;

    return {
        name: 'anthropic',
        async chat(req: ChatRequest): Promise<ChatResponse> {
            const res = await fetchImpl(`${baseUrl}/v1/messages`, {
                method: 'POST',
                headers: {
                    'content-type': 'application/json',
                    'x-api-key': opts.apiKey,
                    'anthropic-version': '2023-06-01',
                },
                body: JSON.stringify({
                    model: req.model,
                    max_tokens: req.maxTokens ?? 1024,
                    system: req.system,
                    messages: req.messages,
                    temperature: req.temperature,
                }),
            });
            if (!res.ok) {
                const detail = await res.text();
                throw new GatewayError(`Anthropic request failed (${res.status}): ${detail}`, res.status, 'anthropic');
            }
            const data = (await res.json()) as AnthropicMessageResponse;
            const text = data.content
                .filter((block) => block.type === 'text' && typeof block.text === 'string')
                .map((block) => block.text)
                .join('');
            return { text, provider: 'anthropic', model: req.model };
        },
    };
}
