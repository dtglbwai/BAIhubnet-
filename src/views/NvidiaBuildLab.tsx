import React, { useState } from 'react';
import { Cpu, Cloud, Terminal } from 'lucide-react';

const NIMs = [
  { name: 'Llama-3-70B', category: 'LLM', desc: 'State-of-the-art open model.', perf: 'Fast' },
  { name: 'Mistral-Nemo', category: 'LLM', desc: 'Efficient reasoning.', perf: 'Ultra' },
  { name: 'Nemotron-340B', category: 'LLM', desc: 'Powerful inference.', perf: 'High' },
  { name: 'DiT-Diffusion', category: 'Vision', desc: 'Image generation model.', perf: 'Fast' },
  { name: 'Whisper-Large-V3', category: 'Audio', desc: 'Speech-to-Text.', perf: 'Ultra' },
];

const NvidiaBuildLab: React.FC = () => {
    const [selected, setSelected] = useState(NIMs[0]);

    return (
        <div className="p-8 space-y-8 bg-slate-50 min-h-screen">
            <header className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-black text-slate-950 tracking-tighter">NVIDIA BUILD</h1>
                    <p className="text-slate-500">Inference Microservices (NIMs) & Model Catalog</p>
                </div>
                <div className="flex gap-2 text-xs font-bold uppercase tracking-widest bg-emerald-100 text-emerald-800 px-4 py-2 rounded-full">
                    <Cloud size={16} /> Cloud Native Active
                </div>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="md:col-span-2 space-y-6">
                    <h2 className="text-xl font-bold text-slate-900">Available NIMs</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {NIMs.map(nim => (
                            <button 
                                key={nim.name}
                                onClick={() => setSelected(nim)}
                                className={`p-6 rounded-3xl border text-left space-y-2 transition ${selected.name === nim.name ? 'bg-indigo-600 text-white' : 'bg-white border-slate-200 hover:border-indigo-300'}`}
                            >
                                <Cpu size={24} />
                                <h3 className="font-black text-lg">{nim.name}</h3>
                                <p className={`text-sm ${selected.name === nim.name ? 'text-indigo-100' : 'text-slate-600'}`}>{nim.desc}</p>
                            </button>
                        ))}
                    </div>
                </div>

                <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm space-y-6">
                    <h2 className="text-xl font-bold text-slate-900">API Playground</h2>
                    <div className="bg-slate-900 text-slate-300 p-6 rounded-2xl font-mono text-xs overflow-x-auto space-y-2">
                        <p className="text-indigo-400">// Model: {selected.name}</p>
                        <p>curl -X POST https://build.nvidia.com/v1/chat/completions \</p>
                        <p>{`-d '{"model": "${selected.name}"}'`}</p>
                    </div>
                    <button className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold hover:bg-slate-800 flex items-center justify-center gap-2">
                        <Terminal size={18} /> Test Inference
                    </button>
                </div>
            </div>
        </div>
    );
};

export default NvidiaBuildLab;
