import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
    Layout, Type, Image as ImageIcon, 
    Download, Search, Sparkles, Grid, List, 
    ArrowRight, Star, Heart, 
    Zap, Brush, Frame
} from 'lucide-react';

interface DesignResource {
    id: string;
    title: string;
    category: string;
    image: string;
    rating: number;
    downloads: string;
    isPremium: boolean;
}

const ResourceBoyHub: React.FC = () => {
    const [activeTab, setActiveTab] = useState('all');
    const [searchQuery, setSearchQuery] = useState('');

    const categories = [
        { id: 'all', label: 'All Resources', icon: <Grid size={16} /> },
        { id: 'mockups', label: 'Mockups', icon: <Frame size={16} /> },
        { id: 'fonts', label: 'Fonts', icon: <Type size={16} /> },
        { id: 'text-effects', label: 'Text Effects', icon: <Sparkles size={16} /> },
        { id: 'backgrounds', label: 'Backgrounds', icon: <ImageIcon size={16} /> },
        { id: 'brushes', label: 'Brushes', icon: <Brush size={16} /> },
        { id: 'templates', label: 'Templates', icon: <Layout size={16} /> },
    ];

    const resources: DesignResource[] = [
        { id: '1', title: 'iPhone 15 Pro Mockup', category: 'mockups', image: 'https://images.unsplash.com/photo-1695653422718-990ff00df661?auto=format&fit=crop&q=80&w=400', rating: 4.9, downloads: '12k', isPremium: false },
        { id: '2', title: 'Vintage Serif Font', category: 'fonts', image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&q=80&w=400', rating: 4.8, downloads: '8.5k', isPremium: true },
        { id: '3', title: 'Cyberpunk Text Effect', category: 'text-effects', image: 'https://images.unsplash.com/photo-1614850523296-d8c1af93d400?auto=format&fit=crop&q=80&w=400', rating: 5.0, downloads: '15k', isPremium: false },
        { id: '4', title: 'Organic Texture Pack', category: 'brushes', image: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&q=80&w=400', rating: 4.7, downloads: '5k', isPremium: false },
        { id: '5', title: 'Abstract 3D Backgrounds', category: 'backgrounds', image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=400', rating: 4.9, downloads: '20k', isPremium: false },
        { id: '6', title: 'Modern Resume Template', category: 'templates', image: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&q=80&w=400', rating: 4.6, downloads: '7k', isPremium: true },
        { id: '7', title: 'MacBook Air M2 Mockup', category: 'mockups', image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&q=80&w=400', rating: 4.8, downloads: '10k', isPremium: false },
        { id: '8', title: 'Neon Sign Generator', category: 'text-effects', image: 'https://images.unsplash.com/photo-1554048612-b6a482bc67e5?auto=format&fit=crop&q=80&w=400', rating: 4.9, downloads: '18k', isPremium: false },
    ];

    const filteredResources = resources.filter(res => {
        const matchesTab = activeTab === 'all' || res.category === activeTab;
        const matchesSearch = res.title.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesTab && matchesSearch;
    });

    return (
        <div className="min-h-screen bg-[#f8fafc] p-4 md:p-8 animate-in fade-in duration-700">
            <div className="max-w-7xl mx-auto space-y-8">
                {/* Hero Section */}
                <div className="bg-[#1e293b] rounded-[2.5rem] p-10 md:p-16 text-white relative overflow-hidden shadow-2xl">
                    <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-[100px] translate-x-1/3 -translate-y-1/3" />
                    <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-indigo-500/10 rounded-full blur-[80px] -translate-x-1/4 translate-y-1/4" />
                    
                    <div className="relative z-10 space-y-6">
                        <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md border border-white/10 px-4 py-2 rounded-full">
                            <Zap size={14} className="text-yellow-400" fill="currentColor" />
                            <span className="text-[10px] font-black uppercase tracking-widest">Premium Assets Hub</span>
                        </div>
                        <h1 className="text-4xl md:text-6xl font-black tracking-tighter leading-tight uppercase">
                            Elevate Your <span className="text-blue-400">Design</span> <br />
                            Workflow <span className="text-white/30 italic">Instantly</span>
                        </h1>
                        <p className="text-slate-400 text-lg max-w-2xl font-medium">
                            Access thousands of high-quality mockups, fonts, and graphic resources. The ultimate library for modern designers and creators.
                        </p>
                        <div className="flex flex-wrap gap-4 pt-4">
                            <div className="relative flex-1 max-w-md">
                                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                                <input 
                                    type="text" 
                                    placeholder="Search resources..."
                                    className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                />
                            </div>
                            <button className="bg-blue-600 hover:bg-blue-500 px-8 py-4 rounded-2xl font-black text-xs uppercase tracking-widest transition-all shadow-lg shadow-blue-900/20">
                                Browse All
                            </button>
                        </div>
                    </div>
                </div>

                {/* Filters */}
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap gap-2 overflow-x-auto no-scrollbar pb-2">
                        {categories.map((cat) => (
                            <button
                                key={cat.id}
                                onClick={() => setActiveTab(cat.id)}
                                className={`flex items-center space-x-2 px-6 py-3 rounded-2xl border transition-all whitespace-nowrap ${
                                    activeTab === cat.id 
                                    ? 'bg-blue-600 border-blue-600 text-white shadow-lg' 
                                    : 'bg-white border-slate-200 text-slate-500 hover:border-slate-300'
                                }`}
                            >
                                {cat.icon}
                                <span className="text-xs font-bold uppercase tracking-wider">{cat.label}</span>
                            </button>
                        ))}
                    </div>
                    <div className="flex items-center space-x-2 bg-white border border-slate-200 p-1.5 rounded-2xl shadow-sm">
                        <button className="p-2 bg-slate-50 rounded-xl text-slate-900"><Grid size={18} /></button>
                        <button className="p-2 text-slate-400 hover:bg-slate-50 rounded-xl transition-all"><List size={18} /></button>
                    </div>
                </div>

                {/* Resources Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    <AnimatePresence mode="popLayout">
                        {filteredResources.map((res) => (
                            <motion.div
                                key={res.id}
                                layout
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                className="bg-white rounded-3xl border border-slate-200 overflow-hidden group hover:shadow-xl hover:-translate-y-1 transition-all"
                            >
                                <div className="aspect-[4/3] relative overflow-hidden">
                                    <img 
                                        src={res.image} 
                                        alt={res.title}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                    />
                                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center space-x-3">
                                        <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-slate-900 hover:scale-110 transition-all">
                                            <Download size={18} />
                                        </button>
                                        <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-slate-900 hover:scale-110 transition-all">
                                            <Heart size={18} />
                                        </button>
                                    </div>
                                    {res.isPremium && (
                                        <div className="absolute top-4 right-4 bg-yellow-400 text-slate-900 px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest shadow-lg">
                                            Premium
                                        </div>
                                    )}
                                </div>
                                <div className="p-6 space-y-3">
                                    <div className="flex items-center justify-between">
                                        <span className="text-[10px] font-black uppercase tracking-widest text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
                                            {res.category}
                                        </span>
                                        <div className="flex items-center space-x-1">
                                            <Star size={12} className="text-yellow-400 fill-current" />
                                            <span className="text-[10px] font-bold text-slate-900">{res.rating}</span>
                                        </div>
                                    </div>
                                    <h3 className="text-sm font-black text-slate-900 truncate uppercase tracking-tight">
                                        {res.title}
                                    </h3>
                                    <div className="flex items-center justify-between pt-2">
                                        <div className="flex items-center space-x-2 text-slate-400">
                                            <Download size={12} />
                                            <span className="text-[10px] font-bold uppercase tracking-widest">{res.downloads}</span>
                                        </div>
                                        <button className="text-slate-900 hover:text-blue-600 transition-colors">
                                            <ArrowRight size={16} />
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>

                {/* Features Highlights */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8">
                    {[
                        { title: 'Free Assets', desc: 'Thousands of free design elements ready for commercial use.', icon: <Sparkles size={24} className="text-blue-500" /> },
                        { title: 'Curated Quality', desc: 'Every resource is hand-picked and tested for professional standards.', icon: <Star size={24} className="text-yellow-500" /> },
                        { title: 'New Daily', desc: 'Our library grows every day with fresh and trendy assets.', icon: <Zap size={24} className="text-orange-500" /> },
                    ].map((feat, i) => (
                        <div key={i} className="bg-white p-8 rounded-[2rem] border border-slate-200 flex items-start space-x-6">
                            <div className="w-14 h-14 rounded-2xl bg-slate-50 flex items-center justify-center shrink-0">
                                {feat.icon}
                            </div>
                            <div className="space-y-2">
                                <h4 className="text-xs font-black uppercase tracking-wider text-slate-900">{feat.title}</h4>
                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-relaxed">{feat.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Footer Banner */}
                <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-[2.5rem] p-12 text-white flex flex-col md:flex-row justify-between items-center gap-8 shadow-xl shadow-blue-900/20">
                    <div className="space-y-3 text-center md:text-left">
                        <h2 className="text-3xl font-black uppercase tracking-tighter italic">Join the Creator Club</h2>
                        <p className="text-blue-100 font-medium max-w-md">Get unlimited access to all premium resources, exclusive fonts, and advanced mockup generators.</p>
                    </div>
                    <div className="flex gap-4">
                        <button className="bg-white text-blue-600 px-10 py-5 rounded-2xl font-black text-xs uppercase tracking-widest hover:scale-105 transition-all shadow-xl">
                            Unlock Premium
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ResourceBoyHub;
