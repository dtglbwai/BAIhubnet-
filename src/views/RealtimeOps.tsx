import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { 
    Activity, Shield, Network, 
    Terminal, Server, Cloud,
    ArrowUpRight, ArrowDownRight, RefreshCcw,
    Globe, Cpu
} from 'lucide-react';

const RealtimeOps: React.FC = () => {
    const [logs, setLogs] = useState<string[]>([]);
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const logTemplates = [
            "Initializing deployment sequence...",
            "Validating node integrity...",
            "Routing traffic through Asia-East1...",
            "Checking database synchronization...",
            "Neural weights successfully loaded.",
            "Handshake protocol complete.",
            "Encryption keys rotated.",
            "Cache warming in progress...",
            "99.9% availability confirmed.",
            "Optimizing request pathways..."
        ];

        const interval = setInterval(() => {
            const randomLog = logTemplates[Math.floor(Math.random() * logTemplates.length)];
            setLogs(prev => [...prev, `[${new Date().toLocaleTimeString()}] ${randomLog}`].slice(-20));
        }, 2000);

        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [logs]);

    return (
        <div className="space-y-8 pb-20">
            {/* Header Area */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                        <div className="w-10 h-10 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center shadow-inner">
                            <Activity size={24} className="animate-pulse" />
                        </div>
                        <h1 className="text-4xl font-black uppercase tracking-tighter text-slate-900">REALTIME OPS</h1>
                    </div>
                    <p className="text-slate-500 font-medium max-w-xl">
                        Operational command center. Monitor live infrastructure health, track deployment pipelines, and analyze global traffic distribution in real-time.
                    </p>
                </div>
                
                <div className="flex items-center space-x-2">
                    <div className="flex items-center space-x-2 bg-white px-4 py-2 rounded-2xl border border-slate-100 shadow-sm">
                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-900">System: Operational</span>
                    </div>
                    <button className="px-6 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-black uppercase tracking-widest shadow-xl shadow-slate-200 transition-all flex items-center space-x-2">
                        <RefreshCcw size={14} />
                        <span>Force Sync</span>
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                {/* Stats Cards */}
                <div className="lg:col-span-1 space-y-4">
                    <div className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-xl shadow-slate-200/50">
                        <div className="flex items-center justify-between mb-4">
                            <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
                                <Globe size={20} />
                            </div>
                            <div className="flex items-center text-emerald-500 space-x-1">
                                <ArrowUpRight size={14} />
                                <span className="text-[10px] font-bold">12%</span>
                            </div>
                        </div>
                        <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-400">Global Traffic</h3>
                        <p className="text-2xl font-black text-slate-900 mt-1">142.4k <span className="text-xs text-slate-400">req/s</span></p>
                    </div>

                    <div className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-xl shadow-slate-200/50">
                        <div className="flex items-center justify-between mb-4">
                            <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center">
                                <Cpu size={20} />
                            </div>
                            <div className="flex items-center text-emerald-500 space-x-1">
                                <ArrowDownRight size={14} />
                                <span className="text-[10px] font-bold">4%</span>
                            </div>
                        </div>
                        <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-400">CPU Latency</h3>
                        <p className="text-2xl font-black text-slate-900 mt-1">12ms <span className="text-xs text-slate-400">avg</span></p>
                    </div>

                    <div className="bg-slate-900 p-6 rounded-[2rem] text-white shadow-2xl shadow-slate-300">
                        <div className="flex items-center space-x-2 mb-6">
                            <Shield size={16} className="text-indigo-400" />
                            <span className="text-[10px] font-black uppercase tracking-widest">Security HUD</span>
                        </div>
                        <div className="space-y-4">
                            <div className="flex justify-between items-center">
                                <span className="text-[10px] font-bold text-white/40">DDoS Protection</span>
                                <span className="text-[10px] font-black text-emerald-400 uppercase">Active</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-[10px] font-bold text-white/40">SQL Guard</span>
                                <span className="text-[10px] font-black text-emerald-400 uppercase">Active</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-[10px] font-bold text-white/40">Neural Firewall</span>
                                <span className="text-[10px] font-black text-emerald-400 uppercase">Active</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Main: Visualization & Logs */}
                <div className="lg:col-span-3 space-y-6">
                    <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-200/50 overflow-hidden flex flex-col h-[500px]">
                        <div className="p-6 border-b border-slate-50 flex items-center justify-between bg-slate-50/50">
                            <div className="flex items-center space-x-3">
                                <Network size={18} className="text-slate-900" />
                                <span className="text-xs font-black uppercase tracking-widest text-slate-900">Live Traffic Visualization</span>
                            </div>
                            <div className="flex items-center space-x-2">
                                <div className="px-2 py-1 bg-emerald-50 text-emerald-600 rounded-lg text-[8px] font-black uppercase tracking-widest">Live Feed</div>
                            </div>
                        </div>
                        
                        <div className="flex-1 p-8 relative overflow-hidden bg-slate-50">
                            {/* Simulated Traffic Nodes */}
                            <div className="absolute inset-0 flex items-center justify-center opacity-20">
                                <div className="w-[600px] h-[600px] border border-slate-300 rounded-full animate-[spin_20s_linear_infinite]" />
                                <div className="absolute w-[400px] h-[400px] border border-slate-300 rounded-full animate-[spin_15s_linear_infinite_reverse]" />
                            </div>

                            <div className="relative h-full flex items-center justify-center">
                                <div className="w-24 h-24 bg-white rounded-[2rem] shadow-2xl flex items-center justify-center text-slate-900 z-10 border border-slate-100">
                                    <Cloud size={40} className="text-blue-500 animate-pulse" />
                                </div>

                                {/* Floating Nodes */}
                                {[
                                    { pos: 'top-10 left-20', label: 'US-WEST-1' },
                                    { pos: 'top-40 right-20', label: 'EU-CENTRAL-1' },
                                    { pos: 'bottom-20 left-40', label: 'ASIA-EAST-1' },
                                    { pos: 'bottom-10 right-40', label: 'SA-EAST-1' },
                                ].map((node, i) => (
                                    <motion.div 
                                        key={i}
                                        animate={{ y: [0, -10, 0] }}
                                        transition={{ duration: 3, delay: i * 0.5, repeat: Infinity }}
                                        className={`absolute ${node.pos} flex flex-col items-center space-y-2`}
                                    >
                                        <div className="w-12 h-12 bg-white rounded-2xl shadow-lg border border-slate-100 flex items-center justify-center">
                                            <Server size={20} className="text-slate-400" />
                                        </div>
                                        <span className="text-[8px] font-black uppercase tracking-[0.2em] text-slate-400">{node.label}</span>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Console Output */}
                    <div className="bg-slate-900 rounded-[2.5rem] border border-slate-800 shadow-2xl shadow-slate-300 overflow-hidden">
                        <div className="p-4 border-b border-white/5 flex items-center justify-between">
                            <div className="flex items-center space-x-2">
                                <Terminal size={14} className="text-white/40" />
                                <span className="text-[10px] font-black uppercase tracking-widest text-white/60">Execution Logs</span>
                            </div>
                            <div className="flex space-x-1">
                                <div className="w-2 h-2 rounded-full bg-rose-500/20" />
                                <div className="w-2 h-2 rounded-full bg-amber-500/20" />
                                <div className="w-2 h-2 rounded-full bg-emerald-500/20" />
                            </div>
                        </div>
                        <div 
                            ref={scrollRef}
                            className="p-6 h-48 overflow-y-auto no-scrollbar font-mono text-[10px] text-emerald-400 space-y-1"
                        >
                            {logs.map((log, i) => (
                                <motion.div 
                                    key={i}
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                >
                                    {log}
                                </motion.div>
                            ))}
                            <div className="flex items-center space-x-2 animate-pulse">
                                <div className="w-1.5 h-3 bg-emerald-500" />
                                <span className="text-emerald-500/50 italic">Listening for events...</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default RealtimeOps;
