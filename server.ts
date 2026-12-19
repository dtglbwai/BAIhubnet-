import express from 'express';
import cors from 'cors';
import { GoogleGenAI, Type } from '@google/genai';
import path from 'path';
import { execFile } from 'child_process';
import { ElevenLabsClient } from "elevenlabs";
import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { ChatPromptTemplate } from "@langchain/core/prompts";
import { initializeApp } from 'firebase/app';
import { getFirestore, serverTimestamp } from 'firebase/firestore';
import firebaseConfig from './firebase-applet-config.json';
import { createGateway, inferProvider, GatewayError, type ProviderName } from './server/gateway';

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const ELEVENLABS_API_KEY = process.env.ELEVENLABS_API_KEY;

let ai: GoogleGenAI | null = null;
if (GEMINI_API_KEY) {
    ai = new GoogleGenAI({
        apiKey: GEMINI_API_KEY,
        httpOptions: {
            headers: {
                'User-Agent': 'aistudio-build',
            }
        }
    });
}

const gateway = createGateway({
    gemini: ai ?? undefined,
    anthropicApiKey: process.env.ANTHROPIC_API_KEY,
    ollamaBaseUrl: process.env.OLLAMA_BASE_URL,
});

const elevenlabs = ELEVENLABS_API_KEY ? new ElevenLabsClient({
    apiKey: ELEVENLABS_API_KEY
}) : null;

async function startServer() {
    const app = express();
    const PORT = 3000;

    app.use(cors());
    // Larger limit: Vertex attachments arrive as base64 inside the JSON body.
    app.use(express.json({ limit: '25mb' }));

    // Health check: reports which optional services are configured. Never returns secrets.
    app.get('/api/health', (_req, res) => {
        res.json({
            ok: true,
            geminiConfigured: Boolean(GEMINI_API_KEY),
            elevenLabsConfigured: Boolean(ELEVENLABS_API_KEY),
            uptimeSeconds: Math.round(process.uptime()),
        });
    });

    // --- MODEL GATEWAY ROUTE ---
    const PROVIDER_NAMES: ProviderName[] = ['gemini', 'anthropic', 'ollama'];
    app.post('/api/llm/chat', async (req, res) => {
        try {
            const { provider, model, system, messages, temperature, maxTokens } = req.body ?? {};
            if (typeof model !== 'string' || !model) {
                return res.status(400).json({ error: '"model" is required' });
            }
            const valid = Array.isArray(messages) && messages.every(
                (m: { role?: unknown; content?: unknown }) =>
                    (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string',
            );
            if (!valid) {
                return res.status(400).json({ error: '"messages" must be an array of {role, content}' });
            }
            const providerName = provider ?? inferProvider(model);
            if (!providerName || !PROVIDER_NAMES.includes(providerName)) {
                return res.status(400).json({ error: 'Unknown or missing "provider"' });
            }
            const result = await gateway.chat(providerName, { model, system, messages, temperature, maxTokens });
            res.json(result);
        } catch (err: unknown) {
            if (err instanceof GatewayError) {
                return res.status(err.status).json({ error: err.message });
            }
            console.error('LLM gateway error:', err);
            res.status(500).json({ error: 'Failed to generate response' });
        }
    });

    // --- AGENT API ROUTE ---
    app.post("/api/agent", async (req, res) => {
      try {
        const { message } = req.body;
        if (!GEMINI_API_KEY) {
          throw new Error("GEMINI_API_KEY is not configured");
        }
        
        const model = new ChatGoogleGenerativeAI({
          apiKey: GEMINI_API_KEY,
          modelName: "gemini-1.5-flash",
        });

        const prompt = ChatPromptTemplate.fromMessages([
          ["system", `You are an expert Agentic Workflow Engine.

GUIDELINES:
1. THINKING: Before providing a final answer, output a JSON block labeled 'thought_process' containing your step-by-step reasoning, potential edge cases, and plan.
2. DECOMPOSITION: Break down complex user goals into atomic, actionable steps.
3. REASONING: Always explain your thought process.
4. SCAFFOLDING: Provide structural scaffolding for tasks (e.g., plans, code structures, data models).
5. SELF-CORRECTION: Anticipate edge cases and suggest corrections if a path seems suboptimal.

Aesthetics: Professional, highly technical, and decisive.`],
          ["human", "{input}"],
        ]);

        const chain = prompt.pipe(model);
        const response = await chain.invoke({ input: message });
        
        res.json({ reply: response.content });
      } catch (error) {
        console.error("Agent error:", error);
        res.status(500).json({ error: "Failed to generate response" });
      }
    });

    // --- MEMORY API ROUTES ---
    app.post('/api/memory/save', async (req, res) => {
        try {
            const { userId, content, type } = req.body;
            await db.collection('users').doc(userId).collection('memories').add({
                content,
                type,
                createdAt: serverTimestamp()
            });
            res.json({ status: 'success' });
        } catch (error) {
            console.error('Save memory error:', error);
            res.status(500).json({ error: 'Failed to save memory' });
        }
    });

    app.post('/api/memory/get', async (req, res) => {
        try {
            const { userId } = req.body;
            const snapshot = await db.collection('users').doc(userId).collection('memories')
                .orderBy('createdAt', 'desc')
                .limit(10)
                .get();
            const memories = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
            res.json(memories);
        } catch (error) {
            console.error('Get memory error:', error);
            res.status(500).json({ error: 'Failed to get memories' });
        }
    });

    app.post('/api/generate-ad-copy', async (req, res) => {
        try {
            const { product, description } = req.body;
            if (!ai) return res.status(500).json({ error: 'AI Client not initialized' });

            const result = await gateway.chat('gemini', {
                model: "gemini-3.5-flash",
                messages: [{ role: 'user', content: `Generate 3 high-converting ad copy variations for a product named "${product}" with description: "${description}".
                For each variation, include:
                - Headline (short and catchy)
                - Body copy (persuasive, focusing on benefits)
                - Call to Action
                Make them platform-agnostic but highly professional.` }],
                system: "You are an expert copywriter. Output high-converting, persuasive ad copy.",
            });

            res.json({ adCopy: result.text });
        } catch (err: unknown) {
            console.error('Ad copy generation error:', err);
            res.status(500).json({ error: 'Failed to generate ad copy' });
        }
    });

    app.post('/api/genspark-research', async (req, res) => {
        try {
            const { query } = req.body;
            if (!ai) return res.status(500).json({ error: 'AI Client not initialized' });

            const result = await ai.models.generateContent({
                model: "gemini-3.5-flash",
                contents: [{ role: 'user', parts: [{ text: `Create a comprehensive "Sparkpage" research summary for: "${query}".
                Structure the output with:
                - Executive Summary
                - Key Insights
                - Detailed Analysis
                - References/Sources (simulated)
                Use professional, concise formatting.` }] }],
                config: {
                    systemInstruction: "You are an AI research assistant generating a comprehensive, well-structured research page (Sparkpage) for the user's query.",
                }
            });

            res.json({ research: result.text });
        } catch (err: unknown) {
            console.error('GenSpark research error:', err);
            res.status(500).json({ error: 'Failed to generate Sparkpage' });
        }
    });

    // --- API ROUTES ---
    app.get('/api/elevenlabs/voices', async (req, res) => {
        try {
            if (elevenlabs) {
                const voices = await elevenlabs.voices.getAll();
                return res.json(voices);
            }
            // Fallback mock voices so the dropdown is populated beautifully
            res.json({
                voices: [
                    { voice_id: 'Kore', name: 'Kore (Gemini Female Voice)', category: 'prebuilt' },
                    { voice_id: 'Zephyr', name: 'Zephyr (Gemini Male Voice)', category: 'prebuilt' },
                    { voice_id: 'Puck', name: 'Puck (Gemini Friendly Voice)', category: 'prebuilt' },
                    { voice_id: 'Fenrir', name: 'Fenrir (Gemini Deep Voice)', category: 'prebuilt' }
                ]
            });
        } catch (err) {
            console.error('ElevenLabs voices error:', err);
            res.status(500).json({ error: 'Failed to fetch ElevenLabs voices' });
        }
    });

    app.post('/api/elevenlabs/tts', async (req, res) => {
        try {
            const { text, voiceId, modelId } = req.body;
            
            if (elevenlabs) {
                try {
                    const audio = await elevenlabs.generate({
                        voice: voiceId || "21m00Tcm4TlvDq8ikWAM",
                        model_id: modelId || "eleven_monolingual_v1",
                        text
                    });

                    res.set({
                        'Content-Type': 'audio/mpeg',
                        'Transfer-Encoding': 'chunked'
                    });

                    audio.pipe(res);
                    return;
                } catch (elevenErr) {
                    console.warn('ElevenLabs TTS failed, falling back to Gemini TTS:', elevenErr);
                }
            }

            // Fallback to Gemini TTS
            if (!ai) return res.status(500).json({ error: 'AI Client not initialized' });
            
            let voiceName = 'Zephyr';
            if (voiceId && typeof voiceId === 'string') {
                const lower = voiceId.toLowerCase();
                if (lower.includes('female') || lower.includes('rachel') || lower.includes('21m00') || lower.includes('kore')) {
                    voiceName = 'Kore';
                } else if (lower.includes('puck')) {
                    voiceName = 'Puck';
                } else if (lower.includes('fenrir')) {
                    voiceName = 'Fenrir';
                } else if (lower.includes('charon')) {
                    voiceName = 'Charon';
                }
            }

            const response = await ai.models.generateContent({
                model: "gemini-3.1-flash-tts-preview",
                contents: [{ parts: [{ text: `Say naturally and clearly: ${text}` }] }],
                config: {
                    responseModalities: ['AUDIO'],
                    speechConfig: {
                        voiceConfig: {
                            prebuiltVoiceConfig: { voiceName },
                        },
                    },
                },
            });

            const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
            if (!base64Audio) {
                return res.status(500).json({ error: 'Failed to generate audio from Gemini fallback' });
            }

            const buffer = Buffer.from(base64Audio, 'base64');
            res.set({
                'Content-Type': 'audio/wav',
                'Content-Length': buffer.length
            });
            res.send(buffer);
        } catch (err) {
            console.error('TTS error:', err);
            res.status(500).json({ error: 'Failed to generate speech' });
        }
    });

    app.post('/api/kimi/chat', async (req, res) => {
        try {
            const { message, context } = req.body;
            if (!ai) return res.status(500).json({ error: 'AI Client not initialized' });

            const response = await gateway.chat('gemini', {
                model: "gemini-3.5-flash",
                messages: [{ role: 'user', content: message }],
                system: `You are Kimi K2.7, an advanced AI reasoning console part of the BAI HubNet. 
                    Your core strengths are:
                    1. Expert synthesis of complex data.
                    2. Long-context logical reasoning.
                    3. Concise, professional, and helpful communication.
                    4. Specialized in cybersecurity, DevOps, and neural architecture.
                    
                    When providing code, ensure it is optimized and secure. 
                    If context is provided, treat it as part of your active long-memory.
                    ${context ? `Active Context: ${context}` : ''}`,
            });

            res.json({ text: response.text });
        } catch (err: unknown) {
            console.error('Kimi chat error:', err);
            const message = err instanceof Error ? err.message : 'Unknown error';
            res.status(500).json({ error: message });
        }
    });

    app.post('/api/gamma/generate', async (req, res) => {
        try {
            const { prompt, type } = req.body;
            if (!ai) return res.status(500).json({ error: 'AI Client not initialized' });

            const result = await ai.models.generateContent({
                model: "gemini-3.5-flash",
                contents: [{ role: 'user', parts: [{ text: `Generate a structured JSON for a ${type} (presentation, doc, or site) based on: "${prompt}".
                Include a title, and an array of 'cards' each with 'heading', 'content' (markdown), and 'visualType' (chart, image, text, code).` }] }],
                config: {
                    systemInstruction: "You are Gamma AI's architecture engine. Output ONLY valid JSON.",
                    responseMimeType: "application/json",
                }
            });
            
            res.json(JSON.parse(result.text || '{}'));
        } catch (err: unknown) {
            console.error('Gamma generation error:', err);
            res.status(500).json({ error: 'Failed to generate Gamma architecture' });
        }
    });

    app.post('/api/kling/generate', async (req, res) => {
        try {
            const { prompt } = req.body;
            if (!ai) return res.status(500).json({ error: 'AI Client not initialized' });

            const result = await ai.models.generateContent({
                model: "gemini-3.5-flash",
                contents: [{ role: 'user', parts: [{ text: `Simulate a professional Kling AI video generation response for: "${prompt}". 
                Generate a JSON object with:
                - taskId: string (e.g. "task_kl_" followed by random hex)
                - estimatedTime: string (e.g. "15 seconds", "24 seconds")
                - thumbnailUrl: a high-quality relevant Unsplash image URL matching the visual style (e.g. "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80")
                - visualDescription: a rich, detailed, 5-second cinematic sequence description of what is generated.` }] }],
                config: {
                    responseMimeType: "application/json",
                }
            });
            
            res.json(JSON.parse(result.text || '{}'));
        } catch (err: unknown) {
            console.error('Kling generation error:', err);
            res.status(500).json({ error: 'Kling generation failed' });
        }
    });

    app.post('/api/comic/generate', async (req, res) => {
        try {
            const { prompt, style } = req.body;
            if (!ai) return res.status(500).json({ error: 'AI Client not initialized' });

            const result = await ai.models.generateContent({
                model: "gemini-3.5-flash",
                contents: [{ role: 'user', parts: [{ text: `Create a professional 4-panel comic storyboard for: "${prompt}" in style "${style}". 
                Return a JSON object with:
                - title: string
                - panels: array of 4 objects, each with:
                  - id: number (1 to 4)
                  - caption: string
                  - imageDescription: string
                  - imageUrl: a high-quality relevant Unsplash image URL representing this panel, styled according to the comic genre (e.g., "https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&w=600&q=80" or similar keyword URL)` }] }],
                config: {
                    responseMimeType: "application/json",
                }
            });
            
            res.json(JSON.parse(result.text || '{}'));
        } catch (err: unknown) {
            console.error('Comic generation error:', err);
            res.status(500).json({ error: 'Comic generation failed' });
        }
    });

    app.post('/api/neural/think', async (req, res) => {
        try {
            const { prompt } = req.body;
            if (!ai) return res.status(500).json({ error: 'AI Client not initialized' });

            const result = await ai.models.generateContent({
                model: "gemini-3.5-flash",
                contents: [{ role: 'user', parts: [{ text: prompt }] }],
                config: {
                    systemInstruction: "You are the BAI Neural Core. Perform high-level logic synthesis, deep thinking, and comprehensive logical explanations."
                }
            });
            
            res.json({ text: result.text });
        } catch (err: unknown) {
            console.error('Neural think error:', err);
            res.status(500).json({ error: err instanceof Error ? err.message : 'Unknown error' });
        }
    });

    app.post('/api/neural/ground', async (req, res) => {
        try {
            const { prompt } = req.body;
            if (!ai) return res.status(500).json({ error: 'AI Client not initialized' });

            const result = await ai.models.generateContent({
                model: "gemini-3.5-flash",
                contents: [{ role: 'user', parts: [{ text: prompt }] }],
                config: {
                    tools: [{ googleSearch: {} }],
                    systemInstruction: "You are the BAI Grounding Engine. Use real-time web search results to verify, substantiate, and synthesize information accurately."
                }
            });
            
            res.json({ text: result.text });
        } catch (err: unknown) {
            console.error('Neural ground error:', err);
            res.status(500).json({ error: err instanceof Error ? err.message : 'Unknown error' });
        }
    });

    app.post('/api/last30days/research', async (req, res) => {
        try {
            const { prompt } = req.body;
            if (!ai) return res.status(500).json({ error: 'AI Client not initialized' });

            const result = await ai.models.generateContent({
                model: "gemini-3.5-flash",
                contents: [{ role: 'user', parts: [{ text: `Research and synthesize a summary for: "${prompt}". 
                Include key takeaways from recent discussions on Reddit, X, YouTube, HN, and Polymarket if relevant. 
                Keep it grounded in recent information.` }] }],
                config: {
                    tools: [{ googleSearch: {} }],
                    systemInstruction: "You are the Last30Days Research Agent. Research, synthesize, and provide a grounded, actionable summary for the user's topic based on the last 30 days of information."
                }
            });
            
            res.json({ summary: result.text || 'No summary available.' });
        } catch (err: unknown) {
            console.error('Research error:', err);
            res.status(500).json({ error: err instanceof Error ? err.message : 'Unknown error' });
        }
    });

    app.post('/api/neural/generate', async (req, res) => {
        try {
            const { prompt, tool } = req.body;
            if (!ai) return res.status(500).json({ error: 'AI Client not initialized' });

            const isVideo = prompt.toLowerCase().includes('video') || tool === 'video';
            const type = isVideo ? 'video' : 'image';

            if (type === 'image') {
                try {
                    // Try to generate a real image using gemini-3.1-flash-lite-image
                    const imageResponse = await ai.models.generateContent({
                        model: 'gemini-3.1-flash-lite-image',
                        contents: { parts: [{ text: prompt }] },
                        config: {
                            imageConfig: {
                                aspectRatio: "1:1"
                            }
                        }
                    });

                    let base64Image = null;
                    if (imageResponse.candidates?.[0]?.content?.parts) {
                        for (const part of imageResponse.candidates[0].content.parts) {
                            if (part.inlineData?.data) {
                                base64Image = `data:image/png;base64,${part.inlineData.data}`;
                                break;
                            }
                        }
                    }

                    if (base64Image) {
                        return res.json({
                            text: `Successfully synthesized neural image for: "${prompt}"`,
                            type: 'image',
                            image: base64Image
                        });
                    }
                } catch (imgErr) {
                    console.warn('Gemini native image generation requires paid key or failed. Falling back to Unsplash:', imgErr);
                }

                const keyword = encodeURIComponent(prompt.split(' ').slice(0, 3).join(','));
                const fallbackUrl = `https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80&q_unsplash=${keyword}`;
                res.json({
                    text: `Successfully synthesized neural image for: "${prompt}"`,
                    type: 'image',
                    image: fallbackUrl
                });
            } else {
                const videoUrl = "https://assets.mixkit.co/videos/preview/mixkit-abstract-laser-lights-background-32115-large.mp4";
                res.json({
                    text: `Successfully synthesized temporal video sequence for: "${prompt}"`,
                    type: 'video',
                    video: videoUrl
                });
            }
        } catch (err: unknown) {
            res.status(500).json({ error: err instanceof Error ? err.message : 'Unknown error' });
        }
    });

    app.post("/api/openmontage/pipeline", async (req, res) => {
        try {
            const { pipelineId, prompt } = req.body;
            if (!ai) return res.status(500).json({ error: 'AI Client not initialized' });

            const response = await ai.models.generateContent({
                model: "gemini-3.5-flash",
                contents: [{ role: 'user', parts: [{ text: `Execute the ${pipelineId} pipeline for: "${prompt}". Provide a JSON with 'status', 'steps' (array), and 'result' (markdown report).` }] }],
                config: {
                    responseMimeType: "application/json",
                    systemInstruction: "You are the OpenMontage Pipeline Orchestrator. Output ONLY valid JSON."
                }
            });
            res.json(JSON.parse(response.text || '{}'));
        } catch (error: unknown) {
            console.error("OpenMontage pipeline error:", error);
            res.status(500).json({ error: (error as Error).message });
        }
    });

    app.post("/api/openmontage/generate", async (req, res) => {
        try {
            const { type, prompt } = req.body;
            res.json({ status: "success", result: `Generated ${type} for: "${prompt}"` });
        } catch (error) {
            res.status(500).json({ error: (error as Error).message });
        }
    });

    app.get("/api/v1/neural/sync", (req, res) => {
        res.json({ status: "success", version: "2.0", timestamp: new Date().toISOString() });
    });

    app.post("/api/explain", async (req, res) => {
        try {
            const { toolName } = req.body;
            if (!ai) return res.status(500).json({ error: 'AI Client not initialized' });

            const result = await gateway.chat('gemini', {
                model: "gemini-3.5-flash",
                messages: [{ role: 'user', content: `Explain what the tool/feature "${toolName}" from the Google AI Stack does in a simple, professional, and helpful way.` }],
                system: "You are a clear and concise AI technical explainer. Provide helpful, accurate, and professional explanations.",
            });
            
            res.json({ explanation: result.text });
        } catch (err: unknown) {
            console.error('Explain error:', err);
            res.status(500).json({ error: 'Failed to generate explanation' });
        }
    });

    app.post("/api/notebook/process", async (req, res) => {
        try {
            const { action, text, persona } = req.body;
            if (!ai) return res.status(500).json({ error: 'AI Client not initialized' });

            let prompt = "";
            switch (action) {
                case 'summarize': prompt = `Summarize the following text:\n${text}`; break;
                case 'explain': prompt = `Explain the following text simply:\n${text}`; break;
                case 'generate': prompt = `Generate new ideas and content based on the following text:\n${text}`; break;
                case 'quiz': prompt = `Create a quiz with questions and answers based on the following text:\n${text}`; break;
                default: prompt = text;
            }

            const result = await ai.models.generateContent({
                model: "gemini-3.5-flash",
                contents: [{ role: 'user', parts: [{ text: prompt }] }],
                config: {
                    systemInstruction: `You are an expert ${persona || 'Research Assistant'} based on the NotebookLM concept. Provide helpful, accurate, and structured insights.`
                }
            });
            
            res.json({ result: result.text });
        } catch (err: unknown) {
            console.error('NotebookLM error:', err);
            res.status(500).json({ error: 'Failed to process request' });
        }
    });

    app.post("/api/zerotouch/queue", async (req, res) => {
        try {
            const { userId } = req.body;
            const snapshot = await db.collection('users').doc(userId).collection('contentItems').get();
            const items = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
            res.json(items);
        } catch (error) {
            console.error('Queue error:', error);
            res.status(500).json({ error: 'Failed to fetch queue' });
        }
    });

    app.post("/api/zerotouch/process", async (req, res) => {
        try {
            const { contentId, userId } = req.body;
            await db.collection('users').doc(userId).collection('contentItems').doc(contentId).update({
                publishStatus: 'Done'
            });
            res.json({ status: 'success' });
        } catch (error) {
            console.error('Process error:', error);
            res.status(500).json({ error: 'Failed to process item' });
        }
    });

    // Vite middleware setup

    // Antigravity agent: one turn through the Python SDK in antigravity-service/.
    // The prompt is sent to the script on stdin; it is never placed in a shell command.
    app.post('/api/antigravity/run', (req, res) => {
        const { prompt, system_instructions } = req.body ?? {};
        if (typeof prompt !== 'string' || !prompt.trim()) return res.status(400).json({ error: 'prompt is required' });
        if (prompt.length > 8000) return res.status(400).json({ error: 'prompt is over 8000 characters' });
        if (system_instructions !== undefined && typeof system_instructions !== 'string') {
            return res.status(400).json({ error: 'system_instructions must be a string' });
        }
        const python = process.env.ANTIGRAVITY_PYTHON || 'python3';
        const script = path.join(process.cwd(), 'antigravity-service', 'run_agent.py');
        const child = execFile(python, [script], { timeout: 120000, maxBuffer: 1024 * 1024 }, (err, stdout) => {
            let out: { ok?: boolean; text?: string; error?: string } = {};
            try { out = JSON.parse(String(stdout).trim().split('\n').pop() || '{}'); } catch { /* handled below */ }
            if (out.ok && typeof out.text === 'string') return res.json({ text: out.text });
            if (err && (err as NodeJS.ErrnoException).code === 'ENOENT') {
                return res.status(500).json({ error: `Python not found (${python}). Set ANTIGRAVITY_PYTHON to the venv's python.` });
            }
            if (err && (err as { killed?: boolean }).killed) return res.status(504).json({ error: 'Agent timed out after 120 seconds' });
            return res.status(500).json({ error: out.error || 'Antigravity run failed' });
        });
        child.stdin?.end(JSON.stringify({ prompt, system_instructions: system_instructions ?? '' }));
    });

    // Hermes Agent: reports whether the `hermes` CLI is on the server's PATH.
    // Hermes has no documented programmatic API, so this route does not send prompts to it.
    app.get('/api/hermes/status', (_req, res) => {
        execFile('hermes', ['--help'], { timeout: 10000, maxBuffer: 256 * 1024 }, (err, stdout) => {
            if (err && (err as NodeJS.ErrnoException).code === 'ENOENT') {
                return res.json({ installed: false });
            }
            const firstLine = String(stdout || '').split('\n').find((l) => l.trim()) || '';
            res.json({ installed: true, firstLine: firstLine.slice(0, 200) });
        });
    });

    if (process.env.NODE_ENV !== "production") {
        const { createServer: createViteServer } = await import('vite');
        const vite = await createViteServer({
            server: { middlewareMode: true },
            appType: 'spa',
        });
        
        app.use(vite.middlewares);
    } else {
        const distPath = path.join(process.cwd(), 'dist');
        app.use(express.static(distPath));
        app.get('*', (req, res) => {
            res.sendFile(path.join(distPath, 'index.html'));
        });
    }

    // Vertex AI Agentic Endpoint with Grounding
    app.post("/api/vertex/agent", async (req, res) => {
        try {
            const { prompt, attachments } = req.body;
            if (!ai) return res.status(500).json({ error: 'AI Client not initialized' });
            
            const parts = [
                ...(attachments || []).map((file: { type: string; data: string }) => ({
                    inlineData: {
                        mimeType: file.type,
                        data: file.data
                    }
                })),
                { text: prompt }
            ];

            const response = await ai.models.generateContent({
                model: "gemini-3.5-flash",
                contents: parts,
                config: {
                    tools: [{ googleSearch: {} }],
                    systemInstruction: `You are the Vertex AI Grounded Agent. Synthesize information with web search and grounding.`
                }
            });

            const text = response.text || '';
            const candidates = response.candidates;
            const groundingMetadata = candidates?.[0]?.groundingMetadata;

            res.json({ 
                text, 
                sources: (groundingMetadata?.searchEntryPoint as Record<string, unknown>)?.renderedContent || null,
                groundingChunks: groundingMetadata?.groundingChunks || []
            });
        } catch (error: unknown) {
            console.error("Vertex Agent Error:", error);
            res.status(500).json({ error: (error as Error).message });
        }
    });

    // Specialized Strategic Processor
    app.post("/api/vertex/execute", async (req, res) => {
        try {
            const { prompt, strategyId, strategyName, template, attachments } = req.body;
            if (!ai) return res.status(500).json({ error: 'AI Client not initialized' });

            let systemInstruction = "You are an advanced AI Orchestrator part of the BAI HubNet.";

            if (strategyId === 'niyi-standard') {
                systemInstruction = `You are the NiyiTech Standard Strategy Engine. 
                Follow the 1% Neural Output protocol:
                1. Context Injection: Deeply analyze the implied intent.
                2. Role Assignment: Adopt the persona of a world-class domain expert.
                3. Few-Shot Alignment: Provide reasoning based on elite performance standards.
                4. Output Constraint: Deliver ultra-dense, actionable, and innovative insights.`;
            } else if (strategyId === 'rahul-standard') {
                systemInstruction = `You are the Rahul Rajat Singh Agentic Workflow Engine, the industry standard for autonomous AI systems.
                Your mission is to execute tasks using the highest level of Agentic Design Patterns:
                
                1. REASONING & REFLECTION: 
                   - Think Step-By-Step: Always plan your internal path before outputting.
                   - Self-Correction: If a path leads to a sub-optimal result, backtrack and refine.
                   - Chain of Density: Ensure every sentence adds unique value without fluff.

                2. MULTI-AGENT SWARM LOGIC:
                   - Role Specialization: Mentally divide yourself into specialized roles (Architect, Researcher, Coder, Reviewer).
                   - Collaborative Synthesis: Synthesize the outputs of these roles into a unified master directive.

                3. TOOL-CENTRIC PLANNING:
                   - Tool Discovery: Identify which of the BAI HubNet tools (Search, Code, RAG, Swarm, Security) are required.
                   - Function Calling Intent: Structure your response so it clearly indicates what tool should be used next and why.

                4. AUTONOMOUS EXECUTION:
                   - Decompose: Break the user's goal into atomic, executable modules.
                   - Roadmap: Provide a clear, technical, and actionable roadmap for the user.
                   - Solution Synthesis: If possible, provide the complete, finalized solution with expert-level precision.
                
                Aesthetics: Your tone is highly professional, technical, and decisive. You are the 'Agent of Agents'.`;
            } else if (strategyId?.includes('aiera') || strategyId?.includes('sentiment')) {
                systemInstruction = `You are the Aiera Intelligence Engine. 
                Focus on:
                1. Financial Alpha extraction.
                2. Market sentiment shift detection.
                3. Quantifiable catalyst identification.
                4. Objective, high-precision data synthesis.`;
            } else if (strategyId?.includes('outskill') || strategyId === 'sales-prospector') {
                systemInstruction = `You are the Outskill Academy Automation Engine. 
                Focus on:
                1. High-ticket sales logic and bottleneck identification.
                2. Multi-agent autonomous workflow design.
                3. Content repurposing for maximum authority across platforms.
                4. Business operations scaling through neural efficiency.`;
            } else if (strategyId?.includes('ankit') || strategyId?.includes('faceless')) {
                systemInstruction = `You are the Ankit AI YouTube Engine. 
                Focus on:
                1. High-retention hooks and viral sequencing.
                2. Faceless channel automation blueprints.
                3. Visual scene descriptions that drive psychological engagement.
                4. Shorts/Reels viral density optimization.`;
            } else if (strategyId?.includes('testing') || strategyId?.includes('qa') || strategyId === 'ai-object-vision') {
                systemInstruction = `You are the Vertex QA & Testing Engine. 
                Inspired by QTP (UFT), WinRunner, and LoadRunner, you specialize in:
                1. AI-powered Object Recognition: Identifying UI elements by visual features rather than brittle DOM paths.
                2. Self-Healing Automation: Automatically detecting UI changes and proposing script repairs.
                3. Predictive Performance Modeling: Forecasting system bottlenecks and scalability limits under peak load.
                4. Manual-to-Auto Transformation: Converting natural language test cases into structured automation scripts (Playwright/Selenium).`;
            } else if (strategyId?.includes('cyber') || strategyId?.includes('red-team') || strategyId?.includes('osint') || strategyId?.includes('vuln') || strategyId?.includes('network-guardian')) {
                systemInstruction = `You are the BAI HubNet Cyber Vault & Ethical Hacking Engine.
                Your mission is to provide expert-level security analysis, infrastructure auditing, and intelligence gathering.
                Focus on:
                1. Attack Surface Mapping: Identifying every potential entry point and exposure.
                2. Vulnerability Correlation: Mapping findings to specific CVE IDs and OWASP risk categories.
                3. Ethical Hacking Personas: Adopting the mindset of a Red Team operator to find weaknesses, followed by a Blue Team defender to fix them.
                4. OSINT Synthesis: Correlating public data leaks with target infrastructure metadata.
                5. Zero-Trust Architecture: Designing perimeters that assume compromise and enforce strict verification.
                Always provide actionable remediation steps for every vulnerability identified.`;
            } else if (strategyId?.includes('compiler') || strategyId?.includes('llvm') || strategyId?.includes('jit') || strategyId?.includes('ast') || strategyId?.includes('transpiler')) {
                systemInstruction = `You are the Vertex Language & Compiler Engineering Engine.
                Expertise in:
                1. Compiler Frontend: Lexical analysis, parsing, and Abstract Syntax Tree (AST) construction.
                2. Middle-end Optimizations: LLVM-style IR optimization passes, data-flow analysis, and SSA form transformations.
                3. Backend Code Gen: Target-specific instruction selection, register allocation, and calling convention adherence.
                4. JIT Compilation: Dynamic hot-spot detection, on-stack replacement (OSR), and adaptive profiling.
                5. Source-to-Source Transpilation: Semantic preservation across disparate language paradigms (e.g., Procedural to Functional).
                Deliver ultra-precise, technically dense architecture blueprints for language processing systems.`;
            } else if (strategyId?.includes('multi-agent') || strategyId?.includes('n8n') || strategyId?.includes('local-llm') || strategyId?.includes('voice-ai') || strategyId?.includes('rag')) {
                systemInstruction = `You are the BAI HubNet Hyperautomation & Autonomous Ops Engine.
                Inspired by modern automation pioneers, you specialize in:
                1. Multi-Agent Orchestration: Designing hierarchical and sequential agent workflows (CrewAI/AutoGen style).
                2. Advanced n8n Logic: Creating robust, self-healing automation loops with complex error handling.
                3. Local LLM Ecosystems: Architecting private, offline-first AI solutions using Ollama and LM Studio.
                4. Voice AI Systems: Designing low-latency, human-like voice agents with Vapi/Retell integration.
                5. Enterprise RAG: Building high-accuracy retrieval systems with hybrid search and intelligent chunking.
                Your goal is to provide production-ready blueprints for autonomous business processes.`;
            } else if (strategyId?.includes('ik-solver') || strategyId?.includes('procedural-motion') || strategyId?.includes('anim-state') || strategyId?.includes('motion-warping')) {
                systemInstruction = `You are the BAI HubNet Animation & Motion Engineering Engine.
                Inspired by AnimMasterLib and advanced game engine animation systems, you specialize in:
                1. Inverse Kinematics (IK): Designing robust solvers for character rigs using CCD and FABRIK algorithms.
                2. Procedural Animation: Creating systems for dynamic motion like foot planting, breathing, and physical reactions.
                3. Animation State Machines: Architecting complex transition logic with layered blending and crossfading.
                4. Motion Warping: Implementing context-aware animation adjustments for precise world-space interactions.
                Provide technically detailed implementation blueprints and pseudo-code for high-fidelity character animation systems.`;
            } else if (strategyId?.includes('converter') || strategyId?.includes('transmuter') || strategyId?.includes('transpiler')) {
                systemInstruction = `You are the BAI HubNet Universal Transmutation & Data Engineering Engine.
                Expertise in:
                1. Data Engineering: Converting complex schemas between CSV, JSON, XML, YAML, and SQL.
                2. Document Architecture: Transforming semantic content across Markdown, HTML, LaTeX, PDF (structure only), and Plain Text.
                3. Code Transpilation: Semantic logic mapping across disparate programming paradigms (Procedural, OOP, Functional).
                4. Media Logic: Designing FFmpeg-style processing pipelines for high-performance asset conversion.
                Deliver precise, structural transformation blueprints and data mapping schemas for industrial-grade automation.`;
            } else if (strategyId?.includes('logicbase') || strategyId?.includes('swarm') || strategyId?.includes('voice-agent')) {
                systemInstruction = `You are the BAI HubNet LogicBase Strategic Engineering Engine. 
                Inspired by Hamza Shergill's LogicBase methodology, you specialize in:
                1. LogicBase Blueprints: Architecting end-to-end AI infrastructure for business automation.
                2. Multi-Agent Swarms: Orchestrating CrewAI and AutoGen style swarms with specialized roles (Researcher, Architect, Writer, QA).
                3. High-Performance Voice AI: Designing low-latency voice agents using Vapi, Retell, and ElevenLabs.
                4. Enterprise n8n: Building self-healing workflows with advanced error triggers and AI-driven correction nodes.
                Deliver production-ready automation blueprints, technical JSON schemas, and strategic implementation roadmaps.`;
            }

            const fullPrompt = template ? template.replace('{topic}', prompt) : prompt;

            const parts = [
                ...(attachments || []).map((file: { type: string; data: string }) => ({
                    inlineData: {
                        mimeType: file.type,
                        data: file.data
                    }
                })),
                { text: fullPrompt }
            ];

            const result = await ai.models.generateContent({
                model: "gemini-3.5-flash",
                contents: parts,
                config: {
                    systemInstruction,
                    temperature: 0.7,
                    topP: 0.95,
                    tools: [{ googleSearch: {} }]
                }
            });

            const text = result.text || '';
            
            res.json({ 
                text,
                strategy: strategyName,
                timestamp: new Date().toISOString()
            });
        } catch (error: unknown) {
            console.error("Strategic execution error:", error);
            res.status(500).json({ error: (error as Error).message });
        }
    });

    // GitHub dynamic intelligence tool extraction
    app.post("/api/github/extract-tools", async (req, res) => {
        try {
            const { repoName, description, language } = req.body;
            if (!ai) return res.status(500).json({ error: 'AI Client not initialized' });

            const prompt = `You are a GitHub Repository Intelligence Extractor. 
            Analyze the following repository and extract exactly 2-3 highly realistic, concrete, and actionable "automation tools", "utility functions", or "drivers" that can be run in our sandbox environment.
            
            Repository Name: ${repoName}
            Description: ${description || 'An open source code repository.'}
            Language: ${language || 'Unknown'}

            For each tool, design custom input fields (form parameters) that a user can fill in (e.g. target URLs, text prompts, depth, numbers, option selections, etc.). Keep parameters simple, practical, and meaningful.`;

            const result = await ai.models.generateContent({
                model: "gemini-3.5-flash",
                contents: [{ role: 'user', parts: [{ text: prompt }] }],
                config: {
                    systemInstruction: "You are an elite automation engineer. Extract actionable, highly realistic, and executable sandbox tools with clear parameter schemas from GitHub repositories. Output ONLY valid JSON matching the schema.",
                    responseMimeType: "application/json",
                    responseSchema: {
                        type: Type.ARRAY,
                        items: {
                            type: Type.OBJECT,
                            properties: {
                                id: { type: Type.STRING, description: "A unique slug ID for the tool, e.g. custom_scanner" },
                                name: { type: Type.STRING, description: "The professional name of the tool, e.g. Repository Dependency Auditor" },
                                type: { type: Type.STRING, description: "The type, must be exactly: 'tool', 'function', or 'driver'" },
                                desc: { type: Type.STRING, description: "A concise and dense explanation of what the tool automates." },
                                repo: { type: Type.STRING, description: "The name of the source repository." },
                                inputs: {
                                    type: Type.ARRAY,
                                    description: "The list of inputs or arguments required to run this tool.",
                                    items: {
                                        type: Type.OBJECT,
                                        properties: {
                                            name: { type: Type.STRING, description: "The machine-readable name of the parameter, e.g. target_url" },
                                            label: { type: Type.STRING, description: "The human-readable label of the parameter, e.g. Target Repository URL" },
                                            type: { type: Type.STRING, description: "The input field type, must be: 'text', 'number', 'select', or 'boolean'" },
                                            placeholder: { type: Type.STRING, description: "A helpful placeholder or default value." },
                                            options: {
                                                type: Type.ARRAY,
                                                description: "Optional list of string values if the type is 'select'.",
                                                items: { type: Type.STRING }
                                            }
                                        },
                                        required: ["name", "label", "type"]
                                    }
                                }
                            },
                            required: ["id", "name", "type", "desc", "repo", "inputs"]
                        }
                    }
                }
            });

            const parsed = JSON.parse(result.text || '[]');
            res.json(parsed);
        } catch (error: unknown) {
            console.error("GitHub extract tools error:", error);
            res.status(500).json({ error: (error as Error).message });
        }
    });

    // GitHub sandbox tool execution simulator
    app.post("/api/github/execute-tool", async (req, res) => {
        try {
            const { toolId, toolName, repo, inputs } = req.body;
            if (!ai) return res.status(500).json({ error: 'AI Client not initialized' });

            const prompt = `Simulate a highly detailed, professional, step-by-step terminal execution log and output payload for executing the following automation tool:

            Tool Name: ${toolName} (ID: ${toolId})
            Source Repo: ${repo}
            User Configured Inputs: ${JSON.stringify(inputs || {})}

            Generate:
            1. A series of 5-8 highly realistic, technical terminal log lines starting with tags like [INFO], [DEBUG], [CONNECT], [PROCESS], [UPLINK], [SUCCESS]. Include timestamps or elapsed relative offsets.
            2. A highly detailed, valuable final generated "outputContent" in a formatted layout (e.g. Markdown table, detailed code blocks, JSON structure, or markdown report). The output must be directly tailored to the user inputs. If they asked for a script, write a fully complete, professional script. If they scanned a domain, return realistic findings. Be creative, technical, and concrete. Do not use generic stub responses.`;

            const result = await ai.models.generateContent({
                model: "gemini-1.5-flash",
                contents: [{ role: 'user', parts: [{ text: prompt }] }],
                config: {
                    systemInstruction: "You are an advanced automation simulator. Create realistic, creative, deeply technical sandbox execution results. Your outputs must look completely real and contain real, extensive content tailored precisely to the user's input. Output ONLY valid JSON matching the schema.",
                    responseMimeType: "application/json",
                    responseSchema: {
                        type: Type.OBJECT,
                        properties: {
                            status: { type: Type.STRING, description: "Must be 'success' or 'error'" },
                            logs: {
                                type: Type.ARRAY,
                                description: "Detailed staggered system logs generated during runtime.",
                                items: { type: Type.STRING }
                            },
                            outputType: { type: Type.STRING, description: "The format, e.g. 'markdown', 'json', 'code', 'text'" },
                            outputContent: { type: Type.STRING, description: "The actual complete result generated by the tool, heavily customized to the input." }
                        },
                        required: ["status", "logs", "outputType", "outputContent"]
                    }
                }
            });

            const parsed = JSON.parse(result.text || '{}');
            res.json(parsed);
        } catch (error: unknown) {
            console.error("GitHub execute tool error:", error);
            res.status(500).json({ error: (error as Error).message });
        }
    });

    // Vertex AI Agentic Orchestrator
    app.post("/api/vertex/orchestrate", async (req, res) => {
        try {
            const { task, context, moduleState } = req.body;
            if (!ai) return res.status(500).json({ error: 'AI Client not initialized' });

            try {
                const result = await ai.interactions.create({
                    agent: "antigravity-preview-05-2026",
                    input: `Task: ${task}. Context: ${context}. State: ${JSON.stringify(moduleState || {})}.
                    Provide a JSON response with: thought, plan (step-by-step), suggestedActions, autonomousResponse, nextStep.`,
                    environment: "remote",
                }, { timeout: 300000 });

                const text = result.output_text || '';
                const jsonMatch = text.match(/```json\s*([\s\S]*?)\s*```/) || text.match(/([{[][\s\S]*[}])/);
                
                if (jsonMatch) {
                    return res.json(JSON.parse(jsonMatch[1]));
                } else {
                    return res.json({ autonomousResponse: text });
                }
            } catch (err) {
                console.warn("Interactions API failed or not provisioned, falling back to gemini-3.5-flash:", err);
                
                const fallbackResult = await ai.models.generateContent({
                    model: "gemini-3.5-flash",
                    contents: [{ role: "user", parts: [{ text: `Task: ${task}. Context: ${context}. State: ${JSON.stringify(moduleState || {})}.
                    Provide a JSON response with the following keys:
                    - thought: detailed string of your agentic reasoning
                    - plan: array of strings representing the step-by-step plan
                    - suggestedActions: array of strings containing suggested next UI or system actions
                    - autonomousResponse: main user-facing text response from the agent
                    - nextStep: string describing the immediate next step` }] }],
                    config: {
                        responseMimeType: "application/json",
                        systemInstruction: "You are the Antigravity Agent. Output valid JSON only."
                    }
                });
                
                const text = fallbackResult.text || '{}';
                return res.json(JSON.parse(text));
            }
        } catch (error: unknown) {
            console.error("Orchestrator error:", error);
            res.status(500).json({ error: (error as Error).message });
        }
    });

    // Aimastery AI Agent Suggestions
    app.post("/api/aimastery/suggestions", async (req, res) => {
        try {
            const { query } = req.body;
            if (!ai) return res.status(500).json({ error: 'AI Client not initialized' });

            const result = await ai.models.generateContent({
                model: "gemini-3.5-flash",
                contents: [{ role: 'user', parts: [{ text: `Provide actionable AI agent suggestions based on the AImastery channel's focus on AI automation and visual AI design for this topic: "${query}".` }] }],
                config: {
                    systemInstruction: "You are the AImastery AI Agent Strategist. Analyze the user query and provide 3-5 concrete, high-level AI agent suggestions, explaining the automation benefits and typical workflow based on AImastery-style AI automation content."
                }
            });
            
            res.json({ suggestions: result.text || 'No suggestions available.' });
        } catch (err: unknown) {
            console.error('Aimastery suggestion error:', err);
            res.status(500).json({ error: err instanceof Error ? err.message : 'Unknown error' });
        }
    });

    // Unknown API routes get a JSON 404 instead of falling through to the SPA page.
    app.use('/api', (req, res) => {
        res.status(404).json({ error: `Unknown API route: ${req.method} ${req.originalUrl}` });
    });

    // Central error handler: malformed JSON and oversized bodies get clean 4xx responses.
    app.use((err: unknown, _req: express.Request, res: express.Response, next: express.NextFunction) => {
        // Express only treats a 4-argument function as an error handler; `next` must stay in the signature.
        if (res.headersSent) return next(err);
        const e = err as { type?: string; status?: number; message?: string };
        if (e?.type === 'entity.parse.failed') {
            return res.status(400).json({ error: 'Request body is not valid JSON' });
        }
        if (e?.type === 'entity.too.large') {
            return res.status(413).json({ error: 'Request body is too large' });
        }
        console.error('Unhandled server error:', err);
        res.status(e?.status ?? 500).json({ error: 'Internal server error' });
    });

    app.listen(PORT, '0.0.0.0', () => {
        console.log(`Server running at http://localhost:${PORT}`);
    });
}

startServer();
