import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
    Video, Sparkles, Wand2, Play, 
    Download, Share2, Clock, Settings2,
    RefreshCcw, Film,
    Trash2, Maximize2, Brain
} from 'lucide-react';

interface GenerationResult {
    taskId: string;
    thumbnailUrl: string;
    visualDescription: string;
    estimatedTime: string;
    prompt: string;
    status: 'rendering' | 'completed';
}

const KlingEngine: React.FC = () => {
    const [prompt, setPrompt] = useState('');
    const [isGenerating, setIsGenerating] = useState(false);
    const [results, setResults] = useState<GenerationResult[]>([]);
    const [activeTab, setActiveTab] = useState<'text' | 'image'>('text');

    const handleGenerate = async () => {
        if (!prompt) return;
        setIsGenerating(true);
        
        try {
            const res = await fetch('/api/kling/generate', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ prompt })
            });
            const data = await res.json();
            
            const newResult: GenerationResult = {
                ...data,
                prompt,
                status: 'completed' // In a real app, this would poll the taskId
            };
            
            setResults(prev => [newResult, ...prev]);
            setPrompt('');
        } catch (err) {
            console.error("Kling Generation Failed", err);
        } finally {
            setIsGenerating(false);
        }
    };

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
            <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
                <div>
                    <h2 className="text-4xl font-black text-slate-900 uppercase tracking-tighter flex items-center">
                        <Video className="mr-4 text-indigo-600" size={36} />
                        Kling Vision
                    </h2>
                    <p className="text-slate-400 font-bold uppercase tracking-[0.2em] text-[10px] mt-1">Cinematic Temporal Intelligence Engine</p>
                </div>
                <div className="flex bg-white p-1.5 rounded-2xl border border-slate-100 shadow-sm">
                    <button 
                        onClick={() => setActiveTab('text')}
                        className={`px-6 py-2.5 rounded-[1.25rem] text-[10px] font-black uppercase tracking-widest transition-all ${
                            activeTab === 'text' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-100' : 'text-slate-400 hover:text-slate-900'
                        }`}
                    >
                        Text to Video
                    </button>
                    <button 
                         onClick={() => setActiveTab('image')}
                        className={`px-6 py-2.5 rounded-[1.25rem] text-[10px] font-black uppercase tracking-widest transition-all ${
                            activeTab === 'image' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-100' : 'text-slate-400 hover:text-slate-900'
                        }`}
                    >
                        Image to Video
                    </button>
                </div>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Control Panel */}
                <div className="lg:col-span-1 space-y-6">
                    <div className="bg-white rounded-[2.5rem] p-8 border border-slate-100 shadow-sm space-y-8">
                        <div className="space-y-4">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] flex items-center">
                                <Sparkles size={14} className="mr-2 text-indigo-500" />
                                Temporal Manifestation Prompt
                            </label>
                            <textarea 
                                value={prompt}
                                onChange={(e) => setPrompt(e.target.value)}
                                placeholder="A cybernetic phoenix rising from neon data particles, cinematic lighting, 4k ultra realistic..."
                                className="w-full h-40 bg-slate-50 border border-slate-100 rounded-[2rem] p-6 text-sm font-medium focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-50/50 transition-all resize-none"
                            />
                        </div>

                        <div className="space-y-6">
                            <div className="flex justify-between items-center">
                                <span className="text-[10px] font-black text-slate-900 uppercase tracking-widest">Configuration</span>
                                <Settings2 size={16} className="text-slate-400" />
                            </div>
                            
                            <div className="space-y-4">
                                <div className="space-y-2">
                                    <div className="flex justify-between">
                                        <span className="text-[8px] font-black text-slate-400 uppercase">Duration</span>
                                        <span className="text-[8px] font-black text-indigo-600 uppercase">5.0s</span>
                                    </div>
                                    <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                                        <div className="h-full bg-indigo-500 w-[40%]" />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <div className="flex justify-between">
                                        <span className="text-[8px] font-black text-slate-400 uppercase">Creativity V3</span>
                                        <span className="text-[8px] font-black text-rose-500 uppercase">Extreme</span>
                                    </div>
                                    <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                                        <div className="h-full bg-gradient-to-r from-indigo-500 to-rose-500 w-[85%]" />
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 text-center">
                                    <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest mb-1">Aspect</p>
                                    <p className="text-xs font-black text-slate-900">16:9 Cinema</p>
                                </div>
                                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 text-center">
                                    <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest mb-1">Frame Rate</p>
                                    <p className="text-xs font-black text-slate-900">30 FPS</p>
                                </div>
                            </div>
                        </div>

                        <button 
                            onClick={handleGenerate}
                            disabled={isGenerating || !prompt}
                            className="w-full py-5 bg-slate-900 text-white rounded-[2rem] font-black uppercase tracking-[0.2em] text-xs hover:bg-slate-800 transition-all flex items-center justify-center space-x-3 disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_15px_40px_rgba(0,0,0,0.15)] group"
                        >
                            {isGenerating ? (
                                <>
                                    <RefreshCcw size={18} className="animate-spin" />
                                    <span>Rendering Neural Frames...</span>
                                </>
                            ) : (
                                <>
                                    <Wand2 size={18} className="group-hover:rotate-12 transition-transform" />
                                    <span>Ignite manifestation</span>
                                </>
                            )}
                        </button>
                    </div>

                    <div className="bg-gradient-to-br from-indigo-600 to-rose-600 rounded-[2.5rem] p-8 text-white space-y-4">
                        <div className="flex items-center space-x-3">
                            <Clock size={20} />
                            <h4 className="text-sm font-black uppercase tracking-tighter">Inference Quota</h4>
                        </div>
                        <p className="text-[10px] font-medium text-white/80 leading-relaxed uppercase tracking-widest">
                            Your node has <span className="text-white font-black">42,800</span> credits remaining. 
                            Resets in 14:02:11
                        </p>
                        <div className="pt-2">
                            <div className="h-1 bg-white/20 rounded-full overflow-hidden">
                                <motion.div 
                                    className="h-full bg-white"
                                    initial={{ width: 0 }}
                                    animate={{ width: '65%' }}
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Main Render Stage */}
                <div className="lg:col-span-2 space-y-8">
                    {/* Render Queue Title */}
                    <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                            <Film size={20} className="text-slate-400" />
                            <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest">Temporal Archive</h3>
                        </div>
                        <div className="flex items-center space-x-2 px-3 py-1 bg-slate-50 border border-slate-100 rounded-full">
                            <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
                            <span className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Nodes Active</span>
                        </div>
                    </div>

                    {/* Results Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <AnimatePresence mode="popLayout">
                            {results.length === 0 && !isGenerating ? (
                                <div className="col-span-full py-32 flex flex-col items-center justify-center text-center space-y-6 opacity-20 bg-white border border-dashed border-slate-200 rounded-[3.5rem]">
                                    <Video size={80} strokeWidth={1} />
                                    <div className="space-y-2">
                                        <p className="text-lg font-black uppercase tracking-tighter">No signals detected</p>
                                        <p className="text-[10px] font-bold uppercase tracking-[0.4em]">Initialize a prompt to begin rendering</p>
                                    </div>
                                </div>
                            ) : null}

                            {isGenerating && (
                                <motion.div 
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="bg-white rounded-[3rem] border border-slate-100 p-8 shadow-sm space-y-6 overflow-hidden relative"
                                >
                                    <div className="aspect-video bg-slate-50 rounded-[2rem] flex flex-col items-center justify-center space-y-4 overflow-hidden relative">
                                        <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-rose-500/5 animate-pulse" />
                                        <RefreshCcw size={48} strokeWidth={1} className="animate-spin text-indigo-400" />
                                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] animate-pulse">Syncing Layers...</p>
                                        <div className="absolute bottom-6 left-6 right-6 h-1.5 bg-slate-200/50 rounded-full overflow-hidden">
                                            <motion.div 
                                                className="h-full bg-indigo-500"
                                                animate={{ x: ['-100%', '100%'] }}
                                                transition={{ duration: 2, repeat: Infinity }}
                                            />
                                        </div>
                                    </div>
                                    <div className="space-y-3">
                                        <div className="h-4 bg-slate-50 rounded-full w-3/4 animate-pulse" />
                                        <div className="h-2 bg-slate-50 rounded-full w-full animate-pulse" />
                                        <div className="h-2 bg-slate-50 rounded-full w-1/2 animate-pulse" />
                                    </div>
                                </motion.div>
                            )}

                            {results.map((res, i) => (
                                <motion.div 
                                    key={res.taskId}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: i * 0.1 }}
                                    className="bg-white rounded-[3rem] border border-slate-100 p-8 shadow-sm space-y-6 group hover:border-indigo-100 transition-all relative"
                                >
                                    <div className="aspect-video bg-slate-900 rounded-[2rem] overflow-hidden relative group-hover:shadow-2xl group-hover:scale-[1.02] transition-all duration-500">
                                        <img 
                                            src={`https://images.unsplash.com/photo-1614850523296-d8c1af93d400?q=80&w=2070&auto=format&fit=crop`} 
                                            alt="Rendered Clip"
                                            className="w-full h-full object-cover opacity-60 group-hover:opacity-40 transition-opacity"
                                        />
                                        <div className="absolute inset-0 flex items-center justify-center">
                                            <div className="w-16 h-16 bg-white/20 backdrop-blur-xl border border-white/20 rounded-full flex items-center justify-center text-white scale-0 group-hover:scale-100 transition-transform duration-500 cursor-pointer hover:bg-indigo-500 hover:border-indigo-500">
                                                <Play size={24} fill="currentColor" />
                                            </div>
                                        </div>
                                        <div className="absolute top-6 left-6 flex space-x-2">
                                            <span className="px-3 py-1 bg-black/50 backdrop-blur-md rounded-lg text-[8px] font-black uppercase text-white tracking-widest border border-white/10">16:9</span>
                                            <span className="px-3 py-1 bg-black/50 backdrop-blur-md rounded-lg text-[8px] font-black uppercase text-white tracking-widest border border-white/10">5s</span>
                                        </div>
                                        <div className="absolute bottom-6 left-6 right-6">
                                            <div className="flex justify-between items-center bg-black/50 backdrop-blur-md border border-white/10 rounded-xl p-4 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                                                <div className="flex space-x-3">
                                                    <Download size={14} className="text-white hover:text-indigo-400 cursor-pointer" />
                                                    <Share2 size={14} className="text-white hover:text-indigo-400 cursor-pointer" />
                                                </div>
                                                <Maximize2 size={14} className="text-white hover:text-indigo-400 cursor-pointer" />
                                            </div>
                                        </div>
                                    </div>

                                    <div className="space-y-4">
                                        <div className="flex justify-between items-start">
                                            <h4 className="text-sm font-black text-slate-900 uppercase tracking-tighter leading-none pr-4">{res.prompt}</h4>
                                            <button className="text-slate-300 hover:text-rose-500 transition-colors">
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                        <div className="p-4 bg-slate-50/50 rounded-2xl border border-slate-50 space-y-2">
                                            <div className="flex items-center space-x-2 text-[8px] font-black text-slate-400 uppercase tracking-widest">
                                                <Brain size={12} className="text-indigo-500" />
                                                <span>Temporal Analysis</span>
                                            </div>
                                            <p className="text-[10px] text-slate-500 font-medium leading-relaxed italic">
                                                "{res.visualDescription.substring(0, 120)}..."
                                            </p>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default KlingEngine;
