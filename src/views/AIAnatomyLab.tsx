import React, { useState } from 'react';
import { Brain, BookOpen, Hand, Network, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const anatomyData = [
    {
        id: 'llm',
        title: 'LLM',
        role: 'The Brain',
        desc: 'Reasons through problems. Generates language & logic. Core intelligence engine.',
        icon: <Brain size={24} />,
        color: 'bg-rose-500'
    },
    {
        id: 'rag',
        title: 'RAG',
        role: 'Brain + Books',
        desc: 'Gives the brain access to real-world knowledge. Pulls from docs & databases. Eliminates hallucinations.',
        icon: <BookOpen size={24} />,
        color: 'bg-orange-600'
    },
    {
        id: 'agent',
        title: 'AI Agent',
        role: 'Brain + Hands',
        desc: 'Doesn\'t just think — it ACTS. Uses tools & memory. Executes real-world tasks.',
        icon: <Hand size={24} />,
        color: 'bg-emerald-600'
    },
    {
        id: 'mcp',
        title: 'MCP',
        role: 'Nervous System',
        desc: 'Connects every component. Foundation layer for agents. Makes it all work as one.',
        icon: <Network size={24} />,
        color: 'bg-amber-600'
    }
];

const AIAnatomyLab: React.FC = () => {
    const [selected, setSelected] = useState(anatomyData[0]);

    return (
        <div className="p-10 bg-slate-950 min-h-screen text-slate-100">
            <header className="mb-12 text-center">
                <h1 className="text-5xl font-black uppercase tracking-tighter mb-4 text-white">AI Systems: A Human Analogy</h1>
                <p className="text-slate-400 text-lg">Still confused? This is the clearest breakdown you&apos;ll find.</p>
            </header>

            <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
                <div className="space-y-6">
                    {anatomyData.map((item) => (
                        <motion.button
                            key={item.id}
                            onClick={() => setSelected(item)}
                            className={`w-full p-6 rounded-3xl border text-left transition-all ${
                                selected.id === item.id 
                                ? `${item.color} border-white shadow-2xl` 
                                : 'bg-slate-900 border-slate-800 hover:border-slate-700'
                            }`}
                        >
                            <div className="flex items-center gap-4 mb-2">
                                <div className={`p-3 rounded-2xl ${selected.id === item.id ? 'bg-white/20' : item.color}`}>
                                    {item.icon}
                                </div>
                                <div>
                                    <h2 className="text-2xl font-black">{item.title}</h2>
                                    <p className="text-sm font-bold opacity-80">{item.role}</p>
                                </div>
                            </div>
                        </motion.button>
                    ))}
                </div>

                <div className="bg-slate-900 rounded-3xl p-10 border border-slate-800 flex flex-col justify-center">
                    <AnimatePresence mode="wait">
                        <motion.div 
                            key={selected.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            className="space-y-6"
                        >
                            <div className={`w-20 h-20 rounded-3xl ${selected.color} flex items-center justify-center mb-6`}>
                                {selected.icon}
                            </div>
                            <h2 className="text-4xl font-black">{selected.title}</h2>
                            <p className="text-xl font-medium text-slate-300">{selected.role}</p>
                            <p className="text-slate-400 text-lg leading-relaxed">{selected.desc}</p>
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>

            <div className="mt-16 bg-slate-900 rounded-full p-6 text-center border border-slate-800 max-w-4xl mx-auto">
                <p className="text-2xl font-black tracking-tight text-white">
                    <span className="text-rose-400">LLM thinks</span> • <span className="text-orange-400">RAG knows</span> • <span className="text-emerald-400">Agent acts</span> • <span className="text-amber-400">MCP connects</span>
                </p>
            </div>
        </div>
    );
};

export default AIAnatomyLab;
