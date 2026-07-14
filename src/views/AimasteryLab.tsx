import React, { useState } from 'react';
import { Youtube, Search, Bot, Zap, Palette, TrendingUp } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

const CATEGORIES = [
  { id: 'automation', label: 'AI Automation', icon: <Zap size={20} /> },
  { id: 'design', label: 'Visual AI Design', icon: <Palette size={20} /> },
  { id: 'tech', label: 'AI Trends', icon: <TrendingUp size={20} /> },
];

const AimasteryLab: React.FC = () => {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleGetSuggestions = async (topic?: string) => {
    setLoading(true);
    try {
      const response = await fetch('/api/aimastery/suggestions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: topic || query }),
      });
      
      if (!response.ok) {
        throw new Error(`Server returned ${response.status}: ${response.statusText}`);
      }

      const data = await response.json();
      setSuggestions(data.suggestions);
    } catch (error) {
      console.error('Failed to get suggestions', error);
      setSuggestions('Error fetching suggestions. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8 space-y-8 bg-slate-50 min-h-screen">
      <header className="flex items-center gap-4">
        <Youtube className="text-red-600" size={40} />
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tighter">AImastery Agent Lab</h1>
          <p className="text-slate-500 font-medium">Explore AI mastery workflows, tools, and automation insights.</p>
        </div>
      </header>
      
      <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm space-y-8">
        <div className="grid grid-cols-3 gap-4">
            {CATEGORIES.map(cat => (
                <button 
                    key={cat.id} 
                    onClick={() => handleGetSuggestions(cat.label)}
                    className="flex flex-col items-center gap-3 p-6 rounded-2xl border border-slate-100 bg-slate-50 hover:bg-red-50 hover:border-red-200 transition-all text-slate-700 hover:text-red-700"
                >
                    {cat.icon}
                    <span className="font-bold">{cat.label}</span>
                </button>
            ))}
        </div>

        <div className="flex gap-4">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Or ask about a specific AI automation..."
            className="flex-1 p-4 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-red-500"
          />
          <button
            onClick={() => handleGetSuggestions()}
            disabled={loading}
            className="px-6 py-4 bg-red-600 text-white rounded-xl font-bold flex items-center gap-2 hover:bg-red-700 disabled:opacity-50"
          >
            <Search size={20} />
            {loading ? 'Analyzing...' : 'Get Suggestions'}
          </button>
        </div>

        {suggestions && (
          <div className="prose prose-slate max-w-none pt-6 border-t border-slate-100">
            <div className="flex items-center gap-2 text-slate-900 font-bold mb-4">
                <Bot size={24} className="text-red-600" />
                <h2>Insights & Agent Workflows</h2>
            </div>
            <ReactMarkdown>{suggestions}</ReactMarkdown>
          </div>
        )}
      </div>
    </div>
  );
};

export default AimasteryLab;
