import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Search, RefreshCw } from 'lucide-react';

const Last30DaysLab: React.FC = () => {
    const [query, setQuery] = useState('');
    const [result, setResult] = useState<string | null>(null);
    const [isSearching, setIsSearching] = useState(false);

    const handleSearch = async () => {
        if (!query) return;
        setIsSearching(true);
        setResult(null);

        try {
            const response = await fetch('/api/last30days/research', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ prompt: query })
            });
            const data = await response.json();
            setResult(data.summary);
        } catch (error) {
            console.error('Search failed:', error);
            setResult('An error occurred during research.');
        } finally {
            setIsSearching(false);
        }
    };

    return (
        <div className="space-y-12 animate-in fade-in duration-700 max-w-5xl mx-auto pb-20">
            <div className="space-y-4 pt-4">
                <h1 className="text-5xl font-black text-slate-900 tracking-tighter uppercase">Last 30 Days Research</h1>
                <p className="text-lg text-slate-500 font-medium max-w-2xl">
                    Deep research agent synthesizing grounded summaries across Reddit, X, YouTube, HN, Polymarket, and the web.
                </p>
            </div>

            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xl space-y-6">
                <div className="relative group">
                    <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-600" size={20} />
                    <input 
                        type="text"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Enter topic to research..."
                        className="w-full bg-slate-50 border border-slate-200 focus:border-indigo-500 rounded-2xl pl-16 pr-6 py-5 text-lg font-bold placeholder:text-slate-400 focus:outline-none focus:ring-4 focus:ring-indigo-500/10 transition-all"
                    />
                    <button 
                        onClick={handleSearch}
                        disabled={isSearching || !query}
                        className="absolute right-4 top-2 bottom-2 px-8 bg-indigo-600 text-white rounded-xl font-black uppercase text-xs hover:bg-indigo-700 transition-all disabled:opacity-50"
                    >
                        {isSearching ? <RefreshCw className="animate-spin" size={16} /> : 'Research'}
                    </button>
                </div>

                {result && (
                    <motion.div 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="p-8 bg-slate-900 text-slate-100 rounded-2xl font-mono text-sm leading-relaxed whitespace-pre-wrap"
                    >
                        {result}
                    </motion.div>
                )}
            </div>
        </div>
    );
};

export default Last30DaysLab;
