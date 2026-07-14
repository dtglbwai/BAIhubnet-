import React, { useState } from 'react';
import { Router, Key, Database, RefreshCw, BarChart } from 'lucide-react';

const OmniRouteLab: React.FC = () => {
    const [providers, setProviders] = useState([
        { name: 'Gemini', status: 'Connected', usage: '150M' },
        { name: 'Claude', status: 'Connected', usage: '200M' },
        { name: 'DeepSeek', status: 'Disconnected', usage: '0' },
        { name: 'NVIDIA', status: 'Connected', usage: '50M' },
    ]);

    return (
        <div className="p-8 bg-white rounded-3xl border border-slate-100 shadow-sm space-y-8">
            <header className="flex items-center gap-4">
                <div className="p-4 bg-sky-100 rounded-2xl"><Router className="text-sky-600" /></div>
                <div>
                    <h2 className="text-3xl font-black tracking-tighter">OmniRoute Gateway</h2>
                    <p className="text-slate-500">Unified gateway for 236+ AI models.</p>
                </div>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {providers.map(p => (
                    <div key={p.name} className="p-6 bg-slate-50 rounded-2xl border border-slate-200 flex items-center justify-between">
                        <div>
                            <h4 className="font-bold text-lg">{p.name}</h4>
                            <p className={`text-sm ${p.status === 'Connected' ? 'text-emerald-600' : 'text-rose-600'}`}>{p.status}</p>
                        </div>
                        <div className="text-right">
                            <p className="font-mono text-xs text-slate-500">Usage: {p.usage} Tokens</p>
                            <button className="text-xs bg-white border border-slate-300 py-1 px-3 rounded-md hover:bg-slate-100 mt-2">Configure</button>
                        </div>
                    </div>
                ))}
            </div>
            
            <div className="bg-slate-950 p-6 rounded-2xl text-slate-300 font-mono text-sm space-y-2">
                <p className="text-sky-400"># OmniRoute Gateway Console</p>
                <p>Status: Active</p>
                <p>Connected Providers: 3</p>
                <p>Total Throughput: 400M Tokens/weekend</p>
                <button className="bg-sky-600 text-white py-2 px-4 rounded-lg mt-4 font-bold">Sync Gateway Configuration</button>
            </div>
        </div>
    );
};

export default OmniRouteLab;
