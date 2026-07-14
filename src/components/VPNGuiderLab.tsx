import React from 'react';
import { ShieldCheck, Zap, BarChart, Server } from 'lucide-react';

export const VPNGuiderLab = () => {
  return (
    <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 mt-8">
      <h2 className="text-2xl font-bold mb-6 text-slate-950 flex items-center gap-3">
        <ShieldCheck className="text-blue-600" />
        VPNGuider Lab
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 bg-slate-50 rounded-xl border border-slate-100">
            <h3 className="font-semibold text-slate-900 mb-2 flex items-center gap-2"><Zap size={18} className="text-amber-500" /> Performance</h3>
            <p className="text-slate-500 text-sm">Compare speeds in real-world scenarios.</p>
        </div>
        <div className="p-6 bg-slate-50 rounded-xl border border-slate-100">
            <h3 className="font-semibold text-slate-900 mb-2 flex items-center gap-2"><BarChart size={18} className="text-emerald-500" /> Value</h3>
            <p className="text-slate-500 text-sm">Find the best VPNs for your budget.</p>
        </div>
        <div className="p-6 bg-slate-50 rounded-xl border border-slate-100">
            <h3 className="font-semibold text-slate-900 mb-2 flex items-center gap-2"><Server size={18} className="text-blue-500" /> Privacy</h3>
            <p className="text-slate-500 text-sm">Analyze privacy tools and protocols.</p>
        </div>
      </div>
    </div>
  );
};
