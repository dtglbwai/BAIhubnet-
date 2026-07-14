import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
    Layout, LayoutGrid, Download, Share2, 
    Sparkles, RefreshCcw, BookOpen,
    Image as LucideImage,
    Zap, PanelsTopLeft
} from 'lucide-react';

interface ComicPanel {
    id: number;
    caption: string;
    imageDescription: string;
    imageUrl?: string;
}

interface ComicBook {
    title: string;
    panels: ComicPanel[];
}

const ComicEngine: React.FC = () => {
    const [prompt, setPrompt] = useState('');
    const [style, setStyle] = useState('classic');
    const [isGenerating, setIsGenerating] = useState(false);
    const [comic, setComic] = useState<ComicBook | null>(null);

    const styles = [
        { id: 'classic', name: 'Classic Hero', icon: <Sparkles size={16} /> },
        { id: 'manga', name: 'Nippon Manga', icon: <PanelsTopLeft size={16} /> },
        { id: 'noir', name: 'Dark Noir', icon: <BookOpen size={16} /> },
        { id: '3d', name: 'CGI Render', icon: <LucideImage size={16} /> }
    ];

    const generateComic = async () => {
        if (!prompt) return;
        setIsGenerating(true);
        
        try {
            const response = await fetch('/api/comic/generate', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ prompt, style })
            });
            const data = await response.json();
            setComic(data);
        } catch (error) {
            console.error('Failed to generate comic:', error);
        } finally {
            setIsGenerating(false);
        }
    };

    return (
        <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-1000">
            {/* Header */}
            <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
                <div className="space-y-1">
                    <h2 className="text-4xl font-black text-slate-900 uppercase tracking-tighter flex items-center">
                        <LayoutGrid className="mr-4 text-rose-600" size={36} />
                        Comic Factory
                    </h2>
                    <p className="text-slate-400 font-bold uppercase tracking-[0.2em] text-[10px]">Sequential AI Storyboarding Engine</p>
                </div>
                <div className="flex items-center space-x-2 bg-rose-50 px-4 py-2 rounded-full border border-rose-100">
                    <span className="w-2 h-2 bg-rose-500 rounded-full animate-ping" />
                    <span className="text-[10px] font-black uppercase tracking-widest text-rose-600">Neural_Render: Ready</span>
                </div>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Controls Sidebar */}
                <div className="lg:col-span-4 space-y-6">
                    <div className="bg-white rounded-[3rem] border border-slate-100 p-8 shadow-sm space-y-8">
                        <div className="space-y-4">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] px-2">Narrative Seed</label>
                            <textarea 
                                value={prompt}
                                onChange={(e) => setPrompt(e.target.value)}
                                placeholder="A space explorer discovers a hidden city on Mars..."
                                className="w-full h-32 bg-slate-50 border border-slate-100 rounded-2xl p-6 text-sm font-bold focus:outline-none focus:border-rose-500 transition-all resize-none shadow-inner"
                            />
                        </div>

                        <div className="space-y-4">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] px-2">Visual Aesthetic</label>
                            <div className="grid grid-cols-2 gap-3">
                                {styles.map(s => (
                                    <button
                                        key={s.id}
                                        onClick={() => setStyle(s.id)}
                                        className={`flex items-center space-x-2 p-4 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                                            style === s.id 
                                            ? 'bg-rose-600 text-white shadow-lg shadow-rose-200' 
                                            : 'bg-slate-50 text-slate-400 hover:bg-slate-100'
                                        }`}
                                    >
                                        {s.icon}
                                        <span>{s.name}</span>
                                    </button>
                                ))}
                            </div>
                        </div>

                        <button 
                            onClick={generateComic}
                            disabled={isGenerating || !prompt}
                            className="w-full py-6 bg-slate-900 text-white rounded-[2rem] font-black uppercase tracking-widest text-xs flex items-center justify-center space-x-3 hover:bg-slate-800 disabled:opacity-50 transition-all shadow-xl"
                        >
                            {isGenerating ? <RefreshCcw size={18} className="animate-spin" /> : <Zap size={18} className="text-rose-400" />}
                            <span>{isGenerating ? 'Drafting Panels...' : 'Manifest Comic'}</span>
                        </button>
                    </div>

                    <div className="bg-rose-600 rounded-[2.5rem] p-8 text-white group overflow-hidden relative">
                         <div className="relative z-10 space-y-2">
                            <h4 className="text-[10px] font-black uppercase tracking-widest text-rose-200">Creative Tip</h4>
                            <p className="text-xs font-bold leading-relaxed">
                                Use specific character descriptions for consistent neural imprinting across panels.
                            </p>
                         </div>
                         <PanelsTopLeft size={80} className="absolute -bottom-4 -right-4 text-white/10 group-hover:scale-125 transition-transform" />
                    </div>
                </div>

                {/* Display Area */}
                <div className="lg:col-span-8">
                    {!comic ? (
                        <div className="h-full min-h-[600px] bg-slate-50 border-2 border-dashed border-slate-200 rounded-[4rem] flex flex-col items-center justify-center text-center p-12 space-y-6">
                            <div className="w-20 h-20 bg-white rounded-3xl shadow-sm flex items-center justify-center text-slate-300">
                                <Layout size={40} />
                            </div>
                            <div className="space-y-2">
                                <p className="text-lg font-black text-slate-900 uppercase tracking-tighter">Factory Output Idle</p>
                                <p className="text-slate-400 font-medium text-xs uppercase tracking-widest max-w-xs">
                                    Define your narrative seed to initialize sequential manifestation.
                                </p>
                            </div>
                        </div>
                    ) : (
                        <motion.div 
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="space-y-8"
                        >
                            <div className="flex justify-between items-center px-4">
                                <h3 className="text-3xl font-black text-slate-900 uppercase tracking-tighter">{comic.title}</h3>
                                <div className="flex space-x-2">
                                    <button className="p-3 bg-white border border-slate-100 rounded-xl text-slate-400 hover:text-slate-900 transition-all">
                                        <Download size={18} />
                                    </button>
                                    <button className="p-3 bg-white border border-slate-100 rounded-xl text-slate-400 hover:text-slate-900 transition-all">
                                        <Share2 size={18} />
                                    </button>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {comic.panels.map((panel, idx) => (
                                    <motion.div
                                        key={panel.id}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: idx * 0.1 }}
                                        className="bg-white p-4 rounded-[2rem] border border-slate-100 shadow-sm space-y-4 group hover:shadow-xl transition-all"
                                    >
                                        <div className="aspect-[4/3] bg-slate-50 rounded-[1.5rem] overflow-hidden relative border border-slate-100">
                                            {/* Simulated Image */}
                                            <div className="absolute inset-0 bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center">
                                                <LucideImage size={48} className="text-slate-300 group-hover:scale-110 transition-transform" />
                                            </div>
                                            <div className="absolute top-4 left-4 bg-slate-900 text-white px-3 py-1 rounded-lg text-[10px] font-black">
                                                PANEL_0{idx + 1}
                                            </div>
                                        </div>
                                        <div className="px-2 space-y-2">
                                            <p className="text-[10px] font-black text-rose-500 uppercase tracking-widest">{style} Mode</p>
                                            <p className="text-slate-900 font-bold text-sm leading-tight italic">
                                                "{panel.caption}"
                                            </p>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ComicEngine;
