import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
    FileText, Layout, Palette, 
    Share2, Download, ChevronRight, Wand2,
    Sparkles, Trash2, Edit3, 
    ArrowRight, Zap,
    RefreshCcw, Command
} from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

interface GammaCard {
    heading: string;
    content: string;
    visualType: 'chart' | 'image' | 'text' | 'code';
}

interface GammaExport {
    title: string;
    cards: GammaCard[];
}

const GammaEngine: React.FC = () => {
    const [prompt, setPrompt] = useState('');
    const [isGenerating, setIsGenerating] = useState(false);
    const [presentation, setPresentation] = useState<GammaExport | null>(null);
    const [activeTheme, setActiveTheme] = useState('Cosmic');
    const [activeCardIndex, setActiveCardIndex] = useState(0);

    const themes = [
        { name: 'Cosmic', bg: 'bg-[#12121e]', text: 'text-white', primary: 'bg-indigo-600' },
        { name: 'Paper', bg: 'bg-[#fcfaf5]', text: 'text-slate-900', primary: 'bg-orange-600' },
        { name: 'Neo', bg: 'bg-white', text: 'text-slate-900', primary: 'bg-slate-900' },
        { name: 'Emerald', bg: 'bg-[#0f1711]', text: 'text-emerald-50', primary: 'bg-emerald-600' }
    ];

    const currentTheme = themes.find(t => t.name === activeTheme) || themes[0];

    const handleGenerate = async () => {
        if (!prompt) return;
        setIsGenerating(true);
        
        try {
            const res = await fetch('/api/gamma/generate', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ prompt, type: 'presentation' })
            });
            const data = await res.json();
            setPresentation(data);
            setActiveCardIndex(0);
        } catch (err) {
            console.error("Gamma Architect Failed", err);
        } finally {
            setIsGenerating(false);
        }
    };

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-1000 gamma-grain min-h-screen">
            <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
                <div>
                    <h2 className="text-4xl font-black text-slate-900 uppercase tracking-tighter flex items-center">
                        <FileText className="mr-4 text-rose-500" size={36} />
                        Gamma Architect
                    </h2>
                    <p className="text-slate-400 font-bold uppercase tracking-[0.2em] text-[10px] mt-1">Multi-Layered Semantic Design Engine</p>
                </div>
                
                <div className="flex bg-white p-1.5 rounded-2xl border border-slate-100 shadow-sm overflow-x-auto max-w-full">
                    {themes.map(t => (
                        <button 
                            key={t.name}
                            onClick={() => setActiveTheme(t.name)}
                            className={`px-5 py-2.5 rounded-xl text-[8px] font-black uppercase tracking-widest transition-all whitespace-nowrap ${
                                activeTheme === t.name 
                                ? 'bg-slate-900 text-white shadow-lg shadow-slate-200' 
                                : 'text-slate-400 hover:text-slate-900 hover:bg-slate-50'
                            }`}
                        >
                            {t.name}
                        </button>
                    ))}
                </div>
            </header>

            {!presentation ? (
                <div className="max-w-3xl mx-auto py-24 space-y-12">
                    <div className="text-center space-y-6">
                        <div className="w-24 h-24 bg-rose-500/10 rounded-3xl flex items-center justify-center text-rose-500 mx-auto">
                            <Sparkles size={48} className="animate-pulse" />
                        </div>
                        <div className="space-y-2">
                            <h3 className="text-5xl font-black text-slate-900 uppercase tracking-tighter">Instant Manifestation</h3>
                            <p className="text-slate-400 font-medium text-lg uppercase tracking-widest text-xs">Transform raw intent into complex semantic structures</p>
                        </div>
                    </div>

                    <div className="bg-white rounded-[3rem] p-10 shadow-2xl space-y-8 border border-slate-50">
                        <div className="space-y-4">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] flex items-center">
                                <Command size={14} className="mr-2 text-rose-500" />
                                Intent Descriptor
                            </label>
                            <input 
                                type="text"
                                value={prompt}
                                onChange={(e) => setPrompt(e.target.value)}
                                placeholder="A comprehensive deck on the future of neural-driven economics..."
                                className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-8 py-6 text-lg font-bold focus:outline-none focus:border-rose-500 focus:ring-4 focus:ring-rose-50/50 transition-all shadow-inner"
                                onKeyDown={(e) => e.key === 'Enter' && handleGenerate()}
                            />
                        </div>

                        <div className="flex flex-wrap gap-3">
                            {['Corporate Strategy', 'Creative Pitch', 'Research Summary', 'Technical Docs'].map(chip => (
                                <button 
                                    key={chip}
                                    onClick={() => setPrompt(chip)}
                                    className="px-4 py-2 bg-slate-50 border border-slate-100 rounded-xl text-[10px] font-black uppercase text-slate-400 hover:bg-rose-50 hover:border-rose-100 hover:text-rose-500 transition-all"
                                >
                                    {chip}
                                </button>
                            ))}
                        </div>

                        <button 
                            onClick={handleGenerate}
                            disabled={isGenerating || !prompt}
                            className="w-full py-6 bg-slate-900 text-white rounded-3xl font-black uppercase tracking-[0.3em] text-sm hover:bg-slate-800 transition-all flex items-center justify-center space-x-4 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.3)] disabled:opacity-50"
                        >
                            {isGenerating ? (
                                <RefreshCcw size={20} className="animate-spin" />
                            ) : (
                                <>
                                    <Wand2 size={20} />
                                    <span>Synthesize Structure</span>
                                </>
                            )}
                        </button>
                    </div>

                    <div className="grid grid-cols-2 gap-6 opacity-40">
                        <div className="flex items-center space-x-4 p-6 border border-dashed border-slate-200 rounded-[2.5rem]">
                            <Layout size={24} />
                            <span className="text-[10px] font-black uppercase tracking-widest">Auto-adaptive Layouts</span>
                        </div>
                        <div className="flex items-center space-x-4 p-6 border border-dashed border-slate-200 rounded-[2.5rem]">
                            <Palette size={24} />
                            <span className="text-[10px] font-black uppercase tracking-widest">Neural Multi-Themes</span>
                        </div>
                    </div>
                </div>
            ) : (
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-10 h-[75vh]">
                    {/* Outline Sidebar */}
                    <div className="lg:col-span-1 bg-white rounded-[3rem] border border-slate-100 shadow-sm flex flex-col overflow-hidden">
                        <div className="p-8 border-b border-slate-50 flex items-center justify-between">
                             <h3 className="text-xl font-black uppercase tracking-tighter">Outline</h3>
                             <Edit3 size={18} className="text-slate-300" />
                        </div>
                        <div className="flex-1 overflow-y-auto p-4 space-y-2">
                            {presentation.cards.map((card, i) => (
                                <button
                                    key={i}
                                    onClick={() => setActiveCardIndex(i)}
                                    className={`w-full text-left p-6 rounded-[2rem] transition-all flex items-start space-x-4 group ${
                                        activeCardIndex === i 
                                        ? 'bg-slate-900 text-white shadow-xl shadow-slate-200' 
                                        : 'bg-white text-slate-400 hover:bg-slate-50'
                                    }`}
                                >
                                    <span className={`text-[10px] font-black mt-1 ${activeCardIndex === i ? 'text-white/40' : 'text-slate-200'}`}>0{i+1}</span>
                                    <div className="space-y-1">
                                        <p className="text-xs font-black uppercase tracking-tighter leading-tight">{card.heading}</p>
                                        <p className={`text-[8px] font-bold uppercase tracking-widest ${activeCardIndex === i ? 'text-white/40' : 'text-slate-300'}`}>{card.visualType}</p>
                                    </div>
                                </button>
                            ))}

                            <button className="w-full p-6 bg-slate-50 border border-dashed border-slate-200 rounded-[2rem] text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center justify-center space-x-2 hover:bg-slate-100 transition-all mt-4">
                                <span>Add Card</span>
                                <ChevronRight size={14} />
                            </button>
                        </div>
                    </div>

                    {/* Stage Rendering */}
                    <div className="lg:col-span-3 space-y-6 flex flex-col">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-4">
                                <button 
                                    onClick={() => setPresentation(null)}
                                    className="p-3 bg-white border border-slate-100 rounded-full text-slate-400 hover:text-rose-500 transition-all hover:border-rose-100"
                                >
                                    <Trash2 size={18} />
                                </button>
                                <div className="h-6 w-px bg-slate-200" />
                                <h1 className="text-2xl font-black uppercase tracking-tighter text-slate-900">{presentation.title}</h1>
                            </div>
                            <div className="flex space-x-3">
                                <button className="px-6 py-3 bg-white border border-slate-100 rounded-2xl text-[10px] font-black uppercase tracking-widest text-slate-900 hover:shadow-xl transition-all flex items-center space-x-2">
                                    <Share2 size={14} />
                                    <span>Share</span>
                                </button>
                                <button className="px-6 py-3 bg-slate-900 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest hover:shadow-xl transition-all flex items-center space-x-2">
                                    <Download size={14} />
                                    <span>Export API</span>
                                </button>
                            </div>
                        </div>

                        <div className={`flex-1 rounded-[4rem] overflow-hidden shadow-2xl relative flex flex-col ${currentTheme.bg} ${currentTheme.text} transition-all duration-700`}>
                            {/* Card Content Stage */}
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={activeCardIndex}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -20 }}
                                    className="flex-1 p-20 flex flex-col items-center justify-center max-w-5xl mx-auto text-center space-y-12"
                                >
                                    <div className="space-y-6">
                                        <div className={`w-20 h-1 rounded-full mx-auto ${currentTheme.primary} opacity-40`} />
                                        <h2 className="text-6xl font-black uppercase tracking-tighter leading-none">{presentation.cards[activeCardIndex].heading}</h2>
                                    </div>
                                    
                                    <div className="w-full text-left bg-white/5 backdrop-blur-md rounded-[3rem] p-12 border border-white/5 shadow-inner">
                                        <article className="prose prose-invert max-w-none text-lg font-medium opacity-80 leading-relaxed">
                                            <ReactMarkdown remarkPlugins={[remarkGfm]}>
                                                {presentation.cards[activeCardIndex].content}
                                            </ReactMarkdown>
                                        </article>
                                    </div>

                                    {presentation.cards[activeCardIndex].visualType === 'chart' && (
                                        <div className="w-full flex items-center justify-center p-12 bg-white/5 rounded-[2rem] border border-white/5">
                                            <Zap size={64} className="text-white/20 animate-pulse" />
                                            <span className="ml-4 text-xs font-black uppercase tracking-widest opacity-40">Neural Chart Placeholder</span>
                                        </div>
                                    )}
                                </motion.div>
                            </AnimatePresence>

                            {/* Navigation Bar in Slide */}
                            <div className="px-10 py-8 border-t border-white/5 flex justify-between items-center bg-black/10 backdrop-blur-3xl">
                                <div className="flex space-x-2">
                                    {presentation.cards.map((_, i) => (
                                        <div 
                                            key={i} 
                                            className={`h-1 rounded-full transition-all duration-500 ${i === activeCardIndex ? 'w-12 ' + currentTheme.primary : 'w-4 bg-white/10'}`} 
                                        />
                                    ))}
                                </div>
                                <div className="flex space-x-4">
                                    <button 
                                        onClick={() => setActiveCardIndex(Math.max(0, activeCardIndex - 1))}
                                        className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/10 transition-all disabled:opacity-20"
                                        disabled={activeCardIndex === 0}
                                    >
                                        <ChevronRight size={20} className="rotate-180" />
                                    </button>
                                    <button 
                                        onClick={() => setActiveCardIndex(Math.min(presentation.cards.length - 1, activeCardIndex + 1))}
                                        className={`w-32 py-3 rounded-full flex items-center justify-center space-x-2 font-black uppercase tracking-widest text-[10px] transition-all ${activeCardIndex === presentation.cards.length - 1 ? 'bg-white/10' : currentTheme.primary}`}
                                        disabled={activeCardIndex === presentation.cards.length - 1}
                                    >
                                        <span>{activeCardIndex === presentation.cards.length - 1 ? 'End Flow' : 'Next Card'}</span>
                                        {activeCardIndex !== presentation.cards.length - 1 && <ArrowRight size={14} />}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default GammaEngine;
