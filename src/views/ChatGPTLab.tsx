import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
    Sparkles, Brain, Code2, 
    Terminal, ChevronRight, 
    Bot, Globe, Layers, ImageIcon
} from 'lucide-react';

interface ChatModule {
    id: string;
    title: string;
    description: string;
    icon: React.ReactNode;
    color: string;
    bg: string;
    capabilities: string[];
}

const ChatGPTLab: React.FC = () => {
    const [activeModule, setActiveModule] = useState('creative');

    const modules: ChatModule[] = [
        {
            id: 'creative',
            title: 'Creative Engine',
            description: 'Advanced storyboarding, scriptwriting, and high-fidelity content generation using the latest o1-preview models.',
            icon: <Sparkles size={20} />,
            color: 'text-emerald-500',
            bg: 'bg-emerald-50',
            capabilities: ['Dynamic Narrative Sync', 'Tone Modulation', 'Character Consistency']
        },
        {
            id: 'logic',
            title: 'Logical Architect',
            description: 'Deep reasoning, mathematical proofs, and complex problem-solving with extended thought-trace analysis.',
            icon: <Brain size={20} />,
            color: 'text-indigo-500',
            bg: 'bg-indigo-50',
            capabilities: ['Step-by-Step Chain', 'Error Verification', 'Data Interpolation']
        },
        {
            id: 'dev',
            title: 'Dev Pilot',
            description: 'Real-time code generation, debugging assistance, and architecture planning across 40+ languages.',
            icon: <Code2 size={20} />,
            color: 'text-blue-500',
            bg: 'bg-blue-50',
            capabilities: ['Pattern Detection', 'Refactor Logic', 'Security Audit']
        },
        {
            id: 'vision',
            title: 'Vision Lab',
            description: 'Multimodal image interpretation, OCR, and spatial reasoning for visual-to-data conversion.',
            icon: <ImageIcon size={20} />,
            color: 'text-rose-500',
            bg: 'bg-rose-50',
            capabilities: ['Context Identification', 'Layout Parsing', 'Object Persistence']
        }
    ];

    const currentModule = modules.find(m => m.id === activeModule) || modules[0];

    return (
        <div className="min-h-screen bg-[#fafafa] p-4 md:p-8 animate-in fade-in duration-1000">
            <div className="max-w-7xl mx-auto space-y-10">
                {/* Header Section */}
                <div className="bg-[#0f172a] rounded-[3.5rem] p-12 text-white relative overflow-hidden shadow-2xl">
                    <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-emerald-500/10 rounded-full blur-[120px] translate-x-1/3 -translate-y-1/3 pointer-events-none" />
                    
                    <div className="relative z-10 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-12">
                        <div className="space-y-6 max-w-2xl">
                            <div className="flex items-center space-x-3">
                                <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center border border-white/10">
                                    <Bot size={24} strokeWidth={2.5} className="text-emerald-400" />
                                </div>
                                <div>
                                    <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-emerald-500">Neural Interface</h2>
                                    <span className="text-sm font-black tracking-widest text-slate-500">OPENAI CORE HUB</span>
                                </div>
                            </div>
                            <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-[0.9] uppercase italic">
                                Reasoning <br />
                                <span className="text-emerald-400">Perfected</span>
                            </h1>
                            <p className="text-slate-400 text-xl font-medium max-w-lg leading-relaxed">
                                Access the world's most powerful reasoning models. Engineered for precision, logic, and boundless creativity.
                            </p>
                            <div className="flex flex-wrap gap-4 pt-4">
                                <button className="bg-emerald-600 hover:bg-emerald-500 text-white px-10 py-5 rounded-[2rem] font-black text-xs uppercase tracking-widest transition-all shadow-xl shadow-emerald-900/40">
                                    Start Session
                                </button>
                                <button className="bg-white/5 border border-white/10 text-white px-10 py-5 rounded-[2rem] font-black text-xs uppercase tracking-widest hover:bg-white/10 transition-all backdrop-blur-md">
                                    Model Specs
                                </button>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4 w-full lg:w-80">
                            {[
                                { label: 'Latency', value: '140ms', color: 'text-blue-400' },
                                { label: 'Reasoning', value: 'High', color: 'text-emerald-400' },
                                { label: 'Parameters', value: '1.8T+', color: 'text-purple-400' },
                                { label: 'Context', value: '128k', color: 'text-rose-400' }
                            ].map((stat, i) => (
                                <div key={i} className="bg-white/5 border border-white/5 p-6 rounded-[2.5rem] flex flex-col items-center justify-center space-y-1 hover:bg-white/10 transition-all cursor-pointer">
                                    <span className="text-[9px] font-black uppercase tracking-widest text-slate-500">{stat.label}</span>
                                    <span className={`text-xl font-black tracking-tighter ${stat.color}`}>{stat.value}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Module Navigator */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                    <div className="lg:col-span-4 space-y-4">
                        <div className="px-6 pb-2">
                            <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400 italic">Module Selection</h3>
                        </div>
                        <div className="space-y-3">
                            {modules.map((m) => (
                                <button
                                    key={m.id}
                                    onClick={() => setActiveModule(m.id)}
                                    className={`w-full flex items-center p-6 rounded-[2.5rem] border transition-all text-left group ${
                                        activeModule === m.id 
                                        ? 'bg-white border-slate-200 shadow-2xl scale-[1.02]' 
                                        : 'bg-transparent border-transparent hover:bg-slate-100 hover:border-slate-200'
                                    }`}
                                >
                                    <div className={`w-16 h-16 rounded-[1.8rem] flex items-center justify-center transition-all ${
                                        activeModule === m.id ? `${m.color} bg-white shadow-xl ring-8 ring-slate-50` : 'bg-slate-100 text-slate-400'
                                    }`}>
                                        {m.icon}
                                    </div>
                                    <div className="ml-6 flex-1">
                                        <span className={`text-sm font-black uppercase tracking-tight block ${activeModule === m.id ? 'text-slate-900' : 'text-slate-500'}`}>
                                            {m.title}
                                        </span>
                                        <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-1 block">o1-preview-engine</span>
                                    </div>
                                    <ChevronRight size={20} className={`transition-all ${activeModule === m.id ? 'text-emerald-500 translate-x-1' : 'opacity-0'}`} />
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="lg:col-span-8">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeModule}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="bg-white rounded-[4rem] border border-slate-200 p-12 h-full shadow-sm relative overflow-hidden flex flex-col"
                            >
                                <div className="absolute top-0 right-0 p-10 opacity-5 pointer-events-none">
                                    {React.cloneElement(currentModule.icon as React.ReactElement, { size: 200 })}
                                </div>

                                <div className="space-y-8 relative z-10 flex-1">
                                    <div className="space-y-4">
                                        <div className={`w-14 h-14 rounded-2xl ${currentModule.bg} ${currentModule.color} flex items-center justify-center`}>
                                            {currentModule.icon}
                                        </div>
                                        <h2 className="text-4xl md:text-5xl font-black text-slate-900 uppercase tracking-tighter italic leading-none">
                                            {currentModule.title}
                                        </h2>
                                        <p className="text-slate-500 text-xl font-medium leading-relaxed max-w-xl">
                                            {currentModule.description}
                                        </p>
                                    </div>

                                    <div className="space-y-4">
                                        <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">Core Capabilities</h4>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            {currentModule.capabilities.map((cap, i) => (
                                                <div key={i} className="flex items-center space-x-3 bg-slate-50 p-5 rounded-2xl border border-slate-100 group hover:border-emerald-200 transition-all">
                                                    <div className={`w-2 h-2 rounded-full ${currentModule.color.replace('text-', 'bg-')}`} />
                                                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-600">{cap}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                <div className="pt-10 flex flex-col md:flex-row gap-4 relative z-10">
                                    <button className={`flex-1 py-6 rounded-[2rem] font-black text-xs uppercase tracking-[0.2em] text-white shadow-2xl transition-all hover:scale-[1.02] ${currentModule.color.replace('text-', 'bg-')}`}>
                                        Launch Environment
                                    </button>
                                    <button className="px-10 py-6 rounded-[2rem] font-black text-xs uppercase tracking-[0.2em] text-slate-900 bg-slate-100 hover:bg-slate-200 transition-all">
                                        Documentation
                                    </button>
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </div>

                {/* Integration Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {[
                        { title: 'API Sync', desc: 'Enterprise-grade endpoints with sub-200ms response cycles.', icon: <Terminal size={24} /> },
                        { title: 'Global Mesh', desc: 'Decentralized inference nodes for zero-downtime execution.', icon: <Globe size={24} /> },
                        { title: 'Privacy First', desc: 'SOC2 Type II compliant data handling with zero-retention.', icon: <Layers size={24} /> }
                    ].map((item, i) => (
                        <div key={i} className="bg-white p-10 rounded-[3rem] border border-slate-200 hover:shadow-xl transition-all group">
                            <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400 group-hover:text-emerald-500 group-hover:bg-emerald-50 transition-all mb-6">
                                {item.icon}
                            </div>
                            <h4 className="text-xs font-black uppercase tracking-widest text-slate-900 mb-3">{item.title}</h4>
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-relaxed">{item.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ChatGPTLab;
