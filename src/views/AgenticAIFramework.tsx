import React from 'react';
import { Cpu, Bot, Settings, LayoutGrid, ShieldCheck } from 'lucide-react';

const FRAMEWORK_LAYERS = [
    {
        title: 'Key Technologies',
        description: 'The Intelligence Foundation (NLP, ML Paradigms, Transformers, CNNs, LSTMs)',
        icon: <Cpu className="text-blue-500" />,
        color: 'border-blue-500'
    },
    {
        title: 'Agent Capabilities',
        description: 'Foundation, Creation, Task Planning, Execution',
        icon: <Bot className="text-purple-500" />,
        color: 'border-purple-500'
    },
    {
        title: 'Agent Management',
        description: 'Control Autonomy (Human-in-the-Loop, Guardrails, Observability)',
        icon: <Settings className="text-amber-500" />,
        color: 'border-amber-500'
    },
    {
        title: 'Outputs & Interfaces',
        description: 'Where AI Meets Real World (Speech, Dashboards, APIs, Integrations)',
        icon: <LayoutGrid className="text-emerald-500" />,
        color: 'border-emerald-500'
    },
    {
        title: 'Governance & Future',
        description: 'Trust Layer (Responsible AI, Safety Standards, Compliance)',
        icon: <ShieldCheck className="text-rose-500" />,
        color: 'border-rose-500'
    }
];

const AgenticAIFramework: React.FC = () => {
    return (
        <div className="p-8 space-y-8 bg-slate-50 min-h-screen">
            <header className="space-y-2">
                <h1 className="text-3xl font-black text-slate-950 tracking-tighter">Agentic AI: A Complete Framework</h1>
                <p className="text-slate-600 font-medium">Strategic 5-layer framework for building autonomous AI agents for enterprise.</p>
            </header>

            <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {FRAMEWORK_LAYERS.map((layer, i) => (
                    <div key={i} className={`bg-white p-6 rounded-3xl border-l-4 ${layer.color} shadow-sm flex flex-col gap-4`}>
                        <div className="p-3 bg-slate-100 rounded-2xl w-fit">
                            {layer.icon}
                        </div>
                        <div>
                            <h3 className="font-black text-slate-950 text-lg">{layer.title}</h3>
                            <p className="text-sm text-slate-600 mt-1">{layer.description}</p>
                        </div>
                    </div>
                ))}
            </section>
        </div>
    );
};

export default AgenticAIFramework;
