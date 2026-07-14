import React from 'react';
import { Brain, Code, Palette, Video, Sparkles } from 'lucide-react';

const AIStackLab: React.FC = () => {
  const stack = {
    Models: ['Gemini 3 Flash', 'Gemini 3 Pro', 'Gemini', 'Gemma'],
    Design: ['Stitch', 'Whisk', 'Nanobanana'],
    Video: ['VEO 3.1', 'Flow', 'Google Vids'],
    Coding: ['Gemini CLI', 'Antigravity', 'Google ADK'],
    Research: ['NotebookLM', 'Pomelli', 'AI Mode'],
  };

  const workflows = [
    { title: 'LANE 1 - RAG', desc: 'Retrieval Augmented Generation', details: 'User Question → Query rewrite → Retrieve top-k chunks → Rerank + filter → Compose prompt → LLM answers' },
    { title: 'LANE 2 - AI Agents', desc: 'LLMs that plan + act', details: 'Plan → Reflect → Observe → Plan (Closed-loop execution)' },
    { title: 'LANE 3 - MCP', desc: 'Model Context Protocol', details: 'Standardized tool + resource access layer for LLMs' },
    { title: 'LANE 4 - A2A', desc: 'Agent-to-Agent Coordination', details: 'Discovery → Delegation → Coordination via Registry & Gateway' },
  ];

  return (
    <div className="p-8 space-y-12 bg-slate-50 min-h-screen">
      <header>
        <h1 className="text-4xl font-black text-slate-950 tracking-tighter">AI MASTERY STACK</h1>
        <p className="text-slate-600 font-medium">From research, to design, to development.</p>
      </header>

      <section>
        <h2 className="text-2xl font-bold text-slate-900 mb-6">Google AI Stack</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {Object.entries(stack).map(([category, items]) => (
            <div key={category} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4">
              <div className="flex items-center gap-2 font-bold text-slate-900">
                {category === 'Models' && <Sparkles size={20} className="text-blue-500"/>}
                {category === 'Design' && <Palette size={20} className="text-indigo-500"/>}
                {category === 'Video' && <Video size={20} className="text-emerald-500"/>}
                {category === 'Coding' && <Code size={20} className="text-amber-500"/>}
                {category === 'Research' && <Brain size={20} className="text-cyan-500"/>}
                {category}
              </div>
              <ul className="space-y-2 text-sm text-slate-600 font-medium">
                {items.map(item => <li key={item} className="bg-slate-50 p-2 rounded-lg">{item}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <h2 className="text-2xl font-bold text-slate-900">Automation Workflows</h2>
        {workflows.map((lane, idx) => (
          <div key={idx} className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-2">
            <h3 className="text-lg font-black text-slate-950">{lane.title}</h3>
            <p className="text-slate-500 font-bold">{lane.desc}</p>
            <p className="text-sm text-slate-700 bg-slate-50 p-4 rounded-xl border border-slate-100">{lane.details}</p>
          </div>
        ))}
      </section>
    </div>
  );
};

export default AIStackLab;
