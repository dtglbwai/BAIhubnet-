import React from 'react';
import { Target, Zap, Rocket, BarChart3, Users } from 'lucide-react';

const SAAS_CORE_PILLARS = [
    {
        title: 'Niche Problem Solving',
        description: 'Focus on high-value, specific industry pain points rather than broad, generic tools.',
        icon: <Target className="text-blue-500" />
    },
    {
        title: 'Automation-First',
        description: 'Leverage AI and low-code integrations to minimize manual overhead in delivering services.',
        icon: <Zap className="text-amber-500" />
    },
    {
        title: 'Scalable Delivery',
        description: 'Build systems that allow serving 10x more clients without linear cost increases.',
        icon: <Rocket className="text-emerald-500" />
    },
    {
        title: 'Data-Driven Insights',
        description: 'Provide measurable ROI and clear reporting dashboards to clients to justify subscription costs.',
        icon: <BarChart3 className="text-purple-500" />
    },
    {
        title: 'Community & Trust',
        description: 'Establish authority through content and build a loyal customer base.',
        icon: <Users className="text-rose-500" />
    }
];

const KartikNaiduSaaSModel: React.FC = () => {
    return (
        <div className="p-8 space-y-8 bg-slate-50 min-h-screen">
            <header className="space-y-2">
                <h1 className="text-3xl font-black text-slate-950 tracking-tighter">AI-Enabled SaaS Model</h1>
                <p className="text-slate-600 font-medium">Core framework for building sustainable, high-impact AI SaaS ventures.</p>
            </header>

            <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {SAAS_CORE_PILLARS.map((pillar, i) => (
                    <div key={i} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex flex-col gap-4">
                        <div className="p-3 bg-slate-100 rounded-2xl w-fit">
                            {pillar.icon}
                        </div>
                        <div>
                            <h3 className="font-black text-slate-950 text-lg">{pillar.title}</h3>
                            <p className="text-sm text-slate-600 mt-1">{pillar.description}</p>
                        </div>
                    </div>
                ))}
            </section>
        </div>
    );
};

export default KartikNaiduSaaSModel;
