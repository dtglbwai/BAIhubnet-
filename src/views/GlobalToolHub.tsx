import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
    Wrench, Globe, Shield, Zap, 
    Code, BarChart3, Languages,
    Network, Layers
} from 'lucide-react';

interface GlobalTool {
    id: string;
    name: string;
    origin: string;
    category: 'Governance' | 'Development' | 'Analytics' | 'Linguistic' | 'Infrastructure';
    description: string;
    features: string[];
    color: string;
}

const GlobalToolHub: React.FC = () => {
    const [filter, setFilter] = useState('All');

    const tools: GlobalTool[] = [
        {
            id: 'sing-1',
            name: 'AI Verify',
            origin: 'Singapore',
            category: 'Governance',
            description: 'The world\'s first AI governance testing framework and software toolkit.',
            features: ['Bias Detection', 'Explainability Audit', 'Performance Benchmarks'],
            color: 'text-indigo-600'
        },
        {
            id: 'korea-1',
            name: 'HyperCLOVA Studio',
            origin: 'South Korea',
            category: 'Development',
            description: 'No-code platform for building applications powered by Naver\'s HyperCLOVA X.',
            features: ['Prompt Engineering', 'Model Tuning', 'Korean Context Optimization'],
            color: 'text-emerald-600'
        },
        {
            id: 'aus-1',
            name: 'Leonardo Canvas',
            origin: 'Australia',
            category: 'Development',
            description: 'AI-powered creative workspace for visual asset generation and editing.',
            features: ['In-painting', 'Real-time Generation', 'Model Fine-tuning'],
            color: 'text-blue-600'
        },
        {
            id: 'africa-1',
            name: 'VulaVula',
            origin: 'South Africa',
            category: 'Linguistic',
            description: 'NLP tools for African languages, enabling high-fidelity translation and synthesis.',
            features: ['Zulu Transcription', 'Xhosa Translation', 'Sentiment Analysis'],
            color: 'text-amber-600'
        },
        {
            id: 'eu-1',
            name: 'EU AI Compliance Checker',
            origin: 'European Union',
            category: 'Governance',
            description: 'Regulatory alignment tool for the EU AI Act compliance.',
            features: ['Risk Categorization', 'Transparency Audit', 'Documentation Hub'],
            color: 'text-blue-700'
        },
        {
            id: 'japan-1',
            name: 'Sakana AI Lab Tools',
            origin: 'Japan',
            category: 'Infrastructure',
            description: 'Evolutionary computation tools for nature-inspired model optimization.',
            features: ['Model Merging', 'Neural Architecture Search', 'Energy Efficiency Ops'],
            color: 'text-rose-600'
        },
        {
            id: 'taiwan-1',
            name: 'MediaTek NeuroPilot',
            origin: 'Taiwan',
            category: 'Infrastructure',
            description: 'Edge AI deployment framework for localized high-efficiency compute.',
            features: ['Quantization', 'HW Acceleration', 'Edge Orchestration'],
            color: 'text-slate-900'
        }
    ];

    const filteredTools = filter === 'All' ? tools : tools.filter(t => t.category === filter);

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-slate-900 rounded-2xl flex items-center justify-center text-white shadow-xl">
                        <Wrench size={28} />
                    </div>
                    <div>
                        <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tighter">
                            Global Tool Hub
                        </h2>
                        <p className="text-slate-400 font-bold uppercase tracking-[0.2em] text-[10px] mt-1">
                            International Neural Instruments & Utility Modules
                        </p>
                    </div>
                </div>
            </header>

            <div className="flex flex-wrap gap-2">
                {['All', 'Governance', 'Development', 'Analytics', 'Linguistic', 'Infrastructure'].map(cat => (
                    <button
                        key={cat}
                        onClick={() => setFilter(cat)}
                        className={`px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                            filter === cat 
                            ? 'bg-slate-900 text-white shadow-lg shadow-slate-100' 
                            : 'bg-white border border-slate-100 text-slate-400 hover:text-slate-600'
                        }`}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredTools.map((tool) => (
                    <motion.div 
                        key={tool.id}
                        layout
                        className="bg-white border border-slate-100 rounded-[2.5rem] p-8 shadow-sm hover:shadow-2xl transition-all group"
                    >
                        <div className="flex justify-between items-start mb-6">
                            <div className="space-y-1">
                                <div className="flex items-center space-x-2">
                                    <Globe size={12} className="text-slate-300" />
                                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">{tool.origin}</span>
                                </div>
                                <h3 className={`text-xl font-black uppercase tracking-tight ${tool.color}`}>{tool.name}</h3>
                            </div>
                            <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400 group-hover:scale-110 transition-transform">
                                {tool.category === 'Governance' && <Shield size={20} />}
                                {tool.category === 'Development' && <Code size={20} />}
                                {tool.category === 'Analytics' && <BarChart3 size={20} />}
                                {tool.category === 'Linguistic' && <Languages size={20} />}
                                {tool.category === 'Infrastructure' && <Layers size={20} />}
                            </div>
                        </div>

                        <p className="text-slate-500 text-xs font-medium leading-relaxed mb-6">
                            {tool.description}
                        </p>

                        <div className="space-y-2">
                            {tool.features.map(feat => (
                                <div key={feat} className="flex items-center space-x-3 p-3 bg-slate-50 rounded-xl border border-slate-100/50">
                                    <div className="w-1.5 h-1.5 bg-slate-300 rounded-full" />
                                    <span className="text-[10px] font-bold text-slate-600 uppercase tracking-tight">{feat}</span>
                                </div>
                            ))}
                        </div>

                        <button className="w-full mt-8 py-4 bg-slate-50 text-slate-400 rounded-2xl text-[10px] font-black uppercase tracking-widest border border-slate-100 hover:bg-slate-100 hover:text-slate-900 transition-all flex items-center justify-center space-x-2">
                            <Zap size={14} />
                            <span>Initialize Instrument</span>
                        </button>
                    </motion.div>
                ))}
            </div>

            <div className="bg-indigo-600 rounded-[3rem] p-12 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 p-8 opacity-10">
                    <Network size={160} />
                </div>
                <div className="relative z-10 space-y-6">
                    <h3 className="text-4xl font-black uppercase tracking-tighter leading-none">Cross-Border <br /> Neural Sync</h3>
                    <p className="text-indigo-100 font-medium leading-relaxed max-w-lg">
                        Standardizing toolsets across 50+ nations. Our hub integrates localized features from the **Pacific Rim** to the **Atlantic Basin**, providing a unified interface for diverse AI architectures.
                    </p>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {[
                            { label: 'Sovereign API', count: '450+' },
                            { label: 'Compute Nodes', count: '12k' },
                            { label: 'Active Labs', count: '89' },
                            { label: 'Global Users', count: '2M' }
                        ].map(stat => (
                            <div key={stat.label} className="p-4 bg-white/10 rounded-2xl border border-white/10">
                                <p className="text-[8px] font-black uppercase tracking-widest text-indigo-200 mb-1">{stat.label}</p>
                                <p className="text-xl font-black">{stat.count}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default GlobalToolHub;
