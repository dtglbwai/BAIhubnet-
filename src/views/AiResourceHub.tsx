import React from 'react';
import { Cpu, Database, Zap, Link as LinkIcon } from 'lucide-react';

const AiResourceHub: React.FC = () => {
  const models = ['Minimax M3', 'Kimi K2.6', 'GLM 5.1', 'DeepSeek V4 Pro', 'Mistral'];
  const localModels = [
    { name: 'Qwen 3', bestFor: 'All-rounder' },
    { name: 'DeepSeek R1', bestFor: 'Reasoning/Code' },
    { name: 'Llama 3.3', bestFor: 'General' },
    { name: 'Mistral Large 2', bestFor: 'Writing' },
    { name: 'Gemma 2', bestFor: 'Efficiency' },
  ];

  return (
    <div className="p-8 space-y-8 bg-slate-50 min-h-screen">
      <header>
        <h1 className="text-4xl font-black text-slate-900 tracking-tighter">AI Resource & Workstation Hub</h1>
        <p className="text-slate-500 font-medium">Resources for free LLMs and local AI workstation setup.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <section className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm space-y-6">
          <h2 className="text-2xl font-bold flex items-center gap-3"><Zap className="text-indigo-600"/> Free LLM Models</h2>
          <div className="grid grid-cols-2 gap-4">
            {models.map(m => (
                <div key={m} className="p-4 bg-slate-50 rounded-2xl font-bold">{m}</div>
            ))}
          </div>
          <div className="space-y-2">
            <a href="http://freellm.net" target="_blank" className="flex items-center gap-2 text-indigo-600 font-bold hover:underline"><LinkIcon size={16}/> FreeLLM Portal</a>
            <a href="https://github.com/cheahjs/free-llm-api-resources" target="_blank" className="flex items-center gap-2 text-indigo-600 font-bold hover:underline"><LinkIcon size={16}/> GitHub API Resources</a>
          </div>
        </section>

        <section className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm space-y-6">
          <h2 className="text-2xl font-bold flex items-center gap-3"><Cpu className="text-emerald-600"/> Local AI Stack (2026)</h2>
          <div className="grid grid-cols-2 gap-4">
            {['Open WebUI', 'AnythingLLM', 'Ollama', 'MLX'].map(item => (
                <div key={item} className="p-4 bg-emerald-50 rounded-2xl text-emerald-800 font-bold">{item}</div>
            ))}
          </div>
        </section>

        <section className="col-span-full bg-white p-8 rounded-3xl border border-slate-100 shadow-sm space-y-6">
          <h2 className="text-2xl font-bold flex items-center gap-3"><Database className="text-orange-600"/> Recommended Local Models</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {localModels.map(m => (
                <div key={m.name} className="p-4 border border-slate-100 rounded-2xl space-y-2">
                    <h3 className="font-bold text-lg">{m.name}</h3>
                    <p className="text-xs text-slate-500 font-bold uppercase">{m.bestFor}</p>
                </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default AiResourceHub;
