import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
    Github, ExternalLink, Search, Filter, 
    Pill, Star, GitFork, 
    ArrowRight, Microscope,
    Beaker, Droplets, Thermometer, Database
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

const PharmacyLab: React.FC = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');

    const categories = ['All', 'Drug Discovery', 'Cheminformatics', 'Simulations', 'Datasets', 'Manufacturing'];

    const repositories: Repository[] = [
        {
            id: '1',
            owner: 'deepchem',
            name: 'deepchem',
            description: 'Democraticizing deep learning for drug discovery, quantum chemistry, and biology.',
            stars: '4.5k',
            forks: '1.2k',
            tags: ['Drug Discovery', 'Deep Learning', 'Chemistry'],
            category: 'Drug Discovery',
            url: 'https://github.com/deepchem/deepchem'
        },
        {
            id: '2',
            owner: 'rdkit',
            name: 'rdkit',
            description: 'Open-source cheminformatics and machine learning toolkit.',
            stars: '3.2k',
            forks: '1.5k',
            tags: ['Cheminformatics', 'C++', 'Python'],
            category: 'Cheminformatics',
            url: 'https://github.com/rdkit/rdkit'
        },
        {
            id: '3',
            owner: 'google-deepmind',
            name: 'alphafold',
            description: 'Open source code for AlphaFold - high accuracy protein structure prediction.',
            stars: '15.2k',
            forks: '2.8k',
            tags: ['Biology', 'AI', 'Proteins'],
            category: 'Simulations',
            url: 'https://github.com/google-deepmind/alphafold'
        },
        {
            id: '4',
            owner: 'openmm',
            name: 'openmm',
            description: 'High-performance toolkit for molecular simulation.',
            stars: '1.1k',
            forks: '350',
            tags: ['Simulation', 'Molecular Dynamics', 'GPU'],
            category: 'Simulations',
            url: 'https://github.com/openmm/openmm'
        },
        {
            id: '5',
            owner: 'molecule-net',
            name: 'moleculenet',
            description: 'Benchmark datasets for molecular machine learning and drug discovery.',
            stars: '850',
            forks: '180',
            tags: ['Datasets', 'Benchmarks', 'ML'],
            category: 'Datasets',
            url: 'https://github.com/deepchem/moleculenet'
        },
        {
            id: '6',
            owner: 'chembl',
            name: 'chembl-interface',
            description: 'Interface tools for accessing the ChEMBL database of bioactive molecules.',
            stars: '250',
            forks: '60',
            tags: ['Database', 'Bioactive', 'API'],
            category: 'Datasets',
            url: 'https://github.com/chembl/chembl_web_services'
        },
        {
            id: '7',
            owner: 'openforcefield',
            name: 'openff-toolkit',
            description: 'Tools for building and applying open force fields for molecular modeling.',
            stars: '420',
            forks: '110',
            tags: ['Force Fields', 'Modeling', 'Chemistry'],
            category: 'Simulations',
            url: 'https://github.com/openforcefield/openff-toolkit'
        },
        {
            id: '8',
            owner: 'pharma-iot',
            name: 'smart-manufacturing',
            description: 'Open source components for IoT-enabled pharmaceutical manufacturing.',
            stars: '180',
            forks: '45',
            tags: ['IoT', 'Manufacturing', 'Industry 4.0'],
            category: 'Manufacturing',
            url: 'https://github.com/pharmaceutical-iot'
        }
    ];

    const filteredRepos = repositories.filter(repo => {
        const matchesCategory = selectedCategory === 'All' || repo.category === selectedCategory;
        const matchesSearch = repo.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                             repo.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                             repo.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
        return matchesCategory && matchesSearch;
    });

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-emerald-600 rounded-2xl flex items-center justify-center text-white shadow-xl">
                        <Pill size={28} />
                    </div>
                    <div>
                        <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tighter flex items-center">
                            Pharmacy AI Laboratory
                            <div className="ml-3 px-2 py-0.5 bg-emerald-100 text-emerald-600 text-[8px] font-black rounded-full uppercase tracking-widest">
                                Discovery Hub
                            </div>
                        </h2>
                        <p className="text-slate-400 font-bold uppercase tracking-[0.2em] text-[10px] mt-1">
                            Public Repositories for Cheminformatics & Pharmaceutical AI
                        </p>
                    </div>
                </div>
                
                <div className="flex items-center space-x-3">
                    <div className="relative">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                        <input 
                            type="text"
                            placeholder="Search pharma repos..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="bg-white border border-slate-100 rounded-full py-2 pl-12 pr-6 text-sm font-bold text-slate-900 focus:outline-none focus:ring-4 focus:ring-emerald-50 transition-all w-64 shadow-sm"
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
                            ? 'bg-emerald-600 text-white shadow-lg' 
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
                                    className="flex items-center space-x-2 text-[10px] font-black uppercase tracking-widest text-slate-900 hover:text-emerald-600 transition-colors"
                                >
                                    <span>View Source</span>
                                    <ArrowRight size={14} />
                                </a>
                            </div>

                            {/* Decorative Icon */}
                            <div className="absolute -bottom-8 -right-8 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity pointer-events-none">
                                <Beaker size={120} />
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>

            {filteredRepos.length === 0 && (
                <div className="py-32 text-center">
                    <p className="text-slate-400 font-bold uppercase tracking-widest text-sm">No pharmaceutical repositories found in this archive.</p>
                </div>
            )}

            {/* Bottom Insight Panel */}
            <div className="bg-slate-900 rounded-[3rem] p-12 text-white relative overflow-hidden">
                <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <div>
                        <Droplets className="text-emerald-500 mb-6" size={32} />
                        <h3 className="text-3xl font-black uppercase tracking-tighter leading-tight">
                            Accelerating Drug <br /> Discovery Systems
                        </h3>
                        <p className="text-slate-400 font-medium text-sm mt-4 leading-relaxed max-w-md">
                            The Pharmacy AI Lab tracks the evolving landscape of digital drug development. From molecular docking simulations to smart manufacturing IoT, we provide direct access to the code behind the next generation of therapeutics.
                        </p>
                        <div className="mt-10 flex items-center space-x-6">
                            <div className="flex flex-col">
                                <span className="text-2xl font-black">2M+</span>
                                <span className="text-[8px] font-black uppercase tracking-widest text-slate-500">Molecules Indexed</span>
                            </div>
                            <div className="w-px h-8 bg-slate-800" />
                            <div className="flex flex-col">
                                <span className="text-2xl font-black">85+</span>
                                <span className="text-[8px] font-black uppercase tracking-widest text-slate-500">Core Toolkits</span>
                            </div>
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        {[
                            { label: 'DeepChem', icon: <Beaker /> },
                            { label: 'RDKit ML', icon: <Microscope /> },
                            { label: 'OpenMM Sim', icon: <Thermometer /> },
                            { label: 'ChEMBL Data', icon: <Database /> }
                        ].map((feat, i) => (
                            <div key={i} className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 flex flex-col items-center justify-center space-y-3">
                                <div className="text-emerald-500">{feat.icon}</div>
                                <span className="text-[9px] font-black uppercase tracking-widest text-white/60">{feat.label}</span>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="absolute top-0 right-0 w-full h-full opacity-10 pointer-events-none" 
                    style={{ backgroundImage: 'radial-gradient(circle at 100% 0%, #10b981 0%, transparent 50%)' }} 
                />
            </div>
        </div>
    );
};

export default PharmacyLab;
