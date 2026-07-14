import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
    Bot, Sparkles, Wand2, Database, 
    Play, Cpu, Zap, 
    ArrowUpRight, Network, Shield, 
    Layout, Share2, Search, FileSearch,
    MessageSquare, Activity, Terminal
} from 'lucide-react';

const GoogleAgenticAI: React.FC = () => {
    const [activeTab, setActiveTab] = useState<'builder' | 'playbooks' | 'tools' | 'grounding' | 'research'>('builder');
    const [isDeploying, setIsDeploying] = useState(false);

    const researchPapers = [
        { 
            title: "Attention Is All You Need", 
            year: "2017", 
            impact: "Foundational Transformer Architecture", 
            desc: "Proposed the Transformer, the first sequence transduction model based entirely on attention, replacing recurrent and convolutional layers.",
            tags: ["Transformer", "Attention", "NLP"]
        },
        { 
            title: "Gemini: A Family of Highly Capable Multimodal Models", 
            year: "2023", 
            impact: "State-of-the-art Multimodal SOTA", 
            desc: "Introduced Gemini, a family of multimodal models that demonstrate strong capabilities across image, audio, video, and text understanding.",
            tags: ["Multimodal", "Vision", "Audio"]
        },
        { 
            title: "BERT: Pre-training of Deep Bidirectional Transformers", 
            year: "2018", 
            impact: "Bidirectional Context Revolution", 
            desc: "Introduced BERT, designed to pre-train deep bidirectional representations from unlabeled text by jointly conditioning on both left and right context.",
            tags: ["BERT", "NLP", "Pre-training"]
        },
        { 
            title: "PaLM: Scaling Language Modeling with Pathways", 
            year: "2022", 
            impact: "Efficiency in Massive Scaling", 
            desc: "Demonstrated the first large-scale application of the Pathways system to train a 540-billion parameter language model.",
            tags: ["PaLM", "Scaling", "Pathways"]
        },
        { 
            title: "Med-PaLM 2: Encode Clinical Knowledge", 
            year: "2023", 
            impact: "Medical AI Breakthrough", 
            desc: "The first large language model to reach a passing score on USMLE-style questions, showcasing specialized domain expertise.",
            tags: ["Medicine", "PaLM 2", "Domain-Specific"]
        },
        { 
            title: "VideoPoet: A Large Language Model for Zero-Shot Video", 
            year: "2023", 
            impact: "Generative Video Milestone", 
            desc: "A multimodal LLM capable of synthesizing high-quality video with matching audio from a variety of conditioning signals.",
            tags: ["Generative Video", "LLM", "Multimodal"]
        }
    ];

    const stats = [
        { label: 'Active Agents', value: '12', icon: <Bot className="text-blue-500" /> },
        { label: 'Tool Calls/sec', value: '428', icon: <Cpu className="text-purple-500" /> },
        { label: 'Grounding Sync', value: '99.9%', icon: <Database className="text-emerald-500" /> },
        { label: 'Avg Latency', value: '120ms', icon: <Activity className="text-amber-500" /> },
    ];

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center text-white shadow-xl -rotate-3">
                        <Bot size={28} />
                    </div>
                    <div>
                        <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tighter flex items-center">
                            Vertex Agentic Hub
                            <div className="ml-3 px-2 py-0.5 bg-blue-100 text-blue-600 text-[8px] font-black rounded-full uppercase tracking-widest">
                                Google AI Platform
                            </div>
                        </h2>
                        <p className="text-slate-400 font-bold uppercase tracking-[0.2em] text-[10px] mt-1">
                            Enterprise-Grade Agentic Orchestration Matrix
                        </p>
                    </div>
                </div>
                
                <nav className="flex items-center space-x-2 bg-slate-100/50 p-1.5 rounded-2xl border border-slate-200/50 backdrop-blur-md">
                    {(['builder', 'playbooks', 'tools', 'grounding', 'research'] as const).map(tab => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                                activeTab === tab 
                                ? 'bg-white text-blue-600 shadow-sm border border-slate-200' 
                                : 'text-slate-400 hover:text-slate-600'
                            }`}
                        >
                            {tab}
                        </button>
                    ))}
                </nav>
            </header>

            <AnimatePresence mode="wait">
                {activeTab === 'builder' && (
                    <motion.div 
                        key="builder"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="space-y-8"
                    >
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            {stats.map((stat, i) => (
                                <div key={i} className="bg-white border border-slate-100 rounded-[2.5rem] p-8 shadow-sm hover:shadow-xl transition-all group">
                                    <div className="flex items-center justify-between mb-4">
                                        <div className="p-3 bg-slate-50 rounded-2xl group-hover:scale-110 transition-transform">
                                            {stat.icon}
                                        </div>
                                        <ArrowUpRight size={16} className="text-slate-300 group-hover:text-blue-500 transition-colors" />
                                    </div>
                                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">{stat.label}</p>
                                    <p className="text-3xl font-black text-slate-900 tracking-tight">{stat.value}</p>
                                </div>
                            ))}
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                            <div className="lg:col-span-2 bg-white border border-slate-100 rounded-[3rem] p-10 shadow-sm">
                                <div className="flex items-center justify-between mb-10">
                                    <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight">Active Agents Matrix</h3>
                                    <div className="flex items-center space-x-2">
                                        <button className="p-3 bg-slate-50 text-slate-400 rounded-2xl hover:text-blue-600 transition-colors">
                                            <Search size={20} />
                                        </button>
                                        <button className="px-6 py-3 bg-blue-600 text-white rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-blue-100">
                                            Create Agent
                                        </button>
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    {[
                                        { name: 'Customer Support Bot', type: 'Flow-based', status: 'Active', load: '84%', icon: <MessageSquare size={20} /> },
                                        { name: 'Data Analyzer Pro', type: 'Playbook', status: 'Training', load: '12%', icon: <Zap size={20} /> },
                                        { name: 'HR Assistant', type: 'Search-based', status: 'Active', load: '45%', icon: <Search size={20} /> },
                                        { name: 'Code Reviewer AI', type: 'Tool-oriented', status: 'Active', load: '67%', icon: <Terminal size={20} /> },
                                    ].map((agent, i) => (
                                        <div key={i} className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 bg-slate-50/50 rounded-3xl border border-transparent hover:border-blue-100 hover:bg-white hover:shadow-sm transition-all group">
                                            <div className="flex items-center space-x-4">
                                                <div className="w-12 h-12 bg-white border border-slate-100 rounded-2xl flex items-center justify-center text-blue-600">
                                                    {agent.icon}
                                                </div>
                                                <div>
                                                    <h4 className="text-sm font-black text-slate-900 uppercase tracking-tight">{agent.name}</h4>
                                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{agent.type} • Protocol v1.4</p>
                                                </div>
                                            </div>
                                            <div className="flex items-center space-x-6">
                                                <div className="text-right">
                                                    <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest mb-1">Load Balance</p>
                                                    <div className="flex items-center space-x-2">
                                                        <div className="h-1.5 w-16 bg-slate-200 rounded-full overflow-hidden">
                                                            <div className="h-full bg-blue-500" style={{ width: agent.load }} />
                                                        </div>
                                                        <span className="text-[10px] font-black text-slate-900">{agent.load}</span>
                                                    </div>
                                                </div>
                                                <div className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest ${
                                                    agent.status === 'Active' ? 'bg-emerald-100 text-emerald-600' : 'bg-amber-100 text-amber-600'
                                                }`}>
                                                    {agent.status}
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="space-y-6">
                                <div className="bg-slate-900 rounded-[3rem] p-10 text-white relative overflow-hidden group">
                                    <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:rotate-12 transition-transform duration-700">
                                        <Network size={120} />
                                    </div>
                                    <div className="relative z-10 space-y-6">
                                        <h3 className="text-2xl font-black uppercase tracking-tighter text-blue-400 leading-tight">Orchestration <br /> Engine</h3>
                                        <p className="text-slate-400 text-sm font-medium leading-relaxed">
                                            Scale complex agentic workflows with multi-agent handoffs and unified tool access.
                                        </p>
                                        <button 
                                            onClick={() => setIsDeploying(!isDeploying)}
                                            className="w-full py-5 bg-blue-600 hover:bg-blue-500 text-white rounded-[2rem] font-black uppercase tracking-[0.2em] text-xs transition-all shadow-lg shadow-blue-900/20 flex items-center justify-center space-x-3"
                                        >
                                            {isDeploying ? <Zap className="animate-pulse" size={18} /> : <Play size={18} />}
                                            <span>{isDeploying ? 'Deploying Matrix...' : 'Initialize Pipeline'}</span>
                                        </button>
                                    </div>
                                </div>

                                <div className="bg-white border border-slate-100 rounded-[3rem] p-8 shadow-sm">
                                    <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-6 flex items-center space-x-2">
                                        <Shield size={14} className="text-blue-500" />
                                        <span>Security & Compliance</span>
                                    </h4>
                                    <div className="space-y-3">
                                        {['VPC Service Controls', 'IAM Role Scoping', 'Audit Log Matrix', 'Data Residency'].map((action, i) => (
                                            <div key={i} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl">
                                                <span className="text-[10px] font-black uppercase tracking-widest text-slate-700">{action}</span>
                                                <div className="w-2 h-2 bg-emerald-500 rounded-full" />
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}

                {activeTab === 'playbooks' && (
                    <motion.div 
                        key="playbooks"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="grid grid-cols-1 lg:grid-cols-2 gap-8"
                    >
                        <div className="bg-white border border-slate-100 rounded-[3rem] p-10 shadow-sm space-y-8">
                            <div className="flex items-center space-x-4">
                                <div className="p-3 bg-blue-50 text-blue-600 rounded-2xl">
                                    <Layout size={24} />
                                </div>
                                <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tighter">Playbook Lab</h3>
                            </div>
                            
                            <div className="space-y-6">
                                <div className="p-8 bg-slate-50 rounded-[2.5rem] border-2 border-dashed border-slate-200">
                                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-4">Goal Definition</p>
                                    <p className="text-sm font-medium text-slate-600 italic leading-relaxed">
                                        "Help the user troubleshoot their cloud infrastructure by analyzing logs and suggesting fixes based on best practices..."
                                    </p>
                                </div>

                                <div className="space-y-4">
                                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Steps Architecture</p>
                                    {[
                                        { step: 'Initialize Context', desc: 'Identify user identity and project scope' },
                                        { step: 'Crawl Data Store', desc: 'Search documentation for similar issues' },
                                        { step: 'Execute Tool', desc: 'Call Cloud Logging API for real-time data' },
                                        { step: 'Synthesize Response', desc: 'Format solution with step-by-step guide' },
                                    ].map((item, i) => (
                                        <div key={i} className="flex items-start space-x-4 p-4 bg-white border border-slate-100 rounded-2xl shadow-sm">
                                            <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-[10px] font-black shrink-0">
                                                {i + 1}
                                            </div>
                                            <div>
                                                <p className="text-[11px] font-black uppercase tracking-tight text-slate-900">{item.step}</p>
                                                <p className="text-[10px] font-medium text-slate-400 mt-1">{item.desc}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="bg-slate-900 rounded-[3rem] p-12 text-white relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-12 opacity-10">
                                <Wand2 size={120} />
                            </div>
                            <div className="relative z-10 space-y-8">
                                <h3 className="text-3xl font-black uppercase tracking-tighter leading-none text-blue-400">Natural Language <br /> Provisioning</h3>
                                <p className="text-slate-400 font-medium leading-relaxed max-w-sm">
                                    Convert business requirements into executable playbooks using Gemini 1.5 Pro reasoning capabilities.
                                </p>
                                <div className="space-y-4">
                                    <div className="p-6 bg-white/5 rounded-3xl border border-white/10">
                                        <div className="flex items-center space-x-3 mb-4">
                                            <Sparkles className="text-blue-400" size={20} />
                                            <span className="text-[10px] font-black uppercase tracking-widest">AI Inference Engine</span>
                                        </div>
                                        <div className="h-2 w-full bg-white/10 rounded-full mb-2" />
                                        <div className="h-2 w-3/4 bg-white/10 rounded-full" />
                                    </div>
                                    <button className="w-full py-5 bg-blue-600 text-white rounded-[2rem] font-black uppercase tracking-widest text-xs hover:bg-blue-500 transition-all">
                                        Optimize Playbook
                                    </button>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}

                {activeTab === 'tools' && (
                    <motion.div 
                        key="tools"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="grid grid-cols-1 lg:grid-cols-3 gap-8"
                    >
                        <div className="lg:col-span-1 bg-white border border-slate-100 rounded-[3rem] p-10 shadow-sm space-y-8">
                            <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight">Tool Registry</h3>
                            <div className="space-y-4">
                                {[
                                    { name: 'Google Search', type: 'Extension', icon: <Search size={18} /> },
                                    { name: 'Cloud SQL Fetch', type: 'Function', icon: <Database size={18} /> },
                                    { name: 'SendGrid Email', type: 'API', icon: <Share2 size={18} /> },
                                    { name: 'Custom Python', type: 'Sandbox', icon: <Terminal size={18} /> },
                                ].map((tool, i) => (
                                    <div key={i} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl group cursor-pointer hover:bg-blue-50 transition-all">
                                        <div className="flex items-center space-x-3">
                                            <div className="p-2 bg-white rounded-lg shadow-sm group-hover:text-blue-600">
                                                {tool.icon}
                                            </div>
                                            <div>
                                                <p className="text-[11px] font-black uppercase tracking-tight text-slate-900">{tool.name}</p>
                                                <p className="text-[8px] font-black uppercase tracking-widest text-slate-400">{tool.type}</p>
                                            </div>
                                        </div>
                                        <ArrowUpRight size={14} className="text-slate-300 group-hover:text-blue-500" />
                                    </div>
                                ))}
                            </div>
                            <button className="w-full py-4 border-2 border-dashed border-slate-200 rounded-2xl text-[10px] font-black uppercase tracking-widest text-slate-400 hover:border-blue-500 hover:text-blue-500 transition-all">
                                + Register New Tool
                            </button>
                        </div>

                        <div className="lg:col-span-2 bg-slate-900 rounded-[3rem] p-10 text-white flex flex-col justify-between">
                            <div className="space-y-6">
                                <h3 className="text-2xl font-black uppercase tracking-tighter">Function Calling Matrix</h3>
                                <div className="p-8 bg-black/40 rounded-[2.5rem] font-mono text-[11px] text-blue-300 leading-relaxed overflow-x-auto">
                                    <span className="text-slate-500">// AI Tool Specification</span><br />
                                    {`{
  "name": "get_weather",
  "description": "Retrieves real-time weather data",
  "parameters": {
    "type": "object",
    "properties": {
      "location": { "type": "string" },
      "unit": { "enum": ["celsius", "fahrenheit"] }
    }
  }
}`}
                                </div>
                            </div>
                            <div className="pt-8 flex items-center justify-between border-t border-white/5 mt-8">
                                <div className="flex items-center space-x-4">
                                    <div className="w-10 h-10 bg-emerald-500/20 rounded-xl flex items-center justify-center text-emerald-500 font-black">OK</div>
                                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Schema Validated</p>
                                </div>
                                <button className="px-10 py-4 bg-white text-slate-900 rounded-2xl font-black uppercase tracking-widest text-[10px]">Test Function</button>
                            </div>
                        </div>
                    </motion.div>
                )}

                {activeTab === 'grounding' && (
                    <motion.div 
                        key="grounding"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="grid grid-cols-1 lg:grid-cols-2 gap-8"
                    >
                        <div className="bg-white border border-slate-100 rounded-[3rem] p-10 shadow-sm space-y-8">
                            <div className="flex items-center space-x-4">
                                <div className="p-3 bg-emerald-50 text-emerald-600 rounded-2xl">
                                    <Database size={24} />
                                </div>
                                <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tighter">Data Connectors</h3>
                            </div>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {[
                                    { label: 'Google Search', status: 'Enabled', icon: <Search size={18} /> },
                                    { label: 'Cloud Storage', status: '4 Buckets', icon: <Database size={18} /> },
                                    { label: 'BigQuery Hub', status: 'Connected', icon: <Network size={18} /> },
                                    { label: 'Local Website', status: 'Crawling', icon: <Globe size={18} /> },
                                ].map((c, i) => (
                                    <div key={i} className="p-6 bg-slate-50 rounded-3xl border border-slate-100 hover:border-emerald-200 transition-all">
                                        <div className="flex items-center space-x-3 mb-4">
                                            <div className="p-2 bg-white rounded-xl shadow-sm text-emerald-600">
                                                {c.icon}
                                            </div>
                                            <span className="text-[11px] font-black uppercase tracking-tight text-slate-900">{c.label}</span>
                                        </div>
                                        <div className="flex items-center justify-between">
                                            <span className="text-[8px] font-black uppercase tracking-widest text-slate-400">{c.status}</span>
                                            <div className="w-8 h-4 bg-emerald-100 rounded-full relative p-0.5">
                                                <div className="w-3 h-3 bg-emerald-600 rounded-full absolute right-0.5" />
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="bg-blue-600 rounded-[3rem] p-12 text-white relative overflow-hidden flex flex-col justify-between">
                            <div className="absolute bottom-0 right-0 p-12 opacity-20">
                                <FileSearch size={140} />
                            </div>
                            <div className="relative z-10 space-y-6">
                                <h3 className="text-4xl font-black uppercase tracking-tighter leading-tight">Truth Grounding <br /> Protocol</h3>
                                <p className="text-blue-100 text-lg font-medium leading-relaxed max-w-sm">
                                    Eliminate hallucinations by grounding Gemini in your verified enterprise data sources.
                                </p>
                            </div>
                            <div className="relative z-10 pt-12 space-y-4">
                                <div className="flex items-center space-x-3 text-[10px] font-black uppercase tracking-widest text-emerald-300">
                                    <Sparkles size={16} />
                                    <span>Verified citations active</span>
                                </div>
                                <button className="px-10 py-5 bg-white text-blue-600 rounded-[2.5rem] font-black uppercase tracking-widest text-xs hover:bg-blue-50 transition-all shadow-xl">Configure Citations</button>
                            </div>
                        </div>
                    </motion.div>
                )}
                {activeTab === 'research' && (
                    <motion.div 
                        key="research"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="space-y-8"
                    >
                        <div className="bg-slate-900 rounded-[3rem] p-12 text-white relative overflow-hidden">
                            <div className="relative z-10">
                                <h3 className="text-3xl font-black uppercase tracking-tighter text-blue-400 leading-none mb-4">Neural Research <br /> Archive</h3>
                                <p className="text-slate-400 text-lg font-medium leading-relaxed max-w-2xl">
                                    Exploring the foundational architectures and breakthroughs from Google Research that power the modern AI landscape.
                                </p>
                            </div>
                            <div className="absolute top-0 right-0 p-12 opacity-10">
                                <Sparkles size={160} />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {researchPapers.map((paper, i) => (
                                <motion.div 
                                    key={i}
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: i * 0.1 }}
                                    className="bg-white border border-slate-100 rounded-[2.5rem] p-8 hover:shadow-2xl transition-all group"
                                >
                                    <div className="flex justify-between items-start mb-6">
                                        <div className="p-3 bg-blue-50 text-blue-600 rounded-2xl group-hover:bg-blue-600 group-hover:text-white transition-all">
                                            <FileSearch size={20} />
                                        </div>
                                        <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">{paper.year}</span>
                                    </div>
                                    <h4 className="text-lg font-black text-slate-900 uppercase tracking-tight mb-2 leading-tight group-hover:text-blue-600 transition-colors">
                                        {paper.title}
                                    </h4>
                                    <p className="text-[10px] font-black text-blue-500 uppercase tracking-widest mb-4">
                                        {paper.impact}
                                    </p>
                                    <p className="text-xs text-slate-500 leading-relaxed mb-6 font-medium">
                                        {paper.desc}
                                    </p>
                                    <div className="flex flex-wrap gap-2">
                                        {paper.tags.map(tag => (
                                            <span key={tag} className="px-3 py-1 bg-slate-50 text-slate-400 text-[8px] font-black uppercase tracking-widest rounded-lg">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <footer className="bg-white border border-slate-100 rounded-[2.5rem] px-10 py-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm">
                <div className="flex items-center space-x-8">
                    <div className="flex items-center space-x-3">
                        <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-900">Vertex API Status: Operational</span>
                    </div>
                    <div className="flex items-center space-x-3">
                        <Shield size={16} className="text-slate-300" />
                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Enterprise Encryption Active</span>
                    </div>
                </div>
                <button className="flex items-center space-x-3 text-[10px] font-black uppercase tracking-widest text-blue-600 group">
                    <span>Explore Agentic Design Patterns</span>
                    <ArrowUpRight size={14} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </button>
            </footer>
        </div>
    );
};

const Globe = ({ size, className }: { size: number, className?: string }) => (
    <svg 
        xmlns="http://www.w3.org/2000/svg" 
        width={size} 
        height={size} 
        viewBox="0 0 24 24" 
        fill="none" 
        stroke="currentColor" 
        strokeWidth="2" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
        className={className}
    >
        <circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>
    </svg>
);

export default GoogleAgenticAI;
