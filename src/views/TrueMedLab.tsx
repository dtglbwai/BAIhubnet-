import React from 'react';
import { motion } from 'motion/react';
import { 
    Activity, Pill, 
    Users, Search, 
    ArrowRight, HeartPulse, Microscope,
    Smartphone, Globe, ShieldCheck, Zap
} from 'lucide-react';
import { Star } from 'lucide-react';

interface HealthTool {
    id: string;
    title: string;
    description: string;
    icon: React.ReactNode;
    color: string;
    bg: string;
    aiFeature: string;
}

const TrueMedLab: React.FC = () => {

    const tools: HealthTool[] = [
        {
            id: 'discovery',
            title: 'AI Doctor Discovery',
            description: 'Advanced physician matching engine using symptom-based neural clustering and real-time availability sync.',
            icon: <Users size={20} />,
            color: 'text-blue-600',
            bg: 'bg-blue-50',
            aiFeature: 'Neural Specialty Routing'
        },
        {
            id: 'diagnostics',
            title: 'Smart Lab Analysis',
            description: 'Digital interpretation of pathology reports and imaging data with clinical feature extraction.',
            icon: <Microscope size={20} />,
            color: 'text-emerald-600',
            bg: 'bg-emerald-50',
            aiFeature: 'Predictive Pathology'
        },
        {
            id: 'pharmacy',
            title: 'Precision E-Pharmacy',
            description: 'Intelligent medication management with automated interaction checking and dynamic dosing reminders.',
            icon: <Pill size={20} />,
            color: 'text-rose-600',
            bg: 'bg-rose-50',
            aiFeature: 'Interaction Safeguard'
        },
        {
            id: 'consult',
            title: 'AI Tele-Consult',
            description: 'Pre-consultation clinical intelligence gathering via structured medical LLM interviews.',
            icon: <Smartphone size={20} />,
            color: 'text-indigo-600',
            bg: 'bg-indigo-50',
            aiFeature: 'Clinical Intake Agent'
        },
        {
            id: 'records',
            title: 'Health Mesh Vault',
            description: 'Secure, decentralized storage of longitudinal health records with automated summarization.',
            icon: <ShieldCheck size={20} />,
            color: 'text-slate-900',
            bg: 'bg-slate-100',
            aiFeature: 'Record Synthesis'
        },
        {
            id: 'lifestyle',
            title: 'Bio-Vitals Monitor',
            description: 'Real-time analysis of wearable data to predict and prevent potential health anomalies.',
            icon: <Activity size={20} />,
            color: 'text-red-600',
            bg: 'bg-red-50',
            aiFeature: 'Anomaly Detection'
        }
    ];

    return (
        <div className="min-h-screen bg-white selection:bg-blue-100 selection:text-blue-900">
            <div className="max-w-7xl mx-auto p-6 md:p-12 space-y-16">
                {/* Brand Header */}
                <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 border-b border-slate-100 pb-12">
                    <div className="space-y-4">
                        <div className="flex items-center space-x-3">
                            <div className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center text-white shadow-2xl shadow-blue-200">
                                <HeartPulse size={28} strokeWidth={2.5} className="animate-pulse" />
                            </div>
                            <div>
                                <h1 className="text-4xl font-black tracking-tighter text-slate-900 uppercase italic">
                                    TrueMed<span className="text-blue-600">+</span>
                                </h1>
                                <p className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400">Next-Gen Healthcare OS</p>
                            </div>
                        </div>
                        <h2 className="text-6xl md:text-8xl font-black tracking-tighter leading-[0.85] text-slate-900 uppercase">
                            Clinical <br />
                            <span className="text-blue-600 italic">Excellence.</span>
                        </h2>
                    </div>

                    <div className="flex flex-col space-y-4 text-right">
                        <div className="flex items-center justify-end space-x-2 text-[10px] font-black uppercase tracking-widest text-slate-400">
                            <Globe size={12} strokeWidth={2.5} />
                            <span>Global Healthcare Network</span>
                        </div>
                        <div className="bg-slate-900 text-white px-8 py-4 rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl">
                            Initialize System
                        </div>
                    </div>
                </header>

                {/* Dashboard Stats */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    {[
                        { label: 'Network Providers', value: '24k+', color: 'text-blue-600' },
                        { label: 'Diagnostic Accuracy', value: '99.2%', color: 'text-emerald-600' },
                        { label: 'Patient Retention', value: '94%', color: 'text-indigo-600' },
                        { label: 'Data Protected', value: '100%', color: 'text-slate-900' }
                    ].map((stat, i) => (
                        <div key={i} className="bg-slate-50 p-8 rounded-[2rem] border border-slate-100 group hover:bg-white hover:shadow-xl transition-all">
                            <span className="text-[9px] font-black uppercase tracking-widest text-slate-400 block mb-2">{stat.label}</span>
                            <span className={`text-3xl font-black tracking-tighter ${stat.color}`}>{stat.value}</span>
                        </div>
                    ))}
                </div>

                {/* System Toolbox */}
                <section className="space-y-10">
                    <div className="flex items-center justify-between px-2">
                        <div className="flex items-center space-x-3">
                            <div className="w-2 h-8 bg-blue-600 rounded-full" />
                            <h3 className="text-xs font-black uppercase tracking-[0.4em] text-slate-400">Enterprise Modules</h3>
                        </div>
                        <div className="flex items-center space-x-4">
                            <div className="hidden md:flex items-center space-x-2 bg-slate-50 rounded-full px-4 py-2 border border-slate-100">
                                <Search size={14} strokeWidth={2.5} className="text-slate-400" />
                                <input type="text" placeholder="Search systems..." className="bg-transparent border-none text-[10px] font-bold focus:ring-0 w-32" />
                            </div>
                            <button className="text-[10px] font-black uppercase tracking-widest text-blue-600">View Catalog</button>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {tools.map((tool) => (
                            <motion.div 
                                key={tool.id}
                                whileHover={{ y: -5 }}
                                className="bg-white border border-slate-100 rounded-[3rem] p-10 shadow-sm hover:shadow-2xl transition-all group relative overflow-hidden"
                            >
                                <div className="absolute top-0 right-0 p-8 opacity-[0.03] scale-150 rotate-12 group-hover:rotate-0 transition-all duration-700 pointer-events-none">
                                    {tool.icon}
                                </div>
                                
                                <div className="space-y-8 relative z-10">
                                    <div className={`w-14 h-14 rounded-2xl ${tool.bg} ${tool.color} flex items-center justify-center transition-transform group-hover:scale-110`}>
                                        {tool.icon}
                                    </div>
                                    
                                    <div className="space-y-3">
                                        <h4 className="text-xl font-black text-slate-900 uppercase tracking-tighter italic">
                                            {tool.title}
                                        </h4>
                                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-relaxed">
                                            {tool.description}
                                        </p>
                                    </div>

                                    <div className="pt-4 flex items-center justify-between border-t border-slate-50">
                                        <div className="flex items-center space-x-2">
                                            <Zap size={12} className="text-blue-600" />
                                            <span className="text-[9px] font-black uppercase tracking-widest text-blue-600">{tool.aiFeature}</span>
                                        </div>
                                        <ArrowRight size={16} className="text-slate-300 group-hover:text-blue-600 group-hover:translate-x-1 transition-all" />
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </section>

                {/* System Activity */}
                <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <div className="bg-slate-900 rounded-[3.5rem] p-12 text-white space-y-8">
                        <div className="flex items-center justify-between">
                            <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-500">Global Operations</h3>
                            <div className="flex items-center space-x-2 text-emerald-400 text-[10px] font-black uppercase">
                                <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-ping" />
                                <span>Real-time Sync Active</span>
                            </div>
                        </div>
                        <div className="space-y-6">
                            {[
                                { time: '14:02', user: 'Dr. Sarah J.', action: 'Radiology analysis complete', status: 'Verified' },
                                { time: '13:45', user: 'Appt System', action: 'Predictive scheduling optimized', status: 'Live' },
                                { time: '13:12', user: 'Secure Vault', action: 'Patient mesh record synced', status: 'Encrypted' }
                            ].map((log, i) => (
                                <div key={i} className="flex items-center justify-between border-b border-white/5 pb-4">
                                    <div className="flex items-center space-x-4">
                                        <span className="text-[10px] font-mono text-slate-500">{log.time}</span>
                                        <div>
                                            <div className="text-[10px] font-black uppercase tracking-tight">{log.action}</div>
                                            <div className="text-[8px] font-bold text-slate-500 uppercase tracking-widest">{log.user}</div>
                                        </div>
                                    </div>
                                    <span className="text-[8px] font-black uppercase tracking-widest text-slate-400">{log.status}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="bg-blue-50 rounded-[3.5rem] p-12 space-y-8 relative overflow-hidden group cursor-pointer">
                        <div className="relative z-10 space-y-6">
                            <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-blue-600 shadow-xl">
                                <Star size={20} fill="currentColor" />
                            </div>
                            <h3 className="text-4xl font-black text-slate-900 uppercase tracking-tighter italic leading-none">
                                Upgrade to <br /> TrueMed Enterprise
                            </h3>
                            <p className="text-[11px] font-bold text-slate-500 uppercase tracking-widest leading-relaxed max-w-xs">
                                Unlock custom model training, multi-institutional record sharing, and advanced forensic diagnostics.
                            </p>
                            <button className="bg-slate-900 text-white px-10 py-5 rounded-2xl font-black text-xs uppercase tracking-widest transition-all hover:scale-105 shadow-2xl">
                                Get System Access
                            </button>
                        </div>
                        <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-blue-100 rounded-full blur-[100px] group-hover:scale-110 transition-transform duration-1000" />
                    </div>
                </section>
            </div>
        </div>
    );
};

export default TrueMedLab;
