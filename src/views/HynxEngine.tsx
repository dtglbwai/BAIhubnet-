import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
    Zap, Sparkles, Image as ImageIcon, Video, Mic, Code2, Search, 
    Layers, Cpu, Globe, ArrowRight, MessageSquare,
    ChevronRight, ExternalLink, BarChart3, Shield, Workflow
} from 'lucide-react';

interface HynxTool {
    id: string;
    name: string;
    icon: React.ReactNode;
    color: string;
    description: string;
    features: string[];
    status: 'Operational' | 'Beta' | 'New';
}

const HynxEngine: React.FC = () => {
    const [activeTool, setActiveTool] = useState<string>('nexus');

    const tools: HynxTool[] = [
        {
            id: 'nexus',
            name: 'Nexus Chat',
            icon: <MessageSquare size={20} />,
            color: 'text-indigo-500',
            description: 'Unified conversational intelligence powered by leading LLMs including Gemini 2.0, Claude 3.5, and DeepSeek V3.',
            features: ['Multi-model switching', 'Web-grounding', 'Document Analysis', 'Voice Interaction'],
            status: 'Operational'
        },
        {
            id: 'spectrum',
            name: 'Spectrum Gen',
            icon: <ImageIcon size={20} />,
            color: 'text-rose-500',
            description: 'Hyper-realistic image synthesis and editing with native support for Flux, SDXL, and Midjourney DXL.',
            features: ['4K Generation', 'In-painting', 'Style Transfer', 'Vector Export'],
            status: 'Operational'
        },
        {
            id: 'motion',
            name: 'Motion Forge',
            icon: <Video size={20} />,
            color: 'text-amber-500',
            description: 'Next-gen video generation for cinematic storytelling, marketing, and professional content creation.',
            features: ['Text-to-Video', 'Image-to-Video', 'Frame interpolation', '4K Rendering'],
            status: 'Beta'
        },
        {
            id: 'vocalize',
            name: 'Vocalize AI',
            icon: <Mic size={20} />,
            color: 'text-emerald-500',
            description: 'Natural language speech synthesis and instant voice cloning with emotional depth and nuance.',
            features: ['100+ Languages', 'Voice Cloning', 'Emotional Tuning', 'SRT Support'],
            status: 'Operational'
        },
        {
            id: 'logic',
            name: 'Logic Lab',
            icon: <Code2 size={20} />,
            color: 'text-blue-500',
            description: 'Advanced development environment for coding, debugging, and architecting complex software systems.',
            features: ['Context-aware Debugging', 'Boilerplate Gen', 'Code Explanation', 'PR Reviewer'],
            status: 'New'
        },
        {
            id: 'insight',
            name: 'Deep Insight',
            icon: <Search size={20} />,
            color: 'text-cyan-500',
            description: 'AI-powered search engine that synthesizes the web into actionable insights and accurate reports.',
            features: ['Real-time Web Search', 'Citation Tracking', 'Trend Analysis', 'Report Builder'],
            status: 'Operational'
        }
    ];

    const currentTool = tools.find(t => t.id === activeTool) || tools[0];

    return (
        <div className="min-h-screen bg-slate-50 p-4 md:p-8 animate-in fade-in duration-700">
            <div className="max-w-7xl mx-auto space-y-8">
                {/* Hero Header */}
                <div className="bg-slate-950 rounded-[3rem] p-12 text-white relative overflow-hidden shadow-2xl border border-slate-800">
                    <div className="absolute right-0 top-0 w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none translate-x-1/2 -translate-y-1/2" />
                    <div className="absolute left-1/4 bottom-0 w-[300px] h-[300px] bg-rose-600/10 rounded-full blur-[100px] pointer-events-none translate-y-1/2" />
                    
                    <div className="relative z-10 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8">
                        <div className="space-y-6 max-w-2xl">
                            <div className="flex items-center space-x-3">
                                <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-600/30">
                                    <Zap size={24} fill="white" />
                                </div>
                                <span className="text-[11px] font-black uppercase tracking-[0.3em] text-indigo-400">Hynx Unified Hub</span>
                            </div>
                            <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter leading-none">
                                All AI <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-rose-300 to-amber-200">Unified</span> in One Place
                            </h1>
                            <p className="text-slate-400 text-lg leading-relaxed font-medium">
                                Hynx aggregates the world's most powerful AI models and tools into a single, seamless workspace for creators, developers, and visionaries.
                            </p>
                            <div className="flex flex-wrap gap-4 pt-4">
                                <button className="bg-white text-slate-950 px-8 py-4 rounded-2xl font-black text-xs uppercase tracking-widest hover:scale-105 transition-all shadow-xl">
                                    Start Creating
                                </button>
                                <button className="bg-slate-800 text-white border border-slate-700 px-8 py-4 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-slate-700 transition-all">
                                    Explore Docs
                                </button>
                            </div>
                        </div>
                        <div className="hidden lg:grid grid-cols-2 gap-4 shrink-0">
                            {[
                                { icon: <Shield size={20} />, label: 'Secure' },
                                { icon: <Globe size={20} />, label: 'Global' },
                                { icon: <Cpu size={20} />, label: 'Powerful' },
                                { icon: <Workflow size={20} />, label: 'Fluid' }
                            ].map((item, i) => (
                                <div key={i} className="bg-white/5 border border-white/10 p-6 rounded-3xl flex flex-col items-center justify-center space-y-2 backdrop-blur-sm">
                                    <div className="text-indigo-400">{item.icon}</div>
                                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">{item.label}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Main Workspace Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    {/* Tool Navigation Sidebar */}
                    <div className="lg:col-span-4 space-y-4">
                        <div className="px-4 mb-2">
                            <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-400">Available Modules</h3>
                        </div>
                        <div className="space-y-2">
                            {tools.map((tool) => (
                                <button
                                    key={tool.id}
                                    onClick={() => setActiveTool(tool.id)}
                                    className={`w-full flex items-center p-4 rounded-[1.5rem] border transition-all text-left group ${
                                        activeTool === tool.id 
                                        ? 'bg-white border-indigo-200 shadow-xl shadow-indigo-500/5 scale-[1.02]' 
                                        : 'bg-white/50 border-transparent hover:border-slate-200 hover:bg-white'
                                    }`}
                                >
                                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all ${
                                        activeTool === tool.id ? 'bg-indigo-600 text-white shadow-lg' : `bg-slate-100 ${tool.color}`
                                    }`}>
                                        {tool.icon}
                                    </div>
                                    <div className="ml-4 flex-1">
                                        <div className="flex items-center justify-between">
                                            <span className={`text-sm font-black uppercase tracking-tight ${activeTool === tool.id ? 'text-indigo-950' : 'text-slate-600'}`}>
                                                {tool.name}
                                            </span>
                                            {tool.status !== 'Operational' && (
                                                <span className={`text-[8px] font-black px-1.5 py-0.5 rounded-md uppercase ${
                                                    tool.status === 'Beta' ? 'bg-amber-100 text-amber-700' : 'bg-emerald-100 text-emerald-700'
                                                }`}>
                                                    {tool.status}
                                                </span>
                                            )}
                                        </div>
                                        <p className="text-[10px] font-bold text-slate-400 truncate mt-0.5 uppercase tracking-wider">{tool.description}</p>
                                    </div>
                                    <ChevronRight size={16} className={`ml-2 transition-all ${activeTool === tool.id ? 'text-indigo-600 translate-x-1' : 'text-slate-300 opacity-0 group-hover:opacity-100'}`} />
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Tool Detail Workspace */}
                    <div className="lg:col-span-8">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeTool}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="bg-white rounded-[3rem] border border-slate-200 shadow-sm p-10 min-h-[600px] relative overflow-hidden"
                            >
                                <div className="absolute right-0 top-0 w-64 h-64 bg-slate-50 rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none" />
                                
                                <div className="relative z-10 space-y-10">
                                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                                        <div className="space-y-2">
                                            <div className="flex items-center space-x-2">
                                                <div className={`p-2 rounded-lg bg-slate-50 ${currentTool.color}`}>
                                                    {currentTool.icon}
                                                </div>
                                                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Hynx Workspace // {currentTool.name}</span>
                                            </div>
                                            <h2 className="text-3xl md:text-5xl font-black text-slate-950 uppercase tracking-tighter leading-none">
                                                {currentTool.name.split(' ')[0]} <span className={currentTool.color}>{currentTool.name.split(' ')[1]}</span>
                                            </h2>
                                        </div>
                                        <div className="flex items-center space-x-3">
                                            <button className="p-3 bg-slate-50 border border-slate-200 rounded-2xl hover:bg-slate-100 transition-all text-slate-600">
                                                <Layers size={18} />
                                            </button>
                                            <button className="p-3 bg-slate-50 border border-slate-200 rounded-2xl hover:bg-slate-100 transition-all text-slate-600">
                                                <ExternalLink size={18} />
                                            </button>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                                        <div className="space-y-6">
                                            <p className="text-lg text-slate-600 leading-relaxed font-medium">
                                                {currentTool.description}
                                            </p>
                                            <div className="space-y-3">
                                                {currentTool.features.map((feat, i) => (
                                                    <div key={i} className="flex items-center space-x-3 bg-slate-50 p-4 rounded-2xl border border-slate-100">
                                                        <div className={`w-2 h-2 rounded-full ${currentTool.color.replace('text-', 'bg-')}`} />
                                                        <span className="text-xs font-black uppercase tracking-wider text-slate-700">{feat}</span>
                                                    </div>
                                                ))}
                                            </div>
                                            <button className={`w-full md:w-auto px-8 py-4 rounded-2xl font-black text-xs uppercase tracking-widest text-white shadow-xl transition-all hover:scale-[1.02] flex items-center justify-center space-x-2 ${currentTool.color.replace('text-', 'bg-')}`}>
                                                <span>Launch {currentTool.name}</span>
                                                <ArrowRight size={16} />
                                            </button>
                                        </div>

                                        <div className="aspect-square bg-slate-900 rounded-[2.5rem] p-8 border border-slate-800 shadow-inner relative group overflow-hidden">
                                            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                                            <div className="h-full flex flex-col justify-between relative z-10">
                                                <div className="flex justify-between items-center">
                                                    <div className="w-12 h-12 bg-white/5 rounded-xl border border-white/10 flex items-center justify-center">
                                                        <Sparkles size={24} className="text-white/20" />
                                                    </div>
                                                    <div className="text-[9px] font-mono text-white/30 uppercase tracking-widest">Inference_Core_Active</div>
                                                </div>
                                                <div className="space-y-4">
                                                    <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                                                        <div className="h-full w-2/3 bg-indigo-500 animate-pulse" />
                                                    </div>
                                                    <div className="flex justify-between items-end">
                                                        <div className="space-y-1">
                                                            <div className="text-[10px] font-black text-white/50 uppercase tracking-widest">Active Latency</div>
                                                            <div className="text-xl font-mono text-white">0.42ms</div>
                                                        </div>
                                                        <BarChart3 size={48} className="text-white/10" />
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

                {/* Ecosystem Stats */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {[
                        { label: 'Integrated Models', value: '150+', icon: <Layers size={24} />, color: 'bg-indigo-50 text-indigo-600' },
                        { label: 'Processing Speed', value: '1.2 PB/s', icon: <Cpu size={24} />, color: 'bg-rose-50 text-rose-600' },
                        { label: 'Active Sessions', value: '42.8k', icon: <Activity size={24} />, color: 'bg-amber-50 text-amber-600' },
                    ].map((stat, i) => (
                        <div key={i} className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm flex items-center justify-between group hover:shadow-md transition-all">
                            <div className="space-y-1">
                                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">{stat.label}</p>
                                <h4 className="text-3xl font-black text-slate-900 tracking-tighter">{stat.value}</h4>
                            </div>
                            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-transform group-hover:rotate-12 ${stat.color}`}>
                                {stat.icon}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Footer Teaser */}
                <div className="bg-indigo-600 rounded-[2.5rem] p-10 text-center text-white space-y-6 shadow-2xl shadow-indigo-500/20">
                    <h3 className="text-2xl font-black uppercase tracking-tighter">Ready to scale your intelligence?</h3>
                    <p className="text-indigo-100 max-w-xl mx-auto font-medium">Join 50,000+ teams using Hynx to power their next-generation AI applications.</p>
                    <div className="flex justify-center space-x-4">
                        <button className="bg-white text-indigo-600 px-10 py-4 rounded-2xl font-black text-xs uppercase tracking-widest shadow-lg hover:scale-105 transition-all">
                            Get Enterprise Access
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

// Internal Activity Icon for missing lucide imports
const Activity: React.FC<{ size?: number; className?: string }> = ({ size = 24, className }) => (
    <svg 
        viewBox="0 0 24 24" 
        width={size} 
        height={size} 
        stroke="currentColor" 
        strokeWidth="2" 
        fill="none" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
        className={className}
    >
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
    </svg>
);

export default HynxEngine;
