import type { ChatProvider, ChatRequest, ChatResponse } from './types';

/** The part of the @google/genai client this adapter uses. Kept structural so tests can mock it. */
export interface GeminiLike {
    models: {
        generateContent(params: {
            model: string;
            contents: { role: 'user' | 'model'; parts: { text: string }[] }[];
            config?: { systemInstruction?: string; temperature?: number; maxOutputTokens?: number };
        }): Promise<{ text?: string }>;
    };
}

export function createGeminiProvider(client: GeminiLike): ChatProvider {
    return {
        name: 'gemini',
        async chat(req: ChatRequest): Promise<ChatResponse> {
            const result = await client.models.generateContent({
                model: req.model,
                contents: req.messages.map((m) => ({
                    role: m.role === 'assistant' ? 'model' : 'user',
                    parts: [{ text: m.content }],
                })),
                config: {
                    systemInstruction: req.system,
                    temperature: req.temperature,
                    maxOutputTokens: req.maxTokens,
                },
            });
            return { text: result.text ?? '', provider: 'gemini', model: req.model };
        },
    };
}
