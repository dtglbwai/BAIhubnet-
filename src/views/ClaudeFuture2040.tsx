import React from 'react';
import { Rocket, BrainCircuit, Globe, Zap, ShieldCheck } from 'lucide-react';

const ClaudeFuture2040: React.FC = () => {
    const plans = [
        {
            title: 'Universal Agent Orchestration',
            description: 'Agents orchestrating agents across all digital environments, managing complex cross-platform workflows autonomously.',
            icon: <Zap size={24} className="text-amber-500" />
        },
        {
            title: 'Physical Reality Integration',
            description: 'Direct interfaces with robotics and IoT, allowing AI to manipulate the physical world with precision and safety.',
            icon: <Globe size={24} className="text-sky-500" />
        },
        {
            title: 'Autonomous Self-Evolution',
            description: 'Systems that rewrite their own architecture to optimize for efficiency, accuracy, and novel problem solving.',
            icon: <BrainCircuit size={24} className="text-purple-500" />
        },
        {
            title: 'Cognitive Integrity & Safety',
            description: 'Inherent, adaptive guardrails that evolve in real-time to align with shifting ethical and functional standards.',
            icon: <ShieldCheck size={24} className="text-emerald-500" />
        }
    ];

    return (
        <div className="p-8 space-y-8 bg-slate-50 min-h-screen">
            <header className="space-y-2">
                <h1 className="text-3xl font-black text-slate-950 tracking-tighter">Claude AI: 2040 Vision</h1>
                <p className="text-slate-600 font-medium">The path to autonomous, integrated, and self-evolving intelligence.</p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {plans.map((plan, index) => (
                    <div key={index} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4 hover:shadow-md transition-shadow">
                        <div className="p-3 bg-slate-100 w-12 h-12 rounded-2xl flex items-center justify-center">
                            {plan.icon}
                        </div>
                        <h3 className="font-bold text-xl text-slate-900">{plan.title}</h3>
                        <p className="text-sm text-slate-600 leading-relaxed">{plan.description}</p>
                    </div>
                ))}
            </div>

            <section className="bg-indigo-950 p-8 rounded-3xl text-white space-y-4">
                <h2 className="text-2xl font-bold flex items-center gap-2"><Rocket size={24} /> The 2040 Commitment</h2>
                <p className="text-indigo-200">By 2040, Claude aims to be the primary substrate for human-machine collaboration, seamlessly enabling humanity to achieve goals that were previously unimaginable, through hyper-efficient autonomous systems.</p>
            </section>
        </div>
    );
};

export default ClaudeFuture2040;
