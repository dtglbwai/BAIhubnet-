import { GatewayError, type ChatProvider, type ChatRequest, type ChatResponse, type ProviderName } from './types';
import { createGeminiProvider, type GeminiLike } from './gemini';
import { createAnthropicProvider } from './anthropic';
import { createOllamaProvider } from './ollama';

export * from './types';
export type { GeminiLike } from './gemini';

export class ModelGateway {
    private readonly providers: Map<ProviderName, ChatProvider>;

    constructor(providers: ChatProvider[]) {
        this.providers = new Map(providers.map((p) => [p.name, p]));
    }

    available(): ProviderName[] {
        return [...this.providers.keys()];
    }

    async chat(provider: ProviderName, req: ChatRequest): Promise<ChatResponse> {
        const adapter = this.providers.get(provider);
        if (!adapter) {
            throw new GatewayError(`Provider "${provider}" is not configured`, 503, provider);
        }
        return adapter.chat(req);
    }
}

export interface GatewayConfig {
    gemini?: GeminiLike;
    anthropicApiKey?: string;
    ollamaBaseUrl?: string;
    fetchImpl?: typeof fetch;
}

/** Build a gateway with only the providers that have credentials or endpoints configured. */
export function createGateway(config: GatewayConfig): ModelGateway {
    const providers: ChatProvider[] = [];
    if (config.gemini) providers.push(createGeminiProvider(config.gemini));
    if (config.anthropicApiKey) {
        providers.push(createAnthropicProvider({ apiKey: config.anthropicApiKey, fetchImpl: config.fetchImpl }));
    }
    if (config.ollamaBaseUrl) {
        providers.push(createOllamaProvider({ baseUrl: config.ollamaBaseUrl, fetchImpl: config.fetchImpl }));
    }
    return new ModelGateway(providers);
}

/** Guess the provider from a model id. Returns undefined when the id is not recognised. */
export function inferProvider(model: string): ProviderName | undefined {
    if (model.startsWith('gemini-')) return 'gemini';
    if (model.startsWith('claude-')) return 'anthropic';
    return undefined;
}
