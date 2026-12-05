import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
    Calendar, FileText, Workflow, Zap, Sparkles, 
    CheckCircle2, 
    ArrowRight, ChevronRight, Settings, Bell,
    Layout, Cpu, Target
} from 'lucide-react';
import { Coffee } from 'lucide-react';

interface ProductivityTool {
    id: string;
    name: string;
    icon: React.ReactNode;
    color: string;
    bg: string;
    description: string;
    features: string[];
    stats: { label: string; value: string }[];
}

const ProductivityLab: React.FC = () => {
    const [activeTool, setActiveTool] = useState('scheduler');

    const tools: ProductivityTool[] = [
        {
            id: 'scheduler',
            name: 'Smart Scheduler',
            icon: <Calendar size={20} />,
            color: 'text-indigo-500',
            bg: 'bg-indigo-50',
            description: 'AI-driven calendar orchestration that prioritizes deep work and automatically resolves scheduling conflicts.',
            features: ['Focus Block Protection', 'Travel Time Buffer', 'External Sync', 'Priority Logic'],
            stats: [
                { label: 'Time Saved', value: '12h/wk' },
                { label: 'Deep Work', value: '+45%' }
            ]
        },
        {
            id: 'doc-ai',
            name: 'Document Intelligence',
            icon: <FileText size={20} />,
            color: 'text-blue-500',
            bg: 'bg-blue-50',
            description: 'Intelligent document drafting, summarization, and semantic search across your entire workspace knowledge base.',
            features: ['Smart Outlining', 'Reference Linking', 'Tone Adjustment', 'Instant Summary'],
            stats: [
                { label: 'Accuracy', value: '99.2%' },
                { label: 'Draft Speed', value: '3x' }
            ]
        },
        {
            id: 'workflow',
            name: 'Workflow Automator',
            icon: <Workflow size={20} />,
            color: 'text-emerald-500',
            bg: 'bg-emerald-50',
            description: 'No-code automation engine that connects your apps and executes repetitive tasks based on custom triggers.',
            features: ['Multi-app Logic', 'AI Conditionals', 'Data Mapping', 'Execution Logs'],
            stats: [
                { label: 'Tasks Auto', value: '1.2k' },
                { label: 'Success Rate', value: '100%' }
            ]
        },
        {
            id: 'focus',
            name: 'Focus Engine',
            icon: <Target size={20} />,
            color: 'text-orange-500',
            bg: 'bg-orange-50',
            description: 'Dynamic environment controller that blocks distractions and manages notifications during critical tasks.',
            features: ['App Blocking', 'DND Sync', 'Focus Soundscapes', 'Session Analytics'],
            stats: [
                { label: 'Distractions', value: '-82%' },
                { label: 'Flow State', value: 'Longer' }
            ]
        },
        {
            id: 'memon-workflow',
            name: 'Memon Optimization',
            icon: <Zap size={20} />,
            color: 'text-amber-500',
            bg: 'bg-amber-50',
            description: 'Workflow optimization tools inspired by Ahmed Memon for high-speed development.',
            features: ['Task Automation', 'Focus Logic', 'Productivity Metrics'],
            stats: [
                { label: 'Speed', value: 'Max' },
                { label: 'Optimized', value: '100%' }
            ]
        },
        {
            id: 'kirby-workflow',
            name: 'Kirbyhatguy Tools',
            icon: <Coffee size={20} />,
            color: 'text-rose-500',
            bg: 'bg-rose-50',
            description: 'Streamlined creator utilities and workflow enhancers.',
            features: ['Content Streamlining', 'Quick Links', 'Workflow Aid'],
            stats: [
                { label: 'Efficiency', value: 'High' },
                { label: 'Status', value: 'Active' }
            ]
        }
    ];

    const currentTool = tools.find(t => t.id === activeTool) || tools[0];

    return (
        <div className="min-h-screen bg-[#fcfcfd] p-4 md:p-8 animate-in fade-in duration-700 font-sans">
            <div className="max-w-7xl mx-auto space-y-8">
                {/* Executive Header */}
                <div className="bg-[#101828] rounded-[3rem] p-12 text-white relative overflow-hidden shadow-2xl">
                    <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-indigo-500/10 rounded-full blur-[120px] translate-x-1/3 -translate-y-1/2 pointer-events-none" />
                    
                    <div className="relative z-10 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-10">
                        <div className="space-y-6 max-w-2xl">
                            <div className="flex items-center space-x-3">
                                <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center border border-white/10">
                                    <Cpu size={20} className="text-indigo-400" />
                                </div>
                                <span className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-500">Neural Productivity</span>
                            </div>
                            <h1 className="text-5xl md:text-7xl font-black tracking-tighter leading-none uppercase italic">
                                Master Your <br />
                                <span className="text-indigo-400">Momentum</span>
                            </h1>
                            <p className="text-slate-400 text-xl font-medium max-w-lg leading-relaxed">
                                The next generation of professional orchestration. High-performance AI tools designed to reclaim your time and elevate your focus.
                            </p>
                            <div className="flex flex-wrap gap-4 pt-4">
                                <button className="bg-indigo-600 hover:bg-indigo-500 text-white px-10 py-5 rounded-2xl font-black text-xs uppercase tracking-widest transition-all shadow-xl shadow-indigo-900/40">
                                    Initialize Workspace
                                </button>
                                <button className="bg-white/5 border border-white/10 text-white px-10 py-5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-white/10 transition-all backdrop-blur-sm">
                                    View Analytics
                                </button>
                            </div>
                        </div>

                        {/* Status Dashboard */}
                        <div className="grid grid-cols-2 gap-4 shrink-0 w-full lg:w-auto">
                            {[
                                { label: 'Efficiency', value: '94%', color: 'text-emerald-400' },
                                { label: 'Active Tasks', value: '18', color: 'text-blue-400' },
                                { label: 'Time Reclaimed', value: '24h', color: 'text-indigo-400' },
                                { label: 'System Load', value: 'Low', color: 'text-slate-400' }
                            ].map((stat, i) => (
                                <div key={i} className="bg-white/5 border border-white/5 p-6 rounded-[2rem] flex flex-col items-center justify-center space-y-1 w-full lg:w-32 hover:bg-white/10 transition-all cursor-pointer">
                                    <span className="text-[9px] font-black uppercase tracking-widest text-slate-500">{stat.label}</span>
                                    <span className={`text-xl font-black tracking-tighter ${stat.color}`}>{stat.value}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Lab Interface */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    {/* Sidebar Nav */}
                    <div className="lg:col-span-3 space-y-3">
                        <div className="px-4 pb-2">
                            <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">Tool Selection</h3>
                        </div>
                        {tools.map((tool) => (
                            <button
                                key={tool.id}
                                onClick={() => setActiveTool(tool.id)}
                                className={`w-full flex items-center p-5 rounded-[2rem] border transition-all text-left ${
                                    activeTool === tool.id 
                                    ? 'bg-white border-slate-200 shadow-xl scale-[1.02]' 
                                    : 'bg-transparent border-transparent hover:bg-slate-100 hover:border-slate-200'
                                }`}
                            >
                                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all ${
                                    activeTool === tool.id ? `${tool.color} bg-white shadow-lg ring-4 ring-slate-50` : 'bg-slate-100 text-slate-400'
                                }`}>
                                    {tool.icon}
                                </div>
                                <div className="ml-5">
                                    <span className={`text-xs font-black uppercase tracking-tight block ${activeTool === tool.id ? 'text-slate-900' : 'text-slate-500'}`}>
                                        {tool.name}
                                    </span>
                                    <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">v1.1-Turbo</span>
                                </div>
                                <ChevronRight size={16} className={`ml-auto transition-all ${activeTool === tool.id ? 'text-indigo-500 translate-x-1' : 'text-slate-300 opacity-0'}`} />
                            </button>
                        ))}
                    </div>

                    {/* Main Workspace */}
                    <div className="lg:col-span-9">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeTool}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                className="bg-white rounded-[3rem] border border-slate-200 p-10 h-full shadow-sm relative overflow-hidden"
                            >
                                <div className="absolute top-0 right-0 p-8">
                                    <div className="flex space-x-2">
                                        <div className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
                                        <span className="text-[10px] font-black text-indigo-500 uppercase tracking-widest">Active System</span>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                                    <div className="space-y-8">
                                        <div className="space-y-4">
                                            <div className={`w-14 h-14 rounded-2xl ${currentTool.bg} ${currentTool.color} flex items-center justify-center shadow-inner`}>
                                                {React.cloneElement(currentTool.icon as React.ReactElement, { size: 28 })}
                                            </div>
                                            <h2 className="text-4xl font-black text-slate-900 tracking-tighter uppercase italic leading-none">
                                                {currentTool.name}
                                            </h2>
                                            <p className="text-slate-500 text-lg font-medium leading-relaxed">
                                                {currentTool.description}
                                            </p>
                                        </div>

                                        <div className="grid grid-cols-2 gap-4">
                                            {currentTool.stats.map((stat, i) => (
                                                <div key={i} className="bg-slate-50 p-6 rounded-[2rem] border border-slate-100">
                                                    <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest block mb-1">{stat.label}</span>
                                                    <span className="text-2xl font-black text-slate-900 tracking-tighter">{stat.value}</span>
                                                </div>
                                            ))}
                                        </div>

                                        <div className="space-y-3">
                                            {currentTool.features.map((feat, i) => (
                                                <div key={i} className="flex items-center space-x-3 text-slate-600">
                                                    <CheckCircle2 size={16} className="text-emerald-500" />
                                                    <span className="text-[10px] font-black uppercase tracking-widest">{feat}</span>
                                                </div>
                                            ))}
                                        </div>

                                        <button className={`w-full py-5 rounded-2xl font-black text-xs uppercase tracking-widest text-white shadow-xl hover:scale-[1.02] transition-all flex items-center justify-center space-x-3 bg-slate-900`}>
                                            <span>Enter Module</span>
                                            <ArrowRight size={16} />
                                        </button>
                                    </div>

                                    <div className="relative">
                                        <div className="bg-slate-50 rounded-[2.5rem] border border-slate-100 h-full p-8 flex flex-col space-y-6 shadow-inner">
                                            <div className="flex items-center justify-between">
                                                <div className="flex items-center space-x-2">
                                                    <Layout size={14} className="text-slate-400" />
                                                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Interface Preview</span>
                                                </div>
                                                <div className="flex space-x-1">
                                                    <div className="w-2 h-2 rounded-full bg-slate-200" />
                                                    <div className="w-2 h-2 rounded-full bg-slate-200" />
                                                    <div className="w-2 h-2 rounded-full bg-slate-200" />
                                                </div>
                                            </div>

                                            {/* Simulated UI Content */}
                                            <div className="flex-1 flex flex-col justify-center items-center text-center space-y-6">
                                                <div className="w-24 h-24 rounded-full border-4 border-indigo-500/20 border-t-indigo-500 animate-spin flex items-center justify-center">
                                                    <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center shadow-lg">
                                                        <Sparkles size={24} className="text-indigo-500" />
                                                    </div>
                                                </div>
                                                <div className="space-y-2">
                                                    <h4 className="text-sm font-black text-slate-900 uppercase">Synchronizing Nodes</h4>
                                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest max-w-[180px]">
                                                        Optimizing latency for global execution cluster...
                                                    </p>
                                                </div>
                                                <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                                                    <motion.div 
                                                        className="h-full bg-indigo-500"
                                                        initial={{ width: '0%' }}
                                                        animate={{ width: '65%' }}
                                                        transition={{ duration: 2, repeat: Infinity }}
                                                    />
                                                </div>
                                            </div>

                                            <div className="bg-white p-4 rounded-2xl border border-slate-100 flex items-center justify-between">
                                                <div className="flex items-center space-x-3">
                                                    <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-500">
                                                        <Zap size={14} />
                                                    </div>
                                                    <span className="text-[10px] font-black text-slate-600 uppercase">Auto-Pilot Mode</span>
                                                </div>
                                                <div className="w-10 h-5 bg-indigo-600 rounded-full relative">
                                                    <div className="absolute right-1 top-1 w-3 h-3 bg-white rounded-full" />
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
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {[
                        { title: 'Global Sync', value: '18ms', icon: <Cpu size={20} /> },
                        { title: 'AI Tokens', value: 'Unlimited', icon: <Sparkles size={20} /> },
                        { title: 'Security', value: 'AES-256', icon: <Settings size={20} /> },
                        { title: 'Uptime', value: '99.99%', icon: <Bell size={20} /> }
                    ].map((item, i) => (
                        <div key={i} className="bg-white p-8 rounded-[2rem] border border-slate-200 hover:border-indigo-200 transition-all group">
                            <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-400 group-hover:text-indigo-600 group-hover:bg-indigo-50 transition-all mb-4">
                                {item.icon}
                            </div>
                            <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">{item.title}</h4>
                            <span className="text-xl font-black text-slate-900 tracking-tighter">{item.value}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ProductivityLab;
