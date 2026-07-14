import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
    Zap, Brain, Network, 
    Activity, 
    Bot, RefreshCw, Play,
    Pause, Settings, Plus
} from 'lucide-react';

const AazurixLab: React.FC = () => {
    const [activeModule, setActiveModule] = useState<'swarm' | 'neural' | 'ninja'>('swarm');
    const [isRunning, setIsRunning] = useState(false);

    const swarmAgents = [
        { name: 'Infiltrator-01', status: 'active', task: 'Deep Search', health: 98 },
        { name: 'Optimizer-X', status: 'idle', task: 'Logic Pruning', health: 100 },
        { name: 'Guardian-Alpha', status: 'active', task: 'Perimeter Check', health: 92 },
    ];

    return (
        <div className="space-y-8 pb-20">
            {/* Aazurix Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div className="space-y-2">
                    <div className="flex items-center space-x-3">
                        <div className="w-14 h-14 bg-gradient-to-br from-indigo-600 to-violet-700 rounded-3xl flex items-center justify-center shadow-2xl shadow-indigo-200">
                            <Zap size={30} className="text-white fill-white" />
                        </div>
                        <div className="flex flex-col text-left">
                            <h1 className="text-3xl font-black uppercase tracking-tighter text-slate-900 leading-none">AAZURIX LAB</h1>
                            <span className="text-[10px] font-black text-indigo-600 uppercase tracking-[0.3em] mt-1 ml-1">Elite AI Mastery Node</span>
                        </div>
                    </div>
                    <p className="text-slate-500 font-medium max-w-xl text-sm text-left">
                        Advanced neural orchestration, autonomous agent swarms, and high-performance "Ninja" execution environments.
                    </p>
                </div>
                
                <div className="flex items-center space-x-4">
                    <button 
                        onClick={() => setIsRunning(!isRunning)}
                        className={`px-8 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-xl transition-all flex items-center space-x-3 ${
                            isRunning 
                            ? 'bg-rose-500 text-white shadow-rose-200 hover:bg-rose-600' 
                            : 'bg-indigo-600 text-white shadow-indigo-200 hover:scale-105'
                        }`}
                    >
                        {isRunning ? <Pause size={14} className="fill-current" /> : <Play size={14} className="fill-current" />}
                        <span>{isRunning ? 'Deactivate System' : 'Initialize Protocol'}</span>
                    </button>
                </div>
            </div>

            {/* Core Modules Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Navigation Sidebar */}
                <div className="lg:col-span-3 space-y-4">
                    {[
                        { id: 'swarm', label: 'Agent Swarm', icon: <Bot size={18} />, desc: 'Autonomous Fleet Control' },
                        { id: 'neural', label: 'Neural Bridge', icon: <Brain size={18} />, desc: 'Cross-Model Sync' },
                        { id: 'ninja', label: 'Ninja Mode', icon: <Zap size={18} />, desc: 'Ultra-Low Latency' },
                    ].map((mod) => (
                        <button
                            key={mod.id}
                            onClick={() => setActiveModule(mod.id as 'swarm' | 'neural' | 'ninja')}
                            className={`w-full p-6 rounded-[2rem] border transition-all text-left group ${
                                activeModule === mod.id 
                                ? 'bg-white border-indigo-100 shadow-xl shadow-indigo-50' 
                                : 'bg-slate-50/50 border-transparent hover:bg-white hover:border-slate-100'
                            }`}
                        >
                            <div className="flex items-center space-x-4 mb-3">
                                <div className={`p-3 rounded-2xl transition-colors ${activeModule === mod.id ? 'bg-indigo-600 text-white shadow-lg' : 'bg-slate-200 text-slate-500 group-hover:bg-indigo-50 group-hover:text-indigo-600'}`}>
                                    {mod.icon}
                                </div>
                                <h4 className={`text-xs font-black uppercase tracking-widest ${activeModule === mod.id ? 'text-indigo-900' : 'text-slate-500'}`}>{mod.label}</h4>
                            </div>
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tight ml-14">{mod.desc}</p>
                        </button>
                    ))}
                </div>

                {/* Module View */}
                <div className="lg:col-span-9">
                    <div className="bg-white rounded-[3.5rem] border border-slate-100 shadow-2xl min-h-[500px] overflow-hidden flex flex-col">
                        <div className="p-8 border-b border-slate-50 bg-slate-50/30 flex items-center justify-between">
                            <div className="flex items-center space-x-3">
                                <Activity size={16} className="text-indigo-600" />
                                <h3 className="text-xs font-black uppercase tracking-widest text-slate-900">Module Status: {isRunning ? 'Live' : 'Standby'}</h3>
                            </div>
                            <div className="flex items-center space-x-2">
                                <button className="p-2 text-slate-400 hover:text-slate-900 transition-colors"><RefreshCw size={18} /></button>
                                <button className="p-2 text-slate-400 hover:text-slate-900 transition-colors"><Settings size={18} /></button>
                            </div>
                        </div>

                        <div className="flex-1 p-10 overflow-y-auto no-scrollbar">
                            <AnimatePresence mode="wait">
                                {activeModule === 'swarm' && (
                                    <motion.div 
                                        key="swarm"
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -20 }}
                                        className="space-y-8"
                                    >
                                        <div className="flex items-center justify-between">
                                            <h4 className="text-lg font-black text-slate-900 uppercase tracking-tighter">Active Agent Swarm</h4>
                                            <button className="flex items-center space-x-2 text-indigo-600 text-[10px] font-black uppercase tracking-widest hover:underline">
                                                <Plus size={14} />
                                                <span>Deploy Agent</span>
                                            </button>
                                        </div>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            {swarmAgents.map((agent, i) => (
                                                <div key={i} className="p-6 bg-slate-50 rounded-3xl border border-slate-100 hover:border-indigo-200 transition-all group">
                                                    <div className="flex items-center justify-between mb-6">
                                                        <div className="flex items-center space-x-4">
                                                            <div className="w-10 h-10 bg-white rounded-2xl flex items-center justify-center text-indigo-600 shadow-sm border border-slate-100">
                                                                <Bot size={20} />
                                                            </div>
                                                            <div>
                                                                <p className="text-xs font-black text-slate-900">{agent.name}</p>
                                                                <p className="text-[10px] font-bold text-slate-400 uppercase">{agent.task}</p>
                                                            </div>
                                                        </div>
                                                        <div className={`px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest ${agent.status === 'active' ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-200 text-slate-500'}`}>
                                                            {agent.status}
                                                        </div>
                                                    </div>
                                                    <div className="space-y-2">
                                                        <div className="flex items-center justify-between text-[10px] font-black text-slate-400 uppercase tracking-widest">
                                                            <span>Sync Integrity</span>
                                                            <span>{agent.health}%</span>
                                                        </div>
                                                        <div className="h-1.5 bg-white rounded-full overflow-hidden border border-slate-100">
                                                            <div className="h-full bg-indigo-600 transition-all duration-1000" style={{ width: isRunning ? `${agent.health}%` : '0%' }} />
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </motion.div>
                                )}

                                {activeModule === 'neural' && (
                                    <motion.div 
                                        key="neural"
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -20 }}
                                        className="flex flex-col items-center justify-center h-full py-10 space-y-8"
                                    >
                                        <div className="relative">
                                            <div className="w-40 h-40 bg-indigo-600/5 rounded-full flex items-center justify-center animate-pulse">
                                                <div className="w-32 h-32 bg-indigo-600/10 rounded-full flex items-center justify-center">
                                                    <Network size={64} className="text-indigo-600 animate-spin-slow" />
                                                </div>
                                            </div>
                                            <div className="absolute inset-0 flex items-center justify-center">
                                                <div className="w-2 h-2 bg-indigo-600 rounded-full shadow-[0_0_15px_rgba(79,70,229,1)]" />
                                            </div>
                                        </div>
                                        <div className="text-center space-y-4 max-w-md">
                                            <h4 className="text-xl font-black text-slate-900 uppercase tracking-tighter leading-tight">Neural Bridge established</h4>
                                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] leading-relaxed">
                                                Cross-model synchronization active. Latency stabilized at 4ms. High-density context mapping enabled across all Ninja nodes.
                                            </p>
                                        </div>
                                        <div className="flex items-center space-x-6">
                                            <div className="flex flex-col items-center">
                                                <span className="text-[10px] font-black text-indigo-600 uppercase mb-1">Inbound</span>
                                                <div className="px-4 py-2 bg-indigo-50 rounded-xl text-xs font-bold text-indigo-900 border border-indigo-100">Gemini-2.0-Flash</div>
                                            </div>
                                            <div className="w-12 h-px bg-slate-200 relative">
                                                <div className="absolute inset-0 bg-indigo-600 animate-pulse" style={{ width: '50%' }} />
                                            </div>
                                            <div className="flex flex-col items-center">
                                                <span className="text-[10px] font-black text-indigo-600 uppercase mb-1">Outbound</span>
                                                <div className="px-4 py-2 bg-indigo-50 rounded-xl text-xs font-bold text-indigo-900 border border-indigo-100">Neural-X Ninja</div>
                                            </div>
                                        </div>
                                    </motion.div>
                                )}

                                {activeModule === 'ninja' && (
                                    <motion.div 
                                        key="ninja"
                                        initial={{ opacity: 0, scale: 0.95 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.95 }}
                                        className="space-y-8"
                                    >
                                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                            {[
                                                { label: 'Latency', val: '1.2ms', sub: 'Sub-cycle' },
                                                { label: 'Throughput', val: '12M', sub: 'T/sec' },
                                                { label: 'Energy', val: '0.4w', sub: 'Low power' }
                                            ].map((stat, i) => (
                                                <div key={i} className="p-8 bg-indigo-900 rounded-[2.5rem] text-white space-y-2 shadow-2xl">
                                                    <p className="text-[10px] font-black uppercase tracking-widest text-indigo-400">{stat.label}</p>
                                                    <p className="text-3xl font-black uppercase tracking-tighter">{stat.val}</p>
                                                    <p className="text-[8px] font-black uppercase tracking-widest text-indigo-500/50">{stat.sub}</p>
                                                </div>
                                            ))}
                                        </div>
                                        <div className="p-10 bg-slate-900 rounded-[3rem] text-white space-y-6 relative overflow-hidden">
                                            <div className="absolute top-0 right-0 p-8 opacity-10">
                                                <Zap size={120} className="fill-white" />
                                            </div>
                                            <div className="relative z-10 space-y-6">
                                                <h4 className="text-sm font-black uppercase tracking-widest flex items-center space-x-3">
                                                    <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                                                    <span>Ninja Execution Shell</span>
                                                </h4>
                                                <div className="font-mono text-[10px] text-indigo-300 space-y-2 opacity-80">
                                                    <p>&gt; initializing ninja.runtime.v4...</p>
                                                    <p>&gt; applying logic compression: 88%</p>
                                                    <p>&gt; context window mapped to 2M tokens</p>
                                                    <p>&gt; ready for high-frequency neural inference</p>
                                                </div>
                                                <div className="flex space-x-4">
                                                    <button className="px-6 py-3 bg-indigo-600 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-indigo-500 transition-all">Launch Shell</button>
                                                    <button className="px-6 py-3 bg-white/5 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-white/10 transition-all">Export Logs</button>
                                                </div>
                                            </div>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AazurixLab;
