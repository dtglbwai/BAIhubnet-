import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
    LayoutDashboard, Megaphone, TrendingUp, Target, 
    BarChart3, Zap, Search, 
    Layers, Cpu, PieChart, ArrowUpRight, 
    Smartphone, Plus,
    Activity
} from 'lucide-react';

interface AdPlatform {
    id: string;
    name: string;
    icon: React.ReactNode;
    color: string;
    stats: { label: string; value: string; trend: string }[];
    features: { title: string; desc: string; icon: React.ReactNode }[];
}

const AdsLab: React.FC = () => {
    const [selectedPlatform, setSelectedPlatform] = useState('adsense');

    const platforms: AdPlatform[] = [
        {
            id: 'adsense',
            name: 'Google AdSense AI',
            icon: <PieChart size={24} />,
            color: 'bg-emerald-500',
            stats: [
                { label: 'Estimated Earnings', value: '$12,450.00', trend: '+12.4%' },
                { label: 'AI Optimization Lift', value: '+18.2%', trend: '+2.1%' },
                { label: 'Auto-Placement Yield', value: '4.8%', trend: '+0.5%' }
            ],
            features: [
                { title: 'Auto-Ads Engine', desc: 'AI-driven ad placement that adapts to user layout in real-time.', icon: <Zap size={20} /> },
                { title: 'Smart Bidding', desc: 'Predictive bidding models that maximize eCPM per impression.', icon: <TrendingUp size={20} /> },
                { title: 'Revenue Forecaster', desc: 'Deep learning analysis of traffic patterns to predict future earnings.', icon: <BarChart3 size={20} /> }
            ]
        },
        {
            id: 'meta',
            name: 'Meta Advantage+',
            icon: <Smartphone size={24} />,
            color: 'bg-blue-600',
            stats: [
                { label: 'ROAS', value: '4.2x', trend: '+0.8x' },
                { label: 'Reach', value: '1.2M', trend: '+150k' },
                { label: 'Cost Per Result', value: '$0.85', trend: '-$0.12' }
            ],
            features: [
                { title: 'Creative Gen AI', desc: 'Automatically generate image backgrounds and text variations.', icon: <Cpu size={20} /> },
                { title: 'Dynamic Targeting', desc: 'Advantage+ audience modeling that finds customers beyond fixed parameters.', icon: <Target size={20} /> },
                { title: 'A/B Testing Lab', desc: 'Rapidly iterate on ad creatives with automated performance gating.', icon: <Layers size={20} /> }
            ]
        },
        {
            id: 'googleads',
            name: 'Google Ads Intelligence',
            icon: <Target size={24} />,
            color: 'bg-amber-500',
            stats: [
                { label: 'Conv. Rate', value: '3.8%', trend: '+0.4%' },
                { label: 'CPA', value: '$24.50', trend: '-$2.10' },
                { label: 'Quality Score', value: '9.2', trend: '+0.5' }
            ],
            features: [
                { title: 'Keyword Synthesizer', desc: 'Generate high-intent keyword clusters using NLP and search trend data.', icon: <Search size={20} /> },
                { title: 'Performance Max+', desc: 'Omni-channel budget allocation powered by conversion probability.', icon: <Activity size={20} /> },
                { title: 'Asset Orchestrator', desc: 'Assemble the perfect responsive search ad for every query.', icon: <LayoutDashboard size={20} /> }
            ]
        }
    ];

    const current = platforms.find(p => p.id === selectedPlatform) || platforms[0];

    return (
        <div className="min-h-screen bg-[#050505] p-6 md:p-12 text-white font-sans selection:bg-white selection:text-black">
            <div className="max-w-7xl mx-auto space-y-12">
                {/* Dashboard Header */}
                <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
                    <div className="space-y-4">
                        <div className="flex items-center space-x-3 text-white/40">
                            <Megaphone size={14} strokeWidth={2.5} />
                            <span className="text-[10px] font-black uppercase tracking-[0.4em]">Advertising Systems</span>
                        </div>
                        <h1 className="text-6xl md:text-8xl font-black tracking-tighter uppercase italic leading-[0.8]">
                            AdTech <br />
                            <span className="text-white/20">Omniverse</span>
                        </h1>
                    </div>

                    <div className="flex flex-wrap gap-2 bg-white/5 p-2 rounded-[2rem] border border-white/10 backdrop-blur-xl">
                        {platforms.map((platform) => (
                            <button
                                key={platform.id}
                                onClick={() => setSelectedPlatform(platform.id)}
                                className={`px-8 py-4 rounded-[1.5rem] text-[10px] font-black uppercase tracking-widest transition-all ${
                                    selectedPlatform === platform.id 
                                    ? 'bg-white text-black shadow-2xl scale-105' 
                                    : 'text-white/40 hover:text-white hover:bg-white/5'
                                }`}
                            >
                                {platform.name.split(' ')[0]}
                            </button>
                        ))}
                    </div>
                </header>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                    {/* Platform Stats */}
                    <div className="lg:col-span-8 space-y-10">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {current.stats.map((stat, i) => (
                                <motion.div 
                                    key={i}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: i * 0.1 }}
                                    className="bg-white/5 border border-white/10 p-8 rounded-[3rem] space-y-4 hover:bg-white/[0.08] transition-all cursor-pointer group"
                                >
                                    <div className="flex justify-between items-start">
                                        <span className="text-[9px] font-black uppercase tracking-[0.2em] text-white/40">{stat.label}</span>
                                        <span className={`text-[9px] font-black uppercase ${stat.trend.startsWith('+') ? 'text-emerald-400' : 'text-rose-400'}`}>
                                            {stat.trend}
                                        </span>
                                    </div>
                                    <div className="text-3xl font-black tracking-tighter">{stat.value}</div>
                                    <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                                        <motion.div 
                                            initial={{ width: 0 }}
                                            animate={{ width: '70%' }}
                                            className={`h-full ${current.color}`}
                                        />
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        {/* Main Interaction Area */}
                        <div className="bg-white/5 border border-white/10 rounded-[4rem] p-12 relative overflow-hidden group">
                            <div className="absolute top-0 right-0 p-12 opacity-5 scale-150 rotate-12 group-hover:rotate-0 transition-all duration-1000">
                                {current.icon}
                            </div>
                            
                            <div className="relative z-10 space-y-10">
                                <div className="space-y-4">
                                    <div className="flex items-center space-x-3">
                                        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${current.color} text-white shadow-2xl`}>
                                            {current.icon}
                                        </div>
                                        <h2 className="text-4xl font-black uppercase tracking-tighter italic">{current.name}</h2>
                                    </div>
                                    <p className="text-white/40 text-lg font-medium max-w-xl italic leading-relaxed">
                                        Managing enterprise-scale ad deployments with neural network optimization and predictive yield modeling.
                                    </p>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    {current.features.map((feature, i) => (
                                        <div key={i} className="flex space-x-6 bg-white/[0.03] p-8 rounded-[2.5rem] border border-white/5 hover:border-white/20 transition-all cursor-pointer group/item">
                                            <div className="w-14 h-14 bg-white/5 rounded-[1.8rem] flex items-center justify-center text-white/20 group-hover/item:text-white group-hover/item:bg-white/10 transition-all shrink-0">
                                                {feature.icon}
                                            </div>
                                            <div className="space-y-2">
                                                <h4 className="text-xs font-black uppercase tracking-widest">{feature.title}</h4>
                                                <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest leading-relaxed italic">{feature.desc}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <div className="flex flex-wrap gap-4 pt-6">
                                    <button className="bg-white text-black px-12 py-5 rounded-[2rem] font-black text-xs uppercase tracking-widest hover:scale-105 transition-all">
                                        Launch Optimizer
                                    </button>
                                    <button className="bg-white/5 border border-white/10 text-white px-12 py-5 rounded-[2rem] font-black text-xs uppercase tracking-widest hover:bg-white/10 transition-all">
                                        System Logs
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Sidebar / Tools */}
                    <div className="lg:col-span-4 space-y-8">
                        <div className="bg-[#111] border border-white/10 rounded-[3.5rem] p-10 space-y-8">
                            <div className="flex items-center justify-between">
                                <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-white/40">AI Lab Tools</h3>
                                <Plus size={16} className="text-white/20 cursor-pointer hover:text-white" />
                            </div>
                            
                            <div className="space-y-4">
                                {[
                                    { name: 'AdSense Multi-Site Sync', status: 'Optimal', color: 'text-emerald-400' },
                                    { name: 'Meta Pixel V5 Neural', status: 'Syncing', color: 'text-blue-400' },
                                    { name: 'Keyword Discovery AI', status: 'Ready', color: 'text-amber-400' },
                                    { name: 'Fraud Detection Mesh', status: 'Secured', color: 'text-rose-400' }
                                ].map((tool, i) => (
                                    <div key={i} className="flex items-center justify-between p-6 rounded-[2rem] bg-white/[0.02] border border-white/[0.05] hover:bg-white/5 transition-all cursor-pointer group">
                                        <div className="space-y-1">
                                            <div className="text-[10px] font-black uppercase tracking-tight">{tool.name}</div>
                                            <div className={`text-[8px] font-black uppercase tracking-widest flex items-center ${tool.color}`}>
                                                <div className={`w-1 h-1 rounded-full mr-2 animate-pulse ${tool.color.replace('text-', 'bg-')}`} />
                                                {tool.status}
                                            </div>
                                        </div>
                                        <ArrowUpRight size={16} className="text-white/10 group-hover:text-white transition-all" />
                                    </div>
                                ))}
                            </div>

                            <div className="pt-4">
                                <div className="bg-gradient-to-br from-indigo-600 to-purple-700 p-8 rounded-[2.5rem] relative overflow-hidden group cursor-pointer">
                                    <div className="relative z-10 space-y-4">
                                        <h4 className="text-xl font-black italic tracking-tighter leading-tight uppercase">Upgrade to <br /> AdTech Pro</h4>
                                        <p className="text-[10px] font-bold text-white/60 uppercase tracking-widest leading-relaxed">Unlock advanced real-time bidding algorithms and custom model training.</p>
                                        <button className="w-full py-4 bg-white text-black rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] shadow-2xl shadow-indigo-900/50">Get Access</button>
                                    </div>
                                    <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-1000" />
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center justify-between px-6">
                            <div className="flex -space-x-4">
                                {[1, 2, 3, 4].map(i => (
                                    <div key={i} className="w-12 h-12 rounded-full border-4 border-black bg-white/10 flex items-center justify-center text-[10px] font-black text-white/40">
                                        U{i}
                                    </div>
                                ))}
                            </div>
                            <div className="text-right">
                                <div className="text-[10px] font-black uppercase tracking-widest">Active Analysts</div>
                                <div className="text-xs font-black text-emerald-400">1,240 Online</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdsLab;
