import React from 'react';
import { Smartphone, Key, Webhook, MessageSquare } from 'lucide-react';

const HttpSmsGatewayLab: React.FC = () => {
  return (
    <div className="p-8 space-y-8 bg-slate-50 min-h-screen">
      <header>
        <h1 className="text-4xl font-black text-slate-900 tracking-tighter">httpSMS Gateway Lab</h1>
        <p className="text-slate-500 font-medium">Conceptual interface for managing Android SMS gateway operations.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4">
            <div className="flex items-center gap-3">
                <Smartphone size={24} className="text-emerald-600"/>
                <h3 className="text-xl font-bold">Device Status</h3>
            </div>
            <div className="bg-slate-900 p-4 rounded-xl text-emerald-400 font-mono text-sm space-y-2">
                <p>STATUS: CONNECTED</p>
                <p>DEVICE: Android 14 (Pixel 8)</p>
                <p>SIGNAL: -65 dBm</p>
            </div>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4">
            <div className="flex items-center gap-3">
                <Key size={24} className="text-indigo-600"/>
                <h3 className="text-xl font-bold">API Configuration</h3>
            </div>
            <div className="space-y-3">
                <div className="bg-slate-50 p-3 rounded-lg border border-slate-200">
                    <p className="text-xs text-slate-500 font-bold uppercase tracking-widest">Gateway API Key</p>
                    <p className="text-sm font-mono text-slate-900">sk_live_51P...a8b2c</p>
                </div>
                <div className="flex items-center gap-2">
                    <Webhook size={16} className="text-slate-400"/>
                    <input className="w-full text-sm p-2 border rounded" placeholder="Webhook URL for incoming SMS" />
                </div>
            </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4">
            <div className="flex items-center gap-3">
                <MessageSquare size={24} className="text-sky-600"/>
                <h3 className="text-xl font-bold">Recent SMS Activity</h3>
            </div>
            <div className="border rounded-xl divide-y">
                <div className="p-3 text-sm text-slate-500 text-center italic">No recent activity detected.</div>
            </div>
      </div>
    </div>
  );
};

export default HttpSmsGatewayLab;
