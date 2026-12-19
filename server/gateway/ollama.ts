import { GatewayError, type ChatProvider, type ChatRequest, type ChatResponse } from './types';

export interface OllamaOptions {
    baseUrl: string;
    fetchImpl?: typeof fetch;
}

interface OllamaChatResponse {
    message?: { content?: string };
}

export function createOllamaProvider(opts: OllamaOptions): ChatProvider {
    const baseUrl = opts.baseUrl.replace(/\/$/, '');
    const fetchImpl = opts.fetchImpl ?? fetch;

    return {
        name: 'ollama',
        async chat(req: ChatRequest): Promise<ChatResponse> {
            const messages = [
                ...(req.system ? [{ role: 'system', content: req.system }] : []),
                ...req.messages,
            ];
            const res = await fetchImpl(`${baseUrl}/api/chat`, {
                method: 'POST',
                headers: { 'content-type': 'application/json' },
                body: JSON.stringify({
                    model: req.model,
                    stream: false,
                    messages,
                    options: {
                        temperature: req.temperature,
                        num_predict: req.maxTokens,
                    },
                }),
            });
            if (!res.ok) {
                const detail = await res.text();
                throw new GatewayError(`Ollama request failed (${res.status}): ${detail}`, res.status, 'ollama');
            }
            const data = (await res.json()) as OllamaChatResponse;
            return { text: data.message?.content ?? '', provider: 'ollama', model: req.model };
        },
    };
}
