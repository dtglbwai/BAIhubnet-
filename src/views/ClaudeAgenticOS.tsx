import React, { useState } from 'react';
import { Terminal, FileText, Bot, Play } from 'lucide-react';

const ClaudeAgenticOS: React.FC = () => {
  const [command, setCommand] = useState('');
  const [output, setOutput] = useState<string[]>(['OS initialized...', 'System ready.']);

  const executeCommand = () => {
    if (!command.trim()) return;
    setOutput(prev => [...prev, `> ${command}`, `Executing: ${command}...`, 'Success: Command executed.']);
    setCommand('');
  };

  return (
    <div className="p-8 bg-slate-950 text-slate-100 min-h-screen font-mono">
      <header className="flex items-center gap-4 mb-8 border-b border-slate-800 pb-4">
        <Bot className="text-emerald-400" size={32} />
        <h1 className="text-3xl font-black tracking-tighter text-white">Claude Agentic OS</h1>
      </header>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-slate-900 p-6 rounded-2xl border border-slate-800">
          <div className="flex items-center justify-between mb-4">
            <h2 className="flex items-center gap-2 font-bold"><Terminal size={18} /> Terminal</h2>
          </div>
          <div className="h-64 overflow-y-auto mb-4 bg-black p-4 rounded-lg text-emerald-300 text-sm">
            {output.map((line, i) => <div key={i}>{line}</div>)}
          </div>
          <div className="flex gap-2">
            <input 
              value={command} 
              onChange={e => setCommand(e.target.value)}
              className="flex-grow bg-slate-800 p-2 rounded text-white"
              placeholder="Enter command..."
            />
            <button onClick={executeCommand} className="bg-emerald-600 p-2 rounded text-white"><Play size={18} /></button>
          </div>
        </div>
        
        <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800">
          <h2 className="flex items-center gap-2 font-bold mb-4"><FileText size={18} /> File System</h2>
          <ul className="space-y-2 text-sm text-slate-400">
            <li>/root/agent/</li>
            <li>/root/data/</li>
            <li>/root/config.yaml</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ClaudeAgenticOS;
