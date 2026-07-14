import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
    ShieldCheck, Scale, FileText, Globe, 
    CheckCircle2,
    BarChart3, ExternalLink, Gavel,
    Fingerprint, BookOpen, Search
} from 'lucide-react';

const ComplianceCenter: React.FC = () => {
    const [selectedStandard, setSelectedStandard] = useState('ISO42001');

    const standards = [
        { id: 'ISO42001', name: 'ISO/IEC 42001', full: 'AI Management System', status: 'Compliant', score: 98, color: 'from-blue-400 to-blue-600' },
        { id: 'NIST', name: 'NIST AI RMF', full: 'Risk Management Framework', status: 'Compliant', score: 94, color: 'from-indigo-400 to-indigo-600' },
        { id: 'EU_ACT', name: 'EU AI Act', full: 'Regulatory Compliance', status: 'Active Monitoring', score: 89, color: 'from-emerald-400 to-emerald-600' },
        { id: 'GDPR', name: 'GDPR/CCPA', full: 'Data Privacy Standards', status: 'Secured', score: 100, color: 'from-rose-400 to-rose-600' },
    ];

    const audits = [
        { title: 'Bias Detection', value: '0.02%', trend: '-4%', status: 'Minimal' },
        { title: 'Explainability', value: 'High', trend: '+12%', status: 'Optimal' },
        { title: 'Data Lineage', value: 'Verified', trend: 'Stable', status: 'Secure' },
        { title: 'Safety Filter', value: 'Active', trend: '100%', status: 'Shielded' },
    ];

    return (
        <div className="space-y-8 pb-20">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div className="space-y-2">
                    <div className="flex items-center space-x-3">
                        <div className="relative group">
                            <div className="absolute inset-0 bg-emerald-500 blur-lg opacity-20 group-hover:opacity-40 transition-opacity" />
                            <div className="relative w-12 h-12 bg-gradient-to-br from-emerald-400 via-emerald-500 to-emerald-600 rounded-2xl flex items-center justify-center shadow-[0_8px_16px_rgba(16,185,129,0.4),inset_0_2px_4px_rgba(255,255,255,0.4),inset_0_-2px_4px_rgba(0,0,0,0.2)] border-t border-emerald-300">
                                <ShieldCheck size={28} className="text-white drop-shadow-[0_2px_2px_rgba(0,0,0,0.3)]" />
                            </div>
                        </div>
                        <h1 className="text-4xl font-black uppercase tracking-tighter text-slate-900">STANDARDS & ETHICS</h1>
                    </div>
                    <p className="text-slate-500 font-medium max-w-xl">
                        Global AI governance command. Monitor adherence to international regulatory frameworks, ethical benchmarks, and security standards in real-time.
                    </p>
                </div>
                
                <div className="flex items-center space-x-2">
                    <button className="px-6 py-2.5 bg-slate-900 text-white rounded-2xl text-xs font-black uppercase tracking-widest shadow-xl shadow-slate-200 hover:scale-105 transition-all flex items-center space-x-2">
                        <FileText size={14} />
                        <span>Export Audit</span>
                    </button>
                </div>
            </div>

            {/* Standards Overview */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {standards.map((s) => (
                    <motion.div 
                        key={s.id}
                        whileHover={{ y: -5 }}
                        onClick={() => setSelectedStandard(s.id)}
                        className={`p-6 rounded-[2.5rem] border transition-all cursor-pointer relative overflow-hidden group ${
                            selectedStandard === s.id 
                            ? 'bg-white border-blue-200 shadow-2xl shadow-blue-100 ring-1 ring-blue-500/10' 
                            : 'bg-slate-50/50 border-slate-100 hover:bg-white hover:border-slate-200 shadow-sm'
                        }`}
                    >
                        <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${s.color} opacity-5 blur-3xl -mr-16 -mt-16`} />
                        
                        <div className="flex justify-between items-start mb-4">
                            <div className={`w-10 h-10 bg-gradient-to-br ${s.color} rounded-xl flex items-center justify-center shadow-lg border-t border-white/30`}>
                                <Globe size={18} className="text-white" />
                            </div>
                            <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{s.status}</div>
                        </div>
                        
                        <h3 className="text-sm font-black text-slate-900 uppercase tracking-tighter">{s.name}</h3>
                        <p className="text-[10px] text-slate-500 font-bold mb-6">{s.full}</p>
                        
                        <div className="space-y-2">
                            <div className="flex justify-between text-[10px] font-black uppercase tracking-widest">
                                <span className="text-slate-400">Alignment</span>
                                <span className="text-slate-900">{s.score}%</span>
                            </div>
                            <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                                <motion.div 
                                    initial={{ width: 0 }}
                                    animate={{ width: `${s.score}%` }}
                                    className={`h-full bg-gradient-to-r ${s.color}`}
                                />
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Real-time Audit Stream */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-200/50 overflow-hidden">
                        <div className="p-6 border-b border-slate-50 flex items-center justify-between bg-slate-50/50">
                            <div className="flex items-center space-x-3">
                                <BarChart3 size={18} className="text-slate-900" />
                                <span className="text-xs font-black uppercase tracking-widest text-slate-900">Ethical Performance Metrics</span>
                            </div>
                            <div className="flex items-center space-x-2">
                                <div className="px-2 py-1 bg-emerald-50 text-emerald-600 rounded-lg text-[8px] font-black uppercase tracking-widest">Live Monitoring</div>
                            </div>
                        </div>
                        
                        <div className="p-8 grid grid-cols-2 md:grid-cols-4 gap-8">
                            {audits.map((audit, i) => (
                                <div key={i} className="space-y-2">
                                    <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{audit.title}</h4>
                                    <p className="text-xl font-black text-slate-900">{audit.value}</p>
                                    <div className="flex items-center space-x-1">
                                        <div className={`w-1.5 h-1.5 rounded-full ${audit.status === 'Optimal' || audit.status === 'Shielded' ? 'bg-emerald-500' : 'bg-blue-500'}`} />
                                        <span className="text-[9px] font-bold text-slate-400 uppercase">{audit.status}</span>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="px-8 pb-8">
                            <div className="p-6 bg-slate-900 rounded-3xl relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 blur-3xl -mr-32 -mt-32" />
                                <div className="relative flex flex-col md:flex-row items-center justify-between gap-6">
                                    <div className="flex items-center space-x-4">
                                        <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center backdrop-blur-xl border border-white/10 shadow-inner">
                                            <Fingerprint size={24} className="text-indigo-400" />
                                        </div>
                                        <div>
                                            <h4 className="text-sm font-black text-white uppercase tracking-widest">Model Fingerprint</h4>
                                            <p className="text-[10px] text-white/40 font-bold">Verifying neural architecture integrity...</p>
                                        </div>
                                    </div>
                                    <button className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-[10px] font-black uppercase tracking-widest transition-all">
                                        Run Full Integrity Scan
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Regulatory News/Updates */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="bg-white p-6 rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-200/50">
                            <div className="flex items-center space-x-2 mb-4">
                                <Scale size={16} className="text-slate-900" />
                                <span className="text-xs font-black uppercase tracking-widest">Legal Updates</span>
                            </div>
                            <div className="space-y-4">
                                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 hover:border-slate-200 transition-colors cursor-pointer group">
                                    <p className="text-[10px] font-bold text-slate-500 mb-1 italic">June 23, 2026</p>
                                    <h5 className="text-[11px] font-black text-slate-900 uppercase leading-tight group-hover:text-blue-600">New OECD AI Principles Amendment published</h5>
                                </div>
                                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 hover:border-slate-200 transition-colors cursor-pointer group">
                                    <p className="text-[10px] font-bold text-slate-500 mb-1 italic">June 20, 2026</p>
                                    <h5 className="text-[11px] font-black text-slate-900 uppercase leading-tight group-hover:text-blue-600">Global AI Safety Summit: Requirements Updated</h5>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white p-6 rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-200/50">
                            <div className="flex items-center space-x-2 mb-4">
                                <Gavel size={16} className="text-slate-900" />
                                <span className="text-xs font-black uppercase tracking-widest">Enforcement HUD</span>
                            </div>
                            <div className="space-y-4">
                                <div className="flex items-center justify-between p-3 border-b border-slate-50">
                                    <span className="text-[10px] font-bold text-slate-500">Auto-Termination Policy</span>
                                    <span className="text-[10px] font-black text-emerald-600 uppercase">Active</span>
                                </div>
                                <div className="flex items-center justify-between p-3 border-b border-slate-50">
                                    <span className="text-[10px] font-bold text-slate-500">Hallucination Threshold</span>
                                    <span className="text-[10px] font-black text-slate-900 uppercase">&lt; 0.1%</span>
                                </div>
                                <div className="flex items-center justify-between p-3">
                                    <span className="text-[10px] font-bold text-slate-500">Adversarial Protection</span>
                                    <span className="text-[10px] font-black text-emerald-600 uppercase">Shielded</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right: Compliance Checklist & Documentation */}
                <div className="space-y-6">
                    <div className="bg-slate-900 rounded-[2.5rem] p-8 text-white space-y-8 shadow-2xl shadow-slate-300 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-48 h-48 bg-emerald-500/10 blur-3xl -mr-24 -mt-24" />
                        
                        <div className="flex items-center justify-between relative">
                            <div className="flex items-center space-x-2">
                                <CheckCircle2 size={18} className="text-emerald-400" />
                                <span className="text-xs font-black uppercase tracking-widest">Active Safeguards</span>
                            </div>
                        </div>

                        <div className="space-y-6 relative">
                            {[
                                { label: 'Toxicity Mitigation', status: true },
                                { label: 'PII Scrubbing Engine', status: true },
                                { label: 'Contextual Alignment', status: true },
                                { label: 'Truthfulness Grounding', status: true },
                                { label: 'Fairness Validation', status: true },
                            ].map((item, idx) => (
                                <div key={idx} className="flex items-center justify-between">
                                    <span className="text-[10px] font-bold text-white/50 uppercase tracking-widest">{item.label}</span>
                                    <div className="w-5 h-5 bg-emerald-500/20 rounded-lg flex items-center justify-center">
                                        <CheckCircle2 size={12} className="text-emerald-400" />
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="pt-6 border-t border-white/10 relative">
                            <div className="flex items-center justify-between mb-4">
                                <span className="text-[10px] font-black text-white/40 uppercase">Global Health</span>
                                <span className="text-lg font-black text-emerald-400">STABLE</span>
                            </div>
                            <p className="text-[9px] text-white/30 leading-relaxed italic">
                                "All national and international standards are being met by current deployment parameters."
                            </p>
                        </div>
                    </div>

                    <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-200/50 p-8 space-y-6">
                        <div className="flex items-center space-x-2">
                            <BookOpen size={18} className="text-slate-900" />
                            <span className="text-xs font-black uppercase tracking-widest text-slate-900">Standard Documentation</span>
                        </div>
                        
                        <div className="space-y-3">
                            {['ISO 42001 Policy.pdf', 'Ethics Guidelines V3.docx', 'GDPR Data Map.xls'].map((doc, i) => (
                                <div key={i} className="flex items-center justify-between p-3 rounded-2xl hover:bg-slate-50 transition-colors cursor-pointer border border-transparent hover:border-slate-100">
                                    <div className="flex items-center space-x-3">
                                        <FileText size={14} className="text-slate-400" />
                                        <span className="text-[11px] font-bold text-slate-600">{doc}</span>
                                    </div>
                                    <ExternalLink size={12} className="text-slate-300" />
                                </div>
                            ))}
                        </div>
                        
                        <button className="w-full py-4 bg-slate-50 text-slate-400 rounded-[1.5rem] text-[10px] font-black uppercase tracking-widest border border-slate-100 hover:bg-slate-100 transition-all flex items-center justify-center space-x-2">
                            <Search size={14} />
                            <span>Search Standards Registry</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ComplianceCenter;
