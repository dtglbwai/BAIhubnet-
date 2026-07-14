import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
    ExternalLink, Search, Filter, 
    Workflow, Star, ArrowRight, 
    Zap, Share2, Database, Layout,
    GitBranch, Terminal, Globe, ShieldCheck, Sparkles
} from 'lucide-react';

interface Feature {
    id: string;
    name: string;
    description: string;
    tags: string[];
    category: string;
    url: string;
    highlights: string[];
}

const N8NLab: React.FC = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');

    const categories = ['All', 'Core', 'Integrations', 'AI & LangChain', 'Enterprise', 'Ops'];

    const features: Feature[] = [
        {
            id: '1',
            name: 'Node-Based Workflow Editor',
            description: 'Intuitive visual interface for building complex multi-step automations without writing code.',
            tags: ['UI', 'Automation', 'No-Code'],
            category: 'Core',
            highlights: ['Drag-and-Drop', 'Real-time Execution', 'Branching Logic'],
            url: 'https://github.com/n8n-io/n8n'
        },
        {
            id: '2',
            name: 'LangChain AI Integration',
            description: 'Build AI-powered workflows using LangChain nodes for LLMs, memory, and specialized agents.',
            tags: ['AI', 'LLM', 'LangChain'],
            category: 'AI & LangChain',
            highlights: ['Vector Stores', 'Document Loaders', 'AI Agents'],
            url: 'https://n8n.io/ai/'
        },
        {
            id: '3',
            name: '400+ Native Integrations',
            description: 'Connect to hundreds of apps like Slack, Discord, Google Sheets, and Salesforce natively.',
            tags: ['Connectors', 'SaaS', 'API'],
            category: 'Integrations',
            highlights: ['OAuth Support', 'Custom Auth', 'Pagination'],
            url: 'https://n8n.io/integrations/'
        },
        {
            id: '4',
            name: 'Binary Data Handling',
            description: 'First-class support for processing files, images, and other binary data within workflows.',
            tags: ['Files', 'Processing', 'Data'],
            category: 'Core',
            highlights: ['Read/Write Files', 'Image Manipulation', 'FTP/S3 Support'],
            url: 'https://docs.n8n.io/data/binary-data/'
        },
        {
            id: '5',
            name: 'Self-Hosted Architecture',
            description: 'Deploy n8n on your own infrastructure using Docker, npm, or cloud providers for full data control.',
            tags: ['Docker', 'Self-Hosting', 'Security'],
            category: 'Ops',
            highlights: ['Data Sovereignty', 'On-Premise', 'Scalable'],
            url: 'https://docs.n8n.io/hosting/'
        },
        {
            id: '6',
            name: 'Advanced Version Control',
            description: 'Native Git integration to manage workflow versions, environments, and team collaboration.',
            tags: ['Git', 'DevOps', 'CI/CD'],
            category: 'Enterprise',
            highlights: ['Branching', 'Environment Vars', 'Deployment'],
            url: 'https://n8n.io/enterprise/'
        },
        {
            id: '7',
            name: 'Dynamic Trigger Systems',
            description: 'Execute workflows based on webhooks, schedules, app events, or manual triggers.',
            tags: ['Webhooks', 'Scheduling', 'Events'],
            category: 'Core',
            highlights: ['Polling', 'Cron Jobs', 'Manual Execution'],
            url: 'https://docs.n8n.io/nodes/trigger-nodes/'
        },
        {
            id: '8',
            name: 'Custom Code Nodes',
            description: 'Extend functionality by writing custom JavaScript or Python directly within the workflow.',
            tags: ['JavaScript', 'Python', 'Extensibility'],
            category: 'Core',
            highlights: ['Node.js Modules', 'Data Transformation', 'Complex Logic'],
            url: 'https://docs.n8n.io/nodes/n8n-nodes-base.code/'
        }
    ];

    const filteredFeatures = features.filter(feat => {
        const matchesCategory = selectedCategory === 'All' || feat.category === selectedCategory;
        const matchesSearch = feat.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                             feat.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                             feat.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
        return matchesCategory && matchesSearch;
    });

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-orange-600 rounded-2xl flex items-center justify-center text-white shadow-xl">
                        <Workflow size={28} />
                    </div>
                    <div>
                        <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tighter flex items-center">
                            n8n Automation Lab
                            <div className="ml-3 px-2 py-0.5 bg-orange-100 text-orange-600 text-[8px] font-black rounded-full uppercase tracking-widest">
                                Workflow Core
                            </div>
                        </h2>
                        <p className="text-slate-400 font-bold uppercase tracking-[0.2em] text-[10px] mt-1">
                            Extracted Features & Logic Engines from n8n Open Source
                        </p>
                    </div>
                </div>
                
                <div className="flex items-center space-x-3">
                    <div className="relative">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                        <input 
                            type="text"
                            placeholder="Search automation nodes..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="bg-white border border-slate-100 rounded-full py-2 pl-12 pr-6 text-sm font-bold text-slate-900 focus:outline-none focus:ring-4 focus:ring-orange-50 transition-all w-64 shadow-sm"
                        />
                    </div>
                    <button className="p-2.5 bg-white border border-slate-100 rounded-xl text-slate-400 hover:text-slate-900 transition-all shadow-sm">
                        <Filter size={18} />
                    </button>
                </div>
            </header>

            <div className="flex items-center space-x-2 overflow-x-auto no-scrollbar pb-2">
                {categories.map(cat => (
                    <button
                        key={cat}
                        onClick={() => setSelectedCategory(cat)}
                        className={`px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap ${
                            selectedCategory === cat 
                            ? 'bg-orange-600 text-white shadow-lg' 
                            : 'bg-white text-slate-400 hover:bg-slate-50 border border-slate-100'
                        }`}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <AnimatePresence mode="popLayout">
                    {filteredFeatures.map((feat, idx) => (
                        <motion.div
                            layout
                            key={feat.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            transition={{ delay: idx * 0.05 }}
                            className="bg-white border border-slate-100 rounded-[2.5rem] p-8 hover:shadow-2xl hover:shadow-slate-200/50 transition-all group relative overflow-hidden"
                        >
                            <div className="flex justify-between items-start mb-6">
                                <div className="flex items-center space-x-3">
                                    <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-slate-900 border border-slate-100">
                                        {feat.category === 'AI & LangChain' ? <Sparkles size={20} /> : 
                                         feat.category === 'Core' ? <Zap size={20} /> :
                                         feat.category === 'Enterprise' ? <ShieldCheck size={20} /> :
                                         feat.category === 'Ops' ? <Database size={20} /> :
                                         <Share2 size={20} />}
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-black uppercase tracking-tighter text-slate-900 flex items-center">
                                            {feat.name}
                                            <ExternalLink size={12} className="ml-2 text-slate-300 opacity-0 group-hover:opacity-100 transition-opacity" />
                                        </h3>
                                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{feat.category}</p>
                                    </div>
                                </div>
                                <div className="flex items-center space-x-1.5">
                                    <Star size={14} className="text-orange-400 fill-orange-400" />
                                    <span className="text-[10px] font-black text-slate-600">Fair-Code</span>
                                </div>
                            </div>

                            <p className="text-sm font-medium text-slate-600 leading-relaxed mb-8">
                                {feat.description}
                            </p>

                            <div className="space-y-3 mb-8">
                                <h4 className="text-[8px] font-black uppercase tracking-widest text-slate-400">Highlights</h4>
                                <div className="flex flex-wrap gap-2">
                                    {feat.highlights.map(high => (
                                        <span key={high} className="px-3 py-1 bg-orange-50 text-orange-600 text-[8px] font-black uppercase tracking-widest rounded-lg">
                                            {high}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <div className="flex flex-wrap gap-2 mb-8">
                                {feat.tags.map(tag => (
                                    <span key={tag} className="px-3 py-1 bg-slate-50 text-slate-500 text-[8px] font-black uppercase tracking-widest rounded-lg border border-slate-100">
                                        {tag}
                                    </span>
                                ))}
                            </div>

                            <div className="flex items-center justify-between pt-6 border-t border-slate-50">
                                <div className="flex items-center space-x-2">
                                    <div className="w-2 h-2 rounded-full bg-orange-500" />
                                    <span className="text-[9px] font-black uppercase tracking-widest text-slate-400">Automation Engine</span>
                                </div>
                                <a 
                                    href={feat.url} 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className="flex items-center space-x-2 text-[10px] font-black uppercase tracking-widest text-slate-900 hover:text-orange-600 transition-colors"
                                >
                                    <span>View Specs</span>
                                    <ArrowRight size={14} />
                                </a>
                            </div>

                            {/* Decorative Icon */}
                            <div className="absolute -bottom-8 -right-8 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity pointer-events-none">
                                <Workflow size={120} />
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>

            {filteredFeatures.length === 0 && (
                <div className="py-32 text-center">
                    <p className="text-slate-400 font-bold uppercase tracking-widest text-sm">No automation modules found in this search.</p>
                </div>
            )}

            {/* Bottom Insight Panel */}
            <div className="bg-slate-900 rounded-[3rem] p-12 text-white relative overflow-hidden">
                <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <div>
                        <Zap className="text-orange-500 mb-6" size={32} />
                        <h3 className="text-3xl font-black uppercase tracking-tighter leading-tight">
                            Synchronizing Global <br /> Data Flows
                        </h3>
                        <p className="text-slate-400 font-medium text-sm mt-4 leading-relaxed max-w-md">
                            n8n's extendable architecture allows for unprecedented control over data flow. By combining a visual node-based approach with deep code extensibility and self-hosting capabilities, it empowers engineers to automate without limits.
                        </p>
                        <div className="mt-10 flex items-center space-x-6">
                            <div className="flex flex-col">
                                <span className="text-2xl font-black">400+</span>
                                <span className="text-[8px] font-black uppercase tracking-widest text-slate-500">Native Nodes</span>
                            </div>
                            <div className="w-px h-8 bg-slate-800" />
                            <div className="flex flex-col">
                                <span className="text-2xl font-black">Open</span>
                                <span className="text-[8px] font-black uppercase tracking-widest text-slate-500">Extendable Core</span>
                            </div>
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        {[
                            { label: 'Workflow Editor', icon: <Layout /> },
                            { label: 'Git Sync', icon: <GitBranch /> },
                            { label: 'Code Execution', icon: <Terminal /> },
                            { label: 'API Connect', icon: <Globe /> }
                        ].map((feat, i) => (
                            <div key={i} className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 flex flex-col items-center justify-center space-y-3">
                                <div className="text-orange-500">{feat.icon}</div>
                                <span className="text-[9px] font-black uppercase tracking-widest text-white/60">{feat.label}</span>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="absolute top-0 right-0 w-full h-full opacity-10 pointer-events-none" 
                    style={{ backgroundImage: 'radial-gradient(circle at 100% 0%, #ea580c 0%, transparent 50%)' }} 
                />
            </div>
        </div>
    );
};

export default N8NLab;
