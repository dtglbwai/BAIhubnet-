import React, { useState } from 'react';
import { Sparkles, Copy, Zap } from 'lucide-react';

export const YTSpeedrunLab = () => {
  const [topic, setTopic] = useState('');
  const [title, setTitle] = useState('');

  const generateTitle = () => {
    setTitle(`KILLER Title: The Secret to ${topic} (Steal This Formula!)`);
  };

  return (
    <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 mt-8">
      <h2 className="text-2xl font-bold mb-6 text-slate-950 flex items-center gap-3">
        <Sparkles className="text-amber-500" />
        YTspeedrun: Killer Title Generator
      </h2>
      
      <div className="bg-slate-50 p-6 rounded-xl border border-slate-100">
        <input 
          type="text" 
          value={topic} 
          onChange={(e) => setTopic(e.target.value)}
          placeholder="Enter video topic..." 
          className="w-full p-3 rounded-lg border border-slate-200 mb-4" 
        />
        <button 
            onClick={generateTitle}
            className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition font-semibold"
        >
            <Zap size={18} /> Generate Killer Title
        </button>

        {title && (
            <div className="mt-6 p-4 bg-white rounded-lg border border-indigo-100 flex justify-between items-center">
                <span className="font-medium text-slate-800">{title}</span>
                <button className="text-indigo-600 hover:text-indigo-800"><Copy size={18} /></button>
            </div>
        )}
      </div>
    </div>
  );
};
