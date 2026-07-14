import React from 'react';
import { motion } from 'motion/react';
import { 
    ShieldAlert, Landmark, Scale, FileText, 
    AlertTriangle, Globe, Lock, 
    ArrowRight, Gavel, Ban, 
    Database
} from 'lucide-react';

const GovAILab: React.FC = () => {
    const regulatoryUpdates = [
        {
            id: '1',
            title: 'Executive Order: AI Release Ban',
            description: 'New federal mandate restricting the public release of frontier AI series citing national security concerns.',
            date: 'June 27, 2026',
            severity: 'Critical',
            category: 'National Security',
            icon: <Ban size={20} strokeWidth={2.5} />
        },
        {
            id: '2',
            title: 'Export Control Amendment',
            description: 'Updated guidelines for exporting high-compute AI clusters and pre-trained weights to restricted regions.',
            date: 'June 25, 2026',
            severity: 'High',
            category: 'Trade',
            icon: <Globe size={20} strokeWidth={2.5} />
        },
        {
            id: '3',
            title: 'Model Safety Benchmarking',
            description: 'NIST release of the mandatory evaluation suite for all models exceeding 10^26 FLOPs.',
            date: 'June 20, 2026',
            severity: 'Standard',
            category: 'Compliance',
            icon: <FileText size={20} strokeWidth={2.5} />
        }
    ];

    return (
        <div className="min-h-screen bg-slate-50 selection:bg-red-100 selection:text-red-900">
            <div className="max-w-7xl mx-auto p-6 md:p-12 space-y-16">
                {/* Header Section */}
                <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 border-b border-slate-200 pb-12">
                    <div className="space-y-4">
                        <div className="flex items-center space-x-3 text-red-600">
                            <Landmark size={20} strokeWidth={2.5} />
                            <span className="text-[10px] font-black uppercase tracking-[0.4em]">Federal Oversight Bureau</span>
                        </div>
                        <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-[0.8] text-slate-900 uppercase">
                            Gov <br />
                            <span className="text-red-600 italic">Policy.</span>
                        </h1>
                    </div>

                    <div className="flex flex-col space-y-4 text-right">
                        <div className="flex items-center justify-end space-x-2 text-[10px] font-black uppercase tracking-widest text-slate-400">
                            <ShieldAlert size={12} strokeWidth={2.5} />
                            <span>Regulatory Compliance Active</span>
                        </div>
                        <div className="bg-red-600 text-white px-8 py-4 rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl shadow-red-200">
                            View Restrictions
                        </div>
                    </div>
                </header>

                {/* News Alert Card */}
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-red-900 text-white rounded-[3.5rem] p-12 relative overflow-hidden group border border-red-800"
                >
                    <div className="relative z-10 space-y-8">
                        <div className="flex items-center space-x-3">
                            <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center border border-white/20">
                                <AlertTriangle size={24} strokeWidth={2.5} className="text-red-400 animate-pulse" />
                            </div>
                            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-red-400">Urgent Policy Update</span>
                        </div>
                        
                        <div className="space-y-4">
                            <h2 className="text-4xl md:text-6xl font-black tracking-tighter leading-none italic uppercase">
                                Trump Government Bans <br />
                                <span className="text-red-400">New AI Series Release</span>
                            </h2>
                            <p className="text-sm font-bold text-red-200/60 uppercase tracking-widest max-w-2xl leading-relaxed">
                                A comprehensive federal order has been issued effectively immediately, halting the public dissemination of proprietary frontier models classified as "Grade A Strategic Assets".
                            </p>
                        </div>

                        <div className="flex flex-wrap gap-4 pt-4">
                            <button className="bg-white text-red-900 px-8 py-4 rounded-xl font-black text-[10px] uppercase tracking-widest transition-transform hover:scale-105">
                                Read Full Order
                            </button>
                            <button className="bg-white/10 border border-white/20 text-white px-8 py-4 rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-white/20 transition-colors">
                                Legal Analysis
                            </button>
                        </div>
                    </div>
                    <div className="absolute -bottom-20 -right-20 w-96 h-96 bg-red-800 rounded-full blur-[100px] opacity-50 group-hover:scale-110 transition-transform duration-1000" />
                </motion.div>

                {/* Tracker Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    <section className="space-y-8">
                        <div className="flex items-center justify-between px-2">
                            <div className="flex items-center space-x-3">
                                <div className="w-2 h-8 bg-red-600 rounded-full" />
                                <h3 className="text-xs font-black uppercase tracking-[0.4em] text-slate-400">Legislative Feed</h3>
                            </div>
                            <button className="text-[10px] font-black uppercase tracking-widest text-red-600">Archive</button>
                        </div>

                        <div className="space-y-6">
                            {regulatoryUpdates.map((update) => (
                                <motion.div 
                                    key={update.id}
                                    whileHover={{ x: 10 }}
                                    className="bg-white border border-slate-200 rounded-[2.5rem] p-8 flex items-start space-x-6 hover:shadow-xl transition-all group"
                                >
                                    <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400 group-hover:bg-red-50 group-hover:text-red-600 transition-colors shrink-0">
                                        {update.icon}
                                    </div>
                                    <div className="space-y-3">
                                        <div className="flex items-center space-x-3">
                                            <span className="text-[9px] font-black uppercase tracking-widest text-slate-400">{update.date}</span>
                                            <div className="w-1 h-1 bg-slate-300 rounded-full" />
                                            <span className={`text-[9px] font-black uppercase tracking-widest ${
                                                update.severity === 'Critical' ? 'text-red-600' : 'text-amber-600'
                                            }`}>{update.severity}</span>
                                        </div>
                                        <h4 className="text-lg font-black text-slate-900 uppercase tracking-tighter italic">{update.title}</h4>
                                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-relaxed line-clamp-2">
                                            {update.description}
                                        </p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </section>

                    <section className="space-y-8">
                        <div className="flex items-center justify-between px-2">
                            <div className="flex items-center space-x-3">
                                <div className="w-2 h-8 bg-slate-900 rounded-full" />
                                <h3 className="text-xs font-black uppercase tracking-[0.4em] text-slate-400">Compliance Toolbox</h3>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-6">
                            {[
                                { title: 'Risk Auditor', icon: <Scale size={18} strokeWidth={2.5} />, color: 'bg-indigo-50 text-indigo-600' },
                                { title: 'Legal Counsel', icon: <Gavel size={18} strokeWidth={2.5} />, color: 'bg-emerald-50 text-emerald-600' },
                                { title: 'Access Vault', icon: <Lock size={18} strokeWidth={2.5} />, color: 'bg-slate-900 text-white' },
                                { title: 'Impact Report', icon: <Database size={18} strokeWidth={2.5} />, color: 'bg-red-50 text-red-600' }
                            ].map((tool, i) => (
                                <div key={i} className="bg-white border border-slate-200 rounded-[2rem] p-8 space-y-6 hover:shadow-lg transition-all cursor-pointer group">
                                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${tool.color} group-hover:scale-110 transition-transform`}>
                                        {tool.icon}
                                    </div>
                                    <div className="space-y-1">
                                        <div className="text-sm font-black text-slate-900 uppercase tracking-tighter italic">{tool.title}</div>
                                        <div className="text-[9px] font-bold text-slate-400 uppercase tracking-widest flex items-center space-x-1">
                                            <span>Initialize</span>
                                            <ArrowRight size={10} strokeWidth={2.5} />
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="bg-slate-900 text-white rounded-[2.5rem] p-10 space-y-6 relative overflow-hidden">
                            <div className="relative z-10 space-y-4">
                                <div className="flex items-center space-x-2 text-emerald-400">
                                    <div className="w-2 h-2 bg-emerald-400 rounded-full animate-ping" />
                                    <span className="text-[10px] font-black uppercase tracking-widest">Enforcement Monitor Active</span>
                                </div>
                                <h4 className="text-xl font-black uppercase tracking-tighter italic">Global Policy Drift</h4>
                                <div className="space-y-2">
                                    <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                                        <div className="w-3/4 h-full bg-red-600" />
                                    </div>
                                    <div className="flex justify-between text-[8px] font-black uppercase tracking-widest text-slate-500">
                                        <span>Restriction Level</span>
                                        <span className="text-white">75%</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
                </div>
            </div>
        </div>
    );
};

export default GovAILab;
