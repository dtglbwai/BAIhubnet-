import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
    Megaphone, TrendingUp, Share2, Target, Sparkles, 
    Layers, Globe, ArrowRight, Zap, 
    Users, MousePointer2, Smartphone,
    PieChart, Shield
} from 'lucide-react';

interface MarketingTool {
    id: string;
    name: string;
    icon: React.ReactNode;
    color: string;
    bg: string;
    description: string;
    features: string[];
    metrics: { label: string; value: string; trend: 'up' | 'neutral' }[];
}

const MarketingLab: React.FC = () => {
    const [activeTab, setActiveTab] = useState('brand');

    const tools: MarketingTool[] = [
        {
            id: 'brand',
            name: 'Voice Engine',
            icon: <Megaphone size={20} />,
            color: 'text-rose-500',
            bg: 'bg-rose-50',
            description: 'AI-powered brand voice synchronization that ensures every piece of content aligns perfectly with your identity.',
            features: ['Style Guide Sync', 'Persona Mapping', 'Sentiment Analysis', 'Multi-channel Tuning'],
            metrics: [
                { label: 'Consistency', value: '98%', trend: 'up' },
                { label: 'Brand Fit', value: 'High', trend: 'up' }
            ]
        },
        {
            id: 'social',
            name: 'Social Orchestrator',
            icon: <Share2 size={20} />,
            color: 'text-blue-500',
            bg: 'bg-blue-50',
            description: 'Intelligent multi-platform scheduling and caption generation with real-time viral probability forecasting.',
            features: ['Viral Predictor', 'Caption Gen', 'Hashtag Strategy', 'Engagement Bots'],
            metrics: [
                { label: 'Engagement', value: '+42%', trend: 'up' },
                { label: 'Reach', value: '850k', trend: 'up' }
            ]
        },
        {
            id: 'ads',
            name: 'Ad Optimizer',
            icon: <Target size={20} />,
            color: 'text-indigo-500',
            bg: 'bg-indigo-50',
            description: 'Automated A/B testing and creative optimization for high-conversion paid media campaigns across networks.',
            features: ['ROAS Booster', 'Creative Testing', 'Budget Scaling', 'Audience Refinement'],
            metrics: [
                { label: 'CPA Reduct', value: '-30%', trend: 'up' },
                { label: 'ROAS', value: '4.2x', trend: 'up' }
            ]
        },
        {
            id: 'content',
            name: 'Strategy Architect',
            icon: <PieChart size={20} />,
            color: 'text-emerald-500',
            bg: 'bg-emerald-50',
            description: 'Semantic content clustering and SEO strategy generator to dominate search rankings and topic authority.',
            features: ['Topic Mapping', 'SERP Analysis', 'Keyword Clustering', 'Internal Linking'],
            metrics: [
                { label: 'SEO Rank', value: 'Top 3', trend: 'up' },
                { label: 'Organic Traffic', value: '+120%', trend: 'up' }
            ]
        }
    ];

    const currentTool = tools.find(t => t.id === activeTab) || tools[0];

    return (
        <div className="min-h-screen bg-[#fafafa] p-4 md:p-8 animate-in fade-in duration-1000 font-sans">
            <div className="max-w-7xl mx-auto space-y-10">
                {/* Visual Identity Header */}
                <div className="bg-[#0f172a] rounded-[3.5rem] p-12 text-white relative overflow-hidden shadow-2xl">
                    <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }} />
                    <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-rose-500/10 rounded-full blur-[120px] translate-x-1/3 -translate-y-1/2 pointer-events-none" />
                    
                    <div className="relative z-10 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-12">
                        <div className="space-y-8 max-w-2xl">
                            <div className="flex items-center space-x-3">
                                <div className="w-12 h-12 bg-rose-600/20 border border-rose-500/30 rounded-2xl flex items-center justify-center">
                                    <Sparkles size={24} className="text-rose-400" fill="currentColor" />
                                </div>
                                <div>
                                    <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-rose-500">Growth Intelligence</h2>
                                    <span className="text-sm font-black tracking-widest text-slate-500 italic">MARKETING AI LAB</span>
                                </div>
                            </div>
                            <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-[0.9] uppercase italic">
                                Scale Your <br />
                                <span className="text-rose-500">Influence</span>
                            </h1>
                            <p className="text-slate-400 text-xl font-medium max-w-lg leading-relaxed">
                                Transform data into dominant market presence. High-fidelity AI tools for modern growth teams and visionary creators.
                            </p>
                            <div className="flex flex-wrap gap-4 pt-4">
                                <button className="bg-rose-600 hover:bg-rose-500 text-white px-12 py-6 rounded-[2rem] font-black text-xs uppercase tracking-[0.2em] transition-all shadow-2xl shadow-rose-900/40">
                                    Launch Campaign
                                </button>
                                <button className="bg-white/5 border border-white/10 text-white px-12 py-6 rounded-[2rem] font-black text-xs uppercase tracking-[0.2em] hover:bg-white/10 transition-all backdrop-blur-md">
                                    View ROI
                                </button>
                            </div>
                        </div>

                        {/* Interactive Data Rail */}
                        <div className="grid grid-cols-1 gap-4 w-full lg:w-72">
                            {[
                                { icon: <Users size={18} />, label: 'Audience Size', value: '2.4M', color: 'text-blue-400' },
                                { icon: <MousePointer2 size={18} />, label: 'Click Rate', value: '4.8%', color: 'text-emerald-400' },
                                { icon: <TrendingUp size={18} />, label: 'Velocity', value: '18x', color: 'text-rose-400' }
                            ].map((item, i) => (
                                <div key={i} className="bg-white/5 border border-white/5 p-6 rounded-[2.5rem] flex items-center space-x-6 hover:bg-white/10 transition-all cursor-pointer group">
                                    <div className={`${item.color} group-hover:scale-110 transition-transform`}>{item.icon}</div>
                                    <div>
                                        <span className="text-[9px] font-black uppercase tracking-widest text-slate-500 block">{item.label}</span>
                                        <span className="text-xl font-black tracking-tighter text-white">{item.value}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Lab Control System */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                    {/* Module Nav */}
                    <div className="lg:col-span-4 space-y-4">
                        <div className="px-6 pb-2">
                            <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400">Growth Modules</h3>
                        </div>
                        <div className="space-y-3">
                            {tools.map((tool) => (
                                <button
                                    key={tool.id}
                                    onClick={() => setActiveTab(tool.id)}
                                    className={`w-full flex items-center p-6 rounded-[2.5rem] border transition-all text-left group ${
                                        activeTab === tool.id 
                                        ? 'bg-white border-slate-200 shadow-2xl scale-[1.02]' 
                                        : 'bg-transparent border-transparent hover:bg-slate-100 hover:border-slate-200'
                                    }`}
                                >
                                    <div className={`w-16 h-16 rounded-[1.8rem] flex items-center justify-center transition-all ${
                                        activeTab === tool.id ? `${tool.color} bg-white shadow-xl ring-8 ring-slate-50` : 'bg-slate-100 text-slate-400'
                                    }`}>
                                        {tool.icon}
                                    </div>
                                    <div className="ml-6 flex-1">
                                        <span className={`text-sm font-black uppercase tracking-tight block ${activeTab === tool.id ? 'text-slate-900' : 'text-slate-500'}`}>
                                            {tool.name}
                                        </span>
                                        <div className="flex items-center space-x-2 mt-1">
                                            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                                            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Inference Live</span>
                                        </div>
                                    </div>
                                    <ArrowRight size={20} className={`transition-all ${activeTab === tool.id ? 'text-rose-500 translate-x-1' : 'opacity-0'}`} />
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Simulation Environment */}
                    <div className="lg:col-span-8">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeTab}
                                initial={{ opacity: 0, scale: 0.98 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.98 }}
                                className="bg-white rounded-[4rem] border border-slate-200 p-12 h-full shadow-sm relative overflow-hidden flex flex-col"
                            >
                                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-rose-500/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />
                                
                                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-12">
                                    <div className="space-y-3">
                                        <div className="flex items-center space-x-3">
                                            <div className={`p-2 rounded-xl bg-white shadow-md ${currentTool.color}`}>
                                                {currentTool.icon}
                                            </div>
                                            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400">
                                                System // {currentTool.name}
                                            </span>
                                        </div>
                                        <h2 className="text-4xl md:text-5xl font-black text-slate-900 uppercase tracking-tighter leading-none italic">
                                            Optimize <span className={currentTool.color}>Performance</span>
                                        </h2>
                                    </div>
                                    <div className="flex items-center space-x-3">
                                        <div className="bg-slate-50 p-4 rounded-3xl border border-slate-100 flex items-center space-x-4">
                                            <div className="text-right">
                                                <div className="text-xs font-black text-slate-900">4.8k ops/sec</div>
                                                <div className="text-[9px] font-bold text-slate-400 uppercase tracking-widest text-right">Throughput</div>
                                            </div>
                                            <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-rose-500 shadow-sm">
                                                <Zap size={20} />
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 flex-1">
                                    <div className="space-y-10">
                                        <p className="text-xl text-slate-500 leading-relaxed font-medium">
                                            {currentTool.description}
                                        </p>
                                        
                                        <div className="space-y-4">
                                            {currentTool.features.map((feat, i) => (
                                                <div key={i} className="flex items-center space-x-4 bg-slate-50 p-6 rounded-[2rem] border border-slate-100 group hover:border-rose-200 transition-all cursor-pointer">
                                                    <div className={`w-2 h-2 rounded-full ${currentTool.color.replace('text-', 'bg-')}`} />
                                                    <span className="text-xs font-black uppercase tracking-widest text-slate-700">{feat}</span>
                                                </div>
                                            ))}
                                        </div>

                                        <button className={`w-full py-6 rounded-[2rem] font-black text-xs uppercase tracking-[0.2em] text-white shadow-2xl transition-all hover:scale-[1.02] ${currentTool.color.replace('text-', 'bg-')}`}>
                                            Enter Optimization Lab
                                        </button>
                                    </div>

                                    <div className="relative group">
                                        <div className="absolute inset-0 bg-rose-500/10 rounded-[3rem] blur-[80px] opacity-20 group-hover:opacity-40 transition-opacity" />
                                        <div className="relative bg-slate-900 rounded-[3.5rem] border border-white/5 h-full p-10 flex flex-col justify-between shadow-2xl overflow-hidden shadow-rose-900/10">
                                            <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
                                            
                                            <div className="flex justify-between items-center relative z-10">
                                                <div className="w-14 h-14 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center">
                                                    <Globe size={24} className="text-white/40" />
                                                </div>
                                                <span className="text-[10px] font-mono text-white/30 uppercase tracking-[0.4em]">NEURAL_MAP_v.01</span>
                                            </div>

                                            <div className="flex flex-col items-center justify-center space-y-4 relative z-10 py-10">
                                                <div className={`text-8xl font-black tracking-tighter ${currentTool.color} group-hover:scale-110 transition-transform duration-700 italic`}>
                                                    {currentTool.metrics[0].value}
                                                </div>
                                                <div className="text-xs font-black uppercase tracking-[0.4em] text-slate-500">
                                                    Current Performance Index
                                                </div>
                                            </div>

                                            <div className="space-y-6 relative z-10">
                                                <div className="flex justify-between items-end">
                                                    <div className="space-y-2">
                                                        <div className="text-[9px] font-black text-white/40 uppercase tracking-widest">Growth Velocity</div>
                                                        <div className="text-3xl font-black text-white tracking-tighter">+124%</div>
                                                    </div>
                                                    <div className="flex space-x-1">
                                                        {[40, 70, 50, 90, 60, 100].map((h, i) => (
                                                            <div key={i} className="w-1.5 bg-rose-500/30 rounded-full flex items-end">
                                                                <div className="w-full bg-rose-500 rounded-full" style={{ height: `${h}%` }} />
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </div>

                {/* Infrastructure Footer */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {[
                        { title: 'Global CDN', value: 'Edge-Live', icon: <Globe size={20} /> },
                        { title: 'Security', value: 'Enterprise', icon: <Shield size={20} /> },
                        { title: 'API Access', value: 'v1.4.2', icon: <Layers size={20} /> },
                        { title: 'Device Sync', value: 'Omnichannel', icon: <Smartphone size={20} /> }
                    ].map((item, i) => (
                        <div key={i} className="bg-white p-8 rounded-[2.5rem] border border-slate-200 flex flex-col items-center text-center group hover:shadow-xl transition-all">
                            <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-400 group-hover:text-rose-500 group-hover:bg-rose-50 transition-all mb-4">
                                {item.icon}
                            </div>
                            <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">{item.title}</h4>
                            <span className="text-lg font-black text-slate-900 tracking-tighter">{item.value}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default MarketingLab;
