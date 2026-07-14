import React from 'react';
import { Cpu, Terminal, Shield, Database } from 'lucide-react';

const LocalDevLab: React.FC = () => {
    return (
        <div className="p-8 bg-white rounded-3xl border border-slate-100 shadow-sm space-y-8">
            <header className="flex items-center gap-4">
                <div className="p-4 bg-emerald-100 rounded-2xl"><Cpu className="text-emerald-600" /></div>
                <div>
                    <h2 className="text-3xl font-black tracking-tighter">Local AI Dev Lab</h2>
                    <p className="text-slate-500">Run models locally like a pro.</p>
                </div>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-6 bg-slate-50 rounded-2xl border border-slate-200 space-y-4">
                    <h4 className="font-bold flex items-center gap-2"><Terminal size={18} className="text-slate-500"/> 1. Install Runtime</h4>
                    <p className="text-sm text-slate-600">Ollama (terminal-based) or LM Studio (GUI) for your daily model interactions.</p>
                </div>
                <div className="p-6 bg-slate-50 rounded-2xl border border-slate-200 space-y-4">
                    <h4 className="font-bold flex items-center gap-2"><Database size={18} className="text-slate-500"/> 2. Pick Your Model</h4>
                    <p className="text-sm text-slate-600">Match model sizes (Gemma, Llama 3.2, Qwen, Mistral, DeepSeek) to your available RAM.</p>
                </div>
                <div className="p-6 bg-slate-50 rounded-2xl border border-slate-200 space-y-4">
                    <h4 className="font-bold flex items-center gap-2"><Shield size={18} className="text-slate-500"/> 3. Privacy & Control</h4>
                    <p className="text-sm text-slate-600">Build offline, minimize API spend, and maintain full control over your data.</p>
                </div>
            </div>

            <div className="bg-slate-950 p-6 rounded-2xl text-slate-300 font-mono text-sm space-y-2">
                <p className="text-emerald-400"># Local AI Commands</p>
                <p>$ ollama list   <span className="text-slate-500">// See models</span></p>
                <p>$ ollama pull  <span className="text-slate-500">// Download model</span></p>
                <p>$ ollama run   <span className="text-slate-500">// Launch locally</span></p>
            </div>
        </div>
    );
};

export default LocalDevLab;
