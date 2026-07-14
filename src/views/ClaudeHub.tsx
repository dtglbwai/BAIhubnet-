import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
    Sparkles, Cpu, Shield, Layers, Zap, Clock, Database, Code, FileText, CheckCircle2, 
    Globe, ExternalLink, Search, PenTool, Hash, Bug, Layout, FileJson, 
    Image as LucideImage, Palette, Box, BarChart, TrendingUp, Filter, 
    CheckSquare, Mail, Map, GraduationCap, Stethoscope, Scale, Briefcase, 
    MessageSquare, Shapes, ImageIcon, Eye, Scroll, ArrowRight, Terminal
} from 'lucide-react';

interface Tool {
    id: string;
    name: string;
    desc: string;
    icon: React.ReactNode;
    color: string;
    category: string;
}

interface FrontierModel {
    name: string;
    version: string;
    tier: string;
    badge: string;
    badgeColor: string;
    desc: string;
    citations: string[];
    capabilities: string[];
}

const ClaudeHub: React.FC = () => {
    const [activeTab, setActiveTab] = useState<'timeline' | 'toolbox'>('timeline');
    const [selectedCategory, setSelectedCategory] = useState<string>('All');
    const [searchQuery, setSearchQuery] = useState('');
    const [pipelineIntent, setPipelineIntent] = useState<string>('all');

    const categories = ['All', 'Writing', 'Coding', 'Design', 'Data', 'Business', 'Academic'];

    const frontierModels: FrontierModel[] = [
        {
            name: 'Claude Fable',
            version: '5.0',
            tier: 'Frontier Flagship',
            badge: 'Widely Released Frontier',
            badgeColor: 'bg-amber-500 text-slate-950 border-amber-400',
            desc: "Anthropic's most capable widely released frontier model. It is designed for highly complex reasoning, advanced coding, and long-horizon agentic tasks.",
            citations: ['[4]', '[5]'],
            capabilities: ['Long-Horizon Agents', 'Complex Reasoning', 'State-of-the-art Coding', 'Multi-step Autonomy']
        },
        {
            name: 'Claude Mythos',
            version: '5.0',
            tier: 'Project Glasswing',
            badge: 'Restricted Availability',
            badgeColor: 'bg-rose-500 text-white border-rose-400',
            desc: 'A highly secure, advanced model restricted to limited availability under Project Glasswing for government agencies and trusted defense partners.',
            citations: ['[5]', '[6]'],
            capabilities: ['Air-gapped Security', 'Government & Defense', 'Classified Workloads', 'Project Glasswing']
        },
        {
            name: 'Claude Opus',
            version: '4.8',
            tier: 'Opus Premium',
            badge: 'Enterprise Flagship',
            badgeColor: 'bg-purple-600 text-white border-purple-400',
            desc: 'The premium tier model optimized for deep reasoning, long-horizon agentic workflows, and highly autonomous enterprise tasks.',
            citations: ['[5]', '[7]'],
            capabilities: ['Graduate-level Math', 'Deep Strategy', 'Autonomous Enterprise Ops', 'Complex Synthesis']
        },
        {
            name: 'Claude Opus',
            version: '4.7',
            tier: 'Cybersecurity Guardrail',
            badge: 'Hybrid Reasoning',
            badgeColor: 'bg-indigo-600 text-white border-indigo-400',
            desc: 'A hybrid reasoning model engineered with specialized guardrails for legitimate cybersecurity use cases and vulnerability triaging.',
            citations: ['[8]', '[9]'],
            capabilities: ['Cybersecurity Triaging', 'Exploit Guardrails', 'Code Auditing', 'Threat Modeling']
        },
        {
            name: 'Claude Sonnet',
            version: '4.6',
            tier: 'Workhorse Default',
            badge: 'Computer Use Enabled',
            badgeColor: 'bg-blue-600 text-white border-blue-400',
            desc: 'The standard consumer and enterprise default model, balancing state-of-the-art programming skills with robust computer use capabilities.',
            citations: ['[10]'],
            capabilities: ['Computer Use API', 'Rapid Programming', 'Optimal Cost/Performance', 'Universal Default']
        },
        {
            name: 'Claude Haiku',
            version: '4.5',
            tier: 'High-Volume Speed',
            badge: 'Lightweight & Fast',
            badgeColor: 'bg-emerald-600 text-white border-emerald-400',
            desc: 'A lightweight, cost-efficient model delivering rapid execution speeds optimized for high-volume tasks and real-time tool integrations.',
            citations: ['[11]'],
            capabilities: ['Sub-second Latency', 'High-throughput API', 'Tool Calling Orchestration', 'Cost Optimization']
        }
    ];

    const tools: Tool[] = [
        // Writing (8)
        { id: 'rewriter', name: 'Smart Rewriter', desc: 'Optimize tone and clarity.', icon: <PenTool size={20} />, color: 'bg-blue-500', category: 'Writing' },
        { id: 'summarizer', name: 'Abstractor', desc: 'Distill long documents.', icon: <FileText size={20} />, color: 'bg-blue-600', category: 'Writing' },
        { id: 'grammar', name: 'Syntax Guard', desc: 'Advanced grammar & style.', icon: <CheckSquare size={20} />, color: 'bg-indigo-500', category: 'Writing' },
        { id: 'tone', name: 'Tone Shifter', desc: 'Adjust emotional resonance.', icon: <Sparkles size={20} />, color: 'bg-indigo-600', category: 'Writing' },
        { id: 'creative', name: 'Story Smith', desc: 'Fiction & narrative engine.', icon: <Palette size={20} />, color: 'bg-violet-500', category: 'Writing' },
        { id: 'seo', name: 'Rank Master', desc: 'SEO content optimization.', icon: <TrendingUp size={20} />, color: 'bg-violet-600', category: 'Writing' },
        { id: 'blog', name: 'Post Forge', desc: 'Full blog post generation.', icon: <FileText size={20} />, color: 'bg-purple-500', category: 'Writing' },
        { id: 'email', name: 'Mail Craft', desc: 'Professional email composer.', icon: <Mail size={20} />, color: 'bg-purple-600', category: 'Writing' },

        // Coding (8)
        { id: 'codegen', name: 'Logic Flow', desc: 'Generate complex code.', icon: <Code size={20} />, color: 'bg-emerald-500', category: 'Coding' },
        { id: 'debug', name: 'Bug Hunter', desc: 'Identify & fix anomalies.', icon: <Bug size={20} />, color: 'bg-emerald-600', category: 'Coding' },
        { id: 'explain', name: 'Code Mentor', desc: 'Step-by-step logic guide.', icon: <MessageSquare size={20} />, color: 'bg-teal-500', category: 'Coding' },
        { id: 'refactor', name: 'Optimus', desc: 'Code performance refactoring.', icon: <Zap size={20} />, color: 'bg-teal-600', category: 'Coding' },
        { id: 'sql', name: 'Query Gen', desc: 'Natural language to SQL.', icon: <Database size={20} />, color: 'bg-cyan-500', category: 'Coding' },
        { id: 'regex', name: 'Pattern Bot', desc: 'Regex generation & testing.', icon: <Hash size={20} />, color: 'bg-cyan-600', category: 'Coding' },
        { id: 'test', name: 'Unit Guard', desc: 'Automated test suite gen.', icon: <Shield size={20} />, color: 'bg-sky-500', category: 'Coding' },
        { id: 'docgen', name: 'Doc Smith', desc: 'API & system documentation.', icon: <FileJson size={20} />, color: 'bg-sky-600', category: 'Coding' },

        // Design (7)
        { id: 'vision', name: 'Eye AI', desc: 'Image analysis & OCR.', icon: <Eye size={20} />, color: 'bg-rose-500', category: 'Design' },
        { id: 'imagegen', name: 'Asset Forge', desc: 'Visual content synthesis.', icon: <LucideImage size={20} />, color: 'bg-rose-600', category: 'Design' },
        { id: 'svg', name: 'Vector Lab', desc: 'Generate custom SVGs.', icon: <Shapes size={20} />, color: 'bg-pink-500', category: 'Design' },
        { id: 'logo', name: 'Brand Bot', desc: 'Logo & identity designer.', icon: <Box size={20} />, color: 'bg-pink-600', category: 'Design' },
        { id: 'colors', name: 'Chroma Hub', desc: 'Color palette generation.', icon: <Palette size={20} />, color: 'bg-fuchsia-500', category: 'Design' },
        { id: 'ui', name: 'Mockup Gen', desc: 'UI/UX wireframe engine.', icon: <Layout size={20} />, color: 'bg-fuchsia-600', category: 'Design' },
        { id: 'edit', name: 'Pixel Fix', desc: 'Image manipulation suite.', icon: <ImageIcon size={20} />, color: 'bg-orange-500', category: 'Design' },

        // Data (6)
        { id: 'csv', name: 'Data Miner', desc: 'Parse & analyze datasets.', icon: <FileText size={20} />, color: 'bg-amber-500', category: 'Data' },
        { id: 'chart', name: 'Graph Lab', desc: 'Interactive data viz.', icon: <BarChart size={20} />, color: 'bg-amber-600', category: 'Data' },
        { id: 'stats', name: 'Math Core', desc: 'Statistical computation.', icon: <Hash size={20} />, color: 'bg-yellow-500', category: 'Data' },
        { id: 'trend', name: 'Forecast', desc: 'Predictive trend analysis.', icon: <TrendingUp size={20} />, color: 'bg-yellow-600', category: 'Data' },
        { id: 'clean', name: 'Sanitizer', desc: 'Clean & format messy data.', icon: <Filter size={20} />, color: 'bg-orange-600', category: 'Data' },
        { id: 'master', name: 'SQL Master', desc: 'Complex schema designer.', icon: <Database size={20} />, color: 'bg-orange-700', category: 'Data' },

        // Business (7)
        { id: 'planner', name: 'Strategy AI', desc: 'Business plan generation.', icon: <Briefcase size={20} />, color: 'bg-slate-700', category: 'Business' },
        { id: 'notes', name: 'Scribe', desc: 'Meeting summary engine.', icon: <Scroll size={20} />, color: 'bg-slate-800', category: 'Business' },
        { id: 'tasks', name: 'Task Master', desc: 'Project breakdown hub.', icon: <Layers size={20} />, color: 'bg-slate-900', category: 'Business' },
        { id: 'travel', name: 'Nomad', desc: 'Itinerary & travel planner.', icon: <Map size={20} />, color: 'bg-emerald-700', category: 'Business' },
        { id: 'market', name: 'Market Intel', desc: 'Competitor analysis.', icon: <Globe size={20} />, color: 'bg-blue-800', category: 'Business' },
        { id: 'legal', name: 'Counsel', desc: 'Legal document review.', icon: <Scale size={20} />, color: 'bg-indigo-800', category: 'Business' },
        { id: 'ads', name: 'Ad Copy', desc: 'Marketing copy engine.', icon: <Sparkles size={20} />, color: 'bg-violet-800', category: 'Business' },

        // Academic (7)
        { id: 'research', name: 'Scholar', desc: 'Academic research guide.', icon: <GraduationCap size={20} />, color: 'bg-lime-600', category: 'Academic' },
        { id: 'cite', name: 'Cite Bot', desc: 'Automatic citations.', icon: <FileText size={20} />, color: 'bg-lime-700', category: 'Academic' },
        { id: 'study', name: 'Study Buddy', desc: 'Exam prep & guides.', icon: <CheckSquare size={20} />, color: 'bg-green-600', category: 'Academic' },
        { id: 'flash', name: 'Recall', desc: 'Flashcard generation.', icon: <Layers size={20} />, color: 'bg-green-700', category: 'Academic' },
        { id: 'medical', name: 'Health Bot', desc: 'Medical information hub.', icon: <Stethoscope size={20} />, color: 'bg-red-500', category: 'Academic' },
        { id: 'physics', name: 'Laws AI', desc: 'Physics problem solver.', icon: <Cpu size={20} />, color: 'bg-red-600', category: 'Academic' },
        { id: 'history', name: 'Timeline', desc: 'Historical context engine.', icon: <Scroll size={20} />, color: 'bg-red-700', category: 'Academic' },
    ];

    const filteredTools = tools.filter(tool => {
        const matchesCategory = selectedCategory === 'All' || tool.category === selectedCategory;
        const matchesSearch = tool.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                             tool.desc.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    const filteredModels = frontierModels.filter(m => {
        if (pipelineIntent === 'all') return true;
        if (pipelineIntent === 'coding') return m.capabilities.some(c => c.toLowerCase().includes('coding') || c.toLowerCase().includes('programming') || c.toLowerCase().includes('computer use'));
        if (pipelineIntent === 'agents') return m.capabilities.some(c => c.toLowerCase().includes('agent') || c.toLowerCase().includes('autonomy'));
        if (pipelineIntent === 'secure') return m.tier.includes('Glasswing') || m.tier.includes('Cybersecurity');
        if (pipelineIntent === 'fast') return m.tier.includes('Speed') || m.capabilities.some(c => c.toLowerCase().includes('latency'));
        return true;
    });

    return (
        <div className="space-y-8 animate-in fade-in duration-700 max-w-7xl mx-auto pb-16">
            {/* Top Navigation Banner */}
            <div className="bg-slate-900 text-white rounded-3xl p-8 shadow-2xl border border-slate-800 relative overflow-hidden">
                <div className="absolute -right-10 -bottom-10 w-80 h-80 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />
                <div className="absolute left-1/3 -top-10 w-60 h-60 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
                
                <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                    <div>
                        <div className="flex items-center space-x-3 mb-2">
                            <span className="bg-orange-500/20 text-orange-400 border border-orange-500/30 font-mono text-[11px] font-black uppercase tracking-widest px-3 py-1 rounded-full flex items-center gap-1.5">
                                <Sparkles size={12} /> Anthropic Intelligence Hub
                            </span>
                            <span className="bg-slate-800 text-slate-300 font-mono text-[11px] px-3 py-1 rounded-full border border-slate-700">
                                Active Releases [1, 2, 3]
                            </span>
                        </div>
                        <h1 className="text-3xl md:text-5xl font-black tracking-tight text-white uppercase font-sans">
                            Anthropic Claude <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-amber-300 to-yellow-400">Model Family Tree</span>
                        </h1>
                        <p className="text-slate-300 text-sm md:text-base max-w-3xl mt-3 leading-relaxed">
                            Anthropic structures its AI offerings into three primary capability tiers (<strong className="text-amber-400">Haiku</strong>, <strong className="text-amber-400">Sonnet</strong>, and <strong className="text-amber-400">Opus</strong>) alongside its frontier next-generation architectures (<strong className="text-amber-400">Fable</strong> and <strong className="text-amber-400">Mythos</strong>). The active models are categorized below by their respective generations and specialized tiers.
                        </p>
                    </div>

                    {/* Tab Selector */}
                    <div className="flex bg-slate-950/80 p-1.5 rounded-2xl border border-slate-800 self-start lg:self-center shrink-0">
                        <button
                            onClick={() => setActiveTab('timeline')}
                            className={`flex items-center space-x-2 px-5 py-3 rounded-xl font-bold text-xs uppercase tracking-wider transition-all ${
                                activeTab === 'timeline'
                                    ? 'bg-gradient-to-r from-orange-500 to-amber-600 text-white shadow-lg shadow-orange-500/20'
                                    : 'text-slate-400 hover:text-white'
                            }`}
                        >
                            <Clock size={16} />
                            <span>Frontier Timeline</span>
                        </button>
                        <button
                            onClick={() => setActiveTab('toolbox')}
                            className={`flex items-center space-x-2 px-5 py-3 rounded-xl font-bold text-xs uppercase tracking-wider transition-all ${
                                activeTab === 'toolbox'
                                    ? 'bg-gradient-to-r from-orange-500 to-amber-600 text-white shadow-lg shadow-orange-500/20'
                                    : 'text-slate-400 hover:text-white'
                            }`}
                        >
                            <Terminal size={16} />
                            <span>Claude 43 Tools</span>
                        </button>
                    </div>
                </div>

                {/* Citations & Source Links Bar */}
                {activeTab === 'timeline' && (
                    <div className="mt-8 pt-6 border-t border-slate-800/80 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
                        <a 
                            href="https://hidekazu-konishi.com/entry/anthropic_claude_model_release_timeline.html" 
                            target="_blank" 
                            rel="noreferrer"
                            className="bg-slate-800/50 hover:bg-slate-800 border border-slate-700/60 hover:border-orange-500/50 p-3 rounded-xl flex items-center justify-between text-slate-300 transition-all group"
                        >
                            <span className="font-medium truncate pr-2">Anthropic Claude Model Release Timeline</span>
                            <ExternalLink size={14} className="text-slate-500 group-hover:text-orange-400 shrink-0" />
                        </a>
                        <a 
                            href="https://www.anthropic.com/news/claude-3-family" 
                            target="_blank" 
                            rel="noreferrer"
                            className="bg-slate-800/50 hover:bg-slate-800 border border-slate-700/60 hover:border-orange-500/50 p-3 rounded-xl flex items-center justify-between text-slate-300 transition-all group"
                        >
                            <span className="font-medium truncate pr-2">Introducing the next generation of Claude</span>
                            <ExternalLink size={14} className="text-slate-500 group-hover:text-orange-400 shrink-0" />
                        </a>
                        <a 
                            href="https://www.anthropic.com/research/mapping-mind-language-model" 
                            target="_blank" 
                            rel="noreferrer"
                            className="bg-slate-800/50 hover:bg-slate-800 border border-slate-700/60 hover:border-orange-500/50 p-3 rounded-xl flex items-center justify-between text-slate-300 transition-all group"
                        >
                            <span className="font-medium truncate pr-2">Mapping the Mind of an LLM</span>
                            <ExternalLink size={14} className="text-slate-500 group-hover:text-orange-400 shrink-0" />
                        </a>
                        <a 
                            href="https://www.youtube.com/watch?v=TtCWqjy3T5M" 
                            target="_blank" 
                            rel="noreferrer"
                            className="bg-slate-800/50 hover:bg-slate-800 border border-slate-700/60 hover:border-orange-500/50 p-3 rounded-xl flex items-center justify-between text-slate-300 transition-all group"
                        >
                            <span className="font-medium truncate pr-2">Best Model Ever (Mythos/Fable)</span>
                            <ExternalLink size={14} className="text-slate-500 group-hover:text-orange-400 shrink-0" />
                        </a>
                    </div>
                )}
            </div>

            {/* TAB 1: FRONTIER TIMELINE & FAMILY TREE */}
            {activeTab === 'timeline' && (
                <div className="space-y-12">
                    {/* Section 1: Current Frontier Generation */}
                    <div className="bg-white border border-slate-200 rounded-3xl p-8 shadow-sm">
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                            <div>
                                <h2 className="text-2xl font-black text-slate-900 uppercase tracking-tight flex items-center gap-2">
                                    <Zap className="text-orange-500 fill-orange-500" size={24} />
                                    Current Frontier Generation (Claude 5 & Claude 4.x)
                                </h2>
                                <p className="text-slate-500 text-sm mt-1">
                                    Active flagship architectures powering autonomous workflows, government defense, and enterprise scale.
                                </p>
                            </div>

                            {/* Pipeline Filter Intent Recommender */}
                            <div className="flex flex-wrap items-center gap-1.5 bg-slate-100 p-1 rounded-xl">
                                {[
                                    { id: 'all', label: 'All Frontiers' },
                                    { id: 'coding', label: '💻 Coding / Computer Use' },
                                    { id: 'agents', label: '🤖 Long-Horizon Agents' },
                                    { id: 'secure', label: '🛡️ Glasswing / Gov' },
                                    { id: 'fast', label: '⚡ High-Volume Latency' }
                                ].map(f => (
                                    <button
                                        key={f.id}
                                        onClick={() => setPipelineIntent(f.id)}
                                        className={`px-3 py-1.5 rounded-lg font-bold text-xs transition-all ${
                                            pipelineIntent === f.id
                                                ? 'bg-white text-slate-900 shadow-sm border border-slate-200/80'
                                                : 'text-slate-600 hover:text-slate-900'
                                        }`}
                                    >
                                        {f.label}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {filteredModels.map((model) => (
                                <div 
                                    key={`${model.name}-${model.version}`}
                                    className="bg-slate-50 hover:bg-white border border-slate-200 hover:border-orange-500/40 rounded-2xl p-6 transition-all shadow-sm hover:shadow-md flex flex-col justify-between space-y-4"
                                >
                                    <div>
                                        <div className="flex items-center justify-between mb-3">
                                            <div className="flex items-center gap-2">
                                                <span className="text-xl font-black text-slate-900">{model.name}</span>
                                                <span className="font-mono text-xs font-bold bg-slate-200 text-slate-800 px-2 py-0.5 rounded">
                                                    v{model.version}
                                                </span>
                                            </div>
                                            <span className="font-mono text-[10px] font-bold text-slate-400">
                                                {model.citations.join(' ')}
                                            </span>
                                        </div>

                                        <div className="mb-3">
                                            <span className={`inline-block text-[11px] font-black uppercase tracking-wider px-3 py-1 rounded-full border ${model.badgeColor}`}>
                                                {model.badge}
                                            </span>
                                        </div>

                                        <p className="text-slate-600 text-sm leading-relaxed">
                                            {model.desc}
                                        </p>
                                    </div>

                                    <div className="pt-4 border-t border-slate-200/80 flex flex-wrap gap-1.5">
                                        {model.capabilities.map(cap => (
                                            <span key={cap} className="bg-white text-slate-700 border border-slate-200 text-[10px] font-bold px-2 py-1 rounded-md flex items-center gap-1">
                                                <CheckCircle2 size={10} className="text-orange-500" /> {cap}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Section 2: Core Tier Overview */}
                    <div className="bg-slate-900 text-white border border-slate-800 rounded-3xl p-8 shadow-xl">
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                            <div>
                                <h2 className="text-2xl font-black uppercase tracking-tight flex items-center gap-2.5">
                                    <Layers className="text-orange-400" size={24} />
                                    Core Tier Overview
                                </h2>
                                <p className="text-slate-400 text-sm mt-1">
                                    To select the appropriate architecture on platforms like the <a href="https://platform.claude.com/docs/en/about-claude/models/overview" target="_blank" rel="noreferrer" className="text-orange-400 underline hover:text-orange-300">Anthropic Claude Platform</a>, refer to this breakdown: [5]
                                </p>
                            </div>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="border-b border-slate-800 text-xs font-mono uppercase tracking-wider text-slate-400 bg-slate-950/50">
                                        <th className="p-4 rounded-tl-xl">Model Tier [5, 11, 12, 13, 14]</th>
                                        <th className="p-4">Primary Focus</th>
                                        <th className="p-4 rounded-tr-xl">Notable Active Variants</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-800 text-sm">
                                    <tr className="hover:bg-slate-800/40 transition-colors">
                                        <td className="p-4 font-black font-sans text-purple-400 text-base flex items-center gap-2">
                                            <Cpu size={18} /> Opus
                                        </td>
                                        <td className="p-4 text-slate-300 leading-relaxed">
                                            Deep reasoning, graduate-level math, strategy, and highly autonomous coding.
                                        </td>
                                        <td className="p-4 font-mono text-xs text-amber-300 font-bold">
                                            Opus 4.8, Opus 4.7, Opus 4.6, Opus 4.5
                                        </td>
                                    </tr>
                                    <tr className="hover:bg-slate-800/40 transition-colors">
                                        <td className="p-4 font-black font-sans text-blue-400 text-base flex items-center gap-2">
                                            <Code size={18} /> Sonnet
                                        </td>
                                        <td className="p-4 text-slate-300 leading-relaxed">
                                            The ideal balance between intelligence, speed, and cost for professional workloads.
                                        </td>
                                        <td className="p-4 font-mono text-xs text-blue-300 font-bold">
                                            Sonnet 4.6, Sonnet 4.5, Sonnet 4
                                        </td>
                                    </tr>
                                    <tr className="hover:bg-slate-800/40 transition-colors">
                                        <td className="p-4 font-black font-sans text-emerald-400 text-base flex items-center gap-2">
                                            <Zap size={18} /> Haiku
                                        </td>
                                        <td className="p-4 text-slate-300 leading-relaxed">
                                            Lightweight, maximum speed, and high-volume affordability.
                                        </td>
                                        <td className="p-4 font-mono text-xs text-emerald-300 font-bold">
                                            Haiku 4.5, Haiku 3.5
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Section 3: Previous Generations (Legacy Support) */}
                    <div className="bg-white border border-slate-200 rounded-3xl p-8 shadow-sm">
                        <div className="mb-6">
                            <h2 className="text-2xl font-black text-slate-900 uppercase tracking-tight flex items-center gap-2">
                                <Clock className="text-slate-700" size={24} />
                                Previous Generations (Legacy Support)
                            </h2>
                            <p className="text-slate-600 text-sm mt-1">
                                Anthropic maintains backwards compatibility for older generations via the <a href="https://platform.claude.com/docs/en/about-claude/model-deprecations" target="_blank" rel="noreferrer" className="text-blue-600 font-semibold underline">Anthropic API Documentation</a> for systems still dependent on legacy infrastructure: [15]
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="bg-slate-50 border border-slate-200 p-6 rounded-2xl space-y-3">
                                <div className="flex items-center justify-between">
                                    <h3 className="font-black text-slate-900 text-lg">Claude 3 & 3.5 Family</h3>
                                    <span className="font-mono text-xs bg-slate-200 px-2 py-0.5 rounded font-bold">Legacy LTS</span>
                                </div>
                                <p className="text-xs text-slate-600 leading-relaxed font-mono">
                                    Includes Claude 3.5 Sonnet, Claude 3.5 Haiku, Claude 3 Opus, Claude 3 Sonnet, and Claude 3 Haiku.
                                </p>
                            </div>

                            <div className="bg-slate-50 border border-slate-200 p-6 rounded-2xl space-y-3">
                                <div className="flex items-center justify-between">
                                    <h3 className="font-black text-slate-900 text-lg">Claude 2 & 2.1</h3>
                                    <span className="font-mono text-xs bg-slate-200 px-2 py-0.5 rounded font-bold">Deprecated</span>
                                </div>
                                <p className="text-xs text-slate-600 leading-relaxed">
                                    The early full-context commercial models providing 100k+ token windows and enterprise document reasoning.
                                </p>
                            </div>

                            <div className="bg-slate-50 border border-slate-200 p-6 rounded-2xl space-y-3">
                                <div className="flex items-center justify-between">
                                    <h3 className="font-black text-slate-900 text-lg">Claude Instant</h3>
                                    <span className="font-mono text-xs bg-amber-100 text-amber-800 px-2 py-0.5 rounded font-bold">[12, 16]</span>
                                </div>
                                <p className="text-xs text-slate-600 leading-relaxed">
                                    The legacy fast-response API snapshot optimized for conversational chat and low-latency throughput.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Section 4: Interactive Pipeline Consultation Banner */}
                    <div className="bg-gradient-to-r from-orange-500 via-amber-600 to-yellow-500 text-white rounded-3xl p-8 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
                        <div className="space-y-2">
                            <span className="bg-black/20 font-mono text-[11px] font-black uppercase tracking-widest px-3 py-1 rounded-full">
                                Pipeline Consultation
                            </span>
                            <h3 className="text-2xl font-black tracking-tight uppercase">
                                Choosing a model for a specific pipeline?
                            </h3>
                            <p className="text-white/90 text-sm max-w-2xl leading-relaxed">
                                If you are choosing a model for a specific pipeline, let me know your primary use case (e.g., automated coding, data analysis, or customer support) or your budget constraints so I can recommend the exact variant for your needs.
                            </p>
                        </div>

                        <div className="shrink-0 flex flex-col sm:flex-row gap-3 w-full md:w-auto">
                            <button 
                                onClick={() => {
                                    setPipelineIntent('coding');
                                    window.scrollTo({ top: 300, behavior: 'smooth' });
                                }}
                                className="bg-slate-950 hover:bg-black text-white font-bold text-xs uppercase tracking-wider px-6 py-4 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2"
                            >
                                <span>Recommend Variant</span>
                                <ArrowRight size={16} className="text-orange-400" />
                            </button>
                        </div>
                    </div>

                    {/* Citations Footer Appendix */}
                    <div className="bg-slate-100 border border-slate-200 rounded-2xl p-6 text-xs text-slate-500 font-mono space-y-1">
                        <div className="font-bold text-slate-700 font-sans uppercase mb-2">Documentation Citations & References</div>
                        <div>[1] https://en.wikipedia.org/wiki/Claude_(AI)</div>
                        <div>[2] https://mashable.com/article/claude-mythos-ai-model-anthropic-leak</div>
                        <div>[3] https://albato.com/blog/publications/what-is-claude-ai</div>
                        <div>[4] https://platform.claude.com/docs/en/about-claude/models/choosing-a-model</div>
                        <div>[5] https://platform.claude.com/docs/en/about-claude/models/overview</div>
                        <div>[6] https://www.cnbc.com/2026/06/26/us-government-anthropic-claude-mythos5-ai.html</div>
                        <div>[7] https://www.anthropic.com</div>
                        <div>[8] https://www.anthropic.com/news/claude-opus-4-7</div>
                        <div>[9] https://www.anthropic.com/transparency</div>
                        <div>[10] https://www.anthropic.com/news/claude-sonnet-4-6</div>
                        <div>[11] https://www.youtube.com/watch?v=iES9r7AZP1s</div>
                        <div>[12] https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/partner-models/claude</div>
                        <div>[13] https://www.lorka.ai/ai-models/anthropic</div>
                        <div>[14] https://www.anthropic.com/news/claude-3-family</div>
                        <div>[15] https://platform.claude.com/docs/en/about-claude/model-deprecations</div>
                        <div>[16] https://docs.litellm.ai/docs/providers/anthropic</div>
                    </div>
                </div>
            )}

            {/* TAB 2: CLAUDE 43 TOOLBOX */}
            {activeTab === 'toolbox' && (
                <div className="space-y-8 animate-in fade-in duration-500">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 bg-white border border-slate-200 p-6 rounded-3xl">
                        <div>
                            <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tighter flex items-center">
                                <Sparkles className="mr-3 text-orange-500" size={30} />
                                Claude 43 Toolbox
                            </h2>
                            <p className="text-slate-500 font-bold uppercase tracking-wider text-[11px] mt-1">
                                Comprehensive Standards-Based Intelligence Tools
                            </p>
                        </div>
                        <div className="flex items-center space-x-2 w-full md:w-auto">
                            <div className="relative w-full md:w-64">
                                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                                <input 
                                    type="text"
                                    placeholder="Search 43 tools..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="bg-slate-50 border border-slate-200 rounded-full py-2 pl-12 pr-6 text-sm font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all w-full shadow-inner"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center space-x-2 overflow-x-auto pb-2">
                        {categories.map(cat => (
                            <button
                                key={cat}
                                onClick={() => setSelectedCategory(cat)}
                                className={`px-6 py-2 rounded-full text-xs font-black uppercase tracking-widest transition-all whitespace-nowrap ${
                                    selectedCategory === cat 
                                        ? 'bg-slate-900 text-white shadow-lg shadow-slate-900/20' 
                                        : 'bg-white text-slate-500 hover:bg-slate-50 border border-slate-200'
                                }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                        <AnimatePresence mode="popLayout">
                            {filteredTools.map((tool, idx) => (
                                <motion.div
                                    layout
                                    key={tool.id}
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    transition={{ delay: idx * 0.02 }}
                                    className="bg-white border border-slate-200 rounded-3xl p-6 hover:shadow-xl hover:shadow-slate-200/60 hover:border-orange-500/40 transition-all group cursor-pointer relative overflow-hidden"
                                >
                                    <div className="relative z-10 space-y-4">
                                        <div className={`w-12 h-12 ${tool.color} text-white rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}>
                                            {tool.icon}
                                        </div>
                                        <div>
                                            <h4 className="text-sm font-black uppercase tracking-wider text-slate-900">{tool.name}</h4>
                                            <p className="text-xs font-medium text-slate-500 mt-1 line-clamp-2">{tool.desc}</p>
                                        </div>
                                        <div className="pt-2 flex items-center justify-between border-t border-slate-100">
                                            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">{tool.category}</span>
                                            <div className="flex items-center text-[10px] font-black uppercase text-orange-600 opacity-0 group-hover:opacity-100 transition-opacity">
                                                <span>Launch</span>
                                                <Zap size={12} className="ml-1" />
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>

                    {filteredTools.length === 0 && (
                        <div className="py-20 text-center bg-white border border-slate-200 rounded-3xl p-12">
                            <p className="text-slate-400 font-bold uppercase tracking-widest text-sm">No tools found matching your search intent.</p>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default ClaudeHub;
