import React, { useState } from 'react';
import { Cpu, RefreshCw, Layers, Shield, Plus, Trash2 } from 'lucide-react';

export const OmniRouteLab = () => {
  const [activeProvider, setActiveProvider] = useState("Claude 3.5 Sonnet");
  const [providers, setProviders] = useState([
      { id: 1, name: "Claude 3.5 Sonnet", weight: 60 },
      { id: 2, name: "Gemini 1.5 Pro", weight: 40 },
  ]);
  const [newProvider, setNewProvider] = useState("");

  const addProvider = () => {
      if (!newProvider) return;
      setProviders([...providers, { id: Date.now(), name: newProvider, weight: 10 }]);
      setNewProvider("");
  };

  const removeProvider = (id: number) => {
      setProviders(providers.filter(p => p.id !== id));
  };

  return (
    <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 mt-8">
      <h2 className="text-2xl font-bold mb-6 text-slate-950 flex items-center gap-3">
        <Cpu className="text-indigo-600" />
        OmniRoute AI Gateway
      </h2>
      
      <div className="bg-slate-50 p-6 rounded-xl border border-slate-100 space-y-6">
        <div className="flex justify-between items-center">
            <span className="font-semibold text-slate-700 flex items-center gap-2"><Layers size={18} /> Provider Pool</span>
            <div className="px-3 py-1 rounded-full text-sm font-medium bg-emerald-100 text-emerald-700">
                Active: {activeProvider}
            </div>
        </div>
        
        <div className="space-y-4">
            {providers.map(p => (
                <div key={p.id} className="flex items-center justify-between bg-white p-3 rounded-lg border border-slate-200">
                    <span className="font-medium text-slate-900">{p.name} ({p.weight}%)</span>
                    <button onClick={() => removeProvider(p.id)} className="text-slate-400 hover:text-red-500"><Trash2 size={16} /></button>
                </div>
            ))}
            <div className="flex gap-2">
                <input 
                    value={newProvider}
                    onChange={(e) => setNewProvider(e.target.value)}
                    placeholder="Add provider name..."
                    className="flex-grow p-2 rounded-lg border border-slate-200 outline-none"
                />
                <button onClick={addProvider} className="p-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"><Plus size={18} /></button>
            </div>
        </div>

        <div className="flex items-center gap-4 bg-white p-4 rounded-lg border border-slate-200">
            <Shield className="text-blue-500" />
            <div>
                <div className="font-semibold text-slate-900">Auto-Fallback Active</div>
                <div className="text-slate-500 text-sm">Switching to next provider in 8ms if quota exceeded.</div>
            </div>
        </div>
        <button className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold bg-indigo-600 text-white hover:bg-indigo-700 transition">
            <RefreshCw size={18} />
            Refresh Provider Pool
        </button>
      </div>
    </div>
  );
};
