import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
    ExternalLink, Search, Filter, 
    Briefcase, Star, ArrowRight, 
    Cloud, Database, ShieldCheck,
    Code2, Sparkles, Terminal,
    Layers, Zap, Users
} from 'lucide-react';

interface Feature {
    id: string;
    name: string;
    description: string;
    tags: string[];
    category: string;
    url: string;
    architecture: string;
}

const ZohoLab: React.FC = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');

    const categories = ['All', 'Catalyst', 'Developer SDKs', 'Zia AI', 'Business Logic', 'Security'];

    const features: Feature[] = [
        {
            id: '1',
            name: 'Zoho Catalyst Serverless',
            description: 'Full-stack serverless platform for building and deploying applications without managing infrastructure.',
            tags: ['Serverless', 'Node.js', 'BaaS'],
            category: 'Catalyst',
            architecture: 'Distributed Microservices',
            url: 'https://www.zoho.com/catalyst/'
        },
        {
            id: '2',
            name: 'Zia AI Engine',
            description: 'Intelligent AI assistant features including sentiment analysis, anomaly detection, and predictive modeling.',
            tags: ['AI', 'ML', 'NLP'],
            category: 'Zia AI',
            architecture: 'Neural Network / Deep Learning',
            url: 'https://www.zoho.com/zia/'
        },
        {
            id: '3',
            name: 'Zoho CRM SDK',
            description: 'Extensive SDKs for Java, Python, and Node.js to integrate and extend Zoho CRM functionality.',
            tags: ['SDK', 'API', 'CRM'],
            category: 'Developer SDKs',
            architecture: 'RESTful API / Event-Driven',
            url: 'https://github.com/zoho/zcrm-sdk-nodejs'
        },
        {
            id: '4',
            name: 'Deluge Scripting Language',
            description: 'Zoho\'s proprietary high-level scripting language for designing complex business workflows.',
            tags: ['Logic', 'Workflow', 'No-Code'],
            category: 'Business Logic',
            architecture: 'Domain-Specific Language (DSL)',
            url: 'https://www.zoho.com/deluge/'
        },
        {
            id: '5',
            name: 'E2EE Data Security',
            description: 'End-to-end encryption protocols and compliance tools for HIPAA, GDPR, and SOC 2.',
            tags: ['Security', 'Compliance', 'Privacy'],
            category: 'Security',
            architecture: 'Zero-Knowledge Encryption',
            url: 'https://www.zoho.com/security.html'
        },
        {
            id: '6',
            name: 'Zoho CLI',
            description: 'Command-line interface for managing Catalyst projects, deploying functions, and local testing.',
            tags: ['CLI', 'DevOps', 'Tools'],
            category: 'Catalyst',
            architecture: 'Local Runtime Emulation',
            url: 'https://www.npmjs.com/package/zcatalyst-cli'
        },
        {
            id: '7',
            name: 'Zoho Desk Extension UI',
            description: 'Framework for building contextual widgets and UI extensions within Zoho Desk.',
            tags: ['UI', 'Widgets', 'Frontend'],
            category: 'Developer SDKs',
            architecture: 'Iframe-Based Contextual Injection',
            url: 'https://github.com/zoho/zdesk-sdk'
        },
        {
            id: '8',
            name: 'Unified Data Model',
            description: 'A cohesive architecture that allows seamless data flow across 50+ business applications.',
            tags: ['Data', 'Integration', 'Enterprise'],
            category: 'Business Logic',
            architecture: 'Entity-Relationship Mapping',
            url: 'https://www.zoho.com/one/'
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
                    <div className="w-12 h-12 bg-red-600 rounded-2xl flex items-center justify-center text-white shadow-xl">
                        <Briefcase size={28} />
                    </div>
                    <div>
                        <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tighter flex items-center">
                            Zoho Ecosystem Lab
                            <div className="ml-3 px-2 py-0.5 bg-red-100 text-red-600 text-[8px] font-black rounded-full uppercase tracking-widest">
                                OS Hub
                            </div>
                        </h2>
                        <p className="text-slate-400 font-bold uppercase tracking-[0.2em] text-[10px] mt-1">
                            Extracted Architectures & Developer Tools from Zoho Open Source
                        </p>
                    </div>
                </div>
                
                <div className="flex items-center space-x-3">
                    <div className="relative">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                        <input 
                            type="text"
                            placeholder="Search zoho tools..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="bg-white border border-slate-100 rounded-full py-2 pl-12 pr-6 text-sm font-bold text-slate-900 focus:outline-none focus:ring-4 focus:ring-red-50 transition-all w-64 shadow-sm"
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
                                        {feat.category === 'Catalyst' ? <Cloud size={20} /> : 
                                         feat.category === 'Zia AI' ? <Sparkles size={20} /> :
                                         feat.category === 'Developer SDKs' ? <Code2 size={20} /> :
                                         feat.category === 'Security' ? <ShieldCheck size={20} /> :
                                         <Layers size={20} />}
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
                                    <Star size={14} className="text-red-400 fill-red-400" />
                                    <span className="text-[10px] font-black text-slate-600">Enterprise</span>
                                </div>
                            </div>

                            <p className="text-sm font-medium text-slate-600 leading-relaxed mb-8">
                                {feat.description}
                            </p>

                            <div className="space-y-3 mb-8">
                                <h4 className="text-[8px] font-black uppercase tracking-widest text-slate-400">Architecture</h4>
                                <div className="px-3 py-1 bg-red-50 text-red-600 text-[8px] font-black uppercase tracking-widest rounded-lg inline-block">
                                    {feat.architecture}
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
                                    <div className="w-2 h-2 rounded-full bg-red-500" />
                                    <span className="text-[9px] font-black uppercase tracking-widest text-slate-400">Business Engine</span>
                                </div>
                                <a 
                                    href={feat.url} 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className="flex items-center space-x-2 text-[10px] font-black uppercase tracking-widest text-slate-900 hover:text-red-600 transition-colors"
                                >
                                    <span>Explore Docs</span>
                                    <ArrowRight size={14} />
                                </a>
                            </div>

                            {/* Decorative Icon */}
                            <div className="absolute -bottom-8 -right-8 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity pointer-events-none">
                                <Briefcase size={120} />
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>

            {filteredFeatures.length === 0 && (
                <div className="py-32 text-center">
                    <p className="text-slate-400 font-bold uppercase tracking-widest text-sm">No Zoho modules found in this search.</p>
                </div>
            )}

            {/* Bottom Insight Panel */}
            <div className="bg-slate-900 rounded-[3rem] p-12 text-white relative overflow-hidden">
                <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <div>
                        <Zap className="text-red-500 mb-6" size={32} />
                        <h3 className="text-3xl font-black uppercase tracking-tighter leading-tight">
                            Powering the Global <br /> Operating System
                        </h3>
                        <p className="text-slate-400 font-medium text-sm mt-4 leading-relaxed max-w-md">
                            Zoho's open ecosystem is built for scalability and deep integration. From the Deluge scripting engine to Catalyst's serverless infrastructure, we provide the building blocks for modern enterprise applications.
                        </p>
                        <div className="mt-10 flex items-center space-x-6">
                            <div className="flex flex-col">
                                <span className="text-2xl font-black">50+</span>
                                <span className="text-[8px] font-black uppercase tracking-widest text-slate-500">Business Apps</span>
                            </div>
                            <div className="w-px h-8 bg-slate-800" />
                            <div className="flex flex-col">
                                <span className="text-2xl font-black">100M+</span>
                                <span className="text-[8px] font-black uppercase tracking-widest text-slate-500">Users Globally</span>
                            </div>
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        {[
                            { label: 'Serverless', icon: <Cloud /> },
                            { label: 'Data Store', icon: <Database /> },
                            { label: 'ZCRM SDK', icon: <Terminal /> },
                            { label: 'Extensions', icon: <Users /> }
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

export default ZohoLab;
