import React from 'react';
import { Brain, Database, Box, Share2, ShieldCheck, Scale, Eye, FileCheck } from 'lucide-react';

const LAYERS = [
    { title: '1. LLM (Language)', desc: 'Understands and generates human-like text.', icon: <Brain className="text-blue-500" />, color: 'bg-blue-50' },
    { title: '2. RAG (Grounding)', desc: 'Retrieves and grounds responses in external, trusted data.', icon: <Database className="text-emerald-500" />, color: 'bg-emerald-50' },
    { title: '3. AI Agent (Execution)', desc: 'Uses tools, memory and planning to take action and get work done.', icon: <Box className="text-purple-500" />, color: 'bg-purple-50' },
    { title: '4. Agentic AI (Orchestration)', desc: 'Coordinates multiple agents and systems autonomously toward goals.', icon: <Share2 className="text-rose-500" />, color: 'bg-rose-50' },
];

const FOUNDATION = [
    { title: 'Security & Access Control', icon: <ShieldCheck /> },
    { title: 'Governance & Compliance', icon: <Scale /> },
    { title: 'Observability & Monitoring', icon: <Eye /> },
    { title: 'Evaluation & Testing', icon: <FileCheck /> },
];

const LlmRagAgentComparison: React.FC = () => {
    return (
        <div className="p-8 space-y-8 bg-slate-50 min-h-screen">
            <header className="space-y-2">
                <h1 className="text-3xl font-black text-slate-950 tracking-tighter">LLM vs RAG vs AI Agent vs Agentic AI</h1>
                <p className="text-slate-600 font-medium">The layers of intelligence in AI systems.</p>
            </header>

            <section className="flex flex-col gap-4">
                {LAYERS.map((layer, i) => (
                    <div key={i} className={`${layer.color} p-6 rounded-3xl border border-slate-200 shadow-sm flex items-center gap-6`}>
                        <div className="p-4 bg-white rounded-2xl shadow-inner">{layer.icon}</div>
                        <div>
                            <h3 className="font-black text-slate-950 text-xl">{layer.title}</h3>
                            <p className="text-slate-700">{layer.desc}</p>
                        </div>
                    </div>
                ))}
            </section>

            <section className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
                <h2 className="font-black text-slate-950 mb-6">Intelligent Systems Foundation</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {FOUNDATION.map((item, i) => (
                        <div key={i} className="flex flex-col items-center gap-2 p-4 bg-slate-50 rounded-2xl text-center">
                            {item.icon}
                            <span className="text-xs font-semibold text-slate-600">{item.title}</span>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default LlmRagAgentComparison;
