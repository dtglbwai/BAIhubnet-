import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
    Github, ExternalLink, Search, 
    Stethoscope, FileText, Star, GitFork, 
    ArrowRight, HeartPulse,
    Activity, FlaskConical, Microscope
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

const MedicalAILab: React.FC = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');

    const categories = ['All', 'Imaging', 'NLP', 'Datasets', 'Genomics', 'Clinical Ops'];

    const repositories: Repository[] = [
        {
            id: '1',
            owner: 'Project-MONAI',
            name: 'MONAI',
            description: 'AI toolkit for healthcare imaging with specialized clinical training protocols.',
            stars: '5.2k',
            forks: '1.1k',
            tags: ['Imaging', 'Deep Learning', 'PyTorch'],
            category: 'Imaging',
            url: 'https://github.com/Project-MONAI/MONAI'
        },
        {
            id: '2',
            owner: 'dmis-lab',
            name: 'biobert',
            description: 'Pre-trained biomedical language representation model for biomedical text mining.',
            stars: '2.8k',
            forks: '650',
            tags: ['BERT', 'NLP', 'Bioinformatics'],
            category: 'NLP',
            url: 'https://github.com/dmis-lab/biobert'
        },
        {
            id: '3',
            owner: 'allenai',
            name: 'scispacy',
            description: 'A Python library for specialized biomedical text processing using spaCy.',
            stars: '1.9k',
            forks: '320',
            tags: ['spaCy', 'NLP', 'Biomedical'],
            category: 'NLP',
            url: 'https://github.com/allenai/scispacy'
        },
        {
            id: '4',
            owner: 'microsoft',
            name: 'CXR-Foundation',
            description: 'Foundation models for chest X-ray interpretation and analysis.',
            stars: '450',
            forks: '80',
            tags: ['Imaging', 'Radiology', 'Vision'],
            category: 'Imaging',
            url: 'https://github.com/microsoft/CXR-Foundation'
        },
        {
            id: '5',
            owner: 'jimmylin',
            name: 'clinical-bert',
            description: 'Pre-trained BERT models for clinical notes and electronic health records.',
            stars: '720',
            forks: '150',
            tags: ['EHR', 'Clinical', 'NLP'],
            category: 'NLP',
            url: 'https://github.com/EmilyAlsentzer/clinicalBERT'
        },
        {
            id: '6',
            owner: 'google-health',
            name: 'pathology',
            description: 'Algorithms and datasets for digital pathology and cancer detection.',
            stars: '380',
            forks: '95',
            tags: ['Pathology', 'Cancer', 'Digital Health'],
            category: 'Imaging',
            url: 'https://github.com/google/digital_pathology'
        },
        {
            id: '7',
            owner: 'open-telemetry',
            name: 'health-stats',
            description: 'Standardized metrics for monitoring healthcare infrastructure and devices.',
            stars: '120',
            forks: '45',
            tags: ['Monitoring', 'Infra', 'Standards'],
            category: 'Clinical Ops',
            url: 'https://github.com/opentelemetry'
        },
        {
            id: '8',
            owner: 'broadinstitute',
            name: 'gatk',
            description: 'Genome Analysis Toolkit for variant discovery and genetic research.',
            stars: '1.5k',
            forks: '1.2k',
            tags: ['Genomics', 'DNA', 'Analytics'],
            category: 'Genomics',
            url: 'https://github.com/broadinstitute/gatk'
        }
    ];

    const filteredRepos = repositories.filter(repo => {
        const matchesCategory = selectedCategory === 'All' || repo.category === selectedCategory;
        const matchesSearch = repo.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                             repo.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                             repo.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
        return matchesCategory && matchesSearch;
    });

    const medicalTools = [
        { id: 'diagnose', title: 'Clinical Analyzer', desc: 'Predict potential diagnoses from multi-modal patient data and lab results.', icon: <Activity size={20} />, color: 'text-red-500', bg: 'bg-red-50' },
        { id: 'imaging', title: 'Radiology AI', desc: 'Deep-learning assisted interpretation of medical images with feature highlighting.', icon: <Microscope size={20} />, color: 'text-blue-500', bg: 'bg-blue-50' },
        { id: 'genetics', title: 'Genomic Profiler', desc: 'Accelerate variant discovery and personalized medicine orchestration.', icon: <FlaskConical size={20} />, color: 'text-purple-500', bg: 'bg-purple-50' }
    ];

    return (
        <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-1000">
            <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-red-600 rounded-2xl flex items-center justify-center text-white shadow-xl">
                        <Stethoscope size={28} />
                    </div>
                    <div>
                        <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tighter flex items-center">
                            Medical AI Laboratory
                            <div className="ml-3 px-2 py-0.5 bg-red-100 text-red-600 text-[8px] font-black rounded-full uppercase tracking-widest">
                                Global Hub
                            </div>
                        </h2>
                        <p className="text-slate-400 font-bold uppercase tracking-[0.2em] text-[10px] mt-1">
                            Clinical Intelligence & Biomedical Research Systems
                        </p>
                    </div>
                </div>
                
                <div className="flex items-center space-x-3">
                    <div className="relative">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                        <input 
                            type="text"
                            placeholder="Search medical archive..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="bg-white border border-slate-100 rounded-full py-2 pl-12 pr-6 text-sm font-bold text-slate-900 focus:outline-none focus:ring-4 focus:ring-red-50 transition-all w-64 shadow-sm"
                        />
                    </div>
                </div>
            </header>

            {/* Clinical Toolbox */}
            <section className="space-y-6">
                <div className="flex items-center justify-between px-2">
                    <h3 className="text-xs font-black uppercase tracking-[0.3em] text-slate-400 flex items-center">
                        <FlaskConical size={14} className="mr-2" />
                        Clinical Toolbox
                    </h3>
                    <button className="text-[10px] font-black uppercase tracking-widest text-red-600 hover:underline">Launch System</button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {medicalTools.map((tool) => (
                        <div key={tool.id} className="bg-white border border-slate-100 rounded-[2rem] p-8 hover:shadow-xl transition-all group cursor-pointer">
                            <div className={`w-12 h-12 rounded-2xl ${tool.bg} ${tool.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                                {tool.icon}
                            </div>
                            <h4 className="text-sm font-black text-slate-900 uppercase tracking-tight mb-2">{tool.title}</h4>
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-relaxed mb-6">{tool.desc}</p>
                            <div className="flex items-center space-x-2 text-[9px] font-black uppercase tracking-[0.2em] text-red-600 group-hover:translate-x-1 transition-transform">
                                <span>Initialize Module</span>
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
                        Bio-Archive
                    </h3>
                </div>
                <div className="flex items-center space-x-2 overflow-x-auto no-scrollbar pb-2">
                    {categories.map(cat => (
                        <button
                            key={cat}
                            onClick={() => setSelectedCategory(cat)}
                            className={`px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap ${
                                selectedCategory === cat 
                                ? 'bg-red-600 text-white shadow-lg' 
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
                                    <div className="w-2 h-2 rounded-full bg-red-500" />
                                    <span className="text-[9px] font-black uppercase tracking-widest text-slate-400">{repo.category}</span>
                                </div>
                                <a 
                                    href={repo.url} 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className="flex items-center space-x-2 text-[10px] font-black uppercase tracking-widest text-slate-900 hover:text-red-600 transition-colors"
                                >
                                    <span>View Source</span>
                                    <ArrowRight size={14} />
                                </a>
                            </div>

                            {/* Decorative Icon */}
                            <div className="absolute -bottom-8 -right-8 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity pointer-events-none">
                                <Stethoscope size={120} />
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>
        </div>

        {filteredRepos.length === 0 && (
                <div className="py-32 text-center">
                    <p className="text-slate-400 font-bold uppercase tracking-widest text-sm">No clinical repositories found in this archive.</p>
                </div>
            )}

            {/* Bottom Insight Panel */}
            <div className="bg-slate-900 rounded-[3rem] p-12 text-white relative overflow-hidden">
                <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <div>
                        <Activity className="text-red-500 mb-6" size={32} />
                        <h3 className="text-3xl font-black uppercase tracking-tighter leading-tight">
                            Pioneering Digital <br /> Health Innovation
                        </h3>
                        <p className="text-slate-400 font-medium text-sm mt-4 leading-relaxed max-w-md">
                            The Medical AI Lab curates the most impactful open-source tools for healthcare professionals. From computer-aided diagnosis to patient risk stratification, we track the code that saves lives.
                        </p>
                        <div className="mt-10 flex items-center space-x-6">
                            <div className="flex flex-col">
                                <span className="text-2xl font-black">150k+</span>
                                <span className="text-[8px] font-black uppercase tracking-widest text-slate-500">Datasets Tracked</span>
                            </div>
                            <div className="w-px h-8 bg-slate-800" />
                            <div className="flex flex-col">
                                <span className="text-2xl font-black">500+</span>
                                <span className="text-[8px] font-black uppercase tracking-widest text-slate-500">Clinical Models</span>
                            </div>
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        {[
                            { label: 'MONAI Core', icon: <Microscope /> },
                            { label: 'BioBERT NLP', icon: <FileText /> },
                            { label: 'GATK Genomic', icon: <FlaskConical /> },
                            { label: 'Digital Vision', icon: <HeartPulse /> }
                        ].map((feat, i) => (
                            <div key={i} className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 flex flex-col items-center justify-center space-y-3">
                                <div className="text-red-500">{feat.icon}</div>
                                <span className="text-[9px] font-black uppercase tracking-widest text-white/60">{feat.label}</span>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="absolute top-0 right-0 w-full h-full opacity-10 pointer-events-none" 
                    style={{ backgroundImage: 'radial-gradient(circle at 100% 0%, #dc2626 0%, transparent 50%)' }} 
                />
            </div>
        </div>
    );
};

export default MedicalAILab;
