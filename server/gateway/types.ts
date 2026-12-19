export type ProviderName = 'gemini' | 'anthropic' | 'ollama';

export interface ChatMessage {
    role: 'user' | 'assistant';
    content: string;
}

export interface ChatRequest {
    /** Provider-specific model id, e.g. "gemini-3.5-flash" or "claude-sonnet-5-5". */
    model: string;
    system?: string;
    messages: ChatMessage[];
    temperature?: number;
    maxTokens?: number;
}

export interface ChatResponse {
    text: string;
    provider: ProviderName;
    model: string;
}

export interface ChatProvider {
    readonly name: ProviderName;
    chat(req: ChatRequest): Promise<ChatResponse>;
}

export class GatewayError extends Error {
    constructor(
        message: string,
        readonly status: number,
        readonly provider?: ProviderName,
    ) {
        super(message);
        this.name = 'GatewayError';
    }
}
