import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
    Users, Mail, Database, Zap, Search, 
    BarChart3, Send, Filter,
    CheckCircle2, Loader2,
    ChevronRight, Play,
    Cpu, Workflow,
    TrendingUp, Share2
} from 'lucide-react';

interface Lead {
    id: string;
    name: string;
    company: string;
    title: string;
    email: string;
    status: 'new' | 'enriched' | 'emailed' | 'responded';
    score: number;
}

const ParkerLeadGen: React.FC = () => {
    const [activeTab, setActiveTab] = useState<'leads' | 'automation' | 'outreach' | 'analytics'>('leads');
    const [isAutomating, setIsAutomating] = useState(false);
    const [logs, setLogs] = useState<string[]>([]);

    const addLog = (msg: string) => {
        setLogs(prev => [`[${new Date().toLocaleTimeString()}] ${msg}`, ...prev].slice(0, 5));
    };

    const leads: Lead[] = [
        { id: '1', name: 'John Doe', company: 'TechFlow AI', title: 'CEO', email: 'john@techflow.ai', status: 'responded', score: 98 },
        { id: '2', name: 'Sarah Smith', company: 'Nexus Systems', title: 'Head of Growth', email: 'sarah@nexus.io', status: 'emailed', score: 85 },
        { id: '3', name: 'Mike Johnson', company: 'CloudScale', title: 'Operations Lead', email: 'mike@cloudscale.com', status: 'enriched', score: 92 },
        { id: '4', name: 'Elena Rodriguez', company: 'DataMosaic', title: 'Founder', email: 'elena@datamosaic.ai', status: 'new', score: 78 }
    ];

    const runAutomation = () => {
        setIsAutomating(true);
        addLog("Initializing n8n trigger: New Lead Detected");
        setTimeout(() => addLog("Enriching data via Clay: LinkedIn Profile Scanned"), 1000);
        setTimeout(() => addLog("AI Personalization: Crafting unique hook via GPT-4o"), 2000);
        setTimeout(() => {
            addLog("Outreach Queued: Smartlead sequence updated");
            setIsAutomating(false);
        }, 3500);
    };

    return (
        <div className="flex-1 overflow-hidden bg-[#050608] flex flex-col font-sans">
            {/* Header */}
            <header className="p-6 border-b border-white/5 bg-[#08090c]/50 backdrop-blur-xl flex items-center justify-between">
                <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-500">
                        <Users size={24} />
                    </div>
                    <div>
                        <h1 className="text-xl font-black tracking-tight text-white uppercase italic">
                            PARKER<span className="text-indigo-500">.LEADGEN</span>
                        </h1>
                        <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-1">Autonomous Outreach Infrastructure</p>
                    </div>
                </div>

                <div className="flex items-center space-x-3">
                    <button className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-[10px] font-bold text-slate-400 uppercase tracking-widest hover:text-white transition-all flex items-center space-x-2">
                        <Database size={14} />
                        <span>Connected: Apollo & n8n</span>
                    </button>
                    <button 
                        onClick={runAutomation}
                        disabled={isAutomating}
                        className="px-4 py-2 rounded-xl bg-indigo-500 text-white text-[10px] font-black uppercase tracking-widest flex items-center space-x-2 shadow-lg shadow-indigo-500/20 hover:bg-indigo-400 disabled:opacity-50 transition-all"
                    >
                        {isAutomating ? <Loader2 size={14} className="animate-spin" /> : <Play size={14} />}
                        <span>Execute Workflow</span>
                    </button>
                </div>
            </header>

            <div className="flex-1 overflow-hidden flex">
                {/* Sidebar Navigation */}
                <aside className="w-64 border-r border-white/5 p-6 flex flex-col space-y-2">
                    {[
                        { id: 'leads', label: 'Lead Intelligence', icon: <Search size={18} /> },
                        { id: 'automation', label: 'n8n Workflows', icon: <Workflow size={18} /> },
                        { id: 'outreach', label: 'Outreach Core', icon: <Mail size={18} /> },
                        { id: 'analytics', label: 'Growth Metrics', icon: <BarChart3 size={18} /> }
                    ].map((item) => (
                        <button
                            key={item.id}
                            onClick={() => setActiveTab(item.id as 'leads' | 'automation' | 'outreach' | 'analytics')}
                            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-2xl transition-all ${
                                activeTab === item.id 
                                ? 'bg-indigo-500 text-white shadow-lg shadow-indigo-500/20' 
                                : 'text-slate-400 hover:bg-white/5 hover:text-slate-200'
                            }`}
                        >
                            {item.icon}
                            <span className="text-sm font-bold">{item.label}</span>
                        </button>
                    ))}

                    <div className="mt-auto pt-6 border-t border-white/5">
                        <div className="bg-slate-900/50 rounded-2xl p-4 border border-white/5">
                            <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-3">System Logs</h3>
                            <div className="space-y-2">
                                {logs.length === 0 && <p className="text-[10px] text-slate-700 italic text-center py-4">No active processes</p>}
                                {logs.map((log, i) => (
                                    <p key={i} className="text-[10px] font-mono text-indigo-400/80 leading-tight">
                                        {log}
                                    </p>
                                ))}
                            </div>
                        </div>
                    </div>
                </aside>

                {/* Main Content Area */}
                <main className="flex-1 overflow-y-auto no-scrollbar p-8 bg-[#050608]">
                    <div className="max-w-6xl mx-auto space-y-8">
                        {/* Stats Banner */}
                        <div className="grid grid-cols-4 gap-6">
                            {[
                                { label: 'Sent Outreach', value: '4,281', delta: '+12%', color: 'text-blue-400' },
                                { label: 'Reply Rate', value: '18.4%', delta: '+2.1%', color: 'text-emerald-400' },
                                { label: 'Booked Calls', value: '142', delta: '+8%', color: 'text-purple-400' },
                                { label: 'AI Efficiency', value: '94%', delta: '+5%', color: 'text-amber-400' }
                            ].map((stat, i) => (
                                <div key={i} className="bg-[#0f111e] border border-white/5 rounded-3xl p-6 relative overflow-hidden group">
                                    <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity">
                                        <TrendingUp size={40} className={stat.color} />
                                    </div>
                                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-1">{stat.label}</p>
                                    <h3 className="text-2xl font-black text-white">{stat.value}</h3>
                                    <span className="text-[10px] font-bold text-emerald-500 mt-2 block">{stat.delta} vs last month</span>
                                </div>
                            ))}
                        </div>

                        <AnimatePresence mode="wait">
                            {activeTab === 'leads' && (
                                <motion.section 
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    className="space-y-6"
                                >
                                    <div className="flex items-center justify-between">
                                        <h2 className="text-xl font-black text-white italic uppercase tracking-tight">Intelligence Feed</h2>
                                        <div className="flex items-center space-x-3">
                                            <div className="relative">
                                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={14} />
                                                <input 
                                                    type="text" 
                                                    placeholder="Search leads..." 
                                                    className="bg-white/5 border border-white/10 rounded-xl pl-9 pr-4 py-2 text-xs text-white focus:outline-none focus:border-indigo-500/50 w-64"
                                                />
                                            </div>
                                            <button className="p-2 rounded-xl bg-white/5 border border-white/10 text-slate-400 hover:text-white">
                                                <Filter size={18} />
                                            </button>
                                        </div>
                                    </div>

                                    <div className="bg-[#0f111e] border border-white/5 rounded-3xl overflow-hidden">
                                        <table className="w-full text-left">
                                            <thead>
                                                <tr className="border-b border-white/5 bg-white/[0.02]">
                                                    <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-slate-500">Contact</th>
                                                    <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-slate-500">Company / Title</th>
                                                    <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-slate-500">Status</th>
                                                    <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-slate-500 text-center">AI Score</th>
                                                    <th className="px-6 py-4"></th>
                                                </tr>
                                            </thead>
                                            <tbody className="divide-y divide-white/5">
                                                {leads.map((lead) => (
                                                    <tr key={lead.id} className="hover:bg-white/[0.02] transition-colors group">
                                                        <td className="px-6 py-4">
                                                            <div className="flex items-center space-x-3">
                                                                <div className="w-8 h-8 rounded-full bg-indigo-500/10 flex items-center justify-center text-indigo-400 text-xs font-bold uppercase">
                                                                    {lead.name.charAt(0)}
                                                                </div>
                                                                <div>
                                                                    <p className="text-sm font-bold text-white">{lead.name}</p>
                                                                    <p className="text-[10px] text-slate-500">{lead.email}</p>
                                                                </div>
                                                            </div>
                                                        </td>
                                                        <td className="px-6 py-4">
                                                            <p className="text-xs font-medium text-slate-300">{lead.company}</p>
                                                            <p className="text-[10px] text-slate-500">{lead.title}</p>
                                                        </td>
                                                        <td className="px-6 py-4">
                                                            <span className={`text-[10px] font-black uppercase tracking-widest px-2 py-1 rounded-lg ${
                                                                lead.status === 'responded' ? 'bg-emerald-500/10 text-emerald-500' :
                                                                lead.status === 'emailed' ? 'bg-blue-500/10 text-blue-500' :
                                                                lead.status === 'enriched' ? 'bg-amber-500/10 text-amber-500' :
                                                                'bg-slate-500/10 text-slate-500'
                                                            }`}>
                                                                {lead.status}
                                                            </span>
                                                        </td>
                                                        <td className="px-6 py-4">
                                                            <div className="flex items-center justify-center space-x-2">
                                                                <div className="flex-1 h-1.5 bg-white/5 rounded-full overflow-hidden max-w-[60px]">
                                                                    <div className="h-full bg-indigo-500" style={{ width: `${lead.score}%` }} />
                                                                </div>
                                                                <span className="text-xs font-bold text-white">{lead.score}%</span>
                                                            </div>
                                                        </td>
                                                        <td className="px-6 py-4 text-right">
                                                            <button className="text-slate-600 hover:text-white transition-colors">
                                                                <ChevronRight size={18} />
                                                            </button>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </motion.section>
                            )}

                            {activeTab === 'automation' && (
                                <motion.section 
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 1.05 }}
                                    className="h-[600px] bg-slate-900/30 border border-white/5 rounded-[3rem] p-12 relative overflow-hidden"
                                >
                                    <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]" />
                                    
                                    <div className="relative h-full flex items-center justify-center space-x-12">
                                        {[
                                            { id: 'trigger', label: 'Apollo Webhook', icon: <Zap size={20} />, color: 'bg-amber-500' },
                                            { id: 'logic', label: 'Clay Enrichment', icon: <Database size={20} />, color: 'bg-blue-500' },
                                            { id: 'ai', label: 'GPT-4o Personalizer', icon: <Cpu size={20} />, color: 'bg-purple-500' },
                                            { id: 'output', label: 'Smartlead Queue', icon: <Send size={20} />, color: 'bg-emerald-500' }
                                        ].map((node, i) => (
                                            <React.Fragment key={node.id}>
                                                <div className="flex flex-col items-center space-y-4">
                                                    <div className={`w-20 h-20 rounded-3xl ${node.color} flex items-center justify-center text-white shadow-2xl shadow-${node.color.split('-')[1]}-500/20 relative group cursor-pointer hover:scale-110 transition-transform`}>
                                                        {node.icon}
                                                        <div className="absolute -top-1 -right-1 w-4 h-4 bg-emerald-500 rounded-full border-2 border-slate-900" />
                                                    </div>
                                                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 text-center w-24 leading-tight">{node.label}</p>
                                                </div>
                                                {i < 3 && (
                                                    <div className="flex-1 h-px bg-gradient-to-r from-white/5 via-white/20 to-white/5 relative">
                                                        <motion.div 
                                                            animate={{ left: ['0%', '100%'] }}
                                                            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                                                            className="absolute -top-1 w-2 h-2 bg-indigo-500 rounded-full blur-[2px]"
                                                        />
                                                    </div>
                                                )}
                                            </React.Fragment>
                                        ))}
                                    </div>

                                    <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex space-x-4">
                                        <button className="px-6 py-3 rounded-2xl bg-white text-black text-[10px] font-black uppercase tracking-widest hover:bg-indigo-500 hover:text-white transition-all">
                                            Edit Workflow
                                        </button>
                                        <button className="px-6 py-3 rounded-2xl bg-white/5 border border-white/10 text-white text-[10px] font-black uppercase tracking-widest hover:bg-white/10 transition-all">
                                            Test Sequence
                                        </button>
                                    </div>
                                </motion.section>
                            )}

                            {activeTab === 'outreach' && (
                                <motion.section 
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    className="grid grid-cols-2 gap-8"
                                >
                                    <div className="space-y-6">
                                        <h3 className="text-sm font-black uppercase tracking-widest text-white italic">Active Sequence Core</h3>
                                        <div className="space-y-4">
                                            {[
                                                { step: 'Day 1', label: 'Initial Outreach', time: 'Immediate', variant: '3 A/B Tests' },
                                                { step: 'Day 3', label: 'Follow Up #1', time: 'After 48h', variant: 'Bump Message' },
                                                { step: 'Day 7', label: 'Case Study Share', time: 'After 96h', variant: 'PDF Attachment' },
                                                { step: 'Day 12', label: 'Final Breakup', time: 'Last Attempt', variant: 'Soft Exit' }
                                            ].map((step, i) => (
                                                <div key={i} className="bg-white/5 border border-white/5 rounded-3xl p-5 flex items-center justify-between group hover:border-indigo-500/30 transition-all cursor-pointer">
                                                    <div className="flex items-center space-x-4">
                                                        <div className="w-10 h-10 rounded-2xl bg-white/5 flex items-center justify-center text-slate-500 group-hover:text-indigo-400">
                                                            <Mail size={18} />
                                                        </div>
                                                        <div>
                                                            <p className="text-[10px] font-black text-indigo-500 uppercase tracking-widest">{step.step} • {step.time}</p>
                                                            <h4 className="text-sm font-bold text-white">{step.label}</h4>
                                                        </div>
                                                    </div>
                                                    <div className="text-right">
                                                        <p className="text-[10px] font-bold text-slate-500">{step.variant}</p>
                                                        <ChevronRight size={14} className="text-slate-700 ml-auto mt-1" />
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="space-y-6">
                                        <h3 className="text-sm font-black uppercase tracking-widest text-white italic">AI Personalization Preview</h3>
                                        <div className="bg-[#0f111e] border border-white/5 rounded-[2.5rem] p-8 space-y-6">
                                            <div className="flex items-center space-x-3 mb-4">
                                                <div className="w-8 h-8 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center">
                                                    <Cpu size={16} />
                                                </div>
                                                <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 italic">Personalizer Prompt v4.2</span>
                                            </div>
                                            <p className="text-xs text-slate-300 leading-relaxed italic">
                                                "Hey John, noticed your recent post about AI scaling at TechFlow. Your approach to autonomous infrastructure aligns perfectly with how we automated growth for SaaS founders last quarter. Loved your insight on..."
                                            </p>
                                            <div className="pt-6 border-t border-white/5 flex items-center justify-between">
                                                <div className="flex items-center space-x-2">
                                                    <CheckCircle2 size={14} className="text-emerald-500" />
                                                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">High Relevance Match</span>
                                                </div>
                                                <button className="text-indigo-500 text-[10px] font-black uppercase tracking-widest hover:text-white transition-colors">
                                                    Regenerate
                                                </button>
                                            </div>
                                        </div>

                                        <div className="bg-gradient-to-br from-indigo-600 to-purple-700 rounded-[2.5rem] p-8 text-white relative overflow-hidden group">
                                            <div className="absolute -right-4 -bottom-4 w-32 h-32 bg-white/10 rounded-full blur-2xl group-hover:scale-125 transition-transform duration-500" />
                                            <Share2 className="mb-4 opacity-80" size={24} />
                                            <h3 className="text-xl font-black italic uppercase tracking-tight mb-2">Campaign Ready?</h3>
                                            <p className="text-xs text-white/70 font-medium mb-6 leading-relaxed">System has verified 240 new leads with 98% email deliverability score.</p>
                                            <button className="w-full py-4 bg-white text-black rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-slate-200 transition-colors">
                                                Launch Infrastructure
                                            </button>
                                        </div>
                                    </div>
                                </motion.section>
                            )}
                        </AnimatePresence>
                    </div>
                </main>
            </div>
        </div>
    );
};

export default ParkerLeadGen;
