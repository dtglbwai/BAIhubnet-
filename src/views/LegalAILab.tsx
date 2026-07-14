import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
    Github, ExternalLink, Search, 
    Scale, FileText, 
    Star, GitFork, 
    Shield, Cpu, Globe, ArrowRight
} from 'lucide-react';

interface Repository {
    id: string;
    owner: string;
    name: string;
    description: string;
    stars: string;
    forks: string;
    tags: string[];
    category: string;
    url: string;
}

const LegalAILab: React.FC = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');

    const categories = ['All', 'NLP & BERT', 'Datasets', 'Drafting', 'Analytics', 'Infrastructure'];

    const repositories: Repository[] = [
        {
            id: '1',
            owner: 'lexpredict',
            name: 'lexnlp',
            description: 'Natural language processing and information extraction for legal and regulatory text.',
            stars: '1.2k',
            forks: '280',
            tags: ['NLP', 'Legal Tech', 'Extraction'],
            category: 'NLP & BERT',
            url: 'https://github.com/lexpredict/lexnlp'
        },
        {
            id: '2',
            owner: 'nlpaueb',
            name: 'legal-bert',
            description: 'State-of-the-art BERT models for legal text processing and understanding.',
            stars: '850',
            forks: '120',
            tags: ['BERT', 'Transformers', 'Deep Learning'],
            category: 'NLP & BERT',
            url: 'https://github.com/nlpaueb/legal-bert'
        },
        {
            id: '3',
            owner: 'TheAtticusProject',
            name: 'cuad',
            description: 'Contract Understanding Atticus Dataset (CUAD) for legal contract review automation.',
            stars: '1.5k',
            forks: '210',
            tags: ['Dataset', 'Contracts', 'Review'],
            category: 'Datasets',
            url: 'https://github.com/TheAtticusProject/cuad'
        },
        {
            id: '4',
            owner: 'docassemble',
            name: 'docassemble',
            description: 'A free, open-source expert system for guided interviewing and document assembly.',
            stars: '1.8k',
            forks: '450',
            tags: ['Automation', 'Drafting', 'Python'],
            category: 'Drafting',
            url: 'https://github.com/docassemble/docassemble'
        },
        {
            id: '5',
            owner: 'openlegaldata',
            name: 'openlegaldata',
            description: 'Open platform for legal data including court decisions and legislative texts.',
            stars: '420',
            forks: '85',
            tags: ['Open Data', 'Law', 'Search'],
            category: 'Infrastructure',
            url: 'https://github.com/openlegaldata/openlegaldata'
        },
        {
            id: '6',
            owner: 'TheAtticusProject',
            name: 'maud',
            description: 'M&A Understanding Dataset (MAUD) for legal analysis in mergers and acquisitions.',
            stars: '320',
            forks: '45',
            tags: ['Dataset', 'M&A', 'Legal AI'],
            category: 'Datasets',
            url: 'https://github.com/TheAtticusProject/maud'
        },
        {
            id: '7',
            owner: 'huggingface',
            name: 'legal-nlp',
            description: 'Resources and models for Legal NLP tasks on the Hugging Face platform.',
            stars: '2.1k',
            forks: '340',
            tags: ['Models', 'HuggingFace', 'NLP'],
            category: 'NLP & BERT',
            url: 'https://github.com/huggingface/datasets'
        },
        {
            id: '8',
            owner: 'lawstack',
            name: 'lawstack',
            description: 'Cloud-native legal data infrastructure and search engine components.',
            stars: '150',
            forks: '30',
            tags: ['Infrastructure', 'Cloud', 'Data'],
            category: 'Infrastructure',
            url: 'https://github.com/lawstack/lawstack'
        }
    ];

    const filteredRepos = repositories.filter(repo => {
        const matchesCategory = selectedCategory === 'All' || repo.category === selectedCategory;
        const matchesSearch = repo.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                             repo.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                             repo.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
        return matchesCategory && matchesSearch;
    });

    const legalTools = [
        { id: 'analyzer', title: 'Clause Analyzer', desc: 'Identify high-risk clauses in minutes using neural contract analysis.', icon: <Search size={20} />, color: 'text-blue-500', bg: 'bg-blue-50' },
        { id: 'drafter', title: 'Dynamic Drafter', desc: 'Generate precise legal documents with context-aware template logic.', icon: <FileText size={20} />, color: 'text-indigo-500', bg: 'bg-indigo-50' },
        { id: 'compliance', title: 'Compliance Auditor', desc: 'Real-time monitoring of regulatory changes across 50+ jurisdictions.', icon: <Shield size={20} />, color: 'text-emerald-500', bg: 'bg-emerald-50' }
    ];

    return (
        <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-slate-900 rounded-2xl flex items-center justify-center text-white shadow-xl">
                        <Scale size={28} />
                    </div>
                    <div>
                        <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tighter flex items-center">
                            Legal AI Laboratory
                            <div className="ml-3 px-2 py-0.5 bg-orange-100 text-orange-600 text-[8px] font-black rounded-full uppercase tracking-widest">
                                Global Hub
                            </div>
                        </h2>
                        <p className="text-slate-400 font-bold uppercase tracking-[0.2em] text-[10px] mt-1">
                            Enterprise Tools & Open Source Research for Modern Law
                        </p>
                    </div>
                </div>
                
                <div className="flex items-center space-x-3">
                    <div className="relative">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                        <input 
                            type="text"
                            placeholder="Search lab assets..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="bg-white border border-slate-100 rounded-full py-2 pl-12 pr-6 text-sm font-bold text-slate-900 focus:outline-none focus:ring-4 focus:ring-slate-50 transition-all w-64 shadow-sm"
                        />
                    </div>
                </div>
            </header>

            {/* Functional Toolbox */}
            <section className="space-y-6">
                <div className="flex items-center justify-between px-2">
                    <h3 className="text-xs font-black uppercase tracking-[0.3em] text-slate-400 flex items-center">
                        <Cpu size={14} className="mr-2" />
                        Executive Toolbox
                    </h3>
                    <button className="text-[10px] font-black uppercase tracking-widest text-indigo-600 hover:underline">View All Tools</button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {legalTools.map((tool) => (
                        <div key={tool.id} className="bg-white border border-slate-100 rounded-[2rem] p-8 hover:shadow-xl transition-all group cursor-pointer">
                            <div className={`w-12 h-12 rounded-2xl ${tool.bg} ${tool.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                                {tool.icon}
                            </div>
                            <h4 className="text-sm font-black text-slate-900 uppercase tracking-tight mb-2">{tool.title}</h4>
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-relaxed mb-6">{tool.desc}</p>
                            <div className="flex items-center space-x-2 text-[9px] font-black uppercase tracking-[0.2em] text-indigo-600 group-hover:translate-x-1 transition-transform">
                                <span>Launch Module</span>
                                <ArrowRight size={12} />
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <div className="space-y-6">
                <div className="flex items-center justify-between px-2">
                    <h3 className="text-xs font-black uppercase tracking-[0.3em] text-slate-400 flex items-center">
                        <Github size={14} className="mr-2" />
                        Open Archive
                    </h3>
                </div>
                <div className="flex items-center space-x-2 overflow-x-auto no-scrollbar pb-2">
                    {categories.map(cat => (
                        <button
                            key={cat}
                            onClick={() => setSelectedCategory(cat)}
                            className={`px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap ${
                                selectedCategory === cat 
                                ? 'bg-slate-900 text-white shadow-lg' 
                                : 'bg-white text-slate-400 hover:bg-slate-50 border border-slate-100'
                            }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <AnimatePresence mode="popLayout">
                        {filteredRepos.map((repo, idx) => (
                        <motion.div
                            layout
                            key={repo.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            transition={{ delay: idx * 0.05 }}
                            className="bg-white border border-slate-100 rounded-[2.5rem] p-8 hover:shadow-2xl hover:shadow-slate-200/50 transition-all group relative overflow-hidden"
                        >
                            <div className="flex justify-between items-start mb-6">
                                <div className="flex items-center space-x-3">
                                    <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-slate-900 border border-slate-100">
                                        <Github size={20} />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-black uppercase tracking-tighter text-slate-900 flex items-center">
                                            {repo.name}
                                            <ExternalLink size={12} className="ml-2 text-slate-300 opacity-0 group-hover:opacity-100 transition-opacity" />
                                        </h3>
                                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{repo.owner}</p>
                                    </div>
                                </div>
                                <div className="flex items-center space-x-4">
                                    <div className="flex items-center space-x-1.5">
                                        <Star size={14} className="text-amber-400 fill-amber-400" />
                                        <span className="text-[10px] font-black text-slate-600">{repo.stars}</span>
                                    </div>
                                    <div className="flex items-center space-x-1.5">
                                        <GitFork size={14} className="text-slate-300" />
                                        <span className="text-[10px] font-black text-slate-600">{repo.forks}</span>
                                    </div>
                                </div>
                            </div>

                            <p className="text-sm font-medium text-slate-600 leading-relaxed mb-8">
                                {repo.description}
                            </p>

                            <div className="flex flex-wrap gap-2 mb-8">
                                {repo.tags.map(tag => (
                                    <span key={tag} className="px-3 py-1 bg-slate-50 text-slate-500 text-[8px] font-black uppercase tracking-widest rounded-lg border border-slate-100">
                                        {tag}
                                    </span>
                                ))}
                            </div>

                            <div className="flex items-center justify-between pt-6 border-t border-slate-50">
                                <div className="flex items-center space-x-2">
                                    <div className="w-2 h-2 rounded-full bg-emerald-500" />
                                    <span className="text-[9px] font-black uppercase tracking-widest text-slate-400">{repo.category}</span>
                                </div>
                                <a 
                                    href={repo.url} 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className="flex items-center space-x-2 text-[10px] font-black uppercase tracking-widest text-slate-900 hover:text-orange-600 transition-colors"
                                >
                                    <span>View Source</span>
                                    <ArrowRight size={14} />
                                </a>
                            </div>

                            {/* Decorative Icon */}
                            <div className="absolute -bottom-8 -right-8 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity pointer-events-none">
                                <Scale size={120} />
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>
        </div>

        {filteredRepos.length === 0 && (
                <div className="py-32 text-center">
                    <p className="text-slate-400 font-bold uppercase tracking-widest text-sm">No repositories found in this archive.</p>
                </div>
            )}

            {/* Bottom Insight Panel */}
            <div className="bg-slate-900 rounded-[3rem] p-12 text-white relative overflow-hidden">
                <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <div>
                        <Shield className="text-orange-500 mb-6" size={32} />
                        <h3 className="text-3xl font-black uppercase tracking-tighter leading-tight">
                            Advancing Legal <br /> Intelligence Standards
                        </h3>
                        <p className="text-slate-400 font-medium text-sm mt-4 leading-relaxed max-w-md">
                            These repositories represent the frontier of open-source legal technology. From parsing complex regulations to automating high-stakes document drafting, the Legal AI Lab is your entry point to verifiable, code-first law.
                        </p>
                        <div className="mt-10 flex items-center space-x-6">
                            <div className="flex flex-col">
                                <span className="text-2xl font-black">40k+</span>
                                <span className="text-[8px] font-black uppercase tracking-widest text-slate-500">Commits Tracked</span>
                            </div>
                            <div className="w-px h-8 bg-slate-800" />
                            <div className="flex flex-col">
                                <span className="text-2xl font-black">120+</span>
                                <span className="text-[8px] font-black uppercase tracking-widest text-slate-500">ML Models</span>
                            </div>
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        {[
                            { label: 'BERT-Legal', icon: <Cpu /> },
                            { label: 'LexNLP Core', icon: <FileText /> },
                            { label: 'Atticus CUAD', icon: <Shield /> },
                            { label: 'Global Law', icon: <Globe /> }
                        ].map((feat, i) => (
                            <div key={i} className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 flex flex-col items-center justify-center space-y-3">
                                <div className="text-orange-500">{feat.icon}</div>
                                <span className="text-[9px] font-black uppercase tracking-widest text-white/60">{feat.label}</span>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="absolute top-0 right-0 w-full h-full opacity-10 pointer-events-none" 
                    style={{ backgroundImage: 'radial-gradient(circle at 100% 0%, #f97316 0%, transparent 50%)' }} 
                />
            </div>
        </div>
    );
};

export default LegalAILab;
