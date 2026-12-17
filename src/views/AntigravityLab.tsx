import React, { useState } from 'react';
import { Bot, Send, Loader2, AlertTriangle, KeyRound } from 'lucide-react';

// Google Antigravity agent (SDK: pip package `google-antigravity`).
// The browser calls POST /api/antigravity/run; the server runs the Python SDK in
// antigravity-service/. Agent tools are off, so the agent only answers text prompts.

const MAX_PROMPT = 8000;
const MAX_SYSTEM = 2000;

export default function AntigravityLab() {
    const [prompt, setPrompt] = useState('');
    const [system, setSystem] = useState('You are a concise, accurate assistant.');
    const [result, setResult] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const run = async () => {
        setLoading(true);
        setError('');
        setResult('');
        try {
            const res = await fetch('/api/antigravity/run', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ prompt, system_instructions: system }),
            });
            const data = await res.json().catch(() => ({}));
            if (!res.ok) throw new Error(data.error || `Request failed (${res.status})`);
            setResult(data.text || '');
        } catch (e) {
            setError(e instanceof Error ? e.message : 'Request failed');
        } finally {
            setLoading(false);
        }
    };

    const tooLong = prompt.length > MAX_PROMPT || system.length > MAX_SYSTEM;
    const canRun = !loading && prompt.trim().length > 0 && !tooLong;

    return (
        <div className="min-h-screen bg-slate-50 p-4 md:p-8 animate-in fade-in duration-700">
            <div className="max-w-4xl mx-auto space-y-6">
                <header>
                    <h1 className="text-4xl font-black text-slate-900 tracking-tighter flex items-center gap-3">
                        <Bot size={32} className="text-violet-600" /> Antigravity Agent
                    </h1>
                    <p className="text-slate-500 mt-2">
                        Runs one agent turn with Google’s Antigravity SDK. Each run starts a new agent and keeps no memory between runs.
                    </p>
                </header>

                <section className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 space-y-4">
                    <label className="block">
                        <span className="text-sm font-semibold text-slate-600">System instructions</span>
                        <textarea
                            value={system}
                            onChange={(e) => setSystem(e.target.value)}
                            rows={2}
                            className="mt-1 w-full rounded-xl border border-slate-200 p-3 text-sm focus:outline-none focus:ring-2 focus:ring-violet-300"
                        />
                    </label>
                    <label className="block">
                        <span className="text-sm font-semibold text-slate-600">Prompt</span>
                        <textarea
                            value={prompt}
                            onChange={(e) => setPrompt(e.target.value)}
                            rows={5}
                            placeholder="Ask the agent something specific"
                            className="mt-1 w-full rounded-xl border border-slate-200 p-3 text-sm focus:outline-none focus:ring-2 focus:ring-violet-300"
                        />
                    </label>
                    <div className="flex items-center justify-between gap-4 flex-wrap">
                        <span className={`text-xs ${tooLong ? 'text-amber-600' : 'text-slate-400'}`}>
                            {prompt.length}/{MAX_PROMPT} prompt · {system.length}/{MAX_SYSTEM} system
                        </span>
                        <button
                            onClick={run}
                            disabled={!canRun}
                            className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-2.5 font-bold text-white disabled:opacity-40"
                        >
                            {loading ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
                            {loading ? 'Running…' : 'Run agent'}
                        </button>
                    </div>
                </section>

                {error && (
                    <div role="alert" className="bg-white rounded-2xl border border-amber-200 p-5 flex gap-3">
                        <AlertTriangle size={20} className="text-amber-600 shrink-0" />
                        <div className="text-sm text-slate-700 whitespace-pre-wrap">{error}</div>
                    </div>
                )}

                {result && (
                    <section className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
                        <h2 className="text-sm font-semibold text-slate-600 mb-3">Response</h2>
                        <div className="text-sm text-slate-800 whitespace-pre-wrap leading-relaxed">{result}</div>
                    </section>
                )}

                <section className="bg-slate-900 text-slate-200 rounded-2xl p-6 text-sm space-y-2">
                    <div className="flex items-center gap-2 font-bold text-white"><KeyRound size={16} /> Server setup</div>
                    <p>Python 3.10 to 3.13 is needed. Then run:</p>
                    <pre className="bg-black/40 rounded-lg p-3 overflow-x-auto text-xs">{`python3 -m venv antigravity-service/.venv
antigravity-service/.venv/bin/pip install -r antigravity-service/requirements.txt
export ANTIGRAVITY_PYTHON="$PWD/antigravity-service/.venv/bin/python"`}</pre>
                    <p className="text-slate-400">The server also needs GEMINI_API_KEY. Runs use Gemini API quota. Tools are disabled, so the agent cannot run commands.</p>
                </section>
            </div>
        </div>
    );
}
