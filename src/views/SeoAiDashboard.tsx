import React from 'react';
import { 
    BarChart3, 
    ShieldCheck, 
    FileText, 
    Brain, 
    Cpu,
    TrendingUp
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
    { name: 'Jan', visibility: 4000 },
    { name: 'Feb', visibility: 3000 },
    { name: 'Mar', visibility: 2000 },
    { name: 'Apr', visibility: 2780 },
    { name: 'May', visibility: 1890 },
    { name: 'Jun', visibility: 2390 },
    { name: 'Jul', visibility: 3490 },
];

const SeoAiDashboard: React.FC = () => {
    return (
        <div className="p-8 space-y-8 bg-slate-50 min-h-screen">
            <header className="space-y-2">
                <h1 className="text-3xl font-black text-slate-950 tracking-tighter">SEO AI OPTIMIZATION DASHBOARD</h1>
                <p className="text-slate-600 font-medium">Standard SEO tools integrated with next-gen AI search engine grounding analysis.</p>
            </header>

            <section className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {[
                    { title: 'Standard Rankings', val: '42', icon: <BarChart3 />, color: 'text-amber-500' },
                    { title: 'AI Grounding Score', val: '88/100', icon: <Brain />, color: 'text-indigo-500' },
                    { title: 'Tech Health', val: '99%', icon: <ShieldCheck />, color: 'text-emerald-500' },
                    { title: 'AI Traffic Index', val: '+12%', icon: <TrendingUp />, color: 'text-blue-500' },
                ].map((stat, i) => (
                    <div key={i} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
                        <div className={`p-3 bg-slate-50 rounded-2xl w-fit ${stat.color} mb-4`}>
                            {stat.icon}
                        </div>
                        <h3 className="text-sm font-bold text-slate-500">{stat.title}</h3>
                        <p className="text-2xl font-black text-slate-950 mt-1">{stat.val}</p>
                    </div>
                ))}
            </section>

            <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
                    <h3 className="font-black text-slate-950 mb-6">AI Search Visibility Trends</h3>
                    <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={data}>
                                <defs>
                                    <linearGradient id="colorVis" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#6366f1" stopOpacity={0.8}/>
                                        <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                <XAxis dataKey="name" />
                                <YAxis />
                                <Tooltip />
                                <Area type="monotone" dataKey="visibility" stroke="#6366f1" fillOpacity={1} fill="url(#colorVis)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-6">
                    <h3 className="font-black text-slate-950">AI Content Optimizer</h3>
                    <div className="space-y-4">
                        <div className="flex gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                            <Cpu className="text-indigo-500 mt-1" />
                            <div>
                                <h4 className="font-bold text-slate-950">LLM Grounding Audit</h4>
                                <p className="text-sm text-slate-600">Scan content for AI search engine compatibility.</p>
                            </div>
                        </div>
                        <div className="flex gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                            <FileText className="text-amber-500 mt-1" />
                            <div>
                                <h4 className="font-bold text-slate-950">Standard Keyword Density</h4>
                                <p className="text-sm text-slate-600">Analyze traditional keyword optimization.</p>
                            </div>
                        </div>
                        <button className="w-full bg-slate-950 text-white font-bold py-3 rounded-xl hover:bg-slate-800 transition">
                            Run AI Audit
                        </button>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default SeoAiDashboard;
