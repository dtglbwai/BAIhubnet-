import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
    Github, ExternalLink, Search, Filter, 
    Car, Star, GitFork, ArrowRight, 
    Zap, Globe, Gauge, 
    Cpu as Chip, ShieldCheck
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

const AutomobileLab: React.FC = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');

    const categories = ['All', 'Autonomous', 'Simulation', 'Diagnostics', 'Connectivity', 'EV Tech'];

    const repositories: Repository[] = [
        {
            id: '1',
            owner: 'ApolloAuto',
            name: 'apollo',
            description: 'An open autonomous driving platform that provides a complete hardware and software solution.',
            stars: '24.5k',
            forks: '8.2k',
            tags: ['Autonomous', 'C++', 'Platform'],
            category: 'Autonomous',
            url: 'https://github.com/ApolloAuto/apollo'
        },
        {
            id: '2',
            owner: 'commaai',
            name: 'openpilot',
            description: 'Open source driver assistance system. compatible with 250+ cars.',
            stars: '42k',
            forks: '7.5k',
            tags: ['AI', 'Python', 'ADAS'],
            category: 'Autonomous',
            url: 'https://github.com/commaai/openpilot'
        },
        {
            id: '3',
            owner: 'carla-simulator',
            name: 'carla',
            description: 'Open-source simulator for autonomous driving research.',
            stars: '10.5k',
            forks: '2.8k',
            tags: ['Simulation', 'Unreal Engine', 'Research'],
            category: 'Simulation',
            url: 'https://github.com/carla-simulator/carla'
        },
        {
            id: '4',
            owner: 'autowarefoundation',
            name: 'autoware',
            description: 'The world\'s leading open-source project for autonomous driving.',
            stars: '7.8k',
            forks: '2.2k',
            tags: ['ROS', 'Autonomous', 'C++'],
            category: 'Autonomous',
            url: 'https://github.com/autowarefoundation/autoware'
        },
        {
            id: '5',
            owner: 'open-source-vehicle',
            name: 'osv-platform',
            description: 'Universal chassis for electric vehicles. Open source hardware and software.',
            stars: '1.2k',
            forks: '300',
            tags: ['EV', 'Hardware', 'Platform'],
            category: 'EV Tech',
            url: 'https://github.com/OSVehicle'
        },
        {
            id: '6',
            owner: 'macchina',
            name: 'm2-hardware',
            description: 'Hardware and software tools for vehicle diagnostics and performance tuning.',
            stars: '450',
            forks: '120',
            tags: ['Diagnostics', 'CAN Bus', 'Tuning'],
            category: 'Diagnostics',
            url: 'https://github.com/macchina'
        },
        {
            id: '7',
            owner: 'eclipse-uprotocol',
            name: 'uprotocol-spec',
            description: 'Ubiquitous communication protocol for software-defined vehicles.',
            stars: '320',
            forks: '80',
            tags: ['Protocol', 'SDV', 'Connectivity'],
            category: 'Connectivity',
            url: 'https://github.com/eclipse-uprotocol'
        },
        {
            id: '8',
            owner: 'udacity',
            name: 'self-driving-car',
            description: 'Resources and projects for Udacity\'s Self-Driving Car Nanodegree.',
            stars: '15.8k',
            forks: '4.5k',
            tags: ['Education', 'AI', 'Robotics'],
            category: 'Autonomous',
            url: 'https://github.com/udacity/self-driving-car'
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
                    <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center text-white shadow-xl">
                        <Car size={28} />
                    </div>
                    <div>
                        <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tighter flex items-center">
                            Automobile AI Lab
                            <div className="ml-3 px-2 py-0.5 bg-blue-100 text-blue-600 text-[8px] font-black rounded-full uppercase tracking-widest">
                                Mobility Hub
                            </div>
                        </h2>
                        <p className="text-slate-400 font-bold uppercase tracking-[0.2em] text-[10px] mt-1">
                            Public Repositories for Autonomous Systems & Vehicle Tech
                        </p>
                    </div>
                </div>
                
                <div className="flex items-center space-x-3">
                    <div className="relative">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                        <input 
                            type="text"
                            placeholder="Search automobile repos..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="bg-white border border-slate-100 rounded-full py-2 pl-12 pr-6 text-sm font-bold text-slate-900 focus:outline-none focus:ring-4 focus:ring-blue-50 transition-all w-64 shadow-sm"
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
                            ? 'bg-blue-600 text-white shadow-lg' 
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
                                    <div className="w-2 h-2 rounded-full bg-blue-500" />
                                    <span className="text-[9px] font-black uppercase tracking-widest text-slate-400">{repo.category}</span>
                                </div>
                                <a 
                                    href={repo.url} 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className="flex items-center space-x-2 text-[10px] font-black uppercase tracking-widest text-slate-900 hover:text-blue-600 transition-colors"
                                >
                                    <span>View Source</span>
                                    <ArrowRight size={14} />
                                </a>
                            </div>

                            {/* Decorative Icon */}
                            <div className="absolute -bottom-8 -right-8 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity pointer-events-none">
                                <Car size={120} />
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>

            {filteredRepos.length === 0 && (
                <div className="py-32 text-center">
                    <p className="text-slate-400 font-bold uppercase tracking-widest text-sm">No mobility repositories found in this archive.</p>
                </div>
            )}

            {/* Bottom Insight Panel */}
            <div className="bg-slate-900 rounded-[3rem] p-12 text-white relative overflow-hidden">
                <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <div>
                        <Gauge className="text-blue-500 mb-6" size={32} />
                        <h3 className="text-3xl font-black uppercase tracking-tighter leading-tight">
                            The Future of <br /> Software-Defined Vehicles
                        </h3>
                        <p className="text-slate-400 font-medium text-sm mt-4 leading-relaxed max-w-md">
                            The Automobile Lab curates the most robust open-source stacks for next-generation mobility. From high-fidelity simulations to real-world deployment on 250+ vehicle models, we bridge the gap between code and the open road.
                        </p>
                        <div className="mt-10 flex items-center space-x-6">
                            <div className="flex flex-col">
                                <span className="text-2xl font-black">100k+</span>
                                <span className="text-[8px] font-black uppercase tracking-widest text-slate-500">Lines of Code</span>
                            </div>
                            <div className="w-px h-8 bg-slate-800" />
                            <div className="flex flex-col">
                                <span className="text-2xl font-black">250+</span>
                                <span className="text-[8px] font-black uppercase tracking-widest text-slate-500">Vehicle Models</span>
                            </div>
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        {[
                            { label: 'Baidu Apollo', icon: <Chip /> },
                            { label: 'OpenPilot AI', icon: <Zap /> },
                            { label: 'CARLA Sim', icon: <Globe /> },
                            { label: 'Safety First', icon: <ShieldCheck /> }
                        ].map((feat, i) => (
                            <div key={i} className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 flex flex-col items-center justify-center space-y-3">
                                <div className="text-blue-500">{feat.icon}</div>
                                <span className="text-[9px] font-black uppercase tracking-widest text-white/60">{feat.label}</span>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="absolute top-0 right-0 w-full h-full opacity-10 pointer-events-none" 
                    style={{ backgroundImage: 'radial-gradient(circle at 100% 0%, #2563eb 0%, transparent 50%)' }} 
                />
            </div>
        </div>
    );
};

export default AutomobileLab;
