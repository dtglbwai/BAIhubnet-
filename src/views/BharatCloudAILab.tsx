import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
    Cloud, Server, Database, Shield, 
    Cpu, Activity, Globe, Zap,
    ArrowRight, ExternalLink, BarChart3,
    Terminal, Lock, Network, Share2
} from 'lucide-react';

interface ServiceNode {
    id: string;
    name: string;
    region: string;
    status: 'Operational' | 'Optimizing' | 'Maintenance';
    load: number;
    latency: string;
    uptime: string;
}

const BharatCloudAILab: React.FC = () => {
    const [activeTab, setActiveTab] = useState<'infrastructure' | 'services' | 'security'>('infrastructure');

    const nodes: ServiceNode[] = [
        { id: '1', name: 'Bharat Central-1', region: 'Delhi NCR', status: 'Operational', load: 68, latency: '12ms', uptime: '99.99%' },
        { id: '2', name: 'Bharat South-1', region: 'Bengaluru', status: 'Operational', load: 82, latency: '8ms', uptime: '99.99%' },
        { id: '3', name: 'Bharat West-1', region: 'Mumbai', status: 'Optimizing', load: 45, latency: '15ms', uptime: '99.98%' },
        { id: '4', name: 'Bharat East-1', region: 'Kolkata', status: 'Operational', load: 32, latency: '22ms', uptime: '99.95%' },
    ];

    const services = [
        { id: 'llm', name: 'Bhasha-GPT', type: 'NLP', desc: 'Sovereign LLM supporting 22 official Indian languages with cultural alignment.', icon: <Zap /> },
        { id: 'vision', name: 'Drishti-AI', type: 'Vision', desc: 'Computer vision stack for public safety and infrastructure monitoring.', icon: <Activity /> },
        { id: 'data', name: 'Veda-Lake', type: 'Storage', desc: 'Unified data lake for public sector datasets with zero-trust architecture.', icon: <Database /> },
        { id: 'compute', name: 'Agni-Cloud', type: 'Compute', desc: 'High-performance GPU cluster for national research and startups.', icon: <Cpu /> },
    ];

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center text-white shadow-xl">
                        <Cloud size={28} />
                    </div>
                    <div>
                        <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tighter flex items-center">
                            BharatCloud AI
                            <div className="ml-3 px-2 py-0.5 bg-blue-100 text-blue-600 text-[8px] font-black rounded-full uppercase tracking-widest">
                                Sovereign Cloud
                            </div>
                        </h2>
                        <p className="text-slate-400 font-bold uppercase tracking-[0.2em] text-[10px] mt-1">
                            National Intelligent Infrastructure & Neural Grid
                        </p>
                    </div>
                </div>
                
                <div className="flex items-center space-x-2 bg-slate-50 p-1.5 rounded-2xl border border-slate-100">
                    {(['infrastructure', 'services', 'security'] as const).map(tab => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                                activeTab === tab 
                                ? 'bg-white text-blue-600 shadow-sm border border-slate-100' 
                                : 'text-slate-400 hover:text-slate-600'
                            }`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>
            </header>

            <AnimatePresence mode="wait">
                {activeTab === 'infrastructure' && (
                    <motion.div 
                        key="infra"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
                    >
                        {nodes.map((node) => (
                            <div key={node.id} className="bg-white border border-slate-100 rounded-[2.5rem] p-8 shadow-sm hover:shadow-xl transition-all group">
                                <div className="flex justify-between items-start mb-8">
                                    <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-slate-900 border border-slate-100">
                                        <Server size={20} />
                                    </div>
                                    <div className={`px-2 py-1 rounded-full text-[8px] font-black uppercase tracking-widest ${
                                        node.status === 'Operational' ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'
                                    }`}>
                                        {node.status}
                                    </div>
                                </div>
                                <h4 className="text-sm font-black text-slate-900 uppercase tracking-widest">{node.name}</h4>
                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">{node.region}</p>
                                
                                <div className="mt-8 space-y-4">
                                    <div className="space-y-2">
                                        <div className="flex justify-between items-center">
                                            <span className="text-[8px] font-black uppercase text-slate-400 tracking-widest">Compute Load</span>
                                            <span className="text-[10px] font-black text-slate-900">{node.load}%</span>
                                        </div>
                                        <div className="h-1 bg-slate-50 rounded-full overflow-hidden">
                                            <div 
                                                className="h-full bg-blue-600 transition-all duration-1000" 
                                                style={{ width: `${node.load}%` }}
                                            />
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-2 gap-4 pt-2 border-t border-slate-50">
                                        <div>
                                            <p className="text-[8px] font-black text-slate-400 uppercase">Latency</p>
                                            <p className="text-xs font-black text-slate-900">{node.latency}</p>
                                        </div>
                                        <div>
                                            <p className="text-[8px] font-black text-slate-400 uppercase">Uptime</p>
                                            <p className="text-xs font-black text-slate-900">{node.uptime}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </motion.div>
                )}

                {activeTab === 'services' && (
                    <motion.div 
                        key="services"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="grid grid-cols-1 md:grid-cols-2 gap-6"
                    >
                        {services.map((service) => (
                            <div key={service.id} className="bg-white border border-slate-100 rounded-[3rem] p-10 shadow-sm hover:shadow-2xl hover:shadow-blue-200/30 transition-all group relative overflow-hidden">
                                <div className="flex justify-between items-start mb-10">
                                    <div className="flex items-center space-x-4">
                                        <div className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform">
                                            {service.icon}
                                        </div>
                                        <div>
                                            <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tighter">{service.name}</h3>
                                            <span className="px-2 py-0.5 bg-slate-100 text-slate-400 text-[8px] font-black rounded-full uppercase tracking-widest">{service.type}</span>
                                        </div>
                                    </div>
                                    <button className="p-3 bg-slate-50 rounded-2xl text-slate-300 group-hover:text-blue-600 group-hover:bg-blue-50 transition-all">
                                        <ExternalLink size={20} />
                                    </button>
                                </div>
                                <p className="text-slate-500 font-medium leading-relaxed mb-10">
                                    {service.desc}
                                </p>
                                <div className="flex items-center justify-between pt-6 border-t border-slate-50">
                                    <div className="flex items-center space-x-3">
                                        <div className="flex -space-x-2">
                                            {[1, 2, 3].map(i => (
                                                <div key={i} className="w-6 h-6 rounded-full bg-slate-100 border-2 border-white" />
                                            ))}
                                        </div>
                                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Enterprise Ready</span>
                                    </div>
                                    <button className="flex items-center space-x-2 text-[10px] font-black uppercase tracking-widest text-blue-600">
                                        <span>Deploy Now</span>
                                        <ArrowRight size={14} />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </motion.div>
                )}

                {activeTab === 'security' && (
                    <motion.div 
                        key="security"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="space-y-8"
                    >
                        <div className="bg-slate-900 rounded-[4rem] p-16 text-white relative overflow-hidden">
                            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                                <div className="space-y-8">
                                    <div className="inline-flex items-center space-x-3 px-4 py-2 bg-blue-500/20 rounded-full border border-blue-500/30">
                                        <Shield className="text-blue-400" size={16} />
                                        <span className="text-[10px] font-black uppercase tracking-widest">Sovereign Protection Protocol</span>
                                    </div>
                                    <h3 className="text-5xl font-black uppercase tracking-tighter leading-none">Zero-Trust <br /> National Grid</h3>
                                    <p className="text-slate-400 text-lg font-medium leading-relaxed max-w-lg">
                                        BharatCloud AI implements 256-bit quantum-resistant encryption across all national data nodes, ensuring total digital sovereignty and protection against cross-border neural incursions.
                                    </p>
                                    <div className="flex gap-4">
                                        <button className="px-8 py-4 bg-blue-600 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-blue-500 transition-all">Audit Reports</button>
                                        <button className="px-8 py-4 bg-white/10 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-white/20 transition-all">Security Labs</button>
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 gap-6">
                                    {[
                                        { label: 'Neural Guard', icon: <Lock />, val: 'Active' },
                                        { label: 'Data Residency', icon: <Globe />, val: 'Verified' },
                                        { label: 'Encryption', icon: <Terminal />, val: 'AES-512' },
                                        { label: 'Access Control', icon: <Shield />, val: 'MFA/RBAC' }
                                    ].map((f, i) => (
                                        <div key={i} className="bg-white/5 border border-white/10 rounded-[2.5rem] p-8 space-y-4">
                                            <div className="text-blue-400">{f.icon}</div>
                                            <div>
                                                <p className="text-[8px] font-black text-slate-500 uppercase tracking-widest">{f.label}</p>
                                                <p className="text-lg font-black text-white">{f.val}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Bottom Global Status Bar */}
            <div className="bg-white border border-slate-100 rounded-full px-10 py-6 flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm">
                <div className="flex items-center space-x-8">
                    <div className="flex items-center space-x-3">
                        <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-900">Grid Status: Healthy</span>
                    </div>
                    <div className="flex items-center space-x-3">
                        <BarChart3 size={16} className="text-slate-300" />
                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Total Throughput: 4.2 PB/s</span>
                    </div>
                </div>
                <div className="flex items-center space-x-6">
                    <div className="flex items-center space-x-2 text-slate-400">
                        <Share2 size={14} />
                        <span className="text-[9px] font-black uppercase tracking-widest">Public Nodes</span>
                    </div>
                    <div className="flex items-center space-x-2 text-slate-400">
                        <Network size={14} />
                        <span className="text-[9px] font-black uppercase tracking-widest">Private Mesh</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BharatCloudAILab;
