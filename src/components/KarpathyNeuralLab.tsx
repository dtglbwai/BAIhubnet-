import React, { useState } from 'react';
import { Network, Activity, RefreshCw } from 'lucide-react';

export const KarpathyNeuralLab = () => {
  const [loss, setLoss] = useState(1.0);
  const [training, setTraining] = useState(false);

  const performBackprop = () => {
    setTraining(true);
    // Simulate a simple gradient descent step
    setTimeout(() => {
      setLoss(prev => Math.max(0.01, prev * 0.8));
      setTraining(false);
    }, 800);
  };

    const [weights] = useState(() => [Math.random(), Math.random(), Math.random()]);

  return (
    <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 mt-8">
      <h2 className="text-2xl font-bold mb-6 text-slate-950 flex items-center gap-3">
        <Network className="text-indigo-600" />
        Karpathy Neural Lab
      </h2>
      
      <div className="bg-slate-50 p-6 rounded-xl border border-slate-100">
        <div className="flex justify-between items-center mb-6">
            <span className="font-semibold text-slate-700">Micro-Autograd Engine</span>
            <div className={`px-3 py-1 rounded-full text-sm font-medium ${training ? 'bg-indigo-100 text-indigo-700' : 'bg-slate-100 text-slate-600'}`}>
                Loss: {loss.toFixed(4)}
            </div>
        </div>
        
        <div className="grid grid-cols-3 gap-4 mb-6">
            {weights.map((w, i) => (
                <div key={i} className="bg-white p-4 rounded-lg border border-slate-200 text-center">
                    <div className="text-slate-400 text-xs mb-1">Neuron {i + 1}</div>
                    <div className="font-mono font-bold text-slate-900">w={w.toFixed(2)}</div>
                </div>
            ))}
        </div>

        <button 
            onClick={performBackprop} 
            disabled={training}
            className={`w-full flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold transition ${training ? 'bg-slate-300' : 'bg-indigo-600 text-white hover:bg-indigo-700'}`}
        >
            {training ? <RefreshCw className="animate-spin" size={18} /> : <Activity size={18} />}
            {training ? 'Computing Gradients...' : 'Step Backpropagation'}
        </button>
      </div>
    </div>
  );
};
