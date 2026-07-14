import React from 'react';
import { 
    MessageSquare, 
    Database, 
    Cpu, 
    Network, 
    ShieldCheck, 
    Scale, 
    Eye, 
    CheckCircle, 
    Users 
} from 'lucide-react';

const LAYERS = [
    { 
        id: 'llm', 
        title: 'LLM', 
        subtitle: 'Language', 
        icon: <MessageSquare className="text-purple-500" size={32}/>,
        description: 'Understands and generates human-like text.',
        color: 'bg-purple-50 border-purple-100'
    },
    { 
        id: 'rag', 
        title: 'RAG', 
        subtitle: 'Grounding', 
        icon: <Database className="text-emerald-500" size={32}/>,
        description: 'Retrieves and grounds responses in external, trusted data.',
        color: 'bg-emerald-50 border-emerald-100'
    },
    { 
        id: 'agent', 
        title: 'AI Agent', 
        subtitle: 'Execution', 
        icon: <Cpu className="text-blue-500" size={32}/>,
        description: 'Uses tools, memory and planning to take action and get work done.',
        color: 'bg-blue-50 border-blue-100'
    },
    { 
        id: 'agentic', 
        title: 'Agentic AI', 
        subtitle: 'Orchestration', 
        icon: <Network className="text-amber-500" size={32}/>,
        description: 'Coordinates multiple agents and systems autonomously toward goals.',
        color: 'bg-amber-50 border-amber-100'
    },
];

const FOUNDATION = [
    { name: 'Security & Access Control', icon: <ShieldCheck size={20} /> },
    { name: 'Governance & Compliance', icon: <Scale size={20} /> },
    { name: 'Observability & Monitoring', icon: <Eye size={20} /> },
    { name: 'Evaluation & Testing', icon: <CheckCircle size={20} /> },
    { name: 'Human Oversight & Trust', icon: <Users size={20} /> },
];

const IntelligenceLayersDashboard: React.FC = () => {
    return (
        <div className="p-8 space-y-8 bg-slate-50 min-h-screen">
            <header className="space-y-2">
                <h1 className="text-3xl font-black text-slate-950 tracking-tighter">AI INTELLIGENCE LAYERS</h1>
                <p className="text-slate-600 font-medium">Visualizing the layers of intelligence in modern AI systems.</p>
            </header>

            <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {LAYERS.map((layer) => (
                    <div key={layer.id} className={`p-6 rounded-3xl border ${layer.color} shadow-sm space-y-4`}>
                        {layer.icon}
                        <div>
                            <h3 className="text-2xl font-black text-slate-950">{layer.title}</h3>
                            <p className="font-bold text-slate-500">{layer.subtitle}</p>
                        </div>
                        <p className="text-sm text-slate-700">{layer.description}</p>
                    </div>
                ))}
            </section>

            <section className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm space-y-6">
                <h3 className="text-xl font-black text-slate-950">Intelligent Systems Foundation</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                    {FOUNDATION.map((item, i) => (
                        <div key={i} className="flex items-center gap-3 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                            <div className="text-slate-400">{item.icon}</div>
                            <span className="text-sm font-bold text-slate-700">{item.name}</span>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default IntelligenceLayersDashboard;
