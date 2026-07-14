import React, { useState } from 'react';
import { Bot, Cpu, GitBranch, Terminal, Layers, Code, Search, Database } from 'lucide-react';

const TOOLS = [
  { name: 'OpenClaw', desc: 'Personal AI Agent that lives on your device', icon: Bot, category: 'Agents', price: 'Free' },
  { name: 'n8n', desc: 'Visual workflow automation platform', icon: Layers, category: 'Automation', price: 'Freemium' },
  { name: 'Ollama', desc: 'Run powerful LLMs locally on your hardware', icon: Cpu, category: 'Models', price: 'Free' },
  { name: 'Langflow', desc: 'Drag-and-drop visual builder for AI agents', icon: GitBranch, category: 'Agents', price: 'Free' },
  { name: 'Dify', desc: 'Full-stack, prod-ready platform for AI apps', icon: Layers, category: 'Development', price: 'Freemium' },
  { name: 'LangChain', desc: 'Foundational framework for agent ecosystems', icon: GitBranch, category: 'Development', price: 'Free' },
  { name: 'Open WebUI', desc: 'Self-hosted, offline-capable ChatGPT alternative', icon: Bot, category: 'Chat', price: 'Free' },
  { name: 'DeepSeek-V3', desc: 'An open-weight LLM', icon: Cpu, category: 'Models', price: 'Free' },
  { name: 'Gemini CLI', desc: 'Google-source tool to interact with Gemini', icon: Terminal, category: 'Coding', price: 'Free' },
  { name: 'RAGFlow', desc: 'Enterprise-grade RAG engine', icon: Database, category: 'RAG', price: 'Free' },
  { name: 'Claude Code', desc: 'Agentic coding tool for entire codebase', icon: Code, category: 'Coding', price: 'Paid' },
  { name: 'CrewAI', desc: 'Lightweight library for team of AI agents', icon: Bot, category: 'Agents', price: 'Free' },
];

const CATEGORIES = ['All', 'Agents', 'Automation', 'Models', 'Development', 'Chat', 'Coding', 'RAG'];

export const TopAIToolsHub = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredTools = TOOLS.filter(
    (tool) =>
      (selectedCategory === 'All' || tool.category === selectedCategory) &&
      (tool.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        tool.desc.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="p-8 bg-slate-50 min-h-screen space-y-8">
      <header className="space-y-4">
        <h1 className="text-4xl font-black text-slate-950 tracking-tighter text-center">AI Tool Directory</h1>
        
        <div className="flex flex-col md:flex-row items-center gap-4 max-w-2xl mx-auto">
            <div className="relative flex-1 w-full">
                <Search className="absolute left-3 top-3 text-slate-400" size={20} />
                <input 
                    type="text" 
                    placeholder="Search tools..." 
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none"
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>
        </div>

        <div className="flex flex-wrap justify-center gap-2">
            {CATEGORIES.map(cat => (
                <button 
                    key={cat}
                    className={`px-4 py-2 rounded-full font-bold text-sm ${selectedCategory === cat ? 'bg-indigo-600 text-white' : 'bg-white border border-slate-200 text-slate-700 hover:border-indigo-500'}`}
                    onClick={() => setSelectedCategory(cat)}
                >
                    {cat}
                </button>
            ))}
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTools.map((tool) => (
          <div key={tool.name} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col gap-3 hover:shadow-md transition">
            <div className="flex items-center gap-3">
                <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg">
                    <tool.icon size={24} />
                </div>
                <div>
                    <h3 className="text-xl font-bold text-slate-950">{tool.name}</h3>
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">{tool.category}</span>
                </div>
            </div>
            <p className="text-slate-600 text-sm flex-1">{tool.desc}</p>
            <div className="text-xs font-bold px-3 py-1 bg-slate-100 text-slate-600 rounded-full w-fit">
                {tool.price}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
