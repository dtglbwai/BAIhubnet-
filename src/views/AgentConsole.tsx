import React, { useState } from 'react';

interface AgentResult {
    thought?: string;
    plan?: string[];
    autonomousResponse?: string;
}
import { Brain, Zap, Send } from 'lucide-react';

const AgentConsole: React.FC = () => {
    const [task, setTask] = useState('');
    const [result, setResult] = useState<AgentResult | null>(null);
    const [loading, setLoading] = useState(false);

    const handleExecute = async () => {
        setLoading(true);
        try {
            const response = await fetch('/api/vertex/orchestrate', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ task, context: 'Agentic_Console' }),
            });
            const data = await response.json();
            setResult(data);
        } catch (error) {
            console.error('Orchestration failed', error);
        }
        setLoading(false);
    };

    return (
        <div className="bg-slate-900 rounded-3xl p-8 border border-white/10 shadow-2xl space-y-8">
            <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-blue-500/20 rounded-2xl flex items-center justify-center text-blue-400">
                    <Brain size={32} />
                </div>
                <div>
                    <h2 className="text-3xl font-black text-white uppercase tracking-tighter">Vertex AI Agentic Workflow</h2>
                    <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">Autonomous Task Orchestrator</p>
                </div>
            </div>

            <div className="bg-slate-800 p-6 rounded-2xl border border-white/5 space-y-4">
                <textarea
                    value={task}
                    onChange={(e) => setTask(e.target.value)}
                    placeholder="Describe the task you want the agent to automate across the platform..."
                    className="w-full bg-slate-900 text-white p-4 rounded-xl border border-slate-700 focus:border-blue-500 outline-none h-32"
                />
                <button
                    onClick={handleExecute}
                    disabled={loading || !task}
                    className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 rounded-xl flex items-center justify-center space-x-2 transition"
                >
                    {loading ? <Zap className="animate-spin" /> : <Send size={20} />}
                    <span>{loading ? 'Orchestrating...' : 'Execute Workflow'}</span>
                </button>
            </div>

            {result && (
                <div className="space-y-6 animate-in fade-in zoom-in duration-500">
                    <div className="bg-slate-800 p-6 rounded-2xl border border-white/5">
                        <h3 className="text-xl font-bold text-white mb-4">Internal Reasoning</h3>
                        <p className="text-slate-300 font-mono text-sm bg-slate-950 p-4 rounded-lg">{result.thought}</p>
                    </div>
                    <div className="bg-slate-800 p-6 rounded-2xl border border-white/5">
                        <h3 className="text-xl font-bold text-white mb-4">Execution Plan</h3>
                        <ul className="space-y-2">
                            {result.plan && result.plan.map((step: string, i: number) => (
                                <li key={i} className="text-slate-300 flex items-center space-x-2">
                                    <span className="w-6 h-6 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center text-xs font-bold">{i + 1}</span>
                                    <span>{step}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                    {result.autonomousResponse && (
                        <div className="bg-emerald-950/20 p-6 rounded-2xl border border-emerald-500/20">
                            <h3 className="text-xl font-bold text-emerald-400 mb-4">Autonomous Solution</h3>
                            <div className="text-emerald-100 prose prose-invert prose-sm">
                                {result.autonomousResponse}
                            </div>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default AgentConsole;
