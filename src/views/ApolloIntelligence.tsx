import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
    Users, Target, Mail, Phone, 
    Search, Filter, Globe, BarChart3,
    CheckCircle2, Plus, ArrowUpRight,
    Building2, MapPin, Linkedin,
    Zap, Sparkles, ShieldCheck
} from 'lucide-react';

const ApolloIntelligence: React.FC = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [isEnriching, setIsEnriching] = useState(false);

    const leads = [
        { name: 'Sarah Chen', role: 'VP of Engineering', company: 'Nova Labs', location: 'San Francisco, CA', email: 's.chen@novalabs.io', phone: '+1 415-555-0123' },
        { name: 'Marcus Thorne', role: 'Chief Data Officer', company: 'Quantico', location: 'London, UK', email: 'm.thorne@quantico.ai', phone: '+44 20 7946 0124' },
        { name: 'Elena Rodriguez', role: 'Head of Growth', company: 'Zenith', location: 'Austin, TX', email: 'elena@zenith.com', phone: '+1 512-555-0199' },
    ];

    const stats = [
        { label: 'Total Prospects', value: '250M+', icon: <Users size={14} /> },
        { label: 'Verified Emails', value: '180M+', icon: <CheckCircle2 size={14} /> },
        { label: 'Companies', value: '60M+', icon: <Building2 size={14} /> },
        { label: 'Accuracy', value: '98.2%', icon: <Target size={14} /> },
    ];

    const handleEnrich = () => {
        setIsEnriching(true);
        setTimeout(() => setIsEnriching(false), 2000);
    };

    return (
        <div className="space-y-8 pb-20">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div className="space-y-2">
                    <div className="flex items-center space-x-3">
                        <div className="w-14 h-14 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-3xl flex items-center justify-center shadow-2xl shadow-blue-200 border-t border-blue-400">
                            <Target size={30} className="text-white" />
                        </div>
                        <div className="flex flex-col">
                            <h1 className="text-3xl font-black uppercase tracking-tighter text-slate-900 leading-none">APOLLO INTEL</h1>
                            <span className="text-[10px] font-black text-blue-600 uppercase tracking-[0.3em] mt-1 ml-1">Sales Intelligence & Enrichment</span>
                        </div>
                    </div>
                    <p className="text-slate-500 font-medium max-w-xl text-sm">
                        Enterprise-grade B2B lead generation engine. Access 250M+ contacts, enrich CRM data, and automate neural outreach sequences.
                    </p>
                </div>
                
                <div className="flex items-center space-x-4">
                    <button className="px-6 py-4 bg-white border border-slate-100 text-slate-900 rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-sm hover:shadow-xl transition-all">
                        Sync CRM
                    </button>
                    <button className="px-6 py-4 bg-slate-900 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-xl shadow-slate-100 hover:scale-105 transition-all">
                        Export List
                    </button>
                </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, i) => (
                    <div key={i} className="bg-white p-6 rounded-[2.5rem] border border-slate-50 shadow-sm flex items-center space-x-4 group hover:shadow-xl transition-all cursor-default">
                        <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400 group-hover:text-blue-600 group-hover:bg-blue-50 transition-colors">
                            {stat.icon}
                        </div>
                        <div className="flex flex-col">
                            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{stat.label}</span>
                            <span className="text-xl font-black text-slate-900">{stat.value}</span>
                        </div>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Search & Results */}
                <div className="lg:col-span-8 space-y-6">
                    <div className="bg-white rounded-[3.5rem] border border-slate-100 shadow-2xl overflow-hidden flex flex-col min-h-[600px]">
                        <div className="p-8 border-b border-slate-50 flex items-center justify-between bg-slate-50/30">
                            <div className="flex-1 max-w-xl relative group">
                                <div className="absolute inset-0 bg-blue-500 blur-xl opacity-0 group-focus-within:opacity-10 transition-opacity" />
                                <div className="relative bg-white border border-slate-200 rounded-2xl flex items-center px-4 shadow-sm focus-within:ring-2 focus-within:ring-blue-500/20 transition-all">
                                    <Search size={18} className="text-slate-300" />
                                    <input 
                                        type="text" 
                                        placeholder="Search by name, company, or job title..."
                                        className="w-full bg-transparent border-none focus:ring-0 px-4 py-3 text-sm font-bold text-slate-900 placeholder:text-slate-300"
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                    />
                                    <Filter size={18} className="text-slate-300 cursor-pointer hover:text-slate-600" />
                                </div>
                            </div>
                            <div className="flex items-center space-x-2 ml-4">
                                <button className="p-3 text-slate-400 hover:text-slate-900 transition-colors"><Globe size={20} /></button>
                                <button className="p-3 text-slate-400 hover:text-slate-900 transition-colors"><BarChart3 size={20} /></button>
                            </div>
                        </div>

                        <div className="flex-1 p-8 overflow-y-auto no-scrollbar">
                            <div className="space-y-4">
                                {leads.map((lead, i) => (
                                    <motion.div 
                                        key={i}
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: i * 0.1 }}
                                        className="group bg-white p-6 rounded-3xl border border-slate-100 hover:border-blue-200 hover:shadow-xl transition-all cursor-pointer flex items-center justify-between"
                                    >
                                        <div className="flex items-center space-x-6">
                                            <div className="w-14 h-14 bg-slate-100 rounded-2xl flex items-center justify-center font-black text-slate-400 text-lg group-hover:bg-blue-600 group-hover:text-white transition-all">
                                                {lead.name.split(' ').map(n => n[0]).join('')}
                                            </div>
                                            <div className="space-y-1">
                                                <div className="flex items-center space-x-2">
                                                    <h4 className="font-black text-slate-900 text-base">{lead.name}</h4>
                                                    <a href="#" className="text-blue-500 hover:text-blue-700"><Linkedin size={14} /></a>
                                                </div>
                                                <p className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">{lead.role} @ <span className="text-blue-600">{lead.company}</span></p>
                                                <div className="flex items-center space-x-4 text-[10px] text-slate-400 font-medium">
                                                    <span className="flex items-center space-x-1"><MapPin size={10} /> <span>{lead.location}</span></span>
                                                    <span className="flex items-center space-x-1"><Mail size={10} /> <span>{lead.email}</span></span>
                                                    <span className="flex items-center space-x-1"><Phone size={10} /> <span>{lead.phone}</span></span>
                                                </div>
                                            </div>
                                        </div>
                                        <button className="w-12 h-12 bg-slate-50 text-slate-400 rounded-2xl flex items-center justify-center opacity-0 group-hover:opacity-100 hover:bg-blue-600 hover:text-white transition-all shadow-lg">
                                            <Plus size={20} />
                                        </button>
                                    </motion.div>
                                ))}
                            </div>
                        </div>

                        <div className="p-8 bg-slate-50/50 border-t border-slate-100">
                            <div className="flex items-center justify-between">
                                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Showing 3 of 250,442,129 prospects</span>
                                <div className="flex space-x-2">
                                    <button className="px-4 py-2 bg-white border border-slate-200 rounded-xl text-[10px] font-black uppercase tracking-widest">Previous</button>
                                    <button className="px-4 py-2 bg-white border border-slate-200 rounded-xl text-[10px] font-black uppercase tracking-widest">Next</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Sidebar Intelligence */}
                <div className="lg:col-span-4 space-y-8">
                    {/* Enrichment Hub */}
                    <div className="bg-slate-900 rounded-[3.5rem] p-10 text-white space-y-8 shadow-2xl relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 blur-3xl -mr-32 -mt-32 group-hover:opacity-20 transition-opacity" />
                        
                        <div className="flex items-center justify-between relative">
                            <div className="flex flex-col">
                                <span className="text-[10px] font-black text-blue-400 uppercase tracking-widest">Intelligence</span>
                                <h3 className="text-xl font-black uppercase tracking-tighter">DATA ENRICHMENT</h3>
                            </div>
                            <Sparkles size={24} className="text-blue-400 animate-pulse" />
                        </div>

                        <div className="space-y-4 relative">
                            <div className="bg-white/5 border border-white/10 rounded-3xl p-6 space-y-4">
                                <p className="text-xs font-medium text-slate-300 leading-relaxed">
                                    Paste a list of domains or emails to instantly enrich with 65+ data points including revenue, tech stack, and intent signals.
                                </p>
                                <textarea 
                                    placeholder="novalabs.io, zenith.com..."
                                    className="w-full h-32 bg-white/5 border border-white/10 rounded-2xl p-4 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all resize-none"
                                />
                                <button 
                                    onClick={handleEnrich}
                                    disabled={isEnriching}
                                    className="w-full py-4 bg-blue-600 hover:bg-blue-500 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all shadow-xl shadow-blue-900/50 flex items-center justify-center space-x-2"
                                >
                                    {isEnriching ? (
                                        <>
                                            <RefreshCcw className="animate-spin" size={14} />
                                            <span>Processing...</span>
                                        </>
                                    ) : (
                                        <>
                                            <Zap size={14} />
                                            <span>Start Enrichment</span>
                                        </>
                                    )}
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Intent Signals */}
                    <div className="bg-white rounded-[3.5rem] p-10 border border-slate-100 shadow-xl space-y-8">
                        <div className="flex items-center justify-between">
                            <div className="flex flex-col">
                                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Global Signals</span>
                                <h3 className="text-lg font-black uppercase tracking-tighter text-slate-900">BUYING INTENT</h3>
                            </div>
                            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                        </div>

                        <div className="space-y-4">
                            {[
                                { company: 'Nova Labs', topic: 'Cloud Security', intensity: 'High', trend: 'up' },
                                { company: 'Quantico', topic: 'LLM Ops', intensity: 'High', trend: 'up' },
                                { company: 'Zenith', topic: 'MarTech', intensity: 'Medium', trend: 'flat' }
                            ].map((signal, i) => (
                                <div key={i} className="p-4 bg-slate-50 rounded-2xl border border-transparent hover:border-slate-100 transition-all">
                                    <div className="flex items-center justify-between mb-2">
                                        <span className="text-xs font-black text-slate-900 uppercase tracking-widest">{signal.company}</span>
                                        <ArrowUpRight size={14} className="text-emerald-500" />
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{signal.topic}</span>
                                        <span className="text-[10px] font-black text-emerald-600 uppercase">{signal.intensity}</span>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <button className="w-full py-4 bg-blue-50 hover:bg-blue-100 text-blue-600 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center justify-center space-x-2 border border-blue-100 shadow-inner">
                            <BarChart3 size={14} />
                            <span>View All Signals</span>
                        </button>
                    </div>

                    {/* Trust & Compliance */}
                    <div className="p-8 bg-slate-50 rounded-[3rem] border border-slate-100 flex items-center space-x-4">
                        <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-blue-600 shadow-sm">
                            <ShieldCheck size={24} />
                        </div>
                        <div className="flex flex-col">
                            <span className="text-[10px] font-black text-slate-900 uppercase tracking-widest">GDPR & CCPA</span>
                            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Fully Compliant Database</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const RefreshCcw: React.FC<{ className?: string, size?: number }> = ({ className, size = 16 }) => (
    <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: "linear" }}>
        <Zap size={size} className={className} />
    </motion.div>
);

export default ApolloIntelligence;
