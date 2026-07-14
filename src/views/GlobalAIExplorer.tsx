import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
    Globe, Shield, Zap, 
    ArrowUpRight, Search, Filter, 
    Binary, Network,
    MapPin, Beaker
} from 'lucide-react';

interface AIModel {
    id: string;
    name: string;
    origin: string;
    company: string;
    category: 'LLM' | 'Multimodal' | 'Infrastructure' | 'Research';
    status: 'Public' | 'Sovereign' | 'Restricted';
    capabilities: string[];
    description: string;
}

const GlobalAIExplorer: React.FC = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [filter, setFilter] = useState<string>('All');

    const models: AIModel[] = [
        // EUROPE & NORDIC
        { id: '1', name: 'Mistral Large 2', origin: 'France', company: 'Mistral AI', category: 'LLM', status: 'Public', capabilities: ['Coding', 'Reasoning'], description: 'Europe\'s leading open-weight high-performance model.' },
        { id: 'nordic-1', name: 'Poro 34B', origin: 'Finland', company: 'Silo AI', category: 'LLM', status: 'Public', capabilities: ['Multilingual', 'Nordic Focus'], description: 'Specialized for Finnish and Nordic languages, built on the LUMI supercomputer.' },
        
        // ASIA PACIFIC
        { id: '2', name: 'Qwen 2.5', origin: 'China', company: 'Alibaba Cloud', category: 'LLM', status: 'Public', capabilities: ['Multilingual', 'Math'], description: 'State-of-the-art model from Alibaba supporting 29+ languages.' },
        { id: 'korea-1', name: 'HyperCLOVA X', origin: 'South Korea', company: 'Naver', category: 'LLM', status: 'Sovereign', capabilities: ['Social Search', 'Korean Context'], description: 'World\'s first Korean-centric hyperscale AI, optimized for local cultural nuances.' },
        { id: 'japan-1', name: 'Sakana AI', origin: 'Japan', company: 'Sakana AI', category: 'Research', status: 'Sovereign', capabilities: ['Evolutionary', 'Nature-inspired'], description: 'Tokyo-based lab pioneering nature-inspired AI architectures.' },
        { id: 'taiwan-1', name: 'Breeze-7B', origin: 'Taiwan', company: 'MediaTek Research', category: 'LLM', status: 'Public', capabilities: ['Traditional Chinese', 'Efficiency'], description: 'Highly optimized for Traditional Chinese and localized cultural context.' },
        { id: 'aus-1', name: 'Leonardo.ai', origin: 'Australia', company: 'Leonardo Interactive', category: 'Multimodal', status: 'Public', capabilities: ['Image Gen', 'Fine-tuning'], description: 'Leading Australian platform for creative asset generation and model training.' },
        
        // SOUTH EAST ASIA
        { id: 'sing-1', name: 'AI Verify', origin: 'Singapore', company: 'IMDA', category: 'Infrastructure', status: 'Sovereign', capabilities: ['Governance', 'Testing'], description: 'The world\'s first AI governance testing framework and software toolkit.' },
        { id: 'thailand-1', name: 'OpenThaiGPT', origin: 'Thailand', company: 'NLT', category: 'LLM', status: 'Public', capabilities: ['Thai Language', 'NLP'], description: 'Sovereign Thai language model project for national digital transformation.' },
        { id: 'indo-1', name: 'Sahabat-AI', origin: 'Indonesia', company: 'Indosat Ooredoo', category: 'LLM', status: 'Sovereign', capabilities: ['Bahasa Indonesia', 'Cultural'], description: 'Large language model designed specifically for the Indonesian ecosystem.' },
        
        // MIDDLE EAST & AFRICA
        { id: '3', name: 'Falcon 180B', origin: 'UAE', company: 'TII', category: 'LLM', status: 'Sovereign', capabilities: ['RefinedWeb', 'Scale'], description: 'The pride of UAE\'s AI research, built for massive scale.' },
        { id: 'uae-1', name: 'Jais 30B', origin: 'UAE', company: 'G42 / Inception', category: 'LLM', status: 'Sovereign', capabilities: ['Arabic Context', 'Bilingual'], description: 'World\'s highest quality Arabic-English bilingual model.' },
        { id: 'safrica-1', name: 'Lelapa AI', origin: 'South Africa', company: 'Lelapa AI', category: 'Research', status: 'Public', capabilities: ['African Languages', 'NLP'], description: 'Deep tech lab focused on solving African problems using language technology.' },
        
        // SOUTH AMERICA & OTHERS
        { id: 'brazil-1', name: 'Sabiá-2', origin: 'Brazil', company: 'Maritaca AI', category: 'LLM', status: 'Public', capabilities: ['Portuguese', 'Regional'], description: 'High-performance Portuguese model trained on Brazilian cultural data.' },
        { id: 'russia-1', name: 'GigaChat', origin: 'Russia', company: 'Sberbank', category: 'Multimodal', status: 'Sovereign', capabilities: ['Dialog', 'Image'], description: 'Russia\'s flagship multimodal AI for consumer and enterprise use.' },
    ];

    const filteredModels = models.filter(m => 
        (filter === 'All' || m.origin === filter) &&
        (m.name.toLowerCase().includes(searchQuery.toLowerCase()) || m.company.toLowerCase().includes(searchQuery.toLowerCase()))
    );

    const countries = ['All', ...new Set(models.map(m => m.origin))];

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center text-white shadow-xl">
                        <Globe size={28} />
                    </div>
                    <div>
                        <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tighter flex items-center">
                            Global AI Index
                            <div className="ml-3 px-2 py-0.5 bg-indigo-100 text-indigo-600 text-[8px] font-black rounded-full uppercase tracking-widest">
                                Sovereign Matrix
                            </div>
                        </h2>
                        <p className="text-slate-400 font-bold uppercase tracking-[0.2em] text-[10px] mt-1">
                            International Intelligent Assets & Neural Sovereignty
                        </p>
                    </div>
                </div>
                
                <div className="flex items-center space-x-4 w-full md:w-auto">
                    <div className="relative flex-1 md:w-64">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                        <input 
                            type="text"
                            placeholder="Search models or labs..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-100 rounded-2xl text-xs font-medium focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                        />
                    </div>
                    <div className="p-3 bg-slate-50 border border-slate-100 rounded-2xl text-slate-400">
                        <Filter size={18} />
                    </div>
                </div>
            </header>

            <div className="flex flex-wrap gap-2">
                {countries.map(country => (
                    <button
                        key={country}
                        onClick={() => setFilter(country)}
                        className={`px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                            filter === country 
                            ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-100' 
                            : 'bg-white border border-slate-100 text-slate-400 hover:text-slate-600'
                        }`}
                    >
                        {country}
                    </button>
                ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <AnimatePresence mode="popLayout">
                    {filteredModels.map((model) => (
                        <motion.div 
                            key={model.id}
                            layout
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            className="bg-white border border-slate-100 rounded-[2.5rem] p-8 shadow-sm hover:shadow-2xl transition-all group relative overflow-hidden"
                        >
                            <div className="flex justify-between items-start mb-8">
                                <div className="space-y-1">
                                    <div className="flex items-center space-x-2">
                                        <MapPin size={12} className="text-indigo-400" />
                                        <span className="text-[10px] font-black uppercase tracking-widest text-indigo-500">{model.origin}</span>
                                    </div>
                                    <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight">{model.name}</h3>
                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{model.company}</p>
                                </div>
                                <div className={`px-2 py-1 rounded-full text-[8px] font-black uppercase tracking-widest ${
                                    model.status === 'Sovereign' ? 'bg-amber-50 text-amber-600' : 'bg-emerald-50 text-emerald-600'
                                }`}>
                                    {model.status}
                                </div>
                            </div>

                            <p className="text-slate-500 text-xs font-medium leading-relaxed mb-8">
                                {model.description}
                            </p>

                            <div className="flex flex-wrap gap-2 mb-8">
                                {model.capabilities.map(cap => (
                                    <span key={cap} className="px-2 py-1 bg-slate-50 text-slate-500 text-[8px] font-black rounded-lg uppercase tracking-widest">
                                        {cap}
                                    </span>
                                ))}
                            </div>

                            <div className="pt-6 border-t border-slate-50 flex items-center justify-between">
                                <div className="flex items-center space-x-3">
                                    <div className="w-8 h-8 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400 group-hover:text-indigo-600 group-hover:bg-indigo-50 transition-all">
                                        {model.category === 'LLM' ? <Binary size={16} /> : <Beaker size={16} />}
                                    </div>
                                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{model.category}</span>
                                </div>
                                <button className="p-2 text-slate-300 hover:text-indigo-600 transition-colors">
                                    <ArrowUpRight size={20} />
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-8">
                <div className="bg-slate-900 rounded-[3rem] p-12 text-white relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-8 opacity-10">
                        <Shield size={160} />
                    </div>
                    <div className="relative z-10 space-y-6">
                        <div className="inline-flex items-center space-x-3 px-4 py-2 bg-indigo-500/20 rounded-full border border-indigo-500/30">
                            <Zap className="text-indigo-400" size={16} />
                            <span className="text-[10px] font-black uppercase tracking-widest text-indigo-200">Neural Sovereignty Protocol</span>
                        </div>
                        <h3 className="text-4xl font-black uppercase tracking-tighter leading-none">Global Neural <br /> Infrastructure</h3>
                        <p className="text-slate-400 font-medium leading-relaxed max-w-md">
                            Mapping the world\'s intelligent assets. We track national data silos, sovereign compute clusters, and localized LLM architectures across every continent.
                        </p>
                        <div className="flex gap-4">
                            <button className="px-8 py-4 bg-indigo-600 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-indigo-500 transition-all">Sovereignty Map</button>
                            <button className="px-8 py-4 bg-white/10 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-white/20 transition-all">Asset Audit</button>
                        </div>
                    </div>
                </div>

                <div className="bg-indigo-600 rounded-[3rem] p-12 text-white relative overflow-hidden">
                    <div className="absolute bottom-0 right-0 p-8 opacity-20">
                        <Network size={120} />
                    </div>
                    <div className="relative z-10 space-y-8">
                        <h3 className="text-3xl font-black uppercase tracking-tighter leading-none">International <br /> Labs & Hubs</h3>
                        <div className="space-y-4">
                            {[
                                { name: 'Kyoto Neural Lab', region: 'Japan', status: 'Online' },
                                { name: 'Berlin Open AI', region: 'Germany', status: 'Online' },
                                { name: 'Sao Paulo Data Hub', region: 'Brazil', status: 'Syncing' }
                            ].map((hub, i) => (
                                <div key={i} className="flex items-center justify-between p-4 bg-white/10 rounded-2xl border border-white/10 backdrop-blur-sm">
                                    <div className="flex items-center space-x-4">
                                        <div className="w-2 h-2 bg-indigo-300 rounded-full" />
                                        <div>
                                            <p className="text-xs font-black uppercase">{hub.name}</p>
                                            <p className="text-[10px] font-bold text-indigo-200 uppercase tracking-widest">{hub.region}</p>
                                        </div>
                                    </div>
                                    <span className="text-[8px] font-black uppercase tracking-widest">{hub.status}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default GlobalAIExplorer;
