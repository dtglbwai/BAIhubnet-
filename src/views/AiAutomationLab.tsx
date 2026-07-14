import React, { useState } from 'react';
import { Workflow, Play, Plus, Zap } from 'lucide-react';

const initialWorkflows = [
  { id: '1', name: 'Email Lead Capture', status: 'Active', triggers: 'Form Submission' },
  { id: '2', name: 'Social Media Sync', status: 'Paused', triggers: 'Daily Schedule' },
  { id: '3', name: 'Invoice Automation', status: 'Error', triggers: 'New Order' },
];

const AiAutomationLab: React.FC = () => {
  const [workflows, setWorkflows] = useState(initialWorkflows);

  const runWorkflow = (id: string) => {
    setWorkflows(workflows.map(wf => wf.id === id ? {...wf, status: 'Running...'} : wf));
    setTimeout(() => {
        setWorkflows(workflows.map(wf => wf.id === id ? {...wf, status: 'Active'} : wf));
    }, 2000);
  }

  return (
    <div className="p-8 space-y-8 bg-slate-50 min-h-screen">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tighter">AI Automation Lab</h1>
          <p className="text-slate-500 font-medium">Configure and monitor your automated workflows.</p>
        </div>
        <button className="flex items-center gap-2 bg-indigo-600 text-white px-6 py-3 rounded-full font-bold hover:bg-indigo-700">
            <Plus size={18} />
            New Workflow
        </button>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {workflows.map(workflow => (
            <div key={workflow.id} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                    <div className="p-3 bg-indigo-50 text-indigo-600 rounded-2xl"><Workflow size={24} /></div>
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                        workflow.status === 'Active' ? 'bg-green-100 text-green-700' :
                        workflow.status === 'Paused' ? 'bg-yellow-100 text-yellow-700' :
                        workflow.status === 'Running...' ? 'bg-blue-100 text-blue-700' :
                        'bg-red-100 text-red-700'
                    }`}>{workflow.status}</span>
                </div>
                <h3 className="text-xl font-bold">{workflow.name}</h3>
                <p className="text-sm text-slate-500 font-medium">Trigger: {workflow.triggers}</p>
                <div className="pt-4 border-t border-slate-100 flex gap-2">
                    <button className="flex-grow flex items-center justify-center gap-2 bg-slate-100 p-3 rounded-xl font-bold hover:bg-slate-200" onClick={() => runWorkflow(workflow.id)}>
                        <Play size={16} /> Run
                    </button>
                    <button className="flex-grow flex items-center justify-center gap-2 bg-slate-100 p-3 rounded-xl font-bold hover:bg-slate-200">
                        <Zap size={16} /> Edit
                    </button>
                </div>
            </div>
        ))}
      </div>
    </div>
  );
};

export default AiAutomationLab;
