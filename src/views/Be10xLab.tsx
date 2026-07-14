import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
    Rocket, Table, Presentation, 
    Linkedin, Clock, Brain, 
    Sparkles, Plus, Play,
    CheckCircle2, Star, Users
} from 'lucide-react';

interface WorkshopTool {
    id: string;
    name: string;
    icon: React.ReactNode;
    desc: string;
    color: string;
    category: 'Office' | 'Creative' | 'Career' | 'Utility';
    features: string[];
}

const Be10xLab: React.FC = () => {
    const [activeTab, setActiveTab] = useState<'tools' | 'workshops'>('tools');
    const [selectedTool, setSelectedTool] = useState<string | null>(null);

    const tools: WorkshopTool[] = [
        {
            id: 'excel',
            name: 'Excel AI Master',
            icon: <Table size={20} />,
            desc: 'Automate complex sheets and write macros in seconds.',
            color: 'bg-emerald-600',
            category: 'Office',
            features: ['Formula Generation', 'VBA Scripting', 'Data Cleaning', 'Pivot Table AI']
        },
        {
            id: 'ppt',
            name: 'PPT Designer',
            icon: <Presentation size={20} />,
            desc: 'Create high-impact presentations using AI-driven outlines.',
            color: 'bg-orange-600',
            category: 'Office',
            features: ['Outline Generation', 'Slide Styling', 'Image Sourcing', 'Content Synthesis']
        },
        {
            id: 'linkedin',
            name: 'LinkedIn Optimizer',
            icon: <Linkedin size={20} />,
            desc: 'Boost your personal brand and career growth with AI.',
            color: 'bg-blue-600',
            category: 'Career',
            features: ['Profile Audit', 'Content Strategy', 'Networking Scripts', 'Job Match AI']
        },
        {
            id: 'productivity',
            name: '10x Productivity',
            icon: <Rocket size={20} />,
            desc: 'Save 2-3 hours daily with AI-powered workflow automation.',
            color: 'bg-indigo-600',
            category: 'Utility',
            features: ['Email Drafting', 'Meeting Summaries', 'Task Prioritization', 'Note Taking']
        }
    ];

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* Hero Header */}
            <header className="relative p-12 bg-slate-900 rounded-[3rem] text-white overflow-hidden shadow-2xl shadow-slate-200">
                <div className="absolute top-0 right-0 p-12 opacity-10 pointer-events-none">
                    <Brain size={240} />
                </div>
                
                <div className="relative z-10 space-y-6 max-w-2xl">
                    <div className="inline-flex items-center space-x-2 bg-white/10 px-4 py-2 rounded-full border border-white/10">
                        <Star size={14} className="text-amber-400 fill-amber-400" />
                        <span className="text-[10px] font-black uppercase tracking-widest">Master 10x Productivity</span>
                    </div>
                    <h1 className="text-6xl font-black uppercase tracking-tighter leading-none">
                        Be <span className="text-emerald-400">10x</span> <br /> 
                        Through AI.
                    </h1>
                    <p className="text-slate-400 font-medium leading-relaxed">
                        Become a top 1% professional by mastering AI tools that automate your repetitive tasks. 
                        No coding required. Just pure performance.
                    </p>
                    <div className="flex items-center space-x-4">
                        <button className="px-8 py-4 bg-emerald-500 hover:bg-emerald-400 text-slate-900 rounded-2xl font-black uppercase tracking-widest text-xs transition-all flex items-center space-x-2">
                            <Sparkles size={16} />
                            <span>Start Workshop</span>
                        </button>
                        <button className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white rounded-2xl font-black uppercase tracking-widest text-xs transition-all border border-white/10">
                            View Tools
                        </button>
                    </div>
                </div>
            </header>

            {/* Navigation Tabs */}
            <nav className="flex items-center space-x-2 bg-slate-100/50 p-1.5 rounded-3xl w-fit">
                {(['tools', 'workshops'] as const).map(tab => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`px-8 py-3 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] transition-all ${
                            activeTab === tab 
                            ? 'bg-white shadow-xl text-slate-900' 
                            : 'text-slate-400 hover:text-slate-600'
                        }`}
                    >
                        {tab === 'tools' ? 'AI Instruments' : 'Live Training'}
                    </button>
                ))}
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Left Column: Tool Grid */}
                <div className="lg:col-span-8 space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {tools.map(tool => (
                            <motion.div
                                key={tool.id}
                                layoutId={tool.id}
                                onClick={() => setSelectedTool(tool.id)}
                                className={`p-8 rounded-[2.5rem] border transition-all cursor-pointer group ${
                                    selectedTool === tool.id 
                                    ? 'bg-white border-slate-200 shadow-2xl ring-2 ring-slate-100' 
                                    : 'bg-white border-slate-100 hover:border-slate-200 shadow-sm hover:shadow-xl'
                                }`}
                            >
                                <div className="flex justify-between items-start mb-6">
                                    <div className={`w-12 h-12 ${tool.color} text-white rounded-2xl flex items-center justify-center shadow-lg group-hover:rotate-6 transition-transform`}>
                                        {tool.icon}
                                    </div>
                                    <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{tool.category}</span>
                                </div>
                                <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight mb-2">{tool.name}</h3>
                                <p className="text-slate-500 text-xs font-medium leading-relaxed mb-6">
                                    {tool.desc}
                                </p>
                                <div className="flex flex-wrap gap-2">
                                    {tool.features.slice(0, 2).map(feat => (
                                        <span key={feat} className="px-3 py-1 bg-slate-50 text-slate-400 text-[9px] font-bold rounded-lg border border-slate-100">
                                            {feat}
                                        </span>
                                    ))}
                                    {tool.features.length > 2 && (
                                        <span className="px-3 py-1 bg-slate-50 text-slate-400 text-[9px] font-bold rounded-lg border border-slate-100">
                                            +{tool.features.length - 2}
                                        </span>
                                    )}
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Feature Detail (Conditional) */}
                    <AnimatePresence mode="wait">
                        {selectedTool && (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: 20 }}
                                className="bg-slate-900 rounded-[3rem] p-10 text-white"
                            >
                                <div className="flex justify-between items-start mb-8">
                                    <div className="space-y-2">
                                        <h4 className="text-2xl font-black uppercase tracking-tight">
                                            {tools.find(t => t.id === selectedTool)?.name} <br />
                                            <span className="text-emerald-400 text-sm">Deployment Ready</span>
                                        </h4>
                                    </div>
                                    <button onClick={() => setSelectedTool(null)} className="p-2 hover:bg-white/10 rounded-xl">
                                        <Plus className="rotate-45" size={20} />
                                    </button>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {tools.find(t => t.id === selectedTool)?.features.map(feat => (
                                        <div key={feat} className="flex items-center space-x-4 p-4 bg-white/5 rounded-2xl border border-white/5 group hover:bg-white/10 transition-all">
                                            <div className="w-8 h-8 bg-white/10 rounded-xl flex items-center justify-center text-emerald-400">
                                                <CheckCircle2 size={16} />
                                            </div>
                                            <span className="text-xs font-bold uppercase tracking-widest">{feat}</span>
                                        </div>
                                    ))}
                                </div>
                                <button className="w-full mt-8 py-5 bg-emerald-500 text-slate-900 rounded-2xl font-black uppercase tracking-[0.3em] text-[10px] hover:scale-[1.02] active:scale-95 transition-all">
                                    Launch Interface
                                </button>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* Right Column: Community & Progress */}
                <div className="lg:col-span-4 space-y-6">
                    <div className="bg-white border border-slate-100 rounded-[2.5rem] p-8 shadow-sm">
                        <div className="flex items-center justify-between mb-8">
                            <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-400">Learning Impact</h3>
                            <Users size={16} className="text-blue-500" />
                        </div>
                        <div className="space-y-6">
                            <div className="space-y-2">
                                <div className="flex justify-between text-[10px] font-black uppercase tracking-widest">
                                    <span className="text-slate-500">Excel Proficiency</span>
                                    <span className="text-emerald-600">85%</span>
                                </div>
                                <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                                    <div className="h-full bg-emerald-500 w-[85%] rounded-full shadow-[0_0_10px_rgba(16,185,129,0.5)]" />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <div className="flex justify-between text-[10px] font-black uppercase tracking-widest">
                                    <span className="text-slate-500">Output Speed</span>
                                    <span className="text-blue-600">10x</span>
                                </div>
                                <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                                    <div className="h-full bg-blue-500 w-[95%] rounded-full shadow-[0_0_10px_rgba(59,130,246,0.5)]" />
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-gradient-to-br from-indigo-600 to-blue-700 rounded-[2.5rem] p-8 text-white">
                        <h3 className="text-xl font-black uppercase tracking-tight mb-4">Upcoming <br /> Masterclass</h3>
                        <div className="space-y-4">
                            <div className="flex items-center space-x-3 bg-white/10 p-3 rounded-xl border border-white/10">
                                <Clock size={14} className="text-indigo-200" />
                                <span className="text-[10px] font-bold uppercase tracking-widest">Starts in 2h 45m</span>
                            </div>
                            <div className="p-4 bg-white/20 rounded-2xl border border-white/20">
                                <p className="text-[9px] font-black uppercase tracking-widest text-indigo-100 mb-1">Subject</p>
                                <p className="text-xs font-bold leading-relaxed">Advanced Excel Automation with ChatGPT & Macro Generation</p>
                            </div>
                            <button className="w-full py-4 bg-white text-indigo-600 rounded-xl font-black uppercase tracking-widest text-[10px] hover:bg-indigo-50 transition-all">
                                Reserve My Seat
                            </button>
                        </div>
                    </div>

                    <div className="p-8 bg-slate-50 rounded-[2.5rem] border border-slate-100 border-dashed text-center space-y-4">
                        <div className="w-12 h-12 bg-white rounded-2xl shadow-sm border border-slate-100 mx-auto flex items-center justify-center text-slate-300">
                            <Play size={20} fill="currentColor" />
                        </div>
                        <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-900">Tutorial Library</h4>
                        <p className="text-[10px] text-slate-400 font-medium leading-relaxed italic">
                            Access 200+ micro-modules on AI implementation.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Be10xLab;
