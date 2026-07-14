import React, { useState } from 'react';
import { Palette, Box, Layers, LayoutDashboard, Terminal } from 'lucide-react';

const SecretCodesLab: React.FC = () => {
    const [command, setCommand] = useState('');
    const [output, setOutput] = useState<React.ReactNode | null>(null);

    const executeCommand = (cmd: string) => {
        const normalized = cmd.toUpperCase().trim();
        switch (normalized) {
            case 'CANVAS':
                setOutput(<div className="p-8 bg-slate-100 rounded-xl border-2 border-dashed border-slate-300 h-64 flex items-center justify-center">Visual Workspace Active: Drag & Drop enabled</div>);
                break;
            case 'WIREFRAME':
                setOutput(<div className="p-8 bg-white border border-slate-200 rounded-xl space-y-4">
                    <div className="h-8 bg-slate-200 rounded">Header</div>
                    <div className="grid grid-cols-3 gap-4">
                        <div className="h-32 bg-slate-100 rounded"></div>
                        <div className="h-32 bg-slate-100 rounded"></div>
                        <div className="h-32 bg-slate-100 rounded"></div>
                    </div>
                </div>);
                break;
            case '/RENDER':
                setOutput(<div className="p-8 bg-indigo-50 rounded-xl border border-indigo-100 text-indigo-900">Rendering visual output... [Complete]</div>);
                break;
            case 'DASHBOARD':
                setOutput(<div className="p-8 bg-white border border-slate-200 rounded-xl grid grid-cols-2 gap-4">
                    <div className="p-4 bg-slate-100 rounded-lg">Metric A: 85%</div>
                    <div className="p-4 bg-slate-100 rounded-lg">Metric B: 12.5k</div>
                </div>);
                break;
            case '/TRUTH':
            case 'TRUTHMODE':
                setOutput(<div className="p-8 bg-amber-50 rounded-xl border border-amber-100 text-amber-900">Truth Mode Activated: Brutal honesty and objective feedback enabled.</div>);
                break;
            case '/HUMAN':
                setOutput(<div className="p-8 bg-emerald-50 rounded-xl border border-emerald-100 text-emerald-900">Human Mode Activated: Natural, conversational tone enabled.</div>);
                break;
            case 'CHAIN_OF_THOUGHT':
                setOutput(<div className="p-8 bg-sky-50 rounded-xl border border-sky-100 text-sky-900 font-mono text-sm space-y-2">
                    <p>Reasoning Step 1: Breakdown input...</p>
                    <p>Reasoning Step 2: Validate constraints...</p>
                    <p>Reasoning Step 3: Synthesis...</p>
                    <p>Final Output Generated.</p>
                </div>);
                break;
            case 'FIRSTPRINCIPLES':
                setOutput(<div className="p-8 bg-purple-50 rounded-xl border border-purple-100 text-purple-900">First Principles Mode: Problem decomposed into fundamental truths.</div>);
                break;
            default:
                setOutput(<p className="text-rose-600">Unknown secret code.</p>);
        }
    };

    return (
        <div className="p-8 bg-white rounded-3xl border border-slate-100 shadow-sm space-y-6">
            <header className="flex items-center gap-4">
                <div className="p-4 bg-indigo-100 rounded-2xl"><Terminal className="text-indigo-600" /></div>
                <div>
                    <h2 className="text-3xl font-black tracking-tighter">Secret Codes Lab</h2>
                    <p className="text-slate-500">Enter Claude or ChatGPT secret activation codes.</p>
                </div>
            </header>

            <div className="flex gap-2">
                <input 
                    value={command}
                    onChange={(e) => setCommand(e.target.value)}
                    placeholder="Enter code (e.g., CANVAS)..."
                    className="flex-1 p-4 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-indigo-500"
                />
                <button 
                    onClick={() => executeCommand(command)}
                    className="bg-indigo-600 text-white font-bold py-3 px-6 rounded-xl hover:bg-indigo-700"
                >
                    Execute
                </button>
            </div>

            {output && <div className="mt-6">{output}</div>}
        </div>
    );
};

export default SecretCodesLab;
