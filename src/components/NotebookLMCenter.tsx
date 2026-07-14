import React, { useState } from 'react';
import { BookOpen, Sparkles, MessageSquare, BrainCircuit, Loader2 } from 'lucide-react';

export const NotebookLMCenter = () => {
  const [sourceText, setSourceText] = useState('');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);
  const [persona, setPersona] = useState('Research Assistant');

  const processText = async (action: string) => {
    setLoading(true);
    setResult('');
    try {
      const response = await fetch('/api/notebook/process', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action, text: sourceText, persona })
      });
      const data = await response.json();
      setResult(data.result);
    } catch (err) {
      console.error('NotebookLM process error:', err);
      setResult('Error processing request.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 mt-8">
      <h2 className="text-2xl font-bold mb-6 text-slate-950 flex items-center gap-2">
        <BookOpen className="text-emerald-600" />
        NotebookLM Concept Center
      </h2>
      <div className="mb-4">
        <label className="block text-sm font-medium text-slate-700 mb-1">Select Expert Persona</label>
        <select 
          value={persona}
          onChange={(e) => setPersona(e.target.value)}
          className="w-full p-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-emerald-200"
        >
          <option>Research Assistant</option>
          <option>Tech Consultant</option>
          <option>Creative Writer</option>
          <option>Editor</option>
        </select>
      </div>
      <textarea
        className="w-full h-40 p-4 border border-slate-200 rounded-lg mb-4 focus:ring-2 focus:ring-emerald-200"
        placeholder="Paste your sources, notes, or text here..."
        value={sourceText}
        onChange={(e) => setSourceText(e.target.value)}
      />
      <div className="flex gap-2 flex-wrap mb-6">
        {[
          { label: 'Summarize', action: 'summarize', icon: BookOpen },
          { label: 'Explain', action: 'explain', icon: MessageSquare },
          { label: 'Generate Ideas', action: 'generate', icon: Sparkles },
          { label: 'Create Quiz', action: 'quiz', icon: BrainCircuit },
        ].map((item) => (
          <button
            key={item.action}
            onClick={() => processText(item.action)}
            disabled={loading || !sourceText}
            className="flex items-center gap-2 px-4 py-2 bg-slate-100 hover:bg-emerald-100 text-slate-700 hover:text-emerald-800 rounded-lg transition disabled:opacity-50"
          >
            <item.icon size={16} />
            {item.label}
          </button>
        ))}
      </div>
      {loading && (
        <div className="flex items-center gap-2 text-emerald-600">
          <Loader2 className="animate-spin" /> Processing...
        </div>
      )}
      {result && (
        <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg whitespace-pre-line">
          {result}
        </div>
      )}
    </div>
  );
};
