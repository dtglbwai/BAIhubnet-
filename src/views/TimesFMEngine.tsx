import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
    XAxis, YAxis, 
    CartesianGrid, Tooltip, ResponsiveContainer,
    AreaChart, Area
} from 'recharts';
import { 
    TrendingUp, Activity, 
    Download, Share2, RefreshCcw, 
    Database, Zap, 
    Clock, Cpu, Binary
} from 'lucide-react';

interface TimePoint {
    time: string;
    actual: number | null;
    forecast: number | null;
}

const TimesFMEngine: React.FC = () => {
    const [isProcessing, setIsProcessing] = useState(false);
    const [horizon, setHorizon] = useState(24);
    const [freq, setFreq] = useState('hourly');
    
    // Mock data for initial state
    const [data, setData] = useState<TimePoint[]>(() => {
        const points: TimePoint[] = [];
        for (let i = 0; i < 72; i++) {
            points.push({
                time: `T-${72-i}`,
                actual: 50 + Math.random() * 50 + Math.sin(i * 0.2) * 20,
                forecast: null
            });
        }
        return points;
    });

    const runForecast = () => {
        setIsProcessing(true);
        // Simulate foundation model inference
        setTimeout(() => {
            const lastActual = data[data.length - 1].actual || 80;
            const newForecasts: TimePoint[] = [];
            
            for (let i = 1; i <= horizon; i++) {
                newForecasts.push({
                    time: `P+${i}`,
                    actual: null,
                    forecast: lastActual + Math.sin((72 + i) * 0.2) * 20 + (Math.random() - 0.5) * 10
                });
            }
            
            setData(prev => {
                const baseActuals = prev.filter(p => p.actual !== null);
                return [...baseActuals, ...newForecasts];
            });
            setIsProcessing(false);
        }, 2000);
    };

    return (
        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-1000"
        >
            {/* Header */}
            <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
                <div className="space-y-1">
                    <h2 className="text-4xl font-black text-slate-900 uppercase tracking-tighter flex items-center">
                        <TrendingUp className="mr-4 text-emerald-600" size={36} />
                        TimesFM Engine
                    </h2>
                    <p className="text-slate-400 font-bold uppercase tracking-[0.2em] text-[10px]">Temporal Foundation Model for Zero-Shot Forecasting</p>
                </div>
                <div className="flex items-center space-x-2 bg-emerald-50 px-4 py-2 rounded-full border border-emerald-100">
                    <span className="w-2 h-2 bg-emerald-500 rounded-full animate-ping" />
                    <span className="text-[10px] font-black uppercase tracking-widest text-emerald-600">Model_State: Inference_Ready</span>
                </div>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Configuration Sidebar */}
                <div className="lg:col-span-4 space-y-6">
                    <div className="bg-white rounded-[3rem] border border-slate-100 p-8 shadow-sm space-y-8">
                        {/* Domain Context */}
                        <div className="space-y-4">
                            <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] px-2">Data Feed</h3>
                            <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 border-dashed flex flex-col items-center justify-center text-center space-y-3 group cursor-pointer hover:bg-slate-100 transition-all">
                                <Database className="text-slate-300 group-hover:text-emerald-500 transition-colors" size={32} />
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">Stream_ID: TS_9921_X</p>
                                <span className="px-3 py-1 bg-white rounded-lg text-[8px] font-black uppercase border border-slate-100">Click to Re-Sync</span>
                            </div>
                        </div>

                        {/* Forecasting Parameters */}
                        <div className="space-y-4">
                            <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] px-2">Temporal Control</h3>
                            <div className="space-y-4">
                                <div className="space-y-2">
                                    <div className="flex justify-between px-1">
                                        <label className="text-[10px] font-black uppercase text-slate-900">Forecast Horizon</label>
                                        <span className="text-[10px] font-black text-emerald-600">{horizon} Points</span>
                                    </div>
                                    <input 
                                        type="range" 
                                        min="12" 
                                        max="168" 
                                        value={horizon}
                                        onChange={(e) => setHorizon(parseInt(e.target.value))}
                                        className="w-full accent-emerald-600"
                                    />
                                </div>
                                
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase text-slate-900 px-1">Temporal Frequency</label>
                                    <div className="grid grid-cols-2 gap-2">
                                        {['hourly', 'daily', 'weekly', 'monthly'].map(f => (
                                            <button
                                                key={f}
                                                onClick={() => setFreq(f)}
                                                className={`py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                                                    freq === f 
                                                    ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-100' 
                                                    : 'bg-slate-50 text-slate-400 hover:bg-slate-100'
                                                }`}
                                            >
                                                {f}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>

                        <button 
                            onClick={runForecast}
                            disabled={isProcessing}
                            className="w-full py-6 bg-slate-900 text-white rounded-[2rem] font-black uppercase tracking-widest text-xs flex items-center justify-center space-x-3 hover:bg-slate-800 disabled:opacity-50 transition-all shadow-xl"
                        >
                            {isProcessing ? <RefreshCcw size={18} className="animate-spin" /> : <Zap size={18} className="text-emerald-400" />}
                            <span>{isProcessing ? 'Computing Latents...' : 'Run Neural Forecast'}</span>
                        </button>
                    </div>

                    {/* Stats Summary */}
                    <div className="bg-emerald-600 rounded-[2.5rem] p-8 text-white relative overflow-hidden group">
                         <div className="relative z-10 space-y-4">
                            <Activity size={32} className="text-emerald-200" />
                            <div className="space-y-1">
                                <p className="text-[10px] font-black uppercase tracking-widest text-emerald-200">Confidence Metric</p>
                                <p className="text-3xl font-black">94.8% <span className="text-xs font-bold text-emerald-200 ml-1">MAE: 0.12</span></p>
                            </div>
                         </div>
                         <Binary size={120} className="absolute -bottom-4 -right-4 text-white/10 group-hover:scale-110 transition-transform" />
                    </div>
                </div>

                {/* Main Visualization Area */}
                <div className="lg:col-span-8 space-y-8">
                    <div className="bg-white rounded-[4.5rem] border border-slate-100 shadow-sm p-12 lg:p-16 min-h-[600px] flex flex-col space-y-10">
                        <div className="flex justify-between items-center">
                            <div className="space-y-1">
                                <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tighter">Temporal Projection</h3>
                                <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest">Inference across {horizon} future steps</p>
                            </div>
                            <div className="flex space-x-2">
                                <button className="p-4 bg-slate-50 text-slate-400 rounded-2xl hover:text-emerald-600 transition-colors">
                                    <Download size={18} />
                                </button>
                                <button className="p-4 bg-slate-50 text-slate-400 rounded-2xl hover:text-emerald-600 transition-colors">
                                    <Share2 size={18} />
                                </button>
                            </div>
                        </div>

                        <div className="flex-1 w-full h-[400px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={data}>
                                    <defs>
                                        <linearGradient id="colorActual" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#10b981" stopOpacity={0.1}/>
                                            <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                                        </linearGradient>
                                        <linearGradient id="colorForecast" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#6366f1" stopOpacity={0.1}/>
                                            <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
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
                                        axisLine={false} 
                                        tickLine={false} 
                                        tick={{ fontSize: 10, fontWeight: 700, fill: '#94a3b8' }} 
                                    />
                                    <Tooltip 
                                        contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)', padding: '16px' }}
                                        labelStyle={{ fontWeight: 900, textTransform: 'uppercase', marginBottom: '8px', color: '#0f172a' }}
                                    />
                                    <Area 
                                        type="monotone" 
                                        dataKey="actual" 
                                        stroke="#10b981" 
                                        strokeWidth={4} 
                                        fillOpacity={1} 
                                        fill="url(#colorActual)" 
                                        dot={false}
                                        name="Historical Data"
                                    />
                                    <Area 
                                        type="monotone" 
                                        dataKey="forecast" 
                                        stroke="#6366f1" 
                                        strokeWidth={4} 
                                        strokeDasharray="8 8"
                                        fillOpacity={1} 
                                        fill="url(#colorForecast)" 
                                        dot={false}
                                        name="Projected Trend"
                                    />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-10 border-t border-slate-50">
                            {[
                                { icon: <Clock size={16} />, label: 'Latency', value: '84ms' },
                                { icon: <Cpu size={16} />, label: 'Architecture', value: 'Decoder-Only' },
                                { icon: <Binary size={16} />, label: 'Inference', value: 'Zero-Shot' }
                            ].map((s, i) => (
                                <div key={i} className="flex items-center space-x-4">
                                    <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400">
                                        {s.icon}
                                    </div>
                                    <div>
                                        <p className="text-[8px] font-black uppercase text-slate-400 tracking-widest">{s.label}</p>
                                        <p className="text-sm font-black text-slate-900 uppercase tracking-tighter">{s.value}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default TimesFMEngine;
