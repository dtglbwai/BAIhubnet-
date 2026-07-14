import React from 'react';
import { Award, Trophy } from 'lucide-react';

const AWARDS = [
    { title: 'AI Excellence Award 2026', org: 'Global Tech Council', year: '2026' },
    { title: 'Top Innovation in Agentic Systems', org: 'MTW Labs', year: '2025' },
    { title: 'Sustainable AI Achievement', org: 'GreenTech Awards', year: '2025' },
    { title: 'Best Cloud Native Integration', org: 'CloudSummit', year: '2024' },
];

const MtwAwards: React.FC = () => {
    return (
        <div className="p-8 space-y-8 bg-slate-50 min-h-screen">
            <header className="space-y-4">
                <h1 className="text-4xl font-black text-slate-950 tracking-tighter">MTW AI Excellence Awards 2026</h1>
                <p className="text-xl text-slate-600 font-medium max-w-3xl">
                    Celebrating the people and companies shaping the future of AI. 🏆 The MTW AI Excellence Awards 2026 recognized breakthrough innovations across 10+ categories, bringing together founders, innovators, and industry leaders for a night of recognition and impact. Awards by tech entrepreneur association of Mumbai.
                </p>
                <p className="text-slate-500 italic font-semibold">Here's a look back at the highlights. ⚡</p>
                <div className="flex gap-4 text-indigo-600 font-bold">
                    <span>#MTW2026</span>
                    <span>#AIExcellenceAwards</span>
                    <span>#AIInAction</span>
                </div>
            </header>

            <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {AWARDS.map((award, i) => (
                    <div key={i} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex flex-col gap-4">
                        <div className="p-3 bg-indigo-50 text-indigo-600 rounded-2xl w-fit">
                            <Award size={24} />
                        </div>
                        <div>
                            <h3 className="font-black text-slate-950 text-lg">{award.title}</h3>
                            <p className="text-sm text-slate-500">{award.org}</p>
                        </div>
                        <div className="mt-auto pt-4 border-t border-slate-100 flex justify-between items-center text-sm font-bold text-slate-400">
                            <span>{award.year}</span>
                            <Trophy size={18} className="text-amber-500"/>
                        </div>
                    </div>
                ))}
            </section>
        </div>
    );
};

export default MtwAwards;
