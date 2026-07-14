import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
    Sparkles, Image as ImageIcon, Video, ArrowRight, MessageSquare,
    Star, Palette, Music, Film, Camera, Wand2, Box, Send, Globe,
    ExternalLink, Layers, Workflow
} from 'lucide-react';

interface HappyTool {
    id: string;
    name: string;
    icon: React.ReactNode;
    color: string;
    bg: string;
    description: string;
    features: string[];
    status: 'Active' | 'Beta' | 'Legacy';
}

const HappyHorseHub: React.FC = () => {
    const [activeTool, setActiveTool] = useState<string>('gallop');

    const tools: HappyTool[] = [
        {
            id: 'gallop',
            name: 'Gallop Chat 1.1',
            icon: <MessageSquare size={20} />,
            color: 'text-orange-500',
            bg: 'bg-orange-50',
            description: 'Hyper-responsive conversational intelligence designed for creative brainstorming and complex logic solving.',
            features: ['Infinite Context', 'Voice-to-Prompt', 'Multi-Persona Mode', 'Real-time Web Sync'],
            status: 'Active'
        },
        {
            id: 'prism',
            name: 'Prism Vision',
            icon: <ImageIcon size={20} />,
            color: 'text-pink-500',
            bg: 'bg-pink-50',
            description: 'Advanced image synthesis engine utilizing the Happy Horse 1.1 diffusion model for ultra-high fidelity art.',
            features: ['8K Upscaling', 'Variable Aspect Ratios', 'Texture Mapping', 'Style Consistency'],
            status: 'Active'
        },
        {
            id: 'kinetic',
            name: 'Kinetic Motion',
            icon: <Video size={20} />,
            color: 'text-purple-500',
            bg: 'bg-purple-50',
            description: 'Cinematic video generation with temporal stability and physics-aware motion interpolation.',
            features: ['60FPS Rendering', 'Virtual Camera Control', 'Dynamic Lighting', 'Sound FX Sync'],
            status: 'Beta'
        },
        {
            id: 'sonic',
            name: 'Sonic Studio',
            icon: <Music size={20} />,
            color: 'text-blue-500',
            bg: 'bg-blue-50',
            description: 'Professional-grade audio and music generation for creators, scoring films, and ambient soundscapes.',
            features: ['Instrument Isolation', 'Mastering Engine', 'Genre Synthesis', 'Voice Cloning'],
            status: 'Active'
        },
        {
            id: 'forge',
            name: 'Forge Layout',
            icon: <Palette size={20} />,
            color: 'text-emerald-500',
            bg: 'bg-emerald-50',
            description: 'Automated UI/UX design and architectural blueprint generation from simple text descriptions.',
            features: ['Responsive Prototyping', 'Component Export', 'Theme Orchestration', 'Asset Generation'],
            status: 'Active'
        }
    ];

    const currentTool = tools.find(t => t.id === activeTool) || tools[0];

    return (
        <div className="min-h-screen bg-[#faf9f6] p-4 md:p-8 animate-in fade-in duration-700 font-sans">
            <div className="max-w-7xl mx-auto space-y-8">
                {/* Brand Header */}
                <div className="bg-[#ff6b35] rounded-[3rem] p-12 text-white relative overflow-hidden shadow-2xl">
                    <div className="absolute right-0 top-0 w-[600px] h-[600px] bg-white/10 rounded-full blur-[100px] translate-x-1/3 -translate-y-1/3" />
                    <div className="absolute left-0 bottom-0 w-[400px] h-[400px] bg-orange-400/20 rounded-full blur-[80px] -translate-x-1/4 translate-y-1/4" />
                    
                    <div className="relative z-10 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-10">
                        <div className="space-y-6 max-w-2xl">
                            <div className="flex items-center space-x-3">
                                <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-lg transform -rotate-6">
                                    <Star size={28} className="text-[#ff6b35]" fill="currentColor" />
                                </div>
                                <div>
                                    <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-orange-100">Happy Horse Art</h2>
                                    <span className="text-xl font-black tracking-tighter">1.1 AI UNIVERSE</span>
                                </div>
                            </div>
                            <h1 className="text-5xl md:text-7xl font-black tracking-tighter leading-none uppercase italic">
                                Unleash <span className="text-white/60">Creative</span> <br />
                                Momentum
                            </h1>
                            <p className="text-orange-50 text-xl leading-relaxed font-medium max-w-lg">
                                The ultimate creative ecosystem powered by the Happy Horse 1.1 engine. Synchronized tools for a seamless artistic workflow.
                            </p>
                            <div className="flex flex-wrap gap-4 pt-4">
                                <button className="bg-white text-[#ff6b35] px-10 py-5 rounded-2xl font-black text-xs uppercase tracking-widest hover:scale-105 transition-all shadow-xl shadow-orange-900/10">
                                    Start Galloping
                                </button>
                                <button className="bg-orange-600/50 backdrop-blur-md text-white border border-white/20 px-10 py-5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-orange-600/70 transition-all">
                                    View Gallery
                                </button>
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4 shrink-0">
                            {[
                                { icon: <Wand2 size={24} />, label: 'Magic' },
                                { icon: <Camera size={24} />, label: 'Studio' },
                                { icon: <Box size={24} />, label: 'Assets' },
                                { icon: <Workflow size={24} />, label: 'Flow' }
                            ].map((item, i) => (
                                <div key={i} className="bg-white/10 backdrop-blur-xl border border-white/20 p-8 rounded-[2.5rem] flex flex-col items-center justify-center space-y-3 w-32 h-32 hover:bg-white/20 transition-all cursor-pointer group">
                                    <div className="text-white group-hover:scale-110 transition-transform">{item.icon}</div>
                                    <span className="text-[10px] font-black uppercase tracking-widest text-orange-100">{item.label}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Engine Selector */}
                <div className="flex flex-wrap gap-3 pb-2 overflow-x-auto no-scrollbar">
                    {tools.map((tool) => (
                        <button
                            key={tool.id}
                            onClick={() => setActiveTool(tool.id)}
                            className={`flex items-center space-x-3 px-6 py-4 rounded-2xl border transition-all whitespace-nowrap ${
                                activeTool === tool.id 
                                ? 'bg-white border-[#ff6b35] shadow-lg text-[#ff6b35] ring-4 ring-orange-50' 
                                : 'bg-white border-slate-200 text-slate-500 hover:border-slate-300'
                            }`}
                        >
                            <div className={`${activeTool === tool.id ? tool.color : 'text-slate-400'}`}>
                                {tool.icon}
                            </div>
                            <span className="text-xs font-black uppercase tracking-wider">{tool.name}</span>
                        </button>
                    ))}
                </div>

                {/* Workspace Content */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Tool Info Card */}
                    <div className="lg:col-span-1 space-y-6">
                        <motion.div
                            key={activeTool}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className={`${currentTool.bg} rounded-[2.5rem] p-10 border border-slate-100 h-full relative overflow-hidden`}
                        >
                            <div className="relative z-10 space-y-8">
                                <div className="flex justify-between items-start">
                                    <div className={`w-16 h-16 rounded-[1.5rem] bg-white flex items-center justify-center shadow-lg ${currentTool.color}`}>
                                        {currentTool.icon}
                                    </div>
                                    <span className="bg-white/50 backdrop-blur-sm px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest text-slate-500 border border-white/50">
                                        {currentTool.status}
                                    </span>
                                </div>
                                <div className="space-y-4">
                                    <h2 className="text-3xl font-black text-slate-900 tracking-tighter uppercase leading-none">
                                        {currentTool.name}
                                    </h2>
                                    <p className="text-slate-600 font-medium leading-relaxed">
                                        {currentTool.description}
                                    </p>
                                </div>
                                <div className="space-y-3">
                                    {currentTool.features.map((feat, i) => (
                                        <div key={i} className="flex items-center space-x-3 bg-white/60 p-4 rounded-2xl border border-white">
                                            <div className={`w-1.5 h-1.5 rounded-full ${currentTool.color.replace('text-', 'bg-')}`} />
                                            <span className="text-[10px] font-black uppercase tracking-wider text-slate-700">{feat}</span>
                                        </div>
                                    ))}
                                </div>
                                <button className={`w-full py-5 rounded-2xl font-black text-xs uppercase tracking-widest text-white shadow-xl hover:scale-[1.02] transition-all flex items-center justify-center space-x-3 ${currentTool.color.replace('text-', 'bg-')}`}>
                                    <span>Enter Workspace</span>
                                    <ArrowRight size={16} />
                                </button>
                            </div>
                        </motion.div>
                    </div>

                    {/* Simulation/Visual Area */}
                    <div className="lg:col-span-2">
                        <div className="bg-white rounded-[3rem] border border-slate-100 shadow-sm p-2 h-full min-h-[500px] flex flex-col">
                            {/* Inner Toolbar */}
                            <div className="flex items-center justify-between p-6 border-b border-slate-50">
                                <div className="flex items-center space-x-4">
                                    <div className="flex space-x-1.5">
                                        <div className="w-2 h-2 rounded-full bg-slate-200" />
                                        <div className="w-2 h-2 rounded-full bg-slate-200" />
                                        <div className="w-2 h-2 rounded-full bg-slate-200" />
                                    </div>
                                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Inference Lab // 1.1-Turbo</span>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <div className="w-8 h-8 rounded-lg bg-slate-50 flex items-center justify-center text-slate-400">
                                        <Layers size={14} />
                                    </div>
                                    <div className="w-8 h-8 rounded-lg bg-slate-50 flex items-center justify-center text-slate-400">
                                        <ExternalLink size={14} />
                                    </div>
                                </div>
                            </div>

                            {/* Main Simulation View */}
                            <div className="flex-1 p-8 flex flex-col justify-center items-center text-center space-y-6 relative overflow-hidden">
                                <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#ff6b35 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
                                
                                <div className="relative group cursor-pointer">
                                    <div className={`absolute inset-0 ${currentTool.color.replace('text-', 'bg-')} blur-[80px] opacity-20 group-hover:opacity-40 transition-opacity`} />
                                    <div className="relative w-48 h-48 bg-slate-50 rounded-[3rem] border border-slate-100 flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform duration-500">
                                        <div className={`${currentTool.color}`}>
                                            {React.cloneElement(currentTool.icon as React.ReactElement, { size: 64, strokeWidth: 1.5 })}
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-2 max-w-md relative z-10">
                                    <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight">System Ready</h3>
                                    <p className="text-slate-500 text-sm font-medium">
                                        Happy Horse 1.1 Engine is initialized and calibrated for {currentTool.name}. Start a new session to begin your creative journey.
                                    </p>
                                </div>

                                <div className="w-full max-w-lg bg-slate-50 border border-slate-100 rounded-3xl p-4 flex items-center space-x-3 focus-within:ring-2 focus-within:ring-orange-200 transition-all">
                                    <div className="w-10 h-10 rounded-2xl bg-white border border-slate-100 flex items-center justify-center text-slate-400">
                                        <Sparkles size={18} />
                                    </div>
                                    <input 
                                        type="text" 
                                        placeholder={`Describe your vision for ${currentTool.name}...`}
                                        className="bg-transparent border-none focus:ring-0 flex-1 text-sm font-medium text-slate-600 placeholder:text-slate-300"
                                    />
                                    <button className="w-10 h-10 rounded-2xl bg-[#ff6b35] text-white flex items-center justify-center shadow-lg hover:scale-105 transition-all">
                                        <Send size={18} />
                                    </button>
                                </div>

                                <div className="flex gap-8 pt-4">
                                    <div className="text-center">
                                        <div className="text-2xl font-black text-slate-900 tracking-tighter">0.82s</div>
                                        <div className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Latency</div>
                                    </div>
                                    <div className="text-center">
                                        <div className="text-2xl font-black text-slate-900 tracking-tighter">99.9%</div>
                                        <div className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Uptime</div>
                                    </div>
                                    <div className="text-center">
                                        <div className="text-2xl font-black text-slate-900 tracking-tighter">v1.1.2</div>
                                        <div className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Version</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Feature Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {[
                        { title: 'Neural Canvas', desc: 'Real-time drawing', icon: <Palette size={20} /> },
                        { title: 'Motion Flow', desc: 'Video upscaling', icon: <Film size={20} /> },
                        { title: 'Sonic Wave', desc: 'Beat synthesis', icon: <Music size={20} /> },
                        { title: 'Cloud Sync', desc: 'Instant backup', icon: <Globe size={20} /> },
                    ].map((feature, i) => (
                        <div key={i} className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-md transition-all group">
                            <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-400 group-hover:text-[#ff6b35] group-hover:bg-orange-50 transition-all mb-4">
                                {feature.icon}
                            </div>
                            <h4 className="text-xs font-black uppercase tracking-wider text-slate-900 mb-1">{feature.title}</h4>
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{feature.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default HappyHorseHub;
