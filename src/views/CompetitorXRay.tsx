import React, { useState } from 'react';
import { Search, BarChart2, ShieldAlert, Target } from 'lucide-react';

const CompetitorXRay: React.FC = () => {
    const [competitorUrl, setCompetitorUrl] = useState('');
    const [analysis, setAnalysis] = useState<{ strengths: string[]; weaknesses: string[]; opportunity: string } | null>(null);
    const [loading, setLoading] = useState(false);

    const handleAnalyze = () => {
        setLoading(true);
        setTimeout(() => {
            setAnalysis({
                strengths: ['Strong SEO', 'High conversion rate', 'Engaging content'],
                weaknesses: ['Slow page load', 'Limited social presence', 'High bounce rate'],
                opportunity: 'Fill the gap in mobile responsiveness'
            });
            setLoading(false);
        }, 2000);
    };

    return (
        <div className="p-8 space-y-8 bg-slate-50 min-h-screen">
            <header className="space-y-2">
                <h1 className="text-3xl font-black text-slate-950 tracking-tighter">Competitor X-Ray</h1>
                <p className="text-slate-600 font-medium">Analyze competitor strengths and weaknesses.</p>
            </header>

            <section className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4">
                <div className="flex gap-4">
                    <input 
                        value={competitorUrl}
                        onChange={(e) => setCompetitorUrl(e.target.value)}
                        placeholder="Enter competitor URL..."
                        className="flex-grow p-4 rounded-xl border border-slate-200 outline-none"
                    />
                    <button 
                        onClick={handleAnalyze}
                        disabled={loading}
                        className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-6 py-3 rounded-xl transition flex items-center gap-2"
                    >
                        {loading ? 'Analyzing...' : <><Search size={18} /> Analyze</>}
                    </button>
                </div>
            </section>

            {analysis && (
                <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-emerald-50 p-6 rounded-3xl border border-emerald-100 space-y-2">
                        <h3 className="font-bold flex items-center gap-2 text-emerald-900"><BarChart2 size={18} /> Strengths</h3>
                        <ul className="list-disc pl-5 text-sm text-emerald-800">
                            {analysis.strengths.map((s: string, i: number) => <li key={i}>{s}</li>)}
                        </ul>
                    </div>
                    <div className="bg-rose-50 p-6 rounded-3xl border border-rose-100 space-y-2">
                        <h3 className="font-bold flex items-center gap-2 text-rose-900"><ShieldAlert size={18} /> Weaknesses</h3>
                        <ul className="list-disc pl-5 text-sm text-rose-800">
                            {analysis.weaknesses.map((w: string, i: number) => <li key={i}>{w}</li>)}
                        </ul>
                    </div>
                    <div className="bg-amber-50 p-6 rounded-3xl border border-amber-100 space-y-2">
                        <h3 className="font-bold flex items-center gap-2"><Target size={18} /> Opportunity</h3>
                        <p className="text-sm text-amber-800">{analysis.opportunity}</p>
                    </div>
                </section>
            )}
        </div>
    );
};

export default CompetitorXRay;
