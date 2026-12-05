import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
    Fish, GitMerge, Sparkles, 
    Binary, Microscope, Terminal, Layers,
    Zap, Activity, Search, BookOpen,
    ArrowRight, Share2, Play, RefreshCcw
} from 'lucide-react';
import { Globe } from 'lucide-react';

interface ResearchPaper {
    id: string;
    title: string;
    stage: 'Idea' | 'Experiment' | 'Writing' | 'Review';
    confidence: number;
    progress: number;
}

const STATIC_NODES = [...Array(20)].map((_, i) => ({
    id: i,
    x1: (i * 15) % 300,
    y1: (i * 20) % 300,
    x2: (300 - i * 15) % 300,
    y2: (300 - i * 20) % 300,
    duration: 5 + (i % 5)
}));

const SakanaAILab: React.FC = () => {
    const [activeModule, setActiveModule] = useState<'scientist' | 'evolution' | 'multimodal'>('scientist');
    const [papers] = useState<ResearchPaper[]>([
        { id: '1', title: 'Evolutionary Optimization of Transformer Blocks', stage: 'Review', confidence: 92, progress: 100 },
        { id: '2', title: 'Neural Swarm Intelligence in Decoupled Architectures', stage: 'Writing', confidence: 85, progress: 75 },
        { id: '3', title: 'Dynamic Weight Merging for Cross-Modal Synthesis', stage: 'Experiment', confidence: 78, progress: 45 },
    ]);

    const [mergingProgress, setMergingProgress] = useState(0);
    const [isMerging, setIsMerging] = useState(false);

    const startMerge = () => {
        setIsMerging(true);
        setMergingProgress(0);
    };

    useEffect(() => {
        if (isMerging) {
            if (mergingProgress < 100) {
                const timer = setTimeout(() => {
                    setMergingProgress(prev => prev + 1);
                }, 50);
                return () => clearTimeout(timer);
            } else {
                const timer = setTimeout(() => {
                    setIsMerging(false);
                }, 0);
                return () => clearTimeout(timer);
            }
        }
    }, [isMerging, mergingProgress]);

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-rose-600 rounded-2xl flex items-center justify-center text-white shadow-xl rotate-3">
                        <Fish size={28} />
                    </div>
                    <div>
                        <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tighter flex items-center">
                            Sakana AI Lab
                            <div className="ml-3 px-2 py-0.5 bg-rose-100 text-rose-600 text-[8px] font-black rounded-full uppercase tracking-widest">
                                Nature Inspired
                            </div>
                        </h2>
                        <p className="text-slate-400 font-bold uppercase tracking-[0.2em] text-[10px] mt-1">
                            Evolutionary Computing & Autonomous Research Systems
                        </p>
                    </div>
                </div>
                
                <nav className="flex items-center space-x-2 bg-slate-100/50 p-1.5 rounded-2xl border border-slate-200/50 backdrop-blur-md">
                    {(['scientist', 'evolution', 'multimodal'] as const).map(mod => (
                        <button
                            key={mod}
                            onClick={() => setActiveModule(mod)}
                            className={`px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                                activeModule === mod 
                                ? 'bg-white text-rose-600 shadow-sm border border-slate-200' 
                                : 'text-slate-400 hover:text-slate-600'
                            }`}
                        >
                            {mod}
                        </button>
                    ))}
                </nav>
            </header>

            <AnimatePresence mode="wait">
                {activeModule === 'scientist' && (
                    <motion.div 
                        key="scientist"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="grid grid-cols-1 lg:grid-cols-3 gap-8"
                    >
                        {/* Scientist Dashboard */}
                        <div className="lg:col-span-2 space-y-6">
                            <div className="bg-white border border-slate-100 rounded-[3rem] p-10 shadow-sm relative overflow-hidden group">
                                <div className="absolute top-0 right-0 w-64 h-64 bg-rose-50 rounded-full -mr-32 -mt-32 blur-3xl opacity-50" />
                                
                                <div className="relative z-10">
                                    <div className="flex items-center justify-between mb-10">
                                        <div className="flex items-center space-x-3">
                                            <div className="p-3 bg-rose-50 text-rose-600 rounded-2xl">
                                                <Microscope size={24} />
                                            </div>
                                            <div>
                                                <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight">Active Research Cycle</h3>
                                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Autonomous Paper Generation</p>
                                            </div>
                                        </div>
                                        <button className="flex items-center space-x-2 text-[10px] font-black uppercase tracking-widest text-rose-600 bg-rose-50 px-4 py-2 rounded-xl">
                                            <Play size={12} fill="currentColor" />
                                            <span>New Run</span>
                                        </button>
                                    </div>

                                    <div className="space-y-6">
                                        {papers.map((paper) => (
                                            <div key={paper.id} className="p-6 bg-slate-50/50 rounded-3xl border border-slate-100 hover:border-rose-200 transition-all group/paper">
                                                <div className="flex justify-between items-start mb-4">
                                                    <div className="max-w-md">
                                                        <h4 className="font-bold text-slate-900 leading-tight group-hover/paper:text-rose-600 transition-colors">{paper.title}</h4>
                                                        <div className="flex items-center space-x-3 mt-2">
                                                            <span className="text-[8px] font-black uppercase tracking-widest px-2 py-0.5 bg-white border border-slate-200 text-slate-500 rounded-full">
                                                                {paper.stage}
                                                            </span>
                                                            <span className="text-[8px] font-black uppercase tracking-widest text-emerald-600">
                                                                Confidence: {paper.confidence}%
                                                            </span>
                                                        </div>
                                                    </div>
                                                    <div className="text-[10px] font-black text-slate-400">
                                                        #{paper.id.padStart(4, '0')}
                                                    </div>
                                                </div>
                                                <div className="space-y-2">
                                                    <div className="flex justify-between items-center text-[8px] font-black uppercase tracking-widest text-slate-400">
                                                        <span>Cycle Progress</span>
                                                        <span>{paper.progress}%</span>
                                                    </div>
                                                    <div className="h-1.5 bg-slate-200 rounded-full overflow-hidden">
                                                        <motion.div 
                                                            className="h-full bg-rose-600"
                                                            initial={{ width: 0 }}
                                                            animate={{ width: `${paper.progress}%` }}
                                                            transition={{ duration: 1.5, ease: "easeOut" }}
                                                        />
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Scientist Stats */}
                        <div className="space-y-6">
                            <div className="bg-slate-900 rounded-[3rem] p-10 text-white space-y-8">
                                <div className="p-4 bg-white/10 rounded-2xl inline-flex text-rose-400">
                                    <Activity size={24} />
                                </div>
                                <h3 className="text-4xl font-black uppercase tracking-tighter leading-none">The AI <br /> Scientist</h3>
                                <p className="text-slate-400 font-medium leading-relaxed">
                                    A fully automated pipeline for scientific discovery. From idea generation to peer review, running at scale.
                                </p>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="bg-white/5 rounded-2xl p-4 border border-white/10">
                                        <p className="text-[8px] font-black text-slate-500 uppercase tracking-widest">Papers Gen</p>
                                        <p className="text-2xl font-black text-white">1,242</p>
                                    </div>
                                    <div className="bg-white/5 rounded-2xl p-4 border border-white/10">
                                        <p className="text-[8px] font-black text-slate-500 uppercase tracking-widest">Experiments</p>
                                        <p className="text-2xl font-black text-white">45.8k</p>
                                    </div>
                                </div>
                                <button className="w-full py-4 bg-rose-600 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-rose-500 transition-all flex items-center justify-center space-x-2">
                                    <span>Access Repository</span>
                                    <ArrowRight size={14} />
                                </button>
                            </div>

                            <div className="bg-white border border-slate-100 rounded-[2.5rem] p-8">
                                <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-6 flex items-center space-x-2">
                                    <Terminal size={14} />
                                    <span>Review Engine Status</span>
                                </h4>
                                <div className="space-y-4 font-mono text-[10px]">
                                    <div className="flex items-center justify-between text-emerald-600">
                                        <span>[OK] Idea_Generator.v4</span>
                                        <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
                                    </div>
                                    <div className="flex items-center justify-between text-emerald-600">
                                        <span>[OK] Code_Runner_Sandboxed</span>
                                        <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
                                    </div>
                                    <div className="flex items-center justify-between text-rose-500">
                                        <span>[WAIT] Peer_Reviewer_Final</span>
                                        <RefreshCcw size={10} className="animate-spin" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}

                {activeModule === 'evolution' && (
                    <motion.div 
                        key="evolution"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="space-y-8"
                    >
                        <div className="bg-white border border-slate-100 rounded-[4rem] p-16 shadow-sm overflow-hidden relative">
                            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-rose-50/20 via-transparent to-transparent" />
                            
                            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                                <div className="space-y-10">
                                    <div className="space-y-4">
                                        <div className="p-4 bg-rose-50 text-rose-600 rounded-3xl inline-flex">
                                            <GitMerge size={32} />
                                        </div>
                                        <h2 className="text-5xl font-black uppercase tracking-tighter leading-none text-slate-900">Evolutionary <br /> Model Merging</h2>
                                        <p className="text-slate-500 text-lg font-medium leading-relaxed max-w-md">
                                            Combining disparate architectures through nature-inspired selection. Breeding the next generation of sovereign intelligence.
                                        </p>
                                    </div>

                                    <div className="space-y-6">
                                        <div className="flex items-center space-x-6">
                                            <div className="flex -space-x-4">
                                                <div className="w-16 h-16 rounded-3xl bg-blue-100 border-4 border-white flex items-center justify-center text-blue-600">
                                                    <Binary size={24} />
                                                </div>
                                                <div className="w-16 h-16 rounded-3xl bg-emerald-100 border-4 border-white flex items-center justify-center text-emerald-600">
                                                    <Layers size={24} />
                                                </div>
                                            </div>
                                            <div className="flex-1 space-y-2">
                                                <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest text-slate-400">
                                                    <span>Breeding Progress</span>
                                                    <span>{mergingProgress}%</span>
                                                </div>
                                                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                                                    <motion.div 
                                                        className="h-full bg-gradient-to-r from-blue-500 via-rose-500 to-emerald-500"
                                                        style={{ width: `${mergingProgress}%` }}
                                                    />
                                                </div>
                                            </div>
                                        </div>

                                        <div className="flex gap-4">
                                            <button 
                                                onClick={startMerge}
                                                disabled={isMerging}
                                                className="flex-1 py-5 bg-slate-900 text-white rounded-[2rem] font-black uppercase tracking-[0.2em] text-xs hover:bg-slate-800 transition-all disabled:opacity-50"
                                            >
                                                {isMerging ? 'Evolving Architecture...' : 'Start Evolution'}
                                            </button>
                                            <button className="px-8 py-5 border-2 border-slate-100 rounded-[2rem] font-black uppercase tracking-widest text-xs hover:bg-slate-50 transition-all">
                                                Weights
                                            </button>
                                        </div>
                                    </div>
                                </div>

                                <div className="relative aspect-square bg-slate-50 rounded-[4rem] border-2 border-dashed border-slate-200 flex items-center justify-center p-12">
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <div className="w-full h-full relative">
                                            {STATIC_NODES.map((node) => (
                                                <motion.div
                                                    key={node.id}
                                                    className="absolute w-2 h-2 bg-rose-400/30 rounded-full"
                                                    initial={{ 
                                                        x: node.x1, 
                                                        y: node.y1 
                                                    }}
                                                    animate={{ 
                                                        x: node.x2, 
                                                        y: node.y2,
                                                        scale: [1, 1.5, 1]
                                                    }}
                                                    transition={{ 
                                                        duration: node.duration, 
                                                        repeat: Infinity,
                                                        ease: "linear"
                                                    }}
                                                />
                                            ))}
                                        </div>
                                    </div>
                                    <div className="relative z-10 text-center space-y-6">
                                        <div className="w-32 h-32 bg-white rounded-[3rem] shadow-2xl flex items-center justify-center mx-auto relative">
                                            <Fish size={48} className="text-rose-600 animate-bounce" />
                                            <div className="absolute -inset-4 border-2 border-rose-200 rounded-[3.5rem] animate-pulse" />
                                        </div>
                                        <div>
                                            <h4 className="text-xl font-black text-slate-900 uppercase">Progeny-X1</h4>
                                            <p className="text-[10px] font-black text-rose-500 uppercase tracking-widest mt-1">Emerged Sovereign Intelligence</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}

                {activeModule === 'multimodal' && (
                    <motion.div 
                        key="multimodal"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="grid grid-cols-1 md:grid-cols-2 gap-8"
                    >
                        <div className="bg-white border border-slate-100 rounded-[3rem] p-12 shadow-sm space-y-10">
                            <div className="flex items-center space-x-4">
                                <div className="p-3 bg-blue-50 text-blue-600 rounded-2xl">
                                    <Layers size={24} />
                                </div>
                                <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tighter">EvoVLM Analysis</h3>
                            </div>
                            
                            <div className="aspect-video bg-slate-900 rounded-[2rem] relative overflow-hidden group">
                                <img 
                                    src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800" 
                                    alt="Analysis target"
                                    className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-1000"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent" />
                                <div className="absolute bottom-8 left-8 right-8">
                                    <div className="flex items-center space-x-3 mb-4">
                                        <div className="w-2 h-2 bg-rose-500 rounded-full animate-ping" />
                                        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white">Visual Scanning Active</span>
                                    </div>
                                    <p className="text-slate-300 font-mono text-[10px] leading-relaxed">
                                        DETECTED: [Nebula_Cluster_74] <br />
                                        PROBABILITY: [0.9942] <br />
                                        CROSS-REF: [Galactic_Index_v2.1]
                                    </p>
                                </div>
                            </div>

                            <div className="flex gap-4 pt-4">
                                <button className="flex-1 py-4 bg-slate-50 text-slate-900 rounded-2xl font-black uppercase tracking-widest text-[10px] border border-slate-100 hover:bg-slate-100 transition-all">
                                    Upload Media
                                </button>
                                <button className="flex-1 py-4 bg-blue-600 text-white rounded-2xl font-black uppercase tracking-widest text-[10px] shadow-lg shadow-blue-200 hover:bg-blue-500 transition-all">
                                    Analyze
                                </button>
                            </div>
                        </div>

                        <div className="space-y-8">
                            <div className="bg-rose-600 rounded-[3rem] p-12 text-white relative overflow-hidden">
                                <div className="absolute top-0 right-0 p-8 opacity-20 rotate-12">
                                    <Sparkles size={120} />
                                </div>
                                <div className="relative z-10 space-y-6">
                                    <h4 className="text-3xl font-black uppercase tracking-tighter leading-none">Multimodal <br /> Sovereignty</h4>
                                    <p className="text-rose-100 font-medium leading-relaxed">
                                        Our Visual Language Models are optimized for Japanese cultural alignment and complex spatial reasoning across global datasets.
                                    </p>
                                    <div className="pt-4 border-t border-rose-400/30 flex items-center justify-between">
                                        <div className="flex items-center space-x-2">
                                            <Globe size={16} />
                                            <span className="text-[10px] font-black uppercase tracking-widest">Global Ops</span>
                                        </div>
                                        <Share2 size={16} className="cursor-pointer hover:scale-110 transition-transform" />
                                    </div>
                                </div>
                            </div>

                            <div className="bg-white border border-slate-100 rounded-[2.5rem] p-10 shadow-sm">
                                <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-8">Capabilities Matrix</h4>
                                <div className="space-y-6">
                                    {[
                                        { label: 'Spatial Reason', val: 94 },
                                        { label: 'Temporal Stability', val: 88 },
                                        { label: 'Cross-Modal Fluency', val: 91 }
                                    ].map((cap, i) => (
                                        <div key={i} className="space-y-3">
                                            <div className="flex justify-between items-center text-[10px] font-black uppercase text-slate-600 tracking-widest">
                                                <span>{cap.label}</span>
                                                <span>{cap.val}%</span>
                                            </div>
                                            <div className="h-1 bg-slate-50 rounded-full overflow-hidden">
                                                <motion.div 
                                                    className="h-full bg-rose-600"
                                                    initial={{ width: 0 }}
                                                    animate={{ width: `${cap.val}%` }}
                                                    transition={{ delay: i * 0.2 }}
                                                />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Bottom Status Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                    { label: 'Neural Nodes', val: '24.5k', icon: <Zap size={14} /> },
                    { label: 'Fish Swarm', val: 'Active', icon: <Fish size={14} /> },
                    { label: 'Discovery Rate', val: '12/day', icon: <Search size={14} /> },
                    { label: 'Library Size', val: '4.2 TB', icon: <BookOpen size={14} /> }
                ].map((stat, i) => (
                    <div key={i} className="bg-white border border-slate-100 rounded-2xl p-4 flex items-center space-x-4 shadow-sm">
                        <div className="p-2 bg-slate-50 rounded-lg text-slate-400">
                            {stat.icon}
                        </div>
                        <div>
                            <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest leading-none">{stat.label}</p>
                            <p className="text-sm font-black text-slate-900 mt-1">{stat.val}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default SakanaAILab;
