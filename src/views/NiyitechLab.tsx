import React, { useState } from 'react';
import { Bot, Brain, Zap } from 'lucide-react';

const NiyitechLab: React.FC = () => {
  const [suggestion, setSuggestion] = useState<string | null>(null);

  const generateAIConcept = () => {
    const concepts = [
      'Automated Video Editing with AI Agent',
      'AI-Powered Code Review Pipeline',
      'Personalized Learning Path Generator',
      'Real-time AI Sentiment Analyzer for Social Media',
      'Autonomous Market Research Agent'
    ];
    setSuggestion(concepts[Math.floor(Math.random() * concepts.length)]);
  };

  return (
    <div className="p-12 space-y-10 bg-slate-50 min-h-screen">
      <header className="flex items-center gap-6">
        <div className="p-4 bg-indigo-600 rounded-3xl text-white">
          <Brain size={40} />
        </div>
        <div>
          <h1 className="text-5xl font-black text-slate-900 tracking-tighter">Niyitech AI Lab</h1>
          <p className="text-slate-500 font-bold uppercase tracking-widest text-sm mt-1">Exploring AI Trends & Concepts</p>
        </div>
      </header>
      
      <div className="bg-white p-12 rounded-[3rem] border border-slate-100 shadow-xl space-y-8">
        <h2 className="text-3xl font-black text-slate-900 tracking-tighter">AI Suggestion Engine</h2>
        <button
          onClick={generateAIConcept}
          className="px-8 py-4 bg-slate-900 text-white rounded-2xl font-black uppercase tracking-widest text-xs flex items-center gap-3 hover:bg-indigo-600 transition-all shadow-lg"
        >
          <Zap size={18} />
          Discover AI Concept
        </button>

        {suggestion && (
          <div className="p-8 bg-indigo-50 border-l-4 border-indigo-600 rounded-r-2xl animate-in zoom-in duration-300">
            <div className="flex items-center gap-3 text-indigo-900 font-black text-xl mb-2">
              <Bot className="text-indigo-600" />
              {suggestion}
            </div>
            <p className="text-indigo-700 font-medium">This concept leverages current AI advancements to automate workflows and enhance productivity, inspired by Niyitech tutorials.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default NiyitechLab;
