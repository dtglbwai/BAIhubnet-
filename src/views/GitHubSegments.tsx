import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
    Github, Search, Star, GitFork, 
    BookOpen, Activity, Scale, Megaphone, 
    Terminal, ArrowUpRight, 
    Layers, Zap, Database
} from 'lucide-react';

interface Repo {
    id: string;
    name: string;
    owner: string;
    description: string;
    stars: string;
    forks: string;
    language: string;
    tags: string[];
    segment: string;
}

const GitHubSegments: React.FC = () => {
    const [selectedSegment, setSelectedSegment] = useState('Productivity');
    const [searchQuery, setSearchQuery] = useState('');

    const segments = [
        { id: 'Productivity', icon: <Zap size={16} />, color: 'text-indigo-500', bg: 'bg-indigo-50' },
        { id: 'Marketing', icon: <Megaphone size={16} />, color: 'text-rose-500', bg: 'bg-rose-50' },
        { id: 'Healthcare', icon: <Activity size={16} />, color: 'text-emerald-500', bg: 'bg-emerald-50' },
        { id: 'Legal', icon: <Scale size={16} />, color: 'text-slate-900', bg: 'bg-slate-100' },
        { id: 'DevOps', icon: <Terminal size={16} />, color: 'text-blue-500', bg: 'bg-blue-50' },
        { id: 'Research', icon: <BookOpen size={16} />, color: 'text-purple-500', bg: 'bg-purple-50' }
    ];

    const allRepos: Repo[] = [
        // Productivity
        { id: '1', name: 'auto-gpt', owner: 'Significant-Gravitas', description: 'An experimental open-source attempt to make GPT-4 fully autonomous.', stars: '162k', forks: '42k', language: 'Python', tags: ['autonomous', 'gpt-4'], segment: 'Productivity' },
        { id: '2', name: 'babyagi', owner: 'yoheinakajima', description: 'AI-powered task management system.', stars: '18k', forks: '2.4k', language: 'Python', tags: ['tasks', 'agi'], segment: 'Productivity' },
        { id: '3', name: 'agentgpt', owner: 'reworkd', description: 'Assemble, configure, and deploy autonomous AI Agents in your browser.', stars: '30k', forks: '6.5k', language: 'TypeScript', tags: ['browser', 'agents'], segment: 'Productivity' },
        
        // Marketing
        { id: '4', name: 'ad-creative-ai', owner: 'marketing-labs', description: 'Generate high-converting ad creatives using deep learning.', stars: '5.2k', forks: '800', language: 'TypeScript', tags: ['ads', 'creatives'], segment: 'Marketing' },
        { id: '5', name: 'seo-analyzer', owner: 'growth-tools', description: 'Neural network based SEO auditing and optimization tool.', stars: '3.1k', forks: '450', language: 'Python', tags: ['seo', 'optimization'], segment: 'Marketing' },
        
        // Healthcare
        { id: '6', name: 'med-paLM-eval', owner: 'google-research', description: 'Evaluation suite for medical large language models.', stars: '2.8k', forks: '300', language: 'Python', tags: ['medical', 'eval'], segment: 'Healthcare' },
        { id: '7', name: 'clinical-bert', owner: 'emilyalsentzer', description: 'BERT models for clinical text mining and diagnostics.', stars: '4.5k', forks: '1.2k', language: 'Python', tags: ['clinical', 'nlp'], segment: 'Healthcare' },
        
        // Legal
        { id: '8', name: 'legal-nlp', owner: 'john-snow-labs', description: 'Legal Natural Language Processing for contract analysis.', stars: '1.5k', forks: '200', language: 'Scala', tags: ['contracts', 'law'], segment: 'Legal' },
        { id: '9', name: 'clause-extract', owner: 'legal-tech-hub', description: 'Identify and extract legal clauses from unstructured documents.', stars: '2.2k', forks: '340', language: 'Python', tags: ['extraction', 'legal'], segment: 'Legal' },
        
        // DevOps
        { id: '10', name: 'k8s-gpt', owner: 'k8sgpt-ai', description: 'Giving Kubernetes superpowers with AI diagnostics.', stars: '8.4k', forks: '900', language: 'Go', tags: ['k8s', 'diagnostics'], segment: 'DevOps' },
        { id: '11', name: 'infra-pilot', owner: 'ops-ai', description: 'Autonomous infrastructure provisioning via natural language.', stars: '3.6k', forks: '410', language: 'TypeScript', tags: ['iac', 'automation'], segment: 'DevOps' }
    ];

    const filteredRepos = allRepos.filter(repo => {
        const matchesSegment = repo.segment === selectedSegment;
        const matchesSearch = repo.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                             repo.description.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesSegment && matchesSearch;
    });

    return (
        <div className="min-h-screen bg-[#fafafa] p-6 md:p-12 space-y-12 animate-in fade-in duration-1000">
            <header className="max-w-7xl mx-auto space-y-8">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-slate-200 pb-12">
                    <div className="space-y-4">
                        <div className="flex items-center space-x-3 text-slate-400">
                            <Github size={16} strokeWidth={2.5} />
                            <span className="text-[10px] font-black uppercase tracking-[0.4em]">Open Archive</span>
                        </div>
                        <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-[0.8] text-slate-900 uppercase italic">
                            Repo <br />
                            <span className="text-slate-400">Segments.</span>
                        </h1>
                    </div>

                    <div className="relative w-full md:w-80 group">
                        <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300 group-hover:text-slate-900 transition-colors" size={18} strokeWidth={2.5} />
                        <input 
                            type="text"
                            placeholder="Search archive..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full bg-white border border-slate-200 rounded-[2rem] py-5 pl-16 pr-8 text-sm font-bold text-slate-900 focus:outline-none focus:ring-4 focus:ring-slate-100 transition-all shadow-sm"
                        />
                    </div>
                </div>

                {/* Segment Navigation */}
                <div className="flex items-center space-x-3 overflow-x-auto no-scrollbar py-4">
                    {segments.map((seg) => (
                        <button
                            key={seg.id}
                            onClick={() => setSelectedSegment(seg.id)}
                            className={`flex items-center space-x-3 px-8 py-4 rounded-[1.8rem] transition-all whitespace-nowrap border ${
                                selectedSegment === seg.id 
                                ? 'bg-slate-900 text-white border-slate-900 shadow-2xl scale-105' 
                                : 'bg-white text-slate-400 border-slate-200 hover:bg-slate-50'
                            }`}
                        >
                            <span className={selectedSegment === seg.id ? 'text-white' : seg.color}>{seg.icon}</span>
                            <span className="text-[10px] font-black uppercase tracking-widest">{seg.id}</span>
                        </button>
                    ))}
                </div>
            </header>

            <main className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    <AnimatePresence mode="popLayout">
                        {filteredRepos.map((repo) => (
                            <motion.div
                                layout
                                key={repo.id}
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
                                className="bg-white border border-slate-200 rounded-[3rem] p-10 hover:shadow-2xl hover:-translate-y-2 transition-all group flex flex-col justify-between h-[420px]"
                            >
                                <div className="space-y-6">
                                    <div className="flex justify-between items-start">
                                        <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400 group-hover:bg-slate-900 group-hover:text-white transition-all">
                                            <Github size={24} />
                                        </div>
                                        <div className="flex items-center space-x-4 text-[10px] font-black uppercase tracking-widest text-slate-400">
                                            <div className="flex items-center space-x-1">
                                                <Star size={12} className="text-amber-400" fill="currentColor" />
                                                <span>{repo.stars}</span>
                                            </div>
                                            <div className="flex items-center space-x-1">
                                                <GitFork size={12} />
                                                <span>{repo.forks}</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="space-y-3">
                                        <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{repo.owner}</div>
                                        <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tighter leading-none italic group-hover:text-slate-600 transition-colors">
                                            {repo.name}
                                        </h3>
                                        <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest leading-relaxed line-clamp-3">
                                            {repo.description}
                                        </p>
                                    </div>
                                </div>

                                <div className="space-y-6 pt-6 border-t border-slate-50">
                                    <div className="flex flex-wrap gap-2">
                                        {repo.tags.map(tag => (
                                            <span key={tag} className="px-3 py-1 bg-slate-50 text-slate-500 rounded-full text-[8px] font-black uppercase tracking-widest border border-slate-100">
                                                #{tag}
                                            </span>
                                        ))}
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center space-x-2">
                                            <div className="w-2 h-2 rounded-full bg-blue-500" />
                                            <span className="text-[10px] font-black uppercase tracking-widest text-slate-900">{repo.language}</span>
                                        </div>
                                        <div className="flex items-center space-x-2 text-[10px] font-black uppercase tracking-widest text-slate-900 group-hover:translate-x-1 transition-transform cursor-pointer">
                                            <span>Explore</span>
                                            <ArrowUpRight size={14} />
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>

                    {filteredRepos.length === 0 && (
                        <div className="col-span-full py-40 text-center space-y-6">
                            <Layers size={48} className="mx-auto text-slate-200" />
                            <p className="text-slate-400 font-bold uppercase tracking-[0.3em] text-sm italic">No entries found in this segment archive.</p>
                        </div>
                    )}
                </div>
            </main>

            <footer className="max-w-7xl mx-auto border-t border-slate-200 pt-12 pb-20">
                <div className="flex flex-col md:flex-row justify-between items-center gap-8">
                    <div className="flex items-center space-x-4">
                        <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center text-slate-400">
                            <Database size={18} />
                        </div>
                        <div className="text-left">
                            <div className="text-[10px] font-black uppercase tracking-widest text-slate-900">Synchronized Engine</div>
                            <div className="text-[8px] font-bold text-slate-400 uppercase tracking-widest">Real-time GitHub indexing active</div>
                        </div>
                    </div>
                    <div className="flex items-center space-x-8">
                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-slate-900 cursor-pointer">Documentation</span>
                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-slate-900 cursor-pointer">API Access</span>
                        <div className="flex items-center space-x-2 bg-emerald-50 px-4 py-2 rounded-full text-emerald-600">
                            <div className="w-1.5 h-1.5 bg-emerald-600 rounded-full animate-pulse" />
                            <span className="text-[8px] font-black uppercase tracking-widest">Archive Live</span>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default GitHubSegments;
