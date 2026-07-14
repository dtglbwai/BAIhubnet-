import React, { useState } from 'react';
import { Search, Sparkles, FileText } from 'lucide-react';

const GenSparkLab: React.FC = () => {
    const [query, setQuery] = useState('');
    const [result, setResult] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    const runResearch = async () => {
        if (!query) return;
        setIsLoading(true);
        try {
            const response = await fetch('/api/genspark-research', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ query }),
            });
            const data = await response.json();
            setResult(data.research);
        } catch (error) {
            console.error('Research error:', error);
            setResult('Failed to generate Sparkpage.');
        }
        setIsLoading(false);
    };

    return (
        <div className="p-10 bg-slate-50 min-h-screen space-y-8">
            <header className="text-center space-y-2">
                <h1 className="text-4xl font-black uppercase tracking-tighter">GenSpark Lab</h1>
                <p className="text-slate-600">AI-generated Sparkpages for any research query.</p>
            </header>

            <div className="max-w-4xl mx-auto space-y-6">
                <div className="flex gap-4 p-2 bg-white rounded-2xl shadow-sm border border-slate-100">
                    <input
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="What do you want to research?"
                        className="flex-grow p-3 bg-transparent outline-none"
                    />
                    <button
                        onClick={runResearch}
                        disabled={isLoading}
                        className="bg-indigo-600 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-indigo-700"
                    >
                        {isLoading ? <Sparkles className="animate-spin" /> : <Search size={18} />}
                        Spark
                    </button>
                </div>

                {result && (
                    <div className="p-8 bg-white rounded-3xl shadow-sm border border-slate-100 space-y-4">
                        <h2 className="text-2xl font-black flex items-center gap-2"><FileText /> Sparkpage</h2>
                        <div className="prose prose-slate max-w-none text-slate-700 whitespace-pre-line">{result}</div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default GenSparkLab;
