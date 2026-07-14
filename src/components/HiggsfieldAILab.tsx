import React from 'react';
import { Zap, Sliders, Film, Wand2 } from 'lucide-react';

export const HiggsfieldAILab = () => {
  return (
    <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 mt-8">
      <h2 className="text-2xl font-bold mb-6 text-slate-950 flex items-center gap-3">
        <Film className="text-indigo-600" />
        Higgsfield AI Video Lab
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-slate-50 p-6 rounded-xl border border-slate-100">
            <h3 className="font-semibold text-slate-900 mb-4 flex items-center gap-2"><Wand2 size={18} /> AI Video Generation</h3>
            <div className="space-y-4">
                <input type="text" placeholder="Describe your video..." className="w-full p-3 rounded-lg border border-slate-200" />
                <button className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition">
                    <Zap size={16} /> Generate Video
                </button>
            </div>
        </div>

        <div className="bg-slate-50 p-6 rounded-xl border border-slate-100">
            <h3 className="font-semibold text-slate-900 mb-4 flex items-center gap-2"><Sliders size={18} /> Motion Controls</h3>
            <div className="space-y-4">
                <div className="flex justify-between text-sm text-slate-600">
                    <span>Camera Motion</span>
                    <span>50%</span>
                </div>
                <input type="range" className="w-full" />
                <div className="flex justify-between text-sm text-slate-600">
                    <span>Style Transfer</span>
                    <span>Neutral</span>
                </div>
                <input type="range" className="w-full" />
            </div>
        </div>
      </div>
    </div>
  );
};
