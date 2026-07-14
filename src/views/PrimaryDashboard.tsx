import React, { useState } from 'react';
import { Database, Workflow, Terminal, Zap, Layers } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

const data = [
  { name: 'Repo', activity: 400, efficiency: 240 },
  { name: 'Data', activity: 300, efficiency: 139 },
  { name: 'Auto', activity: 600, efficiency: 480 },
  { name: 'Flow', activity: 450, efficiency: 390 },
  { name: 'Cmd', activity: 200, efficiency: 100 },
];

const PrimaryDashboard: React.FC = () => {
  const [refreshCount, setRefreshCount] = useState(0);

  const handleRefresh = () => {
    setRefreshCount(prev => prev + 1);
  };

  const sections = [
    { title: 'Project Repository', icon: <Layers size={24} />, description: 'Core application structure and source code organization.', color: 'text-blue-500' },
    { title: 'Data Centre', icon: <Database size={24} />, description: 'Firestore schema, data access, and persistence management.', color: 'text-emerald-500' },
    { title: 'Automation Hub', icon: <Zap size={24} />, description: 'Core n8n-style automation logic, task orchestration.', color: 'text-amber-500' },
    { title: 'Workflow System', icon: <Workflow size={24} />, description: 'API orchestration, request routing, and pipelines.', color: 'text-indigo-500' },
    { title: 'Command Execution', icon: <Terminal size={24} />, description: 'Secure execution environment.', color: 'text-rose-500' },
    { title: 'AI Intelligence Layers', icon: <Layers size={24} />, description: 'Visualizing LLM/RAG/Agent layers.', color: 'text-purple-500' },
  ];

  return (
    <div className="p-8 space-y-8 bg-slate-50 min-h-screen">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tighter">BAI HUBNET CONSOLE</h1>
          <p className="text-slate-500 mt-2 font-medium">Industry standard AI automation dashboard for integrated project management.</p>
        </div>
        <button 
          onClick={handleRefresh}
          className="bg-slate-900 text-white px-6 py-3 rounded-full font-bold hover:bg-slate-700 transition-all flex items-center gap-2"
        >
          <Zap size={18} className={refreshCount > 0 ? "animate-spin" : ""} />
          Refresh Metrics
        </button>
      </header>
      
      {/* Automation Status Panel */}
      <section className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4">
        <h3 className="text-xl font-black text-slate-900">Automation Engine Status</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="p-4 bg-emerald-50 rounded-2xl flex items-center justify-between">
            <span className="font-bold text-emerald-900">Active Workflows</span>
            <span className="text-2xl font-black text-emerald-600">12</span>
          </div>
          <div className="p-4 bg-blue-50 rounded-2xl flex items-center justify-between">
            <span className="font-bold text-blue-900">Executions/Min</span>
            <span className="text-2xl font-black text-blue-600">45</span>
          </div>
          <div className="p-4 bg-amber-50 rounded-2xl flex items-center justify-between">
            <span className="font-bold text-amber-900">Pending</span>
            <span className="text-2xl font-black text-amber-600">3</span>
          </div>
          <div className="p-4 bg-rose-50 rounded-2xl flex items-center justify-between">
            <span className="font-bold text-rose-900">Failures</span>
            <span className="text-2xl font-black text-rose-600">0</span>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {sections.map((section, idx) => (
          <div key={idx} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl hover:border-blue-100 transition-all cursor-pointer group">
            <div className={`mb-4 ${section.color} group-hover:scale-110 transition-transform`}>{section.icon}</div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">{section.title}</h3>
            <p className="text-slate-600 text-sm">{section.description}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
          <h3 className="text-lg font-bold text-slate-900 mb-4">Activity Metrics</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="activity" fill="#6366f1" />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
          <h3 className="text-lg font-bold text-slate-900 mb-4">Efficiency Trends</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="efficiency" stroke="#f59e0b" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default PrimaryDashboard;
