import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
    Cpu, Zap, Globe, Youtube, Facebook, Instagram, 
    ExternalLink, Search, Layout, Play, BookOpen, 
    Sparkles, Rocket, Shield, 
    ChevronRight, Star, TrendingUp,
    Download, User, Bell, Briefcase
} from 'lucide-react';

interface AITool {
    id: string;
    name: string;
    description: string;
    category: 'productivity' | 'creative' | 'automation' | 'learning';
    rating: number;
    url: string;
    icon: React.ReactNode;
}

const AnupamTechieConsole: React.FC = () => {
    const [activeTab, setActiveTab] = useState<'hub' | 'tools' | 'tutorials' | 'community'>('hub');
    const [searchQuery, setSearchQuery] = useState('');

    const aiTools: AITool[] = [
        { 
            id: '1', 
            name: 'Vertex AI Agent', 
            description: 'Deploy autonomous agents with ease.', 
            category: 'automation', 
            rating: 4.9, 
            url: '#', 
            icon: <Cpu className="text-amber-500" /> 
        },
        { 
            id: '2', 
            name: 'Flux Image Pro', 
            description: 'Advanced AI image generation workflows.', 
            category: 'creative', 
            rating: 4.8, 
            url: '#', 
            icon: <Sparkles className="text-purple-500" /> 
        },
        { 
            id: '3', 
            name: 'Prompt Architect', 
            description: 'Master the art of prompting for any model.', 
            category: 'learning', 
            rating: 4.7, 
            url: '#', 
            icon: <BookOpen className="text-blue-500" /> 
        },
        { 
            id: '4', 
            name: 'Flow State Automation', 
            description: 'Chain AI tools for seamless productivity.', 
            category: 'productivity', 
            rating: 4.9, 
            url: '#', 
            icon: <Zap className="text-emerald-500" /> 
        }
    ];

    const filteredTools = aiTools.filter(tool => 
        tool.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tool.description.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="flex-1 overflow-hidden bg-[#050608] flex flex-col font-sans">
            {/* Glass Header */}
            <header className="p-6 border-b border-white/5 bg-[#08090c]/50 backdrop-blur-xl flex items-center justify-between z-10">
                <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-500 to-amber-600 flex items-center justify-center text-black shadow-lg shadow-amber-500/20">
                        <User size={24} strokeWidth={2.5} />
                    </div>
                    <div>
                        <h1 className="text-xl font-black tracking-tight text-white uppercase italic">
                            ANUPAM<span className="text-amber-500">.TECHIE</span>
                        </h1>
                        <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-1">Intelligence & Strategy Specialist</p>
                    </div>
                </div>

                <div className="flex items-center space-x-6">
                    <div className="hidden md:flex items-center space-x-4">
                        <a href="#" className="p-2 rounded-xl bg-white/5 text-white/60 hover:text-white transition-colors">
                            <Facebook size={18} />
                        </a>
                        <a href="#" className="p-2 rounded-xl bg-white/5 text-white/60 hover:text-white transition-colors">
                            <Instagram size={18} />
                        </a>
                        <a href="https://youtube.com/@anupam.techie" target="_blank" rel="noopener noreferrer" className="p-2 rounded-xl bg-white/5 text-white/60 hover:text-white transition-colors">
                            <Youtube size={18} />
                        </a>
                    </div>
                    <div className="h-8 w-px bg-white/10" />
                    <button className="relative p-2 text-slate-400 hover:text-white transition-colors">
                        <Bell size={20} />
                        <span className="absolute top-2 right-2 w-2 h-2 bg-amber-500 rounded-full border-2 border-[#050608]" />
                    </button>
                    <button className="px-5 py-2.5 rounded-xl bg-white text-black text-[10px] font-black uppercase tracking-widest hover:bg-amber-500 transition-all">
                        Consult Now
                    </button>
                </div>
            </header>

            <div className="flex-1 overflow-hidden flex">
                {/* Side Navigation */}
                <aside className="w-64 border-r border-white/5 p-6 space-y-2">
                    {[
                        { id: 'hub', label: 'Command Hub', icon: <Layout size={18} /> },
                        { id: 'tools', label: 'AI Directory', icon: <Search size={18} /> },
                        { id: 'tutorials', label: 'Learning Lab', icon: <Play size={18} /> },
                        { id: 'community', label: 'Global Force', icon: <Globe size={18} /> }
                    ].map(item => (
                        <button
                            key={item.id}
                            onClick={() => setActiveTab(item.id as 'hub' | 'tools' | 'tutorials' | 'community')}
                            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-2xl transition-all ${
                                activeTab === item.id 
                                ? 'bg-amber-500 text-black font-bold shadow-lg shadow-amber-500/20' 
                                : 'text-slate-400 hover:bg-white/5 hover:text-slate-200'
                            }`}
                        >
                            {item.icon}
                            <span className="text-sm">{item.label}</span>
                        </button>
                    ))}

                    <div className="pt-8 mt-8 border-t border-white/5">
                        <div className="bg-gradient-to-br from-slate-900 to-black border border-white/5 rounded-3xl p-5 relative overflow-hidden group">
                            <div className="absolute top-0 right-0 p-3 opacity-20 group-hover:opacity-40 transition-opacity">
                                <Sparkles size={40} className="text-amber-500" />
                            </div>
                            <h4 className="text-[10px] font-black text-amber-500 uppercase tracking-widest mb-2">New Release</h4>
                            <p className="text-xs text-white font-bold mb-3 leading-snug">Autonomous Agent Masterclass v2.0</p>
                            <button className="w-full py-2 bg-white/5 border border-white/10 rounded-xl text-[10px] font-black uppercase text-white hover:bg-white hover:text-black transition-all">
                                Access Now
                            </button>
                        </div>
                    </div>
                </aside>

                {/* Main Content */}
                <main className="flex-1 overflow-y-auto no-scrollbar p-8">
                    <AnimatePresence mode="wait">
                        {activeTab === 'hub' && (
                            <motion.div 
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                className="space-y-8"
                            >
                                {/* Hero Section */}
                                <div className="relative h-64 rounded-[2.5rem] bg-gradient-to-br from-amber-500/20 to-indigo-600/20 border border-white/5 p-12 overflow-hidden flex items-center">
                                    <div className="absolute top-0 right-0 w-1/2 h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10" />
                                    <div className="relative z-10 max-w-lg">
                                        <div className="flex items-center space-x-2 mb-4">
                                            <span className="px-2 py-0.5 rounded bg-amber-500 text-black text-[10px] font-black uppercase">Official Hub</span>
                                            <span className="text-white/40 text-[10px] font-bold uppercase tracking-widest">v4.0.21</span>
                                        </div>
                                        <h2 className="text-4xl font-black text-white italic uppercase leading-tight">
                                            Empowering Your <br/> <span className="text-amber-500">Digital Evolution.</span>
                                        </h2>
                                        <p className="text-slate-400 text-sm mt-4 leading-relaxed">
                                            Bridging the gap between cutting-edge AI research and practical, high-impact business automation tools.
                                        </p>
                                    </div>
                                    <div className="absolute right-12 bottom-0 h-full flex items-end">
                                        <motion.div 
                                            animate={{ y: [0, -20, 0] }}
                                            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                                            className="w-48 h-48 bg-amber-500/20 rounded-full blur-[80px]" 
                                        />
                                    </div>
                                </div>

                                {/* Quick Stats */}
                                <div className="grid grid-cols-4 gap-6">
                                    {[
                                        { label: 'YouTube Community', value: '150k+', icon: <Youtube />, color: 'text-red-500' },
                                        { label: 'AI Blueprints', value: '850', icon: <Rocket />, color: 'text-amber-500' },
                                        { label: 'Active Students', value: '12k', icon: <Briefcase />, color: 'text-blue-500' },
                                        { label: 'System Uptime', value: '99.9%', icon: <Shield />, color: 'text-emerald-500' }
                                    ].map((stat, i) => (
                                        <div key={i} className="bg-white/5 border border-white/5 rounded-3xl p-6 hover:bg-white/[0.08] transition-colors group">
                                            <div className="flex items-center justify-between mb-4">
                                                <div className={`p-2.5 rounded-xl bg-white/5 ${stat.color}`}>{stat.icon}</div>
                                                <TrendingUp size={14} className="text-emerald-500" />
                                            </div>
                                            <p className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-1">{stat.label}</p>
                                            <h3 className="text-2xl font-black text-white">{stat.value}</h3>
                                        </div>
                                    ))}
                                </div>

                                {/* Featured Content */}
                                <div className="grid grid-cols-3 gap-8">
                                    <div className="col-span-2 space-y-6">
                                        <h3 className="text-sm font-black uppercase tracking-widest text-white flex items-center space-x-2">
                                            <Play size={16} className="text-amber-500" />
                                            <span>Latest Intel & Tutorials</span>
                                        </h3>
                                        <div className="grid grid-cols-2 gap-4">
                                            {[1, 2].map(i => (
                                                <div key={i} className="bg-white/5 border border-white/5 rounded-3xl overflow-hidden group cursor-pointer">
                                                    <div className="aspect-video bg-slate-800 relative">
                                                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-10">
                                                            <div className="w-12 h-12 rounded-full bg-white text-black flex items-center justify-center">
                                                                <Play size={20} fill="currentColor" />
                                                            </div>
                                                        </div>
                                                        <img 
                                                            src={`https://picsum.photos/seed/tech${i}/800/450`} 
                                                            alt="Vid" 
                                                            className="w-full h-full object-cover opacity-60 group-hover:opacity-40 transition-opacity"
                                                        />
                                                    </div>
                                                    <div className="p-5">
                                                        <h4 className="text-xs font-bold text-white mb-2 line-clamp-2">How to build a custom GPT with Vertex AI Agents in 10 minutes</h4>
                                                        <div className="flex items-center justify-between">
                                                            <span className="text-[10px] font-medium text-slate-500">12k views • 2 days ago</span>
                                                            <button className="text-amber-500 hover:text-white transition-colors">
                                                                <ChevronRight size={16} />
                                                            </button>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="space-y-6">
                                        <h3 className="text-sm font-black uppercase tracking-widest text-white flex items-center space-x-2">
                                            <Download size={16} className="text-amber-500" />
                                            <span>Resources</span>
                                        </h3>
                                        <div className="space-y-3">
                                            {['The AI Multiplier Framework', '2026 Tech Trend Report', 'Agentic Workflow Sheets'].map(res => (
                                                <div key={res} className="p-4 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-between hover:border-amber-500/30 transition-all cursor-pointer group">
                                                    <span className="text-xs font-medium text-slate-300">{res}</span>
                                                    <Download size={14} className="text-slate-500 group-hover:text-amber-500 transition-colors" />
                                                </div>
                                            ))}
                                        </div>
                                        <button className="w-full py-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-500 text-[10px] font-black uppercase tracking-widest hover:bg-amber-500 hover:text-black transition-all">
                                            View All Assets
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        )}

                        {activeTab === 'tools' && (
                            <motion.div 
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="space-y-8"
                            >
                                <div className="flex items-center justify-between">
                                    <div>
                                        <h2 className="text-2xl font-black text-white italic uppercase tracking-tight">AI Tools Directory</h2>
                                        <p className="text-slate-500 text-xs mt-1">Curated list of high-performance tools for modern techies.</p>
                                    </div>
                                    <div className="relative">
                                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                                        <input 
                                            type="text"
                                            placeholder="Search tools..."
                                            value={searchQuery}
                                            onChange={(e) => setSearchQuery(e.target.value)}
                                            className="bg-white/5 border border-white/10 rounded-2xl pl-12 pr-6 py-3 text-sm text-white focus:outline-none focus:border-amber-500/50 w-80"
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-6">
                                    {filteredTools.map(tool => (
                                        <div key={tool.id} className="bg-white/5 border border-white/5 rounded-3xl p-6 group hover:border-amber-500/30 transition-all shadow-xl">
                                            <div className="flex items-start justify-between mb-6">
                                                <div className="flex items-center space-x-4">
                                                    <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center text-2xl">
                                                        {tool.icon}
                                                    </div>
                                                    <div>
                                                        <h4 className="text-lg font-black text-white italic tracking-tight">{tool.name}</h4>
                                                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">{tool.category}</span>
                                                    </div>
                                                </div>
                                                <div className="flex items-center space-x-1 px-2 py-1 rounded-lg bg-emerald-500/10 text-emerald-500">
                                                    <Star size={12} fill="currentColor" />
                                                    <span className="text-[10px] font-black">{tool.rating}</span>
                                                </div>
                                            </div>
                                            <p className="text-sm text-slate-400 mb-8 leading-relaxed">
                                                {tool.description}
                                            </p>
                                            <div className="flex items-center justify-between">
                                                <div className="flex -space-x-2">
                                                    {[1, 2, 3].map(i => (
                                                        <img key={i} src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i+tool.id}`} className="w-6 h-6 rounded-full border-2 border-[#050608]" alt="U" />
                                                    ))}
                                                    <div className="w-6 h-6 rounded-full bg-slate-800 border-2 border-[#050608] flex items-center justify-center text-[8px] text-white font-bold">+2k</div>
                                                </div>
                                                <button className="flex items-center space-x-2 text-[10px] font-black uppercase tracking-widest text-amber-500 hover:text-white transition-colors group">
                                                    <span>Open Tool</span>
                                                    <ExternalLink size={14} className="group-hover:translate-x-1 transition-transform" />
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </main>
            </div>
        </div>
    );
};

export default AnupamTechieConsole;
