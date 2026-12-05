import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
    TrendingUp, Shield, Activity, 
    ArrowUpRight, ArrowDownRight, 
    Cpu, Globe, Play, Pause, 
    RefreshCcw, Wallet, 
    Brain, Layers, Lock, Search, Terminal
} from 'lucide-react';
import { 
    XAxis, YAxis, CartesianGrid, 
    Tooltip, ResponsiveContainer, AreaChart, Area 
} from 'recharts';
import { Settings } from 'lucide-react';

const mockChartData = Array.from({ length: 20 }, (_, i) => ({
    time: `${i}:00`,
    price: 150 + Math.random() * 20 + (i * 2),
    volume: Math.floor(Math.random() * 1000)
}));

const Truefintrade: React.FC = () => {
    const [activeTab, setActiveTab] = useState<'dashboard' | 'strategies' | 'markets' | 'algo_builder' | 'credentials'>('dashboard');
    const [isAlgoRunning, setIsAlgoRunning] = useState(false);
    const [userRole, setUserRole] = useState<'Admin' | 'Trader' | 'Analyst'>('Admin');

    const stats = [
        { label: 'Total Equity', value: '$124,582.40', change: '+2.4%', trend: 'up', icon: <Wallet className="text-blue-500" /> },
        { label: 'Daily PnL', value: '+$1,240.12', change: '+1.1%', trend: 'up', icon: <TrendingUp className="text-emerald-500" /> },
        { label: 'Neural Alpha', value: '8.42%', change: '+0.5%', trend: 'up', icon: <Brain className="text-purple-500" /> },
        { label: 'Active Nodes', value: '14/16', change: 'Optimal', trend: 'neutral', icon: <Cpu className="text-indigo-500" /> },
    ];

    const credentials = [
        { id: '1', platform: 'Binance', type: 'API Key', status: 'Active', permissions: ['Read', 'Trade'], lastUsed: '2m ago' },
        { id: '2', platform: 'Coinbase', type: 'OAuth', status: 'Active', permissions: ['Read', 'Trade', 'Withdraw'], lastUsed: '5h ago' },
        { id: '3', platform: 'Kraken', type: 'API Key', status: 'Revoked', permissions: ['Read'], lastUsed: '2d ago' },
    ];

    const activeStrategies = [
        { id: 'S1', name: 'Neural Grid X1', status: 'Running', profit: '+$420.50', risk: 'Low', pairs: 'BTC, ETH', accuracy: '94%' },
        { id: 'S2', name: 'Momentum Scalper', status: 'Paused', profit: '-$12.40', risk: 'High', pairs: 'SOL, MATIC', accuracy: '78%' },
        { id: 'S3', name: 'Arbitrage Alpha', status: 'Running', profit: '+$184.20', risk: 'Medium', pairs: 'USDT, USDC', accuracy: '89%' },
    ];

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-slate-900 rounded-2xl flex items-center justify-center text-emerald-400 shadow-xl rotate-3">
                        <TrendingUp size={28} />
                    </div>
                    <div>
                        <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tighter flex items-center">
                            Truefintrade
                            <div className="ml-3 px-2 py-0.5 bg-emerald-100 text-emerald-600 text-[8px] font-black rounded-full uppercase tracking-widest">
                                {userRole} Core
                            </div>
                        </h2>
                        <p className="text-slate-400 font-bold uppercase tracking-[0.2em] text-[10px] mt-1">
                            Professional Agentic Algo Trading Suite
                        </p>
                    </div>
                </div>
                
                <nav className="flex items-center space-x-1 bg-slate-100/50 p-1 rounded-2xl border border-slate-200/50 backdrop-blur-md">
                    {(['dashboard', 'markets', 'strategies', 'algo_builder', 'credentials'] as const).map(tab => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`px-5 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all ${
                                activeTab === tab 
                                ? 'bg-white text-slate-900 shadow-sm border border-slate-200' 
                                : 'text-slate-400 hover:text-slate-600'
                            }`}
                        >
                            {tab.replace('_', ' ')}
                        </button>
                    ))}
                </nav>
            </header>

            <AnimatePresence mode="wait">
                {activeTab === 'algo_builder' && (
                    <motion.div 
                        key="algo_builder"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="grid grid-cols-1 lg:grid-cols-2 gap-8"
                    >
                        <div className="bg-white border border-slate-100 rounded-[3rem] p-10 shadow-sm space-y-8">
                            <div className="flex items-center space-x-4">
                                <div className="p-3 bg-indigo-50 text-indigo-600 rounded-2xl">
                                    <Brain size={24} />
                                </div>
                                <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tighter">Algorithm Architect</h3>
                            </div>

                            <div className="space-y-6">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Strategy Template</label>
                                    <div className="grid grid-cols-2 gap-3">
                                        {['Neural Scalper', 'Trend Follower', 'Arbitrage Bot', 'Mean Reversion'].map(t => (
                                            <button key={t} className="px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl text-[10px] font-black uppercase tracking-widest text-slate-600 hover:bg-blue-50 hover:border-blue-200 transition-all">
                                                {t}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Model Reasoning Engine</label>
                                    <select className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl text-xs font-bold outline-none focus:ring-2 focus:ring-blue-500">
                                        <option>Gemini 1.5 Flash (Latency Optimized)</option>
                                        <option>Gemini 1.5 Pro (Deep Reasoning)</option>
                                        <option>Neural-Custom-v2 (Quantitative)</option>
                                    </select>
                                </div>

                                <div className="grid grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Max Drawdown Limit</label>
                                        <input type="text" placeholder="2.0%" className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl text-xs font-bold outline-none" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Leverage Cap</label>
                                        <input type="text" placeholder="5.0x" className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl text-xs font-bold outline-none" />
                                    </div>
                                </div>

                                <div className="p-6 bg-slate-900 rounded-3xl text-white">
                                    <div className="flex items-center justify-between mb-4">
                                        <h4 className="text-xs font-black uppercase tracking-tight text-indigo-400">Logic Stream (Preview)</h4>
                                        <Terminal size={14} className="text-slate-500" />
                                    </div>
                                    <div className="space-y-2 font-mono text-[9px] text-slate-400 leading-relaxed">
                                        <p><span className="text-emerald-400">IF</span> Neural_Confidence {'>'} 0.85</p>
                                        <p><span className="text-emerald-400">AND</span> RSI {'<'} 30</p>
                                        <p><span className="text-emerald-400">THEN</span> EXECUTE(LONG_ORDER, MARKET)</p>
                                    </div>
                                </div>

                                <button className="w-full py-5 bg-indigo-600 text-white rounded-[2rem] font-black uppercase tracking-[0.2em] text-xs hover:bg-indigo-500 transition-all shadow-xl shadow-indigo-100">
                                    Generate Algorithm
                                </button>
                            </div>
                        </div>

                        <div className="bg-slate-50 border border-slate-100 rounded-[3rem] p-10 space-y-8">
                            <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight">Active Neural Nodes</h3>
                            <div className="space-y-4">
                                {[
                                    { node: 'US-EAST-1 (Active)', load: '24%', latency: '12ms' },
                                    { node: 'EU-WEST-1 (Active)', load: '45%', latency: '28ms' },
                                    { node: 'ASIA-SOUTH-1 (Active)', load: '12%', latency: '54ms' },
                                ].map((n, i) => (
                                    <div key={i} className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-center justify-between">
                                        <div className="flex items-center space-x-3">
                                            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                                            <span className="text-[10px] font-black uppercase tracking-widest text-slate-900">{n.node}</span>
                                        </div>
                                        <div className="flex items-center space-x-6 text-[10px] font-black uppercase tracking-widest">
                                            <span className="text-slate-400">Load: {n.load}</span>
                                            <span className="text-blue-500">{n.latency}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="p-8 bg-white border border-slate-100 rounded-[2.5rem] shadow-sm text-center space-y-4">
                                <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mx-auto">
                                    <Cpu size={32} />
                                </div>
                                <div>
                                    <h4 className="text-sm font-black text-slate-900 uppercase tracking-tight">Agentic Reasoning Matrix</h4>
                                    <p className="text-[10px] font-medium text-slate-400 mt-1 max-w-[200px] mx-auto">
                                        Your trading agent uses high-frequency execution clusters for sub-millisecond precision.
                                    </p>
                                </div>
                                <button className="text-[10px] font-black uppercase tracking-widest text-blue-600 hover:translate-x-1 transition-transform inline-flex items-center">
                                    View Performance Metrics <ArrowUpRight size={14} className="ml-1" />
                                </button>
                            </div>
                        </div>
                    </motion.div>
                )}

                {activeTab === 'credentials' && (
                    <motion.div 
                        key="credentials"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="space-y-8"
                    >
                        <div className="bg-white border border-slate-100 rounded-[3rem] p-10 shadow-sm">
                            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10">
                                <div className="flex items-center space-x-4">
                                    <div className="p-3 bg-emerald-50 text-emerald-600 rounded-2xl">
                                        <Lock size={24} />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight">API Key Management</h3>
                                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">
                                            Current Access Role: <span className="text-emerald-500">{userRole}</span>
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-center space-x-3">
                                    <select 
                                        value={userRole}
                                        onChange={(e) => setUserRole(e.target.value as 'Admin' | 'Trader' | 'Analyst')}
                                        className="px-5 py-3 bg-slate-50 border border-slate-100 rounded-2xl text-[10px] font-black uppercase tracking-widest text-slate-600 outline-none"
                                    >
                                        <option>Admin</option>
                                        <option>Trader</option>
                                        <option>Analyst</option>
                                    </select>
                                    <button className="px-8 py-3 bg-slate-900 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-slate-800 transition-all">
                                        Add Credential
                                    </button>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {credentials.map((cred) => (
                                    <div key={cred.id} className="p-8 bg-slate-50/50 rounded-[2.5rem] border border-slate-100 hover:border-emerald-200 hover:bg-white hover:shadow-xl transition-all group">
                                        <div className="flex justify-between items-start mb-6">
                                            <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center font-black text-slate-900 border border-slate-100 group-hover:scale-110 transition-transform shadow-sm">
                                                {cred.platform[0]}
                                            </div>
                                            <div className={`px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest ${
                                                cred.status === 'Active' ? 'bg-emerald-100 text-emerald-600' : 'bg-rose-100 text-rose-600'
                                            }`}>
                                                {cred.status}
                                            </div>
                                        </div>
                                        <h4 className="text-base font-black text-slate-900 uppercase tracking-tight mb-1">{cred.platform}</h4>
                                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-6">{cred.type} • ID: ****{cred.id}42</p>
                                        
                                        <div className="space-y-4">
                                            <p className="text-[8px] font-black text-slate-400 uppercase tracking-[0.2em] mb-2">Scope Permissions</p>
                                            <div className="flex flex-wrap gap-2">
                                                {cred.permissions.map(p => (
                                                    <span key={p} className="px-3 py-1 bg-white border border-slate-100 rounded-lg text-[9px] font-black uppercase tracking-widest text-slate-600">
                                                        {p}
                                                    </span>
                                                ))}
                                            </div>
                                            <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                                                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Last Sync: {cred.lastUsed}</span>
                                                <button className="p-2 text-slate-300 hover:text-blue-500 transition-colors">
                                                    <Settings size={14} />
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                )}

                {activeTab === 'dashboard' && (
                    <motion.div 
                        key="dashboard"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="space-y-8"
                    >
                        {/* Stats Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            {stats.map((stat, i) => (
                                <div key={i} className="bg-white border border-slate-100 rounded-[2.5rem] p-8 shadow-sm hover:shadow-xl transition-all group">
                                    <div className="flex items-center justify-between mb-4">
                                        <div className="p-3 bg-slate-50 rounded-2xl group-hover:scale-110 transition-transform">
                                            {stat.icon}
                                        </div>
                                        <div className={`flex items-center space-x-1 text-[10px] font-black uppercase tracking-widest ${
                                            stat.trend === 'up' ? 'text-emerald-500' : 
                                            stat.trend === 'down' ? 'text-rose-500' : 'text-slate-400'
                                        }`}>
                                            {stat.trend === 'up' && <ArrowUpRight size={14} />}
                                            {stat.trend === 'down' && <ArrowDownRight size={14} />}
                                            <span>{stat.change}</span>
                                        </div>
                                    </div>
                                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">{stat.label}</p>
                                    <p className="text-3xl font-black text-slate-900 tracking-tight">{stat.value}</p>
                                </div>
                            ))}
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                            {/* Main Chart */}
                            <div className="lg:col-span-2 bg-white border border-slate-100 rounded-[3rem] p-10 shadow-sm">
                                <div className="flex items-center justify-between mb-10">
                                    <div className="space-y-1">
                                        <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight">Performance Analytics</h3>
                                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Real-time portfolio variance</p>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        {['1H', '1D', '1W', '1M'].map(p => (
                                            <button key={p} className="px-4 py-2 bg-slate-50 text-[10px] font-black rounded-xl hover:bg-slate-100 text-slate-600">
                                                {p}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div className="h-[400px] w-full">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <AreaChart data={mockChartData}>
                                            <defs>
                                                <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                                                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.1}/>
                                                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                                                </linearGradient>
                                            </defs>
                                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                            <XAxis 
                                                dataKey="time" 
                                                axisLine={false} 
                                                tickLine={false} 
                                                tick={{ fontSize: 10, fontWeight: 700, fill: '#94a3b8' }} 
                                            />
                                            <YAxis 
                                                hide 
                                                domain={['dataMin - 10', 'dataMax + 10']} 
                                            />
                                            <Tooltip 
                                                contentStyle={{ 
                                                    backgroundColor: '#ffffff', 
                                                    borderRadius: '16px', 
                                                    border: '1px solid #f1f5f9',
                                                    boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)'
                                                }}
                                                labelStyle={{ fontSize: '10px', fontWeight: 900, textTransform: 'uppercase', color: '#64748b' }}
                                            />
                                            <Area 
                                                type="monotone" 
                                                dataKey="price" 
                                                stroke="#10b981" 
                                                strokeWidth={3}
                                                fillOpacity={1} 
                                                fill="url(#colorPrice)" 
                                            />
                                        </AreaChart>
                                    </ResponsiveContainer>
                                </div>
                            </div>

                            {/* Active Bots Sidebar */}
                            <div className="space-y-6">
                                <div className="bg-slate-900 rounded-[3rem] p-10 text-white relative overflow-hidden group">
                                    <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:rotate-12 transition-transform duration-700">
                                        <Brain size={120} />
                                    </div>
                                    <div className="relative z-10 space-y-6">
                                        <div className="flex items-center justify-between">
                                            <h3 className="text-2xl font-black uppercase tracking-tighter text-emerald-400 leading-tight">Bot <br /> Control</h3>
                                            <div className={`px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest ${isAlgoRunning ? 'bg-emerald-500/20 text-emerald-400 animate-pulse' : 'bg-slate-800 text-slate-500'}`}>
                                                {isAlgoRunning ? 'Engine Live' : 'Standby'}
                                            </div>
                                        </div>
                                        <div className="space-y-3">
                                            {activeStrategies.map((s) => (
                                                <div key={s.id} className="p-4 bg-white/5 rounded-2xl border border-white/10 group/item hover:bg-white/10 transition-colors">
                                                    <div className="flex justify-between items-center mb-1">
                                                        <span className="text-xs font-black uppercase tracking-tight">{s.name}</span>
                                                        <span className={s.profit.startsWith('+') ? 'text-emerald-400' : 'text-rose-400'}>{s.profit}</span>
                                                    </div>
                                                    <div className="flex justify-between items-center">
                                                        <span className="text-[8px] font-bold text-slate-500 uppercase tracking-widest">{s.pairs}</span>
                                                        <span className={`text-[8px] font-black uppercase tracking-widest ${s.status === 'Running' ? 'text-emerald-500' : 'text-amber-500'}`}>{s.status}</span>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                        <button 
                                            onClick={() => setIsAlgoRunning(!isAlgoRunning)}
                                            className={`w-full py-5 rounded-[2rem] font-black uppercase tracking-[0.2em] text-xs transition-all shadow-lg flex items-center justify-center space-x-3 ${
                                                isAlgoRunning 
                                                ? 'bg-rose-600 hover:bg-rose-500 shadow-rose-900/20' 
                                                : 'bg-emerald-600 hover:bg-emerald-500 shadow-emerald-900/20'
                                            }`}
                                        >
                                            {isAlgoRunning ? <Pause size={18} /> : <Play size={18} />}
                                            <span>{isAlgoRunning ? 'Halt Execution' : 'Resume Algo'}</span>
                                        </button>
                                    </div>
                                </div>

                                <div className="bg-white border border-slate-100 rounded-[3rem] p-8 shadow-sm">
                                    <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-6 flex items-center space-x-2">
                                        <Activity size={14} className="text-blue-500" />
                                        <span>System Health</span>
                                    </h4>
                                    <div className="space-y-4">
                                        {[
                                            { label: 'API Latency', value: '14ms', status: 'Optimal' },
                                            { label: 'Signal Accuracy', value: '92%', status: 'High' },
                                            { label: 'Slippage Avg', value: '0.02%', status: 'Stable' }
                                        ].map((item, i) => (
                                            <div key={i} className="flex items-center justify-between">
                                                <div>
                                                    <p className="text-[10px] font-black text-slate-900 uppercase tracking-tight">{item.label}</p>
                                                    <p className="text-[8px] font-bold text-slate-400 uppercase tracking-widest">{item.status}</p>
                                                </div>
                                                <span className="text-xs font-black text-slate-900">{item.value}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}

                {activeTab === 'strategies' && (
                    <motion.div 
                        key="strategies"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="grid grid-cols-1 lg:grid-cols-2 gap-8"
                    >
                        <div className="bg-white border border-slate-100 rounded-[3rem] p-12 shadow-sm space-y-10">
                            <div className="flex items-center space-x-4">
                                <div className="p-3 bg-blue-50 text-blue-600 rounded-2xl">
                                    <Layers size={24} />
                                </div>
                                <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tighter">Strategy Architect</h3>
                            </div>
                            
                            <div className="space-y-8">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Model Framework</label>
                                    <select className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl text-xs font-bold outline-none focus:ring-2 focus:ring-blue-500">
                                        <option>Transformer-based Prediction</option>
                                        <option>LSTM Recurrent Model</option>
                                        <option>Reinforcement Learning V2</option>
                                        <option>Classic EMA/MACD Crossover</option>
                                    </select>
                                </div>

                                <div className="grid grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Risk Limit (%)</label>
                                        <input type="number" defaultValue="2.5" className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl text-xs font-bold outline-none" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Stop Loss Type</label>
                                        <select className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl text-xs font-bold outline-none">
                                            <option>Dynamic Trailing</option>
                                            <option>Fixed Percentage</option>
                                            <option>Volatility Adjusted</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="p-8 bg-slate-900 rounded-[2.5rem] text-white">
                                    <div className="flex items-center justify-between mb-6">
                                        <h4 className="text-sm font-black uppercase tracking-tight text-emerald-400">Backtest Simulator</h4>
                                        <RefreshCcw size={16} className="text-slate-500 cursor-pointer hover:rotate-180 transition-transform duration-500" />
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                                            <p className="text-[8px] font-black text-slate-500 uppercase tracking-widest mb-1">Expected ROI</p>
                                            <p className="text-xl font-black">+24.8%</p>
                                        </div>
                                        <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                                            <p className="text-[8px] font-black text-slate-500 uppercase tracking-widest mb-1">Max Drawdown</p>
                                            <p className="text-xl font-black text-rose-400">-4.2%</p>
                                        </div>
                                    </div>
                                </div>
                                
                                <button className="w-full py-5 bg-blue-600 text-white rounded-[2rem] font-black uppercase tracking-[0.2em] text-xs hover:bg-blue-500 transition-all shadow-xl shadow-blue-100">
                                    Deploy New Strategy
                                </button>
                            </div>
                        </div>

                        <div className="space-y-8">
                            <div className="bg-white border border-slate-100 rounded-[3rem] p-10 shadow-sm">
                                <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight mb-8">Neural Learning Logs</h3>
                                <div className="space-y-4">
                                    {[
                                        { time: '14:20:12', msg: 'Adjusting buy weights for BTC/USDT based on social sentiment spike', type: 'info' },
                                        { time: '14:15:45', msg: 'Convergence detected in ETH correlation matrix', type: 'success' },
                                        { time: '13:58:22', msg: 'Whale movement alert: 2,400 BTC moved to cold storage', type: 'warning' },
                                        { time: '13:40:01', msg: 'Model retraining complete. Validation score: 0.892', type: 'info' }
                                    ].map((log, i) => (
                                        <div key={i} className="flex items-start space-x-3 p-4 bg-slate-50 rounded-2xl border border-slate-100 font-mono">
                                            <span className="text-[9px] font-bold text-slate-400 mt-1 shrink-0">{log.time}</span>
                                            <p className="text-[10px] text-slate-600 leading-relaxed">{log.msg}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="bg-emerald-600 rounded-[3rem] p-10 text-white relative overflow-hidden group">
                                <div className="absolute bottom-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform">
                                    <Shield size={100} />
                                </div>
                                <div className="relative z-10 space-y-4">
                                    <h4 className="text-2xl font-black uppercase tracking-tighter">Security Protocols</h4>
                                    <p className="text-emerald-100 text-sm font-medium leading-relaxed">
                                        Multi-sig execution and cold-wallet settlement active. Your API keys are encrypted with AES-256-GCM.
                                    </p>
                                    <div className="flex items-center space-x-2 pt-2">
                                        <div className="px-3 py-1.5 bg-white/20 rounded-lg text-[8px] font-black uppercase tracking-widest">Biometric Auth</div>
                                        <div className="px-3 py-1.5 bg-white/20 rounded-lg text-[8px] font-black uppercase tracking-widest">Hardware Key</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}

                {activeTab === 'markets' && (
                    <motion.div 
                        key="markets"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="bg-white border border-slate-100 rounded-[3rem] p-10 shadow-sm"
                    >
                        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10">
                            <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight">Market Watchlist</h3>
                            <div className="flex items-center space-x-4 w-full md:w-auto">
                                <div className="relative flex-grow md:w-64">
                                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                                    <input type="text" placeholder="Search Assets..." className="w-full pl-12 pr-6 py-3 bg-slate-50 border border-slate-100 rounded-2xl text-[10px] font-bold outline-none focus:ring-2 focus:ring-blue-500" />
                                </div>
                                <button className="p-3 bg-slate-50 text-slate-400 rounded-xl hover:text-blue-600 transition-colors">
                                    <Globe size={20} />
                                </button>
                            </div>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead>
                                    <tr className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 text-left border-b border-slate-50">
                                        <th className="pb-6 px-4 font-black">Asset</th>
                                        <th className="pb-6 px-4 font-black">Price</th>
                                        <th className="pb-6 px-4 font-black">24h Change</th>
                                        <th className="pb-6 px-4 font-black">Volume</th>
                                        <th className="pb-6 px-4 font-black">Sentiment</th>
                                        <th className="pb-6 px-4 font-black text-right">Action</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-50">
                                    {[
                                        { symbol: 'BTC/USDT', price: '$64,120.40', change: '+2.4%', volume: '$24.8B', sentiment: 'Bullish', trend: 'up' },
                                        { symbol: 'ETH/USDT', price: '$3,420.12', change: '-1.1%', volume: '$12.4B', sentiment: 'Neutral', trend: 'down' },
                                        { symbol: 'SOL/USDT', price: '$142.80', change: '+8.4%', volume: '$4.2B', sentiment: 'Extreme Bullish', trend: 'up' },
                                        { symbol: 'BNB/USDT', price: '$584.20', change: '+0.2%', volume: '$1.8B', sentiment: 'Bullish', trend: 'up' },
                                        { symbol: 'ADA/USDT', price: '$0.45', change: '-4.8%', volume: '$0.8B', sentiment: 'Bearish', trend: 'down' },
                                    ].map((market, i) => (
                                        <tr key={i} className="group hover:bg-slate-50/50 transition-colors">
                                            <td className="py-6 px-4">
                                                <div className="flex items-center space-x-3">
                                                    <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center font-black text-slate-900 group-hover:scale-110 transition-transform">
                                                        {market.symbol[0]}
                                                    </div>
                                                    <span className="text-sm font-black text-slate-900 uppercase tracking-tight">{market.symbol}</span>
                                                </div>
                                            </td>
                                            <td className="py-6 px-4 text-sm font-black text-slate-900">{market.price}</td>
                                            <td className={`py-6 px-4 text-sm font-black ${market.trend === 'up' ? 'text-emerald-500' : 'text-rose-500'}`}>
                                                {market.change}
                                            </td>
                                            <td className="py-6 px-4 text-sm font-bold text-slate-400">{market.volume}</td>
                                            <td className="py-6 px-4">
                                                <div className="flex items-center space-x-2">
                                                    <div className={`w-2 h-2 rounded-full ${
                                                        market.sentiment.includes('Extreme') ? 'bg-emerald-400 animate-pulse' :
                                                        market.sentiment === 'Bullish' ? 'bg-emerald-400' :
                                                        market.sentiment === 'Neutral' ? 'bg-slate-300' : 'bg-rose-400'
                                                    }`} />
                                                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-600">{market.sentiment}</span>
                                                </div>
                                            </td>
                                            <td className="py-6 px-4 text-right">
                                                <button className="px-4 py-2 bg-slate-900 text-white rounded-xl text-[8px] font-black uppercase tracking-widest hover:bg-slate-800 transition-colors">
                                                    Trade
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <footer className="bg-white border border-slate-100 rounded-[2.5rem] px-10 py-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm text-slate-400">
                <div className="flex items-center space-x-8">
                    <div className="flex items-center space-x-3">
                        <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-900">Neural Network Sync: Optimized</span>
                    </div>
                    <div className="flex items-center space-x-3 text-[10px] font-black uppercase tracking-widest">
                        <Shield size={14} className="text-slate-300" />
                        <span>FIPS 140-2 Enterprise Encryption</span>
                    </div>
                </div>
                <div className="flex items-center space-x-6">
                    <button className="flex items-center space-x-2 text-[10px] font-black uppercase tracking-widest text-blue-600 hover:translate-x-1 transition-transform group">
                        <span>API Access</span>
                        <ArrowUpRight size={14} />
                    </button>
                    <button className="flex items-center space-x-2 text-[10px] font-black uppercase tracking-widest text-slate-500 hover:text-slate-900 transition-colors">
                        <span>Trading SDK</span>
                        <Terminal size={14} />
                    </button>
                </div>
            </footer>
        </div>
    );
};

export default Truefintrade;
