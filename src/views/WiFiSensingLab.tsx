import React from 'react';
import { Wifi, HeartPulse } from 'lucide-react';

const WiFiSensingLab: React.FC = () => {
  return (
    <div className="p-8 space-y-8 bg-slate-50 min-h-screen">
      <header>
        <h1 className="text-4xl font-black text-slate-900 tracking-tighter">WiFi Sensing Lab</h1>
        <p className="text-slate-500 font-medium">Conceptual interface for CSI-based signal analysis.</p>
      </header>

      <div className="bg-amber-50 p-6 rounded-3xl border border-amber-200 text-amber-800 font-medium">
        ⚠️ <span className="font-bold">Note:</span> This is a conceptual UI for WiFi sensing functionality. Real-world implementation requires specialized router firmware for CSI extraction, which is not supported in this cloud sandbox environment.
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4">
            <div className="flex items-center gap-3">
                <Wifi size={24} className="text-sky-600"/>
                <h3 className="text-xl font-bold">Signal Analysis</h3>
            </div>
            <div className="bg-slate-900 h-40 rounded-xl flex items-center justify-center text-sky-400 font-mono text-xs">
                [CSI DATA STREAM INITIALIZED]
            </div>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4">
            <div className="flex items-center gap-3">
                <HeartPulse size={24} className="text-rose-600"/>
                <h3 className="text-xl font-bold">Biometrics</h3>
            </div>
            <div className="space-y-2">
                <div className="flex justify-between text-sm"><span>Heart Rate</span><span className="font-bold">-- BPM</span></div>
                <div className="flex justify-between text-sm"><span>Respiration</span><span className="font-bold">-- RPM</span></div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default WiFiSensingLab;
