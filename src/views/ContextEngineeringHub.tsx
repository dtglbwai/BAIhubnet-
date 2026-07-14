import React from 'react';
import { Database, Zap, AlertTriangle, CheckCircle, BookOpen } from 'lucide-react';

const ContextEngineeringHub: React.FC = () => {
    return (
        <div className="p-8 space-y-8 bg-slate-50 min-h-screen">
            <header className="space-y-2">
                <h1 className="text-3xl font-black text-slate-950 tracking-tighter">Context Engineering Hub</h1>
                <p className="text-slate-600 font-medium">Design the entire information ecosystem the model draws from.</p>
            </header>

            <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4">
                    <h3 className="font-bold text-lg flex items-center gap-2 text-sky-900"><BookOpen size={18} /> What it is</h3>
                    <p className="text-sm text-slate-600">Designing the entire information ecosystem the model draws from—not just the prompt, but the curated context window.</p>
                </div>
                <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4">
                    <h3 className="font-bold text-lg flex items-center gap-2 text-sky-900"><Zap size={18} /> When to use it</h3>
                    <p className="text-sm text-slate-600">When running multi-step workflows or needing consistent, persona-aware outputs at scale.</p>
                </div>
            </section>

            <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-emerald-50 p-6 rounded-3xl border border-emerald-100 space-y-2">
                    <h3 className="font-bold flex items-center gap-2 text-emerald-900"><CheckCircle size={18} /> Pros</h3>
                    <ul className="list-disc pl-5 text-sm text-emerald-800 space-y-1">
                        <li>Compounds over time.</li>
                        <li>Consistent output without re-explaining.</li>
                        <li>Works across the whole session.</li>
                    </ul>
                </div>
                <div className="bg-rose-50 p-6 rounded-3xl border border-rose-100 space-y-2">
                    <h3 className="font-bold flex items-center gap-2 text-rose-900"><AlertTriangle size={18} /> Cons</h3>
                    <ul className="list-disc pl-5 text-sm text-rose-800 space-y-1">
                        <li>Takes 30–60 minutes of setup.</li>
                        <li>Context rot if not maintained/pruned.</li>
                        <li>Not self-correcting (still one-shot level).</li>
                    </ul>
                </div>
            </section>

            <section className="bg-indigo-50 p-6 rounded-3xl border border-indigo-100 space-y-4">
                <h3 className="font-bold text-lg flex items-center gap-2 text-indigo-900"><Database size={18} /> Power Move</h3>
                <p className="text-sm text-indigo-800">Build a Claude Project with <strong>identity doc + voice doc + anti-AI file</strong>. Feed it 15 writing samples. Done in one hour. Works all year.</p>
            </section>
        </div>
    );
};

export default ContextEngineeringHub;
