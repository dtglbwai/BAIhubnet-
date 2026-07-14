import React, { useState } from 'react';
import { 
    Zap, Code, CheckCircle2, 
    ExternalLink, ArrowRight, GitBranch, Terminal as TerminalIcon
} from 'lucide-react';

const DeepSeekHub: React.FC = () => {
    const [activeTab, setActiveTab] = useState<'coder' | 'v3'>('v3');

    return (
        <div className="space-y-8 animate-in fade-in duration-700 max-w-7xl mx-auto pb-16">
            {/* Header */}
            <div className="bg-slate-900 text-white rounded-3xl p-8 shadow-2xl border border-slate-800 relative overflow-hidden">
                <div className="absolute right-0 top-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
                
                <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                    <div>
                        <div className="flex items-center space-x-3 mb-4">
                            <span className="bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 font-mono text-[11px] font-black uppercase tracking-widest px-3 py-1 rounded-full flex items-center gap-1.5">
                                <Code size={12} /> DeepSeek Open Intelligence
                            </span>
                        </div>
                        <h1 className="text-4xl md:text-6xl font-black tracking-tighter uppercase mb-4">
                            Efficiency <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-blue-400">Redefined</span>
                        </h1>
                        <p className="text-slate-300 text-lg max-w-2xl leading-relaxed">
                            DeepSeek is pioneering the next generation of open-source AI with a focus on extreme computational efficiency and world-class coding capabilities.
                        </p>
                    </div>

                    <div className="flex bg-slate-950/80 p-1.5 rounded-2xl border border-slate-800 shrink-0">
                        <button
                            onClick={() => setActiveTab('v3')}
                            className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-bold text-xs uppercase tracking-wider transition-all ${
                                activeTab === 'v3'
                                    ? 'bg-cyan-600 text-white shadow-lg shadow-cyan-600/20'
                                    : 'text-slate-400 hover:text-white'
                            }`}
                        >
                            <Brain size={16} className="mr-2" />
                            <span>DeepSeek-V3</span>
                        </button>
                        <button
                            onClick={() => setActiveTab('coder')}
                            className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-bold text-xs uppercase tracking-wider transition-all ${
                                activeTab === 'coder'
                                    ? 'bg-cyan-600 text-white shadow-lg shadow-cyan-600/20'
                                    : 'text-slate-400 hover:text-white'
                            }`}
                        >
                            <TerminalIcon size={16} className="mr-2" />
                            <span>DeepSeek-Coder</span>
                        </button>
                    </div>
                </div>
            </div>

            {/* Performance Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {[
                    { label: 'Parameters', value: '671B', sub: 'Total (v3)', color: 'text-cyan-500' },
                    { label: 'Active Parameters', value: '37B', sub: 'Per Token', color: 'text-blue-500' },
                    { label: 'Context Length', value: '128K', sub: 'Token Window', color: 'text-indigo-500' },
                    { label: 'Cost Efficiency', value: '10x', sub: 'Lower Training Cost', color: 'text-emerald-500' },
                ].map((s, i) => (
                    <div key={i} className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm">
                        <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-2">{s.label}</p>
                        <h4 className={`text-2xl font-black ${s.color} tracking-tighter`}>{s.value}</h4>
                        <p className="text-[9px] font-bold text-slate-400 uppercase mt-1">{s.sub}</p>
                    </div>
                ))}
            </div>

            {/* Main Content Area */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Feature Card */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="bg-white border border-slate-200 rounded-[2.5rem] p-10 shadow-sm relative overflow-hidden">
                        <div className="relative z-10">
                            <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tighter mb-6">
                                {activeTab === 'v3' ? 'V3: General-Purpose Intelligence' : 'Coder V2: Programming Excellence'}
                            </h3>
                            <div className="space-y-6">
                                <p className="text-slate-600 leading-relaxed">
                                    {activeTab === 'v3' 
                                        ? 'DeepSeek-V3 adopts a Mixture-of-Experts (MoE) architecture, achieving state-of-the-art performance across reasoning, math, and code while being remarkably efficient to train and deploy.'
                                        : 'DeepSeek-Coder-V2 is the first open-source model to surpass GPT-4 Turbo in coding benchmarks. It supports over 300 programming languages and features a massive 128K context window.'}
                                </p>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    {(activeTab === 'v3' ? [
                                        'MoE Architecture', 'Advanced Math Reasoning', 'Multi-lingual Proficiency', 'Optimized Inference'
                                    ] : [
                                        '300+ Languages', '128K Context Window', 'Better than GPT-4T', 'Project-level Awareness'
                                    ]).map(feat => (
                                        <div key={feat} className="flex items-center space-x-3 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                                            <CheckCircle2 size={18} className="text-cyan-500" />
                                            <span className="text-xs font-black uppercase tracking-wider text-slate-700">{feat}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Repository Links */}
                    <div className="bg-slate-900 text-white rounded-[2rem] p-8 flex flex-col sm:flex-row items-center justify-between gap-6 border border-slate-800">
                        <div className="flex items-center space-x-4">
                            <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center">
                                <GitBranch size={24} className="text-cyan-400" />
                            </div>
                            <div>
                                <h4 className="font-black uppercase tracking-tight">Open Source on GitHub</h4>
                                <p className="text-xs text-slate-400">Access weights, code, and documentation.</p>
                            </div>
                        </div>
                        <a 
                            href="https://github.com/deepseek-ai" 
                            target="_blank" 
                            rel="noreferrer"
                            className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 px-6 py-3 rounded-xl font-black text-xs uppercase tracking-widest transition-all flex items-center space-x-2"
                        >
                            <span>Visit Repo</span>
                            <ExternalLink size={14} />
                        </a>
                    </div>
                </div>

                {/* Technical Sidebar */}
                <div className="space-y-6">
                    <div className="bg-white border border-slate-200 rounded-[2rem] p-8 shadow-sm">
                        <h4 className="text-sm font-black uppercase tracking-widest text-slate-900 mb-6 flex items-center gap-2">
                            <TerminalIcon size={16} className="text-cyan-600" />
                            Model Specs
                        </h4>
                        <div className="space-y-4">
                            {[
                                { k: 'Architecture', v: 'Multi-head Latent Attention' },
                                { k: 'Training Data', v: '20 Trillion Tokens' },
                                { k: 'Quantization', v: 'Supported (4-bit, 8-bit)' },
                                { k: 'License', v: 'DeepSeek License (Open)' },
                            ].map(spec => (
                                <div key={spec.k} className="flex flex-col space-y-1">
                                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{spec.k}</span>
                                    <span className="text-xs font-black text-slate-700 uppercase tracking-tight">{spec.v}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="bg-cyan-50 border border-cyan-100 rounded-[2rem] p-8">
                        <h4 className="text-sm font-black uppercase tracking-widest text-cyan-900 mb-4 flex items-center gap-2">
                            <Zap size={16} className="text-cyan-600" />
                            Inference Info
                        </h4>
                        <p className="text-[11px] text-cyan-800 font-medium leading-relaxed mb-4">
                            DeepSeek-V3 supports native FP8 mixed-precision training and inference, significantly reducing memory requirements.
                        </p>
                        <div className="flex items-center text-cyan-600 font-black text-[10px] uppercase tracking-widest cursor-pointer hover:translate-x-1 transition-transform">
                            <span>Read Technical Report</span>
                            <ArrowRight size={12} className="ml-1" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const Brain: React.FC<{ className?: string; size?: number }> = ({ className, size = 16 }) => (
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
        <path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 4.44-2.54Z" />
        <path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96.44 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-4.44-2.54Z" />
    </svg>
);

export default DeepSeekHub;
