import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
    Sparkles, Layers, Zap, ArrowRight, Shapes, Search as SearchIcon
} from 'lucide-react';
import { Brain } from 'lucide-react';

interface Feature {
    id: string;
    name: string;
    desc: string;
    icon: React.ReactNode;
    color: string;
    capabilities: string[];
}

const GeminiHub: React.FC = () => {
    const [selectedFeature, setSelectedFeature] = useState<string>('multimodal');

    const features: Feature[] = [
        {
            id: 'multimodal',
            name: 'Multimodal Frontier',
            desc: 'Natively processes text, images, video, and audio in a single context window.',
            icon: <Shapes className="text-blue-500" />,
            color: 'bg-blue-50 border-blue-200',
            capabilities: ['2M Token Context', 'Video Reasoning', 'Audio Analysis', 'Visual Grounding']
        },
        {
            id: 'flash',
            name: 'Flash Performance',
            desc: 'Ultra-low latency models for high-speed, real-time application responses.',
            icon: <Zap className="text-emerald-500" />,
            color: 'bg-emerald-50 border-emerald-200',
            capabilities: ['Sub-second Response', 'High Throughput', 'Cost Efficiency', 'Real-time Agents']
        },
        {
            id: 'logic',
            name: 'Deep Reasoning',
            desc: 'Advanced logic engines for complex problem solving and mathematical proofing.',
            icon: <Brain className="text-purple-500" />,
            color: 'bg-purple-50 border-purple-200',
            capabilities: ['Complex Math', 'Coding Logic', 'Logical Fallacy Detection', 'Plan Synthesis']
        },
        {
            id: 'grounding',
            name: 'Google Search Grounding',
            desc: 'Live access to the latest information via real-time Google Search integration.',
            icon: <SearchIcon className="text-sky-500" />,
            color: 'bg-sky-50 border-sky-200',
            capabilities: ['Live Web Data', 'Citation Verification', 'Fact Checking', 'Real-time News']
        }
    ];

    return (
        <div className="space-y-8 animate-in fade-in duration-700 max-w-7xl mx-auto pb-16">
            {/* Header */}
            <div className="bg-slate-900 text-white rounded-3xl p-8 shadow-2xl border border-slate-800 relative overflow-hidden">
                <div className="absolute right-0 top-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
                
                <div className="relative z-10">
                    <div className="flex items-center space-x-3 mb-4">
                        <span className="bg-blue-500/20 text-blue-400 border border-blue-500/30 font-mono text-[11px] font-black uppercase tracking-widest px-3 py-1 rounded-full flex items-center gap-1.5">
                            <Sparkles size={12} /> Gemini Intelligence
                        </span>
                    </div>
                    <h1 className="text-4xl md:text-6xl font-black tracking-tighter uppercase mb-4">
                        The <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-sky-300 to-indigo-400">Multimodal Era</span>
                    </h1>
                    <p className="text-slate-300 text-lg max-w-2xl leading-relaxed">
                        Gemini is Google's most capable and general model, built from the ground up to be natively multimodal and highly scalable across different tiers and hardware.
                    </p>
                </div>
            </div>

            {/* Feature Selection Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {features.map((f) => (
                    <button
                        key={f.id}
                        onClick={() => setSelectedFeature(f.id)}
                        className={`p-6 rounded-3xl border transition-all text-left group ${
                            selectedFeature === f.id 
                            ? 'bg-white border-blue-500 shadow-xl shadow-blue-500/10 scale-[1.02]' 
                            : 'bg-white border-slate-100 hover:border-blue-200 hover:shadow-lg shadow-sm'
                        }`}
                    >
                        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110 ${f.color}`}>
                            {f.icon}
                        </div>
                        <h3 className="text-sm font-black uppercase tracking-tight text-slate-900 mb-2">{f.name}</h3>
                        <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">{f.desc}</p>
                    </button>
                ))}
            </div>

            {/* Active Feature Detail View */}
            <AnimatePresence mode="wait">
                <motion.div
                    key={selectedFeature}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="bg-white border border-slate-200 rounded-[3rem] p-10 shadow-sm overflow-hidden relative"
                >
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div className="space-y-6">
                            <div>
                                <span className="text-[10px] font-black uppercase tracking-widest text-blue-500 mb-2 block">Core Capability</span>
                                <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tighter">
                                    {features.find(f => f.id === selectedFeature)?.name}
                                </h2>
                            </div>
                            <p className="text-slate-600 leading-relaxed text-lg">
                                {features.find(f => f.id === selectedFeature)?.desc}
                            </p>
                            <div className="grid grid-cols-2 gap-4">
                                {features.find(f => f.id === selectedFeature)?.capabilities.map(cap => (
                                    <div key={cap} className="flex items-center space-x-3 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                                        <div className="w-2 h-2 bg-blue-500 rounded-full" />
                                        <span className="text-xs font-black uppercase tracking-wider text-slate-700">{cap}</span>
                                    </div>
                                ))}
                            </div>
                            <button className="bg-slate-900 text-white px-8 py-4 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-black transition-all flex items-center space-x-2">
                                <span>Deploy Engine</span>
                                <ArrowRight size={16} />
                            </button>
                        </div>

                        <div className="relative">
                            <div className="aspect-square bg-slate-950 rounded-[2.5rem] overflow-hidden border border-slate-800 shadow-2xl p-8 flex flex-col justify-center items-center text-center space-y-6">
                                <div className="w-24 h-24 bg-blue-500/20 rounded-full flex items-center justify-center animate-pulse">
                                    <Sparkles size={48} className="text-blue-400" />
                                </div>
                                <div className="space-y-2">
                                    <p className="text-blue-400 font-mono text-[10px] font-bold uppercase tracking-widest">Neural Simulation Active</p>
                                    <div className="flex items-center space-x-1 justify-center">
                                        {[1, 2, 3, 4, 5].map(i => (
                                            <div key={i} className={`w-1 h-8 bg-blue-500/50 rounded-full animate-bounce`} style={{ animationDelay: `${i * 0.1}s` }} />
                                        ))}
                                    </div>
                                </div>
                                <p className="text-slate-500 text-xs font-medium max-w-[200px]">
                                    Simulating deep multimodal inference on Gemini {selectedFeature === 'flash' ? '2.0 Flash' : '2.0 Pro'} architecture.
                                </p>
                            </div>
                            {/* Decorative Elements */}
                            <div className="absolute -top-4 -right-4 w-24 h-24 bg-blue-500/10 rounded-full blur-2xl" />
                            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl" />
                        </div>
                    </div>
                </motion.div>
            </AnimatePresence>

            {/* Tier Comparison Table */}
            <div className="bg-slate-50 border border-slate-200 rounded-[2.5rem] p-8">
                <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight mb-6 flex items-center gap-2">
                    <Layers size={20} className="text-blue-600" />
                    Tier Hierarchy Overview
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {[
                        { tier: 'Ultra', focus: 'Highly Complex Tasks', desc: 'Our most capable model for highly complex tasks, including reasoning, coding, and logical planning.' },
                        { tier: 'Pro', focus: 'Broad Scaling', desc: 'Our best model for scaling across a wide range of tasks, optimized for efficiency and versatility.' },
                        { tier: 'Flash', focus: 'Low Latency', desc: 'Lightweight model designed for speed and efficiency, perfect for high-volume use cases.' }
                    ].map(tier => (
                        <div key={tier.tier} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                            <div className="flex items-center justify-between mb-3">
                                <h4 className="text-lg font-black text-slate-900">{tier.tier}</h4>
                                <span className="text-[10px] font-black uppercase text-blue-600 bg-blue-50 px-2 py-1 rounded-md">{tier.focus}</span>
                            </div>
                            <p className="text-xs text-slate-500 leading-relaxed">{tier.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default GeminiHub;
