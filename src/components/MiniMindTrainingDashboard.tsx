import React, { useState } from 'react';
import { Brain, Play, Square, Loader2 } from 'lucide-react';

export const MiniMindTrainingDashboard = () => {
  const [training, setTraining] = useState(false);
  const [progress, setProgress] = useState(0);

  const startTraining = () => {
    setTraining(true);
    setProgress(0);
    const interval = setInterval(() => {
        setProgress(prev => {
            if (prev >= 100) {
                clearInterval(interval);
                setTraining(false);
                return 100;
            }
            return prev + 10;
        });
    }, 500);
  };

  return (
    <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 mt-8">
      <h2 className="text-2xl font-bold mb-6 text-slate-950 flex items-center gap-3">
        <Brain className="text-emerald-600" />
        MiniMind Training Lab
      </h2>
      
      <div className="bg-slate-50 p-6 rounded-xl border border-slate-100">
        <div className="flex justify-between items-center mb-4">
            <span className="font-semibold text-slate-700">Custom LLM Model v1</span>
            {training ? (
                <div className="flex items-center text-emerald-600 font-medium">
                    <Loader2 className="animate-spin mr-2" size={18} /> Training...
                </div>
            ) : (
                <span className="text-slate-500">Idle</span>
            )}
        </div>
        
        <div className="w-full bg-slate-200 rounded-full h-2.5 mb-6">
            <div className="bg-emerald-600 h-2.5 rounded-full transition-all" style={{ width: `${progress}%` }}></div>
        </div>

        <button 
            onClick={startTraining} 
            disabled={training}
            className={`flex items-center gap-2 px-6 py-2 rounded-xl font-semibold transition ${training ? 'bg-slate-300' : 'bg-slate-900 text-white hover:bg-slate-800'}`}
        >
            {training ? <Square size={18} /> : <Play size={18} />}
            {training ? 'Stop' : 'Start $3 Training'}
        </button>
      </div>
    </div>
  );
};
