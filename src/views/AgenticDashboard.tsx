import React, { useState } from 'react';

interface AgentResponse {
    thought?: string;
    plan?: string[];
    autonomousResponse?: string;
}
import { Bot, Send, Zap, BookOpen, Clock } from 'lucide-react';
import { logInteraction } from '../lib/logService';

const AgenticDashboard: React.FC = () => {
    const [task, setTask] = useState('');
    const [response, setResponse] = useState<AgentResponse | null>(null);
    const [loading, setLoading] = useState(false);

    const recipes = [
        { name: 'Research Automation', desc: 'Auto-search, summarize, and format into report.' },
        { name: 'Content Marketing', desc: 'Generate blog post from trending topics.' },
        { name: 'Lead Qualification', desc: 'Analyze CRM leads and draft outreach.' }
    ];

    const handleExecute = async () => {
        setLoading(true);
        try {
            await logInteraction('anonymous-user', 'antigravity-preview-05-2026', task);
            const res = await fetch('/api/vertex/orchestrate', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ task, context: 'Agentic Dashboard' })
            });
            const data = await res.json();
            setResponse(data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-slate-900 rounded-3xl p-8 border border-white/10 shadow-2xl space-y-8">
            <h2 className="text-3xl font-black text-white uppercase tracking-tighter">BAI Agentic Orchestrator</h2>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 bg-slate-800 p-6 rounded-2xl border border-white/5 space-y-4">
                    <h3 className="text-xl font-bold text-white flex items-center gap-2"><Bot /> Command Console</h3>
                    <textarea 
                        value={task}
                        onChange={(e) => setTask(e.target.value)}
                        placeholder="Enter task to orchestrate..."
                        className="w-full h-32 bg-slate-950 text-white font-mono p-4 rounded-xl border border-slate-700 focus:border-pink-500 outline-none"
                    />
                    <button onClick={handleExecute} disabled={loading} className="flex items-center gap-2 bg-pink-600 hover:bg-pink-500 text-white font-bold py-2 px-4 rounded-xl transition">
                        {loading ? <Zap className="animate-spin" /> : <Send />}
                        Execute Workflow
                    </button>
                </div>

                <div className="bg-slate-800 p-6 rounded-2xl border border-white/5 space-y-4">
                    <h3 className="text-xl font-bold text-white flex items-center gap-2"><BookOpen /> Workflow Library</h3>
                    {recipes.map(recipe => (
                        <div key={recipe.name} className="bg-slate-900 p-4 rounded-xl border border-white/5 hover:border-pink-500/50 cursor-pointer transition">
                            <h4 className="font-bold text-white">{recipe.name}</h4>
                            <p className="text-sm text-slate-400">{recipe.desc}</p>
                        </div>
                    ))}
                </div>
            </div>

            {response && (
                <div className="bg-slate-950 p-6 rounded-2xl border border-slate-700 text-slate-300 space-y-4 animate-in fade-in slide-in-from-bottom-4">
                    <h3 className="text-xl font-bold text-white flex items-center gap-2"><Clock /> Execution Result</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <h4 className="font-bold text-pink-400">Reasoning</h4>
                            <p className="text-sm">{response.thought}</p>
                        </div>
                        <div className="space-y-2">
                            <h4 className="font-bold text-pink-400">Execution Plan</h4>
                            <pre className="font-mono text-xs bg-slate-900 p-3 rounded-lg overflow-x-auto">{JSON.stringify(response.plan, null, 2)}</pre>
                        </div>
                    </div>
                    <div className="pt-4 border-t border-slate-800">
                        <h4 className="font-bold text-pink-400 mb-2">Autonomous Solution</h4>
                        <p className="text-white bg-slate-900 p-4 rounded-xl">{response.autonomousResponse}</p>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AgenticDashboard;
