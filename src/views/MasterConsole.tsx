import React from 'react';
import { Bot, Workflow, Cpu } from 'lucide-react';
import { View } from '../types';

interface ConsoleTool {
  id: string;
  label: string;
  icon: React.ReactNode;
  color: string;
  desc: string;
}

const MasterConsole: React.FC<{ setView: (view: View) => void }> = ({ setView }) => {
  const tools: ConsoleTool[] = [
    { id: 'ai_resource_hub', label: 'AI Resource Hub', icon: <Cpu size={24} />, color: 'bg-indigo-600', desc: 'Manage Models & Workstation' },
    { id: 'ai_automation_lab', label: 'AI Automation Lab', icon: <Workflow size={24} />, color: 'bg-emerald-600', desc: 'Workflow Orchestration' },
    { id: 'agent_console', label: 'Agent Console', icon: <Bot size={24} />, color: 'bg-amber-500', desc: 'Active Agent Control' },
  ];

  return (
    <div className="p-8 space-y-8 bg-slate-50 min-h-screen">
      <header>
        <h1 className="text-4xl font-black text-slate-900 tracking-tighter">Interactive Master Console</h1>
        <p className="text-slate-500 font-medium">Orchestrate all available automation and intelligence tools.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {tools.map(tool => (
            <button key={tool.id} onClick={() => setView(tool.id as View)} className="text-left bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4 hover:shadow-md transition">
                <div className={`p-4 ${tool.color} text-white rounded-2xl w-fit`}>{tool.icon}</div>
                <h3 className="text-xl font-bold">{tool.label}</h3>
                <p className="text-sm text-slate-500 font-medium">{tool.desc}</p>
            </button>
        ))}
      </div>
    </div>
  );
};

export default MasterConsole;
