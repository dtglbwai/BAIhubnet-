import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
    Moon, Sun, Star, Compass, Map, Users, Sparkles, MessageSquare, 
    Zap, ArrowRight, ChevronRight, Globe,
    Shield, Activity
} from 'lucide-react';

interface AstroTool {
    id: string;
    name: string;
    icon: React.ReactNode;
    color: string;
    bg: string;
    description: string;
    features: string[];
    status: 'Operational' | 'Refining' | 'Beta';
}

const AstrologyAILab: React.FC = () => {
    const [activeTab, setActiveTab] = useState<string>('messenger');

    const tools: AstroTool[] = [
        {
            id: 'messenger',
            name: 'Cosmic Messenger',
            icon: <MessageSquare size={20} />,
            color: 'text-purple-400',
            bg: 'bg-purple-950/40',
            description: 'AI spiritual guide that provides personalized wisdom based on your unique celestial signature and current transits.',
            features: ['Chart-aware Chat', 'Spiritual Guidance', 'Dream Interpretation', 'Daily Affirmations'],
            status: 'Operational'
        },
        {
            id: 'natal',
            name: 'Natal Navigator',
            icon: <Map size={20} />,
            color: 'text-amber-400',
            bg: 'bg-amber-950/40',
            description: 'Hyper-precise birth chart generation and AI-driven deep-dive interpretations of planetary positions and aspects.',
            features: ['Natal Chart Gen', 'Aspect Analysis', 'House Placements', 'Karmic Insights'],
            status: 'Operational'
        },
        {
            id: 'destiny',
            name: 'Daily Destiny',
            icon: <Sun size={20} />,
            color: 'text-orange-400',
            bg: 'bg-orange-950/40',
            description: 'Personalized AI horoscopes that analyze the real-time movement of planets against your birth chart.',
            features: ['Daily Forecasts', 'Lunar Tracking', 'Lucky Indicators', 'Energy Weather'],
            status: 'Operational'
        },
        {
            id: 'synergy',
            name: 'Synastry Synergy',
            icon: <Users size={20} />,
            color: 'text-rose-400',
            bg: 'bg-rose-950/40',
            description: 'Analyzing the interplay between two charts to reveal relationship dynamics, strengths, and soul-level connections.',
            features: ['Compatibility Scores', 'Relationship Mapping', 'Growth Areas', 'Soulmate Potential'],
            status: 'Beta'
        },
        {
            id: 'tracer',
            name: 'Transit Tracer',
            icon: <Compass size={20} />,
            color: 'text-indigo-400',
            bg: 'bg-indigo-950/40',
            description: 'Monitor real-time planetary transits and receive AI alerts on significant cosmic shifts affecting your life.',
            features: ['Retrograde Alerts', 'Eclipse Tracking', 'Planetary Ingress', 'Transit Reports'],
            status: 'Refining'
        }
    ];

    const currentTool = tools.find(t => t.id === activeTab) || tools[0];

    return (
        <div className="min-h-screen bg-[#050508] p-4 md:p-8 animate-in fade-in duration-1000 text-slate-200 selection:bg-purple-500/30">
            <div className="max-w-7xl mx-auto space-y-10">
                {/* Celestial Header */}
                <div className="relative rounded-[3.5rem] p-12 overflow-hidden border border-white/5 bg-gradient-to-br from-slate-950 to-purple-950/30">
                    <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-purple-600/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3 pointer-events-none" />
                    <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-amber-600/5 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/4 pointer-events-none" />
                    
                    <div className="relative z-10 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-10">
                        <div className="space-y-6 max-w-2xl">
                            <div className="flex items-center space-x-3">
                                <div className="w-12 h-12 bg-purple-600/20 border border-purple-500/30 rounded-2xl flex items-center justify-center shadow-2xl shadow-purple-900/20">
                                    <Star size={24} className="text-purple-400" fill="currentColor" />
                                </div>
                                <div>
                                    <h2 className="text-[10px] font-black uppercase tracking-[0.5em] text-purple-400/80">Celestial Intelligence</h2>
                                    <span className="text-sm font-black tracking-widest text-slate-400">ASTROLOGY AI LAB</span>
                                </div>
                            </div>
                            <h1 className="text-5xl md:text-7xl font-black tracking-tighter leading-none">
                                DECODE THE <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-amber-200 to-rose-400">COSMOS</span>
                            </h1>
                            <p className="text-slate-400 text-xl leading-relaxed font-medium">
                                Melding ancient wisdom with state-of-the-art neural networks to provide unprecedented spiritual clarity and predictive insight.
                            </p>
                            <div className="flex flex-wrap gap-4 pt-4">
                                <button className="bg-white text-slate-950 px-10 py-5 rounded-2xl font-black text-xs uppercase tracking-widest hover:scale-105 transition-all shadow-2xl shadow-white/5">
                                    Generate Your Chart
                                </button>
                                <button className="bg-white/5 text-white border border-white/10 px-10 py-5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-white/10 transition-all backdrop-blur-sm">
                                    Explore Transits
                                </button>
                            </div>
                        </div>

                        {/* Real-time Widget */}
                        <div className="bg-white/5 border border-white/10 rounded-[2.5rem] p-8 backdrop-blur-md space-y-6 w-full lg:w-80 shadow-2xl">
                            <div className="flex justify-between items-center">
                                <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">Current Sky</span>
                                <div className="flex space-x-1">
                                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-lg shadow-emerald-500/50" />
                                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500/30" />
                                </div>
                            </div>
                            <div className="space-y-4">
                                {[
                                    { planet: 'Sun', sign: 'Cancer', deg: '06°' },
                                    { planet: 'Moon', sign: 'Aries', deg: '12°' },
                                    { planet: 'Mercury', sign: 'Leo', deg: '02°' },
                                ].map((item, i) => (
                                    <div key={i} className="flex justify-between items-center group cursor-pointer">
                                        <div className="flex items-center space-x-3">
                                            <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 group-hover:text-amber-400 transition-colors">
                                                {item.planet === 'Sun' ? <Sun size={14} /> : item.planet === 'Moon' ? <Moon size={14} /> : <Zap size={14} />}
                                            </div>
                                            <span className="text-xs font-bold text-slate-300 group-hover:text-white">{item.planet}</span>
                                        </div>
                                        <span className="text-[10px] font-black text-slate-500 uppercase tracking-wider">{item.sign} {item.deg}</span>
                                    </div>
                                ))}
                            </div>
                            <div className="pt-4 border-t border-white/10">
                                <div className="flex items-center space-x-2 text-purple-400">
                                    <Sparkles size={14} />
                                    <span className="text-[10px] font-black uppercase tracking-widest">Aura Alignment: 94%</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Main Workspace */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                    {/* Navigation Rail */}
                    <div className="lg:col-span-4 space-y-4">
                        <div className="px-4">
                            <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500 mb-4">Mystic Modules</h3>
                        </div>
                        <div className="space-y-3">
                            {tools.map((tool) => (
                                <button
                                    key={tool.id}
                                    onClick={() => setActiveTab(tool.id)}
                                    className={`w-full flex items-center p-5 rounded-[2rem] border transition-all text-left group ${
                                        activeTab === tool.id 
                                        ? 'bg-white/10 border-white/20 shadow-2xl scale-[1.02]' 
                                        : 'bg-white/5 border-transparent hover:bg-white/[0.07] hover:border-white/10'
                                    }`}
                                >
                                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all ${
                                        activeTab === tool.id ? 'bg-purple-600 text-white shadow-xl shadow-purple-600/20' : 'bg-slate-900 text-slate-500'
                                    }`}>
                                        {tool.icon}
                                    </div>
                                    <div className="ml-5 flex-1">
                                        <div className="flex items-center justify-between">
                                            <span className={`text-sm font-black uppercase tracking-tight ${activeTab === tool.id ? 'text-white' : 'text-slate-400 group-hover:text-slate-200'}`}>
                                                {tool.name}
                                            </span>
                                            {tool.status !== 'Operational' && (
                                                <span className={`text-[8px] font-black px-2 py-0.5 rounded-md uppercase border ${
                                                    tool.status === 'Beta' ? 'border-amber-500/30 text-amber-500' : 'border-indigo-500/30 text-indigo-500'
                                                }`}>
                                                    {tool.status}
                                                </span>
                                            )}
                                        </div>
                                        <p className="text-[10px] font-bold text-slate-500 mt-1 uppercase tracking-wider line-clamp-1">{tool.description}</p>
                                    </div>
                                    <ChevronRight size={18} className={`ml-2 transition-all ${activeTab === tool.id ? 'text-purple-400 translate-x-1' : 'text-slate-700 opacity-0 group-hover:opacity-100'}`} />
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Viewport Area */}
                    <div className="lg:col-span-8">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeTab}
                                initial={{ opacity: 0, scale: 0.98 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.98 }}
                                className="bg-white/5 border border-white/10 rounded-[3.5rem] p-10 min-h-[650px] relative overflow-hidden shadow-2xl backdrop-blur-sm"
                            >
                                <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-purple-600/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />
                                
                                <div className="relative z-10 h-full flex flex-col">
                                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
                                        <div className="space-y-2">
                                            <div className="flex items-center space-x-2">
                                                <div className={`p-2 rounded-lg bg-white/5 ${currentTool.color}`}>
                                                    {currentTool.icon}
                                                </div>
                                                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500">
                                                    Module // {currentTool.name}
                                                </span>
                                            </div>
                                            <h2 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tighter leading-none italic">
                                                {currentTool.name.split(' ')[0]} <span className={currentTool.color}>{currentTool.name.split(' ')[1]}</span>
                                            </h2>
                                        </div>
                                        <div className="flex items-center space-x-3">
                                            <button className="w-12 h-12 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center hover:bg-white/10 transition-all text-slate-400">
                                                <Globe size={18} />
                                            </button>
                                            <button className="w-12 h-12 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center hover:bg-white/10 transition-all text-slate-400">
                                                <Shield size={18} />
                                            </button>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center flex-1">
                                        <div className="space-y-8">
                                            <p className="text-xl text-slate-400 leading-relaxed font-medium">
                                                {currentTool.description}
                                            </p>
                                            <div className="grid grid-cols-1 gap-4">
                                                {currentTool.features.map((feat, i) => (
                                                    <div key={i} className="flex items-center space-x-4 bg-white/5 p-5 rounded-[1.5rem] border border-white/5 group hover:border-white/10 transition-all">
                                                        <div className={`w-3 h-3 rounded-full blur-[2px] ${currentTool.color.replace('text-', 'bg-')}`} />
                                                        <span className="text-xs font-black uppercase tracking-[0.15em] text-slate-300 group-hover:text-white transition-colors">{feat}</span>
                                                    </div>
                                                ))}
                                            </div>
                                            <button className={`w-full md:w-auto px-10 py-5 rounded-2xl font-black text-xs uppercase tracking-widest text-white shadow-2xl transition-all hover:scale-[1.03] flex items-center justify-center space-x-3 ${currentTool.color.replace('text-', 'bg-')}`}>
                                                <span>Initialize {currentTool.name.split(' ')[1]}</span>
                                                <ArrowRight size={18} />
                                            </button>
                                        </div>

                                        <div className="relative aspect-square">
                                            <div className="absolute inset-0 bg-purple-500/10 rounded-full blur-[80px] animate-pulse" />
                                            <div className="relative w-full h-full bg-slate-900/50 border border-white/10 rounded-[3rem] p-10 flex flex-col justify-between shadow-inner overflow-hidden group">
                                                <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }} />
                                                
                                                <div className="flex justify-between items-center relative z-10">
                                                    <div className="w-14 h-14 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center">
                                                        <Sparkles size={28} className="text-white/20 animate-spin-slow" />
                                                    </div>
                                                    <div className="text-[10px] font-mono text-white/30 uppercase tracking-[0.3em]">Neural_Inference_V4</div>
                                                </div>

                                                <div className="flex flex-col items-center justify-center space-y-4 relative z-10 py-10">
                                                    <div className={`text-7xl font-black tracking-tighter ${currentTool.color} group-hover:scale-110 transition-transform duration-700`}>
                                                        {activeTab === 'messenger' ? '92%' : activeTab === 'natal' ? '12H' : '88%'}
                                                    </div>
                                                    <div className="text-xs font-black uppercase tracking-[0.3em] text-slate-500">
                                                        {activeTab === 'messenger' ? 'Sync Probability' : activeTab === 'natal' ? 'Processing Time' : 'Alignment Score'}
                                                    </div>
                                                </div>

                                                <div className="space-y-4 relative z-10">
                                                    <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                                                        <div className="h-full w-4/5 bg-gradient-to-r from-purple-600 to-rose-400" />
                                                    </div>
                                                    <div className="flex justify-between items-end">
                                                        <div className="space-y-1">
                                                            <div className="text-[9px] font-black text-white/40 uppercase tracking-widest">Node Latency</div>
                                                            <div className="text-lg font-mono text-white tracking-tight">18.4ms</div>
                                                        </div>
                                                        <Activity size={40} className="text-white/5" />
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </div>

                {/* Lab Footnote */}
                <div className="bg-purple-950/20 border border-purple-500/10 rounded-[2.5rem] p-10 flex flex-col md:flex-row justify-between items-center gap-8 shadow-2xl">
                    <div className="space-y-2 text-center md:text-left">
                        <h4 className="text-xl font-black uppercase tracking-tight">Ready for a Deep Dive?</h4>
                        <p className="text-slate-500 font-medium max-w-md">Our enterprise-grade celestial engine processes millions of calculations per second for maximum precision.</p>
                    </div>
                    <button className="bg-purple-600 text-white px-10 py-5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-purple-500 transition-all shadow-xl shadow-purple-600/20 shrink-0">
                        Connect Astrology API
                    </button>
                </div>
            </div>
            
            <style dangerouslySetInnerHTML={{ __html: `
                @keyframes spin-slow {
                    from { transform: rotate(0deg); }
                    to { transform: rotate(360deg); }
                }
                .animate-spin-slow {
                    animation: spin-slow 12s linear infinite;
                }
                .no-scrollbar::-webkit-scrollbar {
                    display: none;
                }
                .no-scrollbar {
                    -ms-overflow-style: none;
                    scrollbar-width: none;
                }
            `}} />
        </div>
    );
};

export default AstrologyAILab;
