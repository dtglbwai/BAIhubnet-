import React, { useState } from 'react';
import { Shield, ShieldAlert, Zap, Search } from 'lucide-react';

export const CybersecuritySkillsLab = () => {
  const [scanResult, setScanResult] = useState<string | null>(null);
  const [isScanning, setIsScanning] = useState(false);

  const performScan = () => {
    setIsScanning(true);
    setScanResult(null);
    setTimeout(() => {
        setScanResult("Scan complete: No critical vulnerabilities detected. Anthropic best practices applied.");
        setIsScanning(false);
    }, 1500);
  };

  return (
    <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 mt-8">
      <h2 className="text-2xl font-bold mb-6 text-slate-950 flex items-center gap-3">
        <Shield className="text-blue-600" />
        Anthropic Cybersecurity Lab
      </h2>
      
      <div className="bg-slate-50 p-6 rounded-xl border border-slate-100">
        <div className="flex justify-between items-center mb-4">
            <span className="font-semibold text-slate-700">Security Best Practices</span>
            <button 
                onClick={performScan} 
                disabled={isScanning}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
            >
                {isScanning ? <Zap className="animate-spin" size={16} /> : <Search size={16} />}
                {isScanning ? 'Scanning...' : 'Run Security Scan'}
            </button>
        </div>
        
        {scanResult && (
            <div className="mt-4 p-4 bg-emerald-50 text-emerald-800 rounded-lg border border-emerald-200">
                {scanResult}
            </div>
        )}
        
        <div className="grid grid-cols-2 gap-4 mt-6">
            <div className="p-4 bg-white rounded-lg border border-slate-200">
                <h3 className="font-semibold text-slate-900 flex items-center gap-2"><ShieldAlert size={16} className="text-amber-500" />Threat Intel</h3>
                <p className="text-slate-500 text-sm mt-1">Live feed of emerging security threats.</p>
            </div>
            <div className="p-4 bg-white rounded-lg border border-slate-200">
                <h3 className="font-semibold text-slate-900 flex items-center gap-2"><Shield size={16} className="text-emerald-500" />Policy Engine</h3>
                <p className="text-slate-500 text-sm mt-1">Customizable security policies.</p>
            </div>
        </div>
      </div>
    </div>
  );
};
