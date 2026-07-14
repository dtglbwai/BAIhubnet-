import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
    Truck, Navigation, Box, Activity, 
    Map, Zap, Globe,
    ChevronRight, 
    ArrowUpRight, Package,
    Layers, Cpu, RefreshCcw, Send
} from 'lucide-react';

interface LogisticsModule {
    id: string;
    name: string;
    icon: React.ReactNode;
    status: 'Operational' | 'Optimizing' | 'Standby';
    metrics: { label: string; value: string; trend: 'up' | 'down' | 'stable' };
    description: string;
}

const LogisticsLab: React.FC = () => {
    const [selectedModule, setSelectedModule] = useState<string | null>(null);

    const modules: LogisticsModule[] = [
        {
            id: 'route-opt',
            name: 'VRP Engine',
            icon: <Navigation size={20} />,
            status: 'Optimizing',
            metrics: { label: 'Fuel Saved', value: '24.5%', trend: 'up' },
            description: 'Advanced Vehicle Routing Problem solver using genetic algorithms for multi-stop delivery optimization.'
        },
        {
            id: 'demand-forecast',
            name: 'Demand Neural',
            icon: <Activity size={20} />,
            status: 'Operational',
            metrics: { label: 'Accuracy', value: '98.2%', trend: 'up' },
            description: 'Transformer-based forecasting model predicting localized demand spikes and inventory requirements.'
        },
        {
            id: 'warehouse-bot',
            name: 'Grid Orchestrator',
            icon: <Layers size={20} />,
            status: 'Operational',
            metrics: { label: 'Picking Speed', value: '+40%', trend: 'up' },
            description: 'Autonomous warehouse robot coordination system for high-density inventory management.'
        },
        {
            id: 'last-mile',
            name: 'Last-Mile IQ',
            icon: <Truck size={20} />,
            status: 'Operational',
            metrics: { label: 'ETA Variance', value: '-12m', trend: 'down' },
            description: 'Hyper-local delivery intelligence tracking real-time traffic and micro-logistics constraints.'
        }
    ];

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* Header Area */}
            <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div className="flex items-center space-x-5">
                    <div className="w-16 h-16 bg-blue-600 rounded-3xl flex items-center justify-center text-white shadow-2xl shadow-blue-200 rotate-3">
                        <Box size={32} />
                    </div>
                    <div>
                        <h2 className="text-4xl font-black text-slate-900 uppercase tracking-tighter">
                            Neural Logistics <span className="text-blue-600">Lab</span>
                        </h2>
                        <div className="flex items-center space-x-3 mt-1">
                            <span className="flex items-center space-x-1 text-[10px] font-black uppercase tracking-widest text-slate-400">
                                <Globe size={12} />
                                <span>Global Fleet Sync</span>
                            </span>
                            <div className="w-1 h-1 bg-slate-200 rounded-full" />
                            <span className="text-[10px] font-black uppercase tracking-widest text-emerald-500">Live Infrastructure</span>
                        </div>
                    </div>
                </div>
                
                <div className="flex space-x-3">
                    <button className="px-6 py-3 bg-white border border-slate-100 rounded-2xl text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-slate-900 transition-all shadow-sm">
                        Network Status
                    </button>
                    <button className="px-6 py-3 bg-slate-900 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all shadow-xl shadow-slate-200 flex items-center space-x-2">
                        <RefreshCcw size={14} />
                        <span>Force Sync</span>
                    </button>
                </div>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Modules Grid */}
                <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
                    {modules.map((mod) => (
                        <motion.div
                            key={mod.id}
                            whileHover={{ y: -5 }}
                            onClick={() => setSelectedModule(mod.id)}
                            className={`p-8 rounded-[2.5rem] border transition-all cursor-pointer group ${
                                selectedModule === mod.id 
                                ? 'bg-blue-600 border-blue-500 shadow-2xl text-white' 
                                : 'bg-white border-slate-100 hover:border-blue-100 shadow-sm hover:shadow-xl text-slate-900'
                            }`}
                        >
                            <div className="flex justify-between items-start mb-8">
                                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-colors ${
                                    selectedModule === mod.id ? 'bg-white/20' : 'bg-slate-50 group-hover:bg-blue-50'
                                }`}>
                                    <div className={selectedModule === mod.id ? 'text-white' : 'text-blue-600'}>
                                        {mod.icon}
                                    </div>
                                </div>
                                <div className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest ${
                                    mod.status === 'Optimizing' 
                                    ? (selectedModule === mod.id ? 'bg-white text-blue-600 animate-pulse' : 'bg-amber-100 text-amber-600')
                                    : (selectedModule === mod.id ? 'bg-white/20 text-white' : 'bg-emerald-50 text-emerald-600')
                                }`}>
                                    {mod.status}
                                </div>
                            </div>

                            <h3 className="text-2xl font-black uppercase tracking-tight mb-2">{mod.name}</h3>
                            <p className={`text-xs font-medium leading-relaxed mb-8 ${
                                selectedModule === mod.id ? 'text-blue-100' : 'text-slate-500'
                            }`}>
                                {mod.description}
                            </p>

                            <div className={`p-4 rounded-2xl border transition-colors ${
                                selectedModule === mod.id ? 'bg-white/10 border-white/10' : 'bg-slate-50 border-slate-100'
                            }`}>
                                <div className="flex justify-between items-end">
                                    <div className="space-y-1">
                                        <p className={`text-[9px] font-black uppercase tracking-widest ${
                                            selectedModule === mod.id ? 'text-blue-200' : 'text-slate-400'
                                        }`}>{mod.metrics.label}</p>
                                        <p className="text-xl font-black">{mod.metrics.value}</p>
                                    </div>
                                    <div className={`flex items-center space-x-1 text-[10px] font-black ${
                                        mod.metrics.trend === 'up' ? 'text-emerald-400' : 'text-rose-400'
                                    }`}>
                                        <ArrowUpRight size={14} />
                                        <span>DYNAMIC</span>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Sidebar: Real-time Map & Activity */}
                <div className="space-y-6">
                    <div className="bg-slate-900 rounded-[2.5rem] overflow-hidden p-8 text-white relative shadow-2xl">
                        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                            <Map size={400} className="absolute -top-20 -right-20" />
                        </div>
                        
                        <div className="relative z-10 space-y-8">
                            <div className="flex items-center justify-between">
                                <h3 className="text-[10px] font-black uppercase tracking-widest text-blue-400">Tactical Map</h3>
                                <div className="flex space-x-1">
                                    <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-ping" />
                                    <div className="w-1.5 h-1.5 bg-blue-500 rounded-full" />
                                </div>
                            </div>

                            <div className="aspect-square bg-white/5 rounded-[2rem] border border-white/5 flex items-center justify-center relative">
                                <Map className="text-white/20" size={80} />
                                {/* Mock fleet markers */}
                                <div className="absolute top-1/4 left-1/3 w-3 h-3 bg-blue-500 rounded-full shadow-[0_0_15px_rgba(59,130,246,0.8)]" />
                                <div className="absolute bottom-1/3 right-1/4 w-3 h-3 bg-emerald-500 rounded-full shadow-[0_0_15px_rgba(16,185,129,0.8)]" />
                                <div className="absolute top-1/2 right-1/2 w-3 h-3 bg-blue-500 rounded-full shadow-[0_0_15px_rgba(59,130,246,0.8)] animate-pulse" />
                            </div>

                            <div className="space-y-4">
                                <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5">
                                    <div className="flex items-center space-x-3">
                                        <div className="w-8 h-8 bg-blue-600 rounded-xl flex items-center justify-center">
                                            <Package size={16} />
                                        </div>
                                        <div className="space-y-0.5">
                                            <p className="text-[10px] font-black uppercase tracking-tight">Active Deliveries</p>
                                            <p className="text-xs font-bold text-blue-400">1,284 Units</p>
                                        </div>
                                    </div>
                                    <ChevronRight size={16} className="text-white/20" />
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white border border-slate-100 rounded-[2.5rem] p-8 shadow-sm space-y-6">
                        <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-400">System Logs</h3>
                        <div className="space-y-4">
                            {[
                                { time: '14:20', msg: 'VRP Batch optimization complete', type: 'info' },
                                { time: '14:18', msg: 'Fleet #82 re-routed (Traffic spike)', type: 'warning' },
                                { time: '14:15', msg: 'Warehouse Zone B robots synced', type: 'success' }
                            ].map((log, i) => (
                                <div key={i} className="flex items-start space-x-3">
                                    <span className="text-[9px] font-black text-slate-300 mono">{log.time}</span>
                                    <p className="text-[10px] font-bold text-slate-600 leading-tight uppercase tracking-tight">{log.msg}</p>
                                </div>
                            ))}
                        </div>
                        <button className="w-full py-4 bg-slate-50 text-slate-400 rounded-xl text-[10px] font-black uppercase tracking-widest border border-slate-100 hover:bg-slate-100 hover:text-slate-900 transition-all">
                            View Full History
                        </button>
                    </div>
                </div>
            </div>

            {/* Bottom Panel: Global Integration */}
            <div className="bg-gradient-to-br from-slate-900 to-blue-900 rounded-[3rem] p-12 text-white relative overflow-hidden">
                <div className="absolute bottom-0 right-0 p-8 opacity-5">
                    <Cpu size={240} />
                </div>
                <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-12">
                    <div className="space-y-6 max-w-xl">
                        <div className="inline-flex items-center space-x-2 bg-blue-500/20 px-4 py-2 rounded-full border border-blue-500/30">
                            <Zap size={14} className="text-blue-400" />
                            <span className="text-[10px] font-black uppercase tracking-widest text-blue-400">AI-Driven Infrastructure</span>
                        </div>
                        <h3 className="text-5xl font-black uppercase tracking-tighter leading-none">Global Logistic <br /> Neural Fabric</h3>
                        <p className="text-blue-100/70 font-medium leading-relaxed">
                            Integrating over 45+ open-source logistics frameworks. Our platform synthesizes routing, warehouse management, and last-mile delivery into a single high-fidelity coordination engine.
                        </p>
                        <div className="flex items-center space-x-6">
                            <div className="space-y-1">
                                <p className="text-[10px] font-black uppercase tracking-widest text-blue-400">Efficiency Index</p>
                                <p className="text-3xl font-black">94.8%</p>
                            </div>
                            <div className="w-px h-12 bg-white/10" />
                            <div className="space-y-1">
                                <p className="text-[10px] font-black uppercase tracking-widest text-blue-400">Response Latency</p>
                                <p className="text-3xl font-black">12ms</p>
                            </div>
                        </div>
                    </div>
                    
                    <div className="w-full md:w-auto bg-white/5 border border-white/10 p-8 rounded-[2.5rem] backdrop-blur-xl space-y-6">
                        <h4 className="text-[10px] font-black uppercase tracking-widest text-blue-400 text-center">Protocol Initialization</h4>
                        <div className="grid grid-cols-2 gap-4">
                            {['Auto-Routing', 'Predictive', 'Fleet-Sync', 'Smart-Gate'].map(tool => (
                                <div key={tool} className="px-6 py-4 bg-white/5 rounded-2xl border border-white/5 text-center group hover:bg-white/10 transition-all cursor-pointer">
                                    <p className="text-[10px] font-black uppercase tracking-widest">{tool}</p>
                                </div>
                            ))}
                        </div>
                        <button className="w-full py-5 bg-blue-600 text-white rounded-[2rem] font-black uppercase tracking-[0.3em] text-[10px] shadow-2xl shadow-blue-900/50 flex items-center justify-center space-x-3">
                            <Send size={16} />
                            <span>Execute Protocol</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LogisticsLab;
