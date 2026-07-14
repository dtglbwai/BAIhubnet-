import React from 'react';
import { Bot, Zap, Brain, Terminal, Layers, Code } from 'lucide-react';

const WixelAILab: React.FC = () => {
    const tools = [
        { name: 'Agentic Workflow', desc: 'Auto-orchestration of tasks', icon: <Zap size={24} />, color: 'text-amber-500' },
        { name: 'Local LLM Stack', desc: 'Privacy-first inference', icon: <Brain size={24} />, color: 'text-indigo-500' },
        { name: 'Data Pipeline', desc: 'Automated data ingestion', icon: <Layers size={24} />, color: 'text-emerald-500' },
        { name: 'Scripting Hub', desc: 'Custom automation scripts', icon: <Terminal size={24} />, color: 'text-rose-500' },
        { name: 'API Integrator', desc: 'Bridge cloud services', icon: <Code size={24} />, color: 'text-cyan-500' },
        { name: 'Agent Intelligence', desc: 'Advanced prompt engineering', icon: <Bot size={24} />, color: 'text-blue-500' },
    ];

    return (
        <div className="p-8 space-y-8 bg-slate-50 min-h-screen">
            <header className="space-y-2">
                <h1 className="text-3xl font-black text-slate-950 tracking-tighter">WIXEL AI LAB</h1>
                <p className="text-slate-600 font-medium">Automation, Agents, and Efficiency Protocols.</p>
            </header>

            <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {tools.map((tool) => (
                    <div key={tool.name} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex gap-4 items-start hover:border-indigo-200 transition">
                        <div className={`p-3 bg-slate-50 rounded-2xl ${tool.color}`}>
                            {tool.icon}
                        </div>
                        <div>
                            <h3 className="font-black text-slate-950">{tool.name}</h3>
                            <p className="text-sm text-slate-600 mt-1">{tool.desc}</p>
                        </div>
                    </div>
                ))}
            </section>
        </div>
    );
};

export default WixelAILab;
