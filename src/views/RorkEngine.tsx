import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
    Network, Zap, Target, Cpu, 
    MessageSquare, Image as LucideImage, 
    Code, GitBranch, Share2, 
    ExternalLink, ChevronRight, Activity,
    Database, Shield, Globe, Sparkles
} from 'lucide-react';

interface RorkTool {
    id: string;
    name: string;
    desc: string;
    icon: React.ReactNode;
    color: string;
}

const RorkEngine: React.FC = () => {
    const [selectedTool, setSelectedTool] = useState<string | null>(null);
    const [prompt, setPrompt] = useState('');

    const tools: RorkTool[] = [
        { 
            id: 'omni', 
            name: 'Omni-Synthesizer', 
            desc: 'Multimodal text & logic generation neural engine.', 
            icon: <MessageSquare size={24} />, 
            color: 'from-blue-500 to-indigo-600' 
        },
        { 
            id: 'forge', 
            name: 'Asset Forge', 
            desc: 'High-fidelity visual media & texture synthesis.', 
            icon: <LucideImage size={24} />, 
            color: 'from-purple-500 to-pink-600' 
        },
        { 
            id: 'lab', 
            name: 'Logic Lab', 
            desc: 'Advanced algorithmic & code architecture engine.', 
            icon: <Code size={24} />, 
            color: 'from-emerald-500 to-teal-600' 
        },
        { 
            id: 'orchestrator', 
            name: 'Agent Orchestrator', 
            desc: 'Multi-agent workflow & task automation hub.', 
            icon: <GitBranch size={24} />, 
            color: 'from-orange-500 to-amber-600' 
        }
    ];

    return (
        <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-1000">
            <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
                <div>
                    <h2 className="text-4xl font-black text-slate-900 uppercase tracking-tighter flex items-center">
                        <Network className="mr-4 text-indigo-600" size={36} />
                        Rork Nexus
                    </h2>
                    <p className="text-slate-400 font-bold uppercase tracking-[0.2em] text-[10px] mt-1">Universal Multimodal Intelligence Playground</p>
                </div>
                <div className="flex items-center space-x-2 bg-emerald-50 px-4 py-2 rounded-full border border-emerald-100">
                    <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                    <span className="text-[10px] font-black uppercase tracking-widest text-emerald-600">Secure_Sync: Active</span>
                </div>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                {/* Tool Selection Sidebar */}
                <div className="lg:col-span-1 space-y-6">
                    <div className="bg-white rounded-[3rem] border border-slate-100 p-6 shadow-sm space-y-4">
                        <h3 className="px-4 text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Module Index</h3>
                        <div className="space-y-2">
                            {tools.map(tool => (
                                <button
                                    key={tool.id}
                                    onClick={() => setSelectedTool(tool.id)}
                                    className={`w-full text-left p-6 rounded-[2.5rem] transition-all group flex items-center space-x-4 ${
                                        selectedTool === tool.id 
                                        ? 'bg-slate-900 text-white shadow-xl shadow-slate-200' 
                                        : 'bg-slate-50 text-slate-400 hover:bg-slate-100'
                                    }`}
                                >
                                    <div className={`p-3 rounded-2xl bg-gradient-to-br ${tool.color} text-white shadow-lg`}>
                                        {tool.icon}
                                    </div>
                                    <div className="flex-1">
                                        <p className="text-xs font-black uppercase tracking-tighter">{tool.name}</p>
                                        <p className={`text-[8px] font-bold uppercase tracking-widest ${selectedTool === tool.id ? 'text-white/40' : 'text-slate-300'}`}>Ready</p>
                                    </div>
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="bg-slate-900 rounded-[2.5rem] p-8 text-white space-y-6 overflow-hidden relative">
                        <div className="relative z-10 space-y-4">
                             <div className="flex items-center space-x-2 text-indigo-400">
                                <Activity size={18} />
                                <span className="text-[10px] font-black uppercase tracking-widest">Real-time Load</span>
                             </div>
                             <div className="space-y-2">
                                <div className="flex justify-between text-[8px] font-black text-slate-500 uppercase">
                                    <span>Neural Density</span>
                                    <span>84%</span>
                                </div>
                                <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                                     <div className="h-full bg-indigo-500 w-[84%]" />
                                </div>
                             </div>
                        </div>
                        <Target className="absolute -bottom-6 -right-6 text-white/5" size={120} />
                    </div>
                </div>

                {/* Working Area */}
                <div className="lg:col-span-3 space-y-8">
                    {!selectedTool ? (
                        <div className="bg-white rounded-[4rem] border border-slate-100 shadow-sm p-20 flex flex-col items-center justify-center text-center space-y-8">
                            <div className="w-24 h-24 bg-indigo-50 text-indigo-600 rounded-[2.5rem] flex items-center justify-center animate-pulse">
                                <Sparkles size={48} />
                            </div>
                            <div className="space-y-4">
                                <h3 className="text-4xl font-black text-slate-900 uppercase tracking-tighter">Initialize Nexus</h3>
                                <p className="text-slate-400 font-medium text-lg uppercase tracking-widest text-[10px] max-w-sm mx-auto">
                                    Select a module to manifest intelligence across the BAI HUBNET ecosystem.
                                </p>
                            </div>
                        </div>
                    ) : (
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={selectedTool}
                                initial={{ opacity: 0, scale: 0.98 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.98 }}
                                className="bg-white rounded-[4.5rem] border border-slate-100 shadow-2xl p-12 md:p-16 space-y-12 relative overflow-hidden"
                            >
                                <div className="flex justify-between items-start relative z-10">
                                    <div className="space-y-2">
                                        <div className="inline-flex items-center space-x-2 px-3 py-1 bg-slate-900 text-white rounded-lg">
                                            <Target size={12} />
                                            <span className="text-[8px] font-black uppercase tracking-widest">Target_Active</span>
                                        </div>
                                        <h3 className="text-5xl font-black text-slate-900 uppercase tracking-tighter">
                                            {tools.find(t => t.id === selectedTool)?.name}
                                        </h3>
                                        <p className="text-slate-400 font-bold uppercase tracking-[0.2em] text-[10px]">
                                            {tools.find(t => t.id === selectedTool)?.desc}
                                        </p>
                                    </div>
                                    <button className="p-4 bg-slate-50 text-slate-400 rounded-full hover:bg-slate-900 hover:text-white transition-all">
                                        <Share2 size={24} />
                                    </button>
                                </div>

                                <div className="space-y-6 relative z-10">
                                    <div className="relative">
                                        <textarea 
                                            value={prompt}
                                            onChange={(e) => setPrompt(e.target.value)}
                                            placeholder="Enter your neural intent..."
                                            className="w-full h-64 bg-slate-50 border border-slate-100 rounded-[3rem] p-12 text-2xl font-bold placeholder:text-slate-200 focus:outline-none focus:border-indigo-500 focus:ring-8 focus:ring-indigo-50/50 transition-all resize-none shadow-inner"
                                        />
                                        <button className="absolute bottom-10 right-10 flex items-center space-x-3 px-10 py-5 bg-slate-900 text-white rounded-[2rem] font-black uppercase tracking-widest text-[10px] hover:scale-105 active:scale-95 transition-all shadow-2xl">
                                            <Zap size={16} className="text-indigo-400" />
                                            <span>Manifest Intent</span>
                                        </button>
                                    </div>
                                    
                                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                                        {[
                                            { icon: <Database size={16} />, label: 'Storage' },
                                            { icon: <Shield size={16} />, label: 'Privacy' },
                                            { icon: <Globe size={16} />, label: 'Global' },
                                            { icon: <ExternalLink size={16} />, label: 'Export' }
                                        ].map(opt => (
                                            <button key={opt.label} className="p-6 bg-white border border-slate-100 rounded-[2.5rem] flex flex-col items-center justify-center space-y-3 hover:border-indigo-500 hover:shadow-xl transition-all group">
                                                <div className="text-slate-300 group-hover:text-indigo-500 transition-colors">
                                                    {opt.icon}
                                                </div>
                                                <span className="text-[8px] font-black uppercase tracking-widest text-slate-400 group-hover:text-slate-900 transition-colors">{opt.label}</span>
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div className="absolute top-0 right-0 p-12 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity pointer-events-none">
                                    <Cpu size={300} />
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    )}

                    {/* Collaborative Feed */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                         <div className="bg-white rounded-[3rem] border border-slate-100 p-10 shadow-sm space-y-6">
                            <div className="flex justify-between items-center">
                                <h4 className="text-[10px] font-black text-slate-900 uppercase tracking-widest">Global Manifestations</h4>
                                <ChevronRight size={14} className="text-slate-200" />
                            </div>
                            <div className="space-y-4">
                                {[
                                    { user: 'User_421', task: 'Neural Rendering', time: '2m ago' },
                                    { user: 'Node_Alpha', task: 'Code Optimization', time: '5m ago' }
                                ].map((item, i) => (
                                    <div key={i} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-50">
                                        <div className="flex items-center space-x-3">
                                            <div className="w-8 h-8 rounded-full bg-slate-200" />
                                            <div>
                                                <p className="text-[10px] font-black text-slate-900">{item.user}</p>
                                                <p className="text-[8px] font-bold text-slate-400 uppercase tracking-widest">{item.task}</p>
                                            </div>
                                        </div>
                                        <span className="text-[8px] font-black text-slate-300">{item.time}</span>
                                    </div>
                                ))}
                            </div>
                         </div>

                         <div className="bg-indigo-600 rounded-[3rem] p-10 text-white shadow-2xl flex flex-col justify-between group overflow-hidden relative">
                             <div className="relative z-10 space-y-4">
                                <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-indigo-200">System News</h4>
                                <p className="text-lg font-bold leading-tight">
                                    Rork Nexus v4.2 is now live with enhanced cross-node synchronization.
                                </p>
                             </div>
                             <button className="relative z-10 w-fit flex items-center space-x-2 bg-white text-indigo-600 px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-lg hover:scale-105 transition-all">
                                <span>Read Change Logs</span>
                                <ExternalLink size={14} />
                             </button>
                             <Sparkles className="absolute -bottom-6 -right-6 text-white/10 group-hover:scale-125 transition-transform" size={150} />
                         </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default RorkEngine;
