import React, { useState } from 'react';
import { 
    Brain, Zap, 
    Save, Layers, Target,
    Workflow, Bot, Cpu,
    Terminal, Play, Copy
} from 'lucide-react';

const PromptArchitect: React.FC = () => {
    const [prompt, setPrompt] = useState('');
    const [selectedTechnique, setSelectedTechnique] = useState('cot');
    const [isGenerating, setIsGenerating] = useState(false);

    const techniques = [
        { id: 'cot', name: 'Chain of Thought', icon: <Workflow size={14} />, desc: 'Force step-by-step reasoning', color: 'bg-indigo-500' },
        { id: 'few', name: 'Few-Shot', icon: <Layers size={14} />, desc: 'Provide contextual examples', color: 'bg-blue-500' },
        { id: 'reflection', name: 'Self-Reflection', icon: <Brain size={14} />, desc: 'Critique and improve output', color: 'bg-emerald-500' },
        { id: 'adversarial', name: 'Adversarial', icon: <Target size={14} />, desc: 'Test edge cases and safety', color: 'bg-rose-500' },
    ];

    const generateArchitecture = () => {
        setIsGenerating(true);
        setTimeout(() => setIsGenerating(false), 1500);
    };

    return (
        <div className="space-y-8 pb-20">
            {/* Header Area */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                        <div className="w-10 h-10 bg-indigo-100 text-indigo-600 rounded-xl flex items-center justify-center shadow-inner">
                            <Workflow size={24} className={isGenerating ? 'animate-pulse' : ''} />
                        </div>
                        <h1 className="text-4xl font-black uppercase tracking-tighter text-slate-900">PROMPT ARCHITECT</h1>
                    </div>
                    <p className="text-slate-500 font-medium max-w-xl">
                        Advanced prompt engineering environment. Design complex multi-step instructions, integrate neural reasoning patterns, and optimize for model accuracy.
                    </p>
                </div>
                
                <div className="flex items-center space-x-2">
                    <button className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-xl text-xs font-bold uppercase tracking-widest transition-all flex items-center space-x-2">
                        <Save size={14} />
                        <span>Save Template</span>
                    </button>
                    <button 
                        onClick={generateArchitecture}
                        disabled={isGenerating}
                        className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-black uppercase tracking-widest shadow-xl shadow-indigo-200 transition-all flex items-center space-x-2 disabled:opacity-50"
                    >
                        {isGenerating ? <Zap size={14} className="animate-spin" /> : <Play size={14} />}
                        <span>{isGenerating ? 'Architecting...' : 'Build Structure'}</span>
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                {/* Sidebar: Techniques */}
                <div className="space-y-4">
                    <div className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 px-2">Reasoning Models</div>
                    {techniques.map(tech => (
                        <button 
                            key={tech.id}
                            onClick={() => setSelectedTechnique(tech.id)}
                            className={`w-full p-4 rounded-2xl border text-left transition-all group ${
                                selectedTechnique === tech.id 
                                ? 'bg-white border-indigo-200 shadow-lg shadow-indigo-100 ring-1 ring-indigo-500/10' 
                                : 'bg-slate-50/50 border-slate-100 hover:bg-white hover:border-slate-200'
                            }`}
                        >
                            <div className="flex items-center justify-between mb-2">
                                <div className={`w-8 h-8 ${tech.color} text-white rounded-lg flex items-center justify-center shadow-md group-hover:scale-110 transition-transform`}>
                                    {tech.icon}
                                </div>
                                {selectedTechnique === tech.id && <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-pulse" />}
                            </div>
                            <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-900">{tech.name}</h3>
                            <p className="text-[9px] text-slate-400 font-bold leading-tight mt-1">{tech.desc}</p>
                        </button>
                    ))}

                    <div className="p-6 bg-slate-900 rounded-3xl text-white mt-8 shadow-2xl">
                        <div className="flex items-center space-x-2 mb-4">
                            <Cpu size={14} className="text-indigo-400" />
                            <span className="text-[10px] font-black uppercase tracking-widest">Neural Stats</span>
                        </div>
                        <div className="space-y-3">
                            <div className="flex justify-between text-[9px] font-bold text-white/50">
                                <span>Token Usage</span>
                                <span>245 / 32k</span>
                            </div>
                            <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                                <div className="h-full bg-indigo-500 w-[15%]" />
                            </div>
                            <div className="flex justify-between text-[9px] font-bold text-white/50">
                                <span>Logic Density</span>
                                <span>High</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Main: Input & Layers */}
                <div className="lg:col-span-3 space-y-6">
                    <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-200/50 overflow-hidden flex flex-col h-full min-h-[600px]">
                        <div className="p-6 border-b border-slate-50 flex items-center justify-between bg-slate-50/50">
                            <div className="flex items-center space-x-3">
                                <Terminal size={18} className="text-slate-900" />
                                <span className="text-xs font-black uppercase tracking-widest text-slate-900">Architecture Canvas</span>
                            </div>
                            <div className="flex items-center space-x-4">
                                <div className="flex items-center space-x-2">
                                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">Temp: 0.7</span>
                                    <div className="w-16 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                                        <div className="h-full bg-slate-400 w-2/3" />
                                    </div>
                                </div>
                                <button className="p-2 text-slate-400 hover:text-slate-900 transition-colors">
                                    <Copy size={16} />
                                </button>
                            </div>
                        </div>
                        
                        <div className="flex-1 p-8 space-y-8 overflow-y-auto no-scrollbar">
                            {/* Layer: System Instruction */}
                            <div className="space-y-3">
                                <div className="flex items-center space-x-2 text-[10px] font-black uppercase tracking-widest text-indigo-600">
                                    <div className="w-1.5 h-1.5 rounded-full bg-indigo-600" />
                                    <span>System Layer</span>
                                </div>
                                <div className="p-6 bg-indigo-50/30 border border-indigo-100 rounded-3xl">
                                    <p className="text-xs font-bold text-slate-600 leading-relaxed">
                                        You are an advanced neural reasoning engine specializing in complex data architectural mapping. Your goal is to provide precise, structured outputs while adhering to logical constraints.
                                    </p>
                                </div>
                            </div>

                            {/* Layer: Contextual Reasoning */}
                            <div className="space-y-3">
                                <div className="flex items-center space-x-2 text-[10px] font-black uppercase tracking-widest text-emerald-600">
                                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
                                    <span>Reasoning Layer (CoT)</span>
                                </div>
                                <div className="p-6 bg-emerald-50/30 border border-emerald-100 rounded-3xl space-y-4">
                                    <div className="flex items-center space-x-2">
                                        <div className="w-6 h-6 bg-white rounded-lg flex items-center justify-center text-[10px] font-black text-emerald-600 shadow-sm border border-emerald-100">1</div>
                                        <p className="text-[11px] font-bold text-slate-500">Analyze input data schema and identify primary entities.</p>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <div className="w-6 h-6 bg-white rounded-lg flex items-center justify-center text-[10px] font-black text-emerald-600 shadow-sm border border-emerald-100">2</div>
                                        <p className="text-[11px] font-bold text-slate-500">Construct relational mapping using JSON-Draft-07 standards.</p>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <div className="w-6 h-6 bg-white rounded-lg flex items-center justify-center text-[10px] font-black text-emerald-600 shadow-sm border border-emerald-100">3</div>
                                        <p className="text-[11px] font-bold text-slate-500">Validate across 8 pillars of data integrity.</p>
                                    </div>
                                </div>
                            </div>

                            {/* User Input / Active Drafting */}
                            <div className="space-y-3 pt-4 border-t border-slate-50">
                                <div className="flex items-center space-x-2 text-[10px] font-black uppercase tracking-widest text-slate-400">
                                    <div className="w-1.5 h-1.5 rounded-full bg-slate-300" />
                                    <span>Active Drafting</span>
                                </div>
                                <textarea 
                                    value={prompt}
                                    onChange={(e) => setPrompt(e.target.value)}
                                    placeholder="Enter your base objective here..."
                                    className="w-full h-32 bg-slate-50 border-none rounded-3xl p-6 text-sm font-bold text-slate-900 placeholder:text-slate-300 focus:ring-2 focus:ring-indigo-500/20 transition-all resize-none"
                                />
                            </div>
                        </div>

                        <div className="p-6 bg-slate-50/50 border-t border-slate-50 flex items-center justify-between">
                            <div className="flex items-center space-x-2">
                                <div className="flex -space-x-2">
                                    {[1, 2, 3].map(i => (
                                        <div key={i} className="w-6 h-6 rounded-full bg-white border-2 border-slate-50 flex items-center justify-center shadow-sm">
                                            <Bot size={10} className="text-slate-400" />
                                        </div>
                                    ))}
                                </div>
                                <span className="text-[10px] font-bold text-slate-400 uppercase">3 Agents ready</span>
                            </div>
                            <button className="flex items-center space-x-2 text-xs font-black uppercase tracking-widest text-indigo-600 hover:text-indigo-700 transition-colors">
                                <span>Advanced Settings</span>
                                <Workflow size={14} />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PromptArchitect;
