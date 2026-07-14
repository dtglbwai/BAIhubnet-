import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
    Users, Target, Sparkles, BarChart3, 
    Workflow, Zap, Globe, 
    Briefcase, Plus, Search,
    TrendingUp, DollarSign, Clock, Layout,
    ChevronRight,
    Youtube, Twitter, Linkedin,
    Bot, Database
} from 'lucide-react';

interface Client {
    id: string;
    name: string;
    status: 'onboarding' | 'active' | 'completed';
    revenue: number;
    tasks: number;
}

interface LeadScraper {
    platform: string;
    status: 'scraping' | 'idle' | 'filtering';
    progress: number;
    found: number;
    icon: React.ReactNode;
}

interface ContentDraft {
    id: string;
    platform: 'YouTube' | 'Twitter' | 'TikTok';
    title: string;
    status: 'drafting' | 'review' | 'scheduled';
    scheduledAt: string;
}

const MahanAgentHub: React.FC = () => {
    const [clients] = useState<Client[]>([
        { id: 'c1', name: 'TechGlobal Inc', status: 'active', revenue: 4500, tasks: 12 },
        { id: 'c2', name: 'Aether Logistics', status: 'onboarding', revenue: 2800, tasks: 5 },
        { id: 'c3', name: 'Zenith Real Estate', status: 'active', revenue: 5200, tasks: 18 }
    ]);

    const [scrapers] = useState<LeadScraper[]>([
        { platform: 'LinkedIn', status: 'scraping', progress: 65, found: 142, icon: <Linkedin size={14} /> },
        { platform: 'Twitter/X', status: 'idle', progress: 100, found: 89, icon: <Twitter size={14} /> },
        { platform: 'Google Maps', status: 'filtering', progress: 42, found: 216, icon: <Globe size={14} /> }
    ]);

    const [content] = useState<ContentDraft[]>([
        { id: 'd1', platform: 'YouTube', title: 'The Future of AI Agents in 2025', status: 'scheduled', scheduledAt: 'Tomorrow, 10:00 AM' },
        { id: 'd2', platform: 'Twitter', title: 'Why your agency needs an AI employee...', status: 'review', scheduledAt: 'Today, 4:00 PM' },
        { id: 'd3', platform: 'YouTube', title: 'CrewAI vs AutoGPT: Deep Dive', status: 'drafting', scheduledAt: 'Friday, 11:00 AM' }
    ]);

    const [stats] = useState({
        monthlyRevenue: 12500,
        tokenCost: 450,
        roi: '27.7x',
        activeAgents: 8
    });

    const [activeAgents] = useState([
        { name: 'ResearchBot', role: 'Data Mining', status: 'Active', load: 78 },
        { name: 'ContentGPT', role: 'Copywriting', status: 'Standby', load: 12 },
        { name: 'LeadGen-X', role: 'Outreach', status: 'Active', load: 94 }
    ]);

    return (
        <div className="flex-1 overflow-hidden bg-[#0A0B10] flex flex-col font-sans p-6 space-y-6 relative">
            {/* Background Effects */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-600/5 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-amber-600/5 rounded-full blur-[120px] pointer-events-none" />

            {/* Header Dashboard Stats */}
            <header className="grid grid-cols-4 gap-6">
                {[
                    { label: 'Monthly Recurring Revenue', value: `$${stats.monthlyRevenue.toLocaleString()}`, sub: '+12% from last month', icon: <TrendingUp className="text-emerald-500" /> },
                    { label: 'Token Consumption Cost', value: `$${stats.tokenCost}`, sub: 'Optimization: Active', icon: <Zap className="text-amber-500" /> },
                    { label: 'AI Agency ROI', value: stats.roi, sub: 'Efficiency: 94.2%', icon: <BarChart3 className="text-indigo-500" /> },
                    { label: 'Deployed AI Workforce', value: stats.activeAgents, sub: 'Nodes Online', icon: <Bot className="text-blue-500" /> }
                ].map((stat, i) => (
                    <motion.div 
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-md"
                    >
                        <div className="flex items-center justify-between mb-4">
                            <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center">
                                {stat.icon}
                            </div>
                            <span className="text-[10px] font-black text-white/30 uppercase tracking-widest">Live Sync</span>
                        </div>
                        <h3 className="text-2xl font-black text-white tracking-tighter mb-1">{stat.value}</h3>
                        <p className="text-[10px] font-bold text-white/50 uppercase tracking-widest">{stat.label}</p>
                        <div className="mt-4 pt-4 border-t border-white/5">
                            <p className="text-[9px] font-bold text-white/40 italic">{stat.sub}</p>
                        </div>
                    </motion.div>
                ))}
            </header>

            <div className="flex-1 flex gap-6 overflow-hidden">
                {/* Left Column: CRM & Leads */}
                <div className="w-1/3 flex flex-col space-y-6 overflow-y-auto no-scrollbar">
                    {/* Agency CRM */}
                    <section className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-md">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-xs font-black text-white uppercase tracking-widest flex items-center space-x-2">
                                <Briefcase size={14} className="text-amber-500" />
                                <span>Agency Client CRM</span>
                            </h2>
                            <button className="p-2 bg-white/5 rounded-lg text-white/50 hover:text-white transition-colors">
                                <Plus size={14} />
                            </button>
                        </div>
                        <div className="space-y-3">
                            {clients.map(client => (
                                <div key={client.id} className="p-4 bg-white/[0.03] border border-white/5 rounded-2xl group hover:border-amber-500/30 transition-all cursor-pointer">
                                    <div className="flex items-center justify-between mb-3">
                                        <h4 className="text-sm font-bold text-white group-hover:text-amber-500 transition-colors">{client.name}</h4>
                                        <span className={`px-2 py-0.5 rounded-full text-[8px] font-black uppercase tracking-widest ${
                                            client.status === 'active' ? 'bg-emerald-500/20 text-emerald-500' : 'bg-amber-500/20 text-amber-500'
                                        }`}>
                                            {client.status}
                                        </span>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center space-x-4">
                                            <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest flex items-center">
                                                <DollarSign size={10} className="mr-1" />
                                                {client.revenue}/mo
                                            </span>
                                            <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest flex items-center">
                                                <Layout size={10} className="mr-1" />
                                                {client.tasks} Open
                                            </span>
                                        </div>
                                        <ChevronRight size={14} className="text-white/20 group-hover:translate-x-1 transition-transform" />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Lead Scraper Control */}
                    <section className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-md">
                        <h2 className="text-xs font-black text-white uppercase tracking-widest mb-6 flex items-center space-x-2">
                            <Target size={14} className="text-rose-500" />
                            <span>Lead Scraper Engines</span>
                        </h2>
                        <div className="space-y-4">
                            {scrapers.map((scraper, i) => (
                                <div key={i} className="space-y-2">
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center space-x-3">
                                            <div className="text-white/40">{scraper.icon}</div>
                                            <span className="text-[10px] font-black text-white uppercase tracking-tight">{scraper.platform}</span>
                                        </div>
                                        <span className="text-[9px] font-black text-white/60">{scraper.found} Leads Found</span>
                                    </div>
                                    <div className="relative h-1.5 bg-white/5 rounded-full overflow-hidden">
                                        <motion.div 
                                            initial={{ width: 0 }}
                                            animate={{ width: `${scraper.progress}%` }}
                                            className={`h-full rounded-full ${
                                                scraper.status === 'scraping' ? 'bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]' : 
                                                scraper.status === 'filtering' ? 'bg-indigo-500' : 'bg-white/20'
                                            }`}
                                        />
                                    </div>
                                    <div className="flex items-center justify-between text-[8px] font-black uppercase tracking-widest text-white/30 italic">
                                        <span>Status: {scraper.status}</span>
                                        <span>{scraper.progress}%</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>

                {/* Center Column: Automation & Workforce */}
                <div className="flex-1 flex flex-col space-y-6 overflow-hidden">
                    {/* Content Strategy Hub */}
                    <section className="flex-1 bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-md overflow-y-auto no-scrollbar relative flex flex-col shadow-2xl shadow-black/50">
                        <div className="flex items-center justify-between mb-10">
                            <div>
                                <h2 className="text-xl font-black text-white italic uppercase tracking-tighter">Content <span className="text-amber-500">Orchestrator</span></h2>
                                <p className="text-[10px] font-bold text-white/30 uppercase tracking-widest mt-1">Multi-Platform Content Engine v4.2</p>
                            </div>
                            <div className="flex space-x-2">
                                <button className="px-4 py-2 bg-white text-black text-[10px] font-black uppercase tracking-widest rounded-xl hover:scale-105 transition-transform">Generate Scripts</button>
                                <button className="px-4 py-2 bg-white/5 border border-white/10 text-white text-[10px] font-black uppercase tracking-widest rounded-xl hover:bg-white/10 transition-all">Preview All</button>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 gap-4">
                            {content.map(draft => (
                                <div key={draft.id} className="p-6 bg-white/[0.02] border border-white/5 rounded-3xl group hover:border-indigo-500/30 transition-all relative overflow-hidden">
                                    <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                                        {draft.platform === 'YouTube' && <Youtube size={60} />}
                                        {draft.platform === 'Twitter' && <Twitter size={60} />}
                                    </div>
                                    <div className="flex items-center justify-between mb-4">
                                        <div className="flex items-center space-x-3">
                                            {draft.platform === 'YouTube' && <div className="w-8 h-8 rounded-lg bg-rose-500/20 text-rose-500 flex items-center justify-center"><Youtube size={16} /></div>}
                                            {draft.platform === 'Twitter' && <div className="w-8 h-8 rounded-lg bg-blue-500/20 text-blue-500 flex items-center justify-center"><Twitter size={16} /></div>}
                                            <span className={`px-2 py-0.5 rounded-full text-[8px] font-black uppercase tracking-widest ${
                                                draft.status === 'scheduled' ? 'bg-emerald-500/20 text-emerald-500' : 
                                                draft.status === 'review' ? 'bg-amber-500/20 text-amber-500' : 'bg-white/10 text-white/40'
                                            }`}>
                                                {draft.status}
                                            </span>
                                        </div>
                                        <span className="text-[10px] font-bold text-white/40 flex items-center">
                                            <Clock size={12} className="mr-1.5" />
                                            {draft.scheduledAt}
                                        </span>
                                    </div>
                                    <h3 className="text-lg font-black text-white group-hover:text-indigo-400 transition-colors mb-4">{draft.title}</h3>
                                    <div className="flex space-x-3">
                                        <button className="text-[10px] font-black text-indigo-400 uppercase tracking-widest hover:text-white transition-colors">Edit Draft</button>
                                        <button className="text-[10px] font-black text-white/40 uppercase tracking-widest hover:text-white transition-colors">Clone AI Logic</button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* AI Workforce Matrix */}
                    <footer className="h-48 bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-md flex space-x-8">
                        <div className="flex-1 space-y-4">
                            <h3 className="text-[10px] font-black text-white/50 uppercase tracking-widest flex items-center space-x-2">
                                <Users size={12} />
                                <span>Deployed AI Staff</span>
                            </h3>
                            <div className="space-y-3">
                                {activeAgents.map((agent, i) => (
                                    <div key={i} className="flex items-center justify-between">
                                        <div className="flex items-center space-x-3">
                                            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
                                            <div className="flex flex-col">
                                                <span className="text-[11px] font-black text-white tracking-tight">{agent.name}</span>
                                                <span className="text-[8px] font-bold text-white/30 uppercase tracking-widest">{agent.role}</span>
                                            </div>
                                        </div>
                                        <div className="w-24 h-1 bg-white/5 rounded-full overflow-hidden">
                                            <motion.div 
                                                initial={{ width: 0 }}
                                                animate={{ width: `${agent.load}%` }}
                                                className="h-full bg-indigo-500"
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="w-px bg-white/10" />
                        <div className="w-1/3 space-y-4">
                            <h3 className="text-[10px] font-black text-white/50 uppercase tracking-widest flex items-center space-x-2">
                                <Workflow size={12} />
                                <span>Automation Nodes</span>
                            </h3>
                            <div className="grid grid-cols-2 gap-2">
                                {[
                                    { name: 'n8n Cloud', icon: <Zap size={10} />, status: 'Connected' },
                                    { name: 'Make.com', icon: <Workflow size={10} />, status: 'Active' },
                                    { name: 'Instantly', icon: <Plus size={10} />, status: 'Syncing' },
                                    { name: 'Vapi.ai', icon: <Mic size={10} />, status: 'Live' }
                                ].map((node, i) => (
                                    <div key={i} className="p-2 bg-white/5 rounded-xl border border-white/5 flex items-center space-x-2">
                                        <div className="text-white/40">{node.icon}</div>
                                        <span className="text-[9px] font-bold text-white/70 truncate">{node.name}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </footer>
                </div>

                {/* Right Column: Terminal & Blueprint */}
                <div className="w-80 flex flex-col space-y-6">
                    {/* Live Blueprint Feed */}
                    <section className="bg-black/40 border border-white/10 rounded-3xl p-6 flex-1 flex flex-col relative overflow-hidden group">
                        <div className="absolute inset-0 bg-indigo-600/[0.02] group-hover:bg-indigo-600/[0.05] transition-colors pointer-events-none" />
                        <h3 className="text-[10px] font-black text-white uppercase tracking-widest mb-6 flex items-center justify-between">
                            <span className="flex items-center space-x-2">
                                <Layout size={12} className="text-indigo-400" />
                                <span>Blueprint Logic Stream</span>
                            </span>
                            <div className="flex space-x-1">
                                <div className="w-1 h-1 rounded-full bg-emerald-500 animate-pulse" />
                            </div>
                        </h3>
                        <div className="flex-1 overflow-y-auto no-scrollbar space-y-3 font-mono text-[9px]">
                            {[
                                { time: '14:22:01', msg: 'System.Orchestrate(ResearchBot, "Market Intelligence")', color: 'text-indigo-400' },
                                { time: '14:22:05', msg: 'LeadGen-X uplink: Found 22 prospects on LinkedIn', color: 'text-emerald-400' },
                                { time: '14:22:12', msg: 'ContentGPT.Trigger(Twitter_Thread_Gen)', color: 'text-amber-400' },
                                { time: '14:22:18', msg: 'n8n.webhook.receive: Incoming Client Inquiry', color: 'text-blue-400' },
                                { time: '14:22:25', msg: 'Vapi.Engine: Outbound Call Initialized...', color: 'text-rose-400' },
                                { time: '14:22:30', msg: 'Mesh.Sync: All local nodes at 98.2% stability', color: 'text-white/40' }
                            ].map((log, i) => (
                                <div key={i} className="flex space-x-2 border-l border-white/5 pl-3 py-1">
                                    <span className="text-white/20">{log.time}</span>
                                    <span className={`${log.color} font-bold`}>{log.msg}</span>
                                </div>
                            ))}
                        </div>
                        <div className="mt-6 pt-4 border-t border-white/5">
                            <button className="w-full py-3 bg-white/5 border border-white/10 rounded-xl text-[10px] font-black text-white uppercase tracking-widest hover:bg-white hover:text-black transition-all">
                                Open Logic Designer
                            </button>
                        </div>
                    </section>

                    {/* AI Agent Toolbox */}
                    <section className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-md">
                        <h3 className="text-[10px] font-black text-white uppercase tracking-widest mb-6 italic">Strategic Resources</h3>
                        <div className="space-y-3">
                            {[
                                { name: 'Prompt Library', icon: <Search size={14} />, desc: '142 Tested Templates' },
                                { name: 'Client Portal', icon: <Users size={14} />, desc: 'Self-Service Hub' },
                                { name: 'Workflow Store', icon: <Database size={14} />, desc: 'Premade JSON Blueprints' }
                            ].map((res, i) => (
                                <button key={i} className="w-full p-4 bg-white/[0.03] border border-white/5 rounded-2xl flex items-center space-x-4 hover:bg-white/10 hover:border-white/20 transition-all text-left">
                                    <div className="text-indigo-400">{res.icon}</div>
                                    <div>
                                        <p className="text-[11px] font-black text-white uppercase tracking-tight">{res.name}</p>
                                        <p className="text-[9px] font-bold text-white/30">{res.desc}</p>
                                    </div>
                                </button>
                            ))}
                        </div>
                    </section>

                    {/* Brand Footer */}
                    <div className="flex items-center space-x-4 p-4">
                        <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-black shadow-xl shadow-white/5">
                            <Sparkles size={24} fill="currentColor" />
                        </div>
                        <div>
                            <p className="text-[10px] font-black text-white/30 uppercase tracking-widest">Powered by</p>
                            <p className="text-xs font-black text-white italic uppercase tracking-tighter">Mahan Jafri <span className="text-amber-500">Blueprint</span></p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const Mic: React.FC<{ size?: number; className?: string }> = ({ size = 20, className = "" }) => (
    <svg 
        width={size} 
        height={size} 
        viewBox="0 0 24 24" 
        fill="none" 
        stroke="currentColor" 
        strokeWidth="2" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
        className={className}
    >
        <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
        <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
        <line x1="12" x2="12" y1="19" y2="22" />
    </svg>
);

export default MahanAgentHub;
