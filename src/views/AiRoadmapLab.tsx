import React from 'react';
import { Target, TrendingUp, Briefcase, Users, Scale, Wrench, Database } from 'lucide-react';

const ROADMAP_ROWS = [
    { title: 'AI Strategy', icon: <Target className="text-slate-900" />, color: 'bg-slate-200' },
    { title: 'AI Value', icon: <TrendingUp className="text-blue-900" />, color: 'bg-blue-100' },
    { title: 'AI Organization', icon: <Briefcase className="text-emerald-900" />, color: 'bg-emerald-100' },
    { title: 'AI People & Culture', icon: <Users className="text-orange-900" />, color: 'bg-orange-100' },
    { title: 'AI Governance', icon: <Scale className="text-yellow-900" />, color: 'bg-yellow-100' },
    { title: 'AI Engineering', icon: <Wrench className="text-pink-900" />, color: 'bg-pink-100' },
    { title: 'AI Data', icon: <Database className="text-gray-900" />, color: 'bg-gray-200' },
];

const AiRoadmapLab: React.FC = () => {
    return (
        <div className="p-8 space-y-8 bg-slate-50 min-h-screen">
            <header className="space-y-2">
                <h1 className="text-3xl font-black text-slate-950 tracking-tighter">AI Roadmap at a Glance</h1>
                <p className="text-slate-600 font-medium">Strategic framework for scaling AI initiatives (Gartner Source).</p>
            </header>

            <section className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm overflow-x-auto">
                <table className="w-full text-sm text-left">
                    <thead>
                        <tr className="text-slate-500 uppercase tracking-wider text-xs">
                            <th className="p-4">Domain</th>
                            <th className="p-4">Initial Activities</th>
                            <th className="p-4">Advanced Activities</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y">
                        {ROADMAP_ROWS.map((row, i) => (
                            <tr key={i}>
                                <td className={`p-4 font-bold flex items-center gap-2 ${row.color} rounded-lg m-1`}>{row.icon} {row.title}</td>
                                <td className="p-4 text-slate-600">Core foundational steps...</td>
                                <td className="p-4 text-slate-600">Advanced scaling and optimization...</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </section>
        </div>
    );
};

export default AiRoadmapLab;
