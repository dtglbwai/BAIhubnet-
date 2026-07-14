import React, { useState } from 'react';
import { Code } from 'lucide-react';

const CodeToolsHub: React.FC = () => {
    const [input, setInput] = useState('');
    const [output, setOutput] = useState('');

    const handleFormat = () => {
        try {
            setOutput(JSON.stringify(JSON.parse(input), null, 2));
        } catch {
            setOutput('Invalid JSON input');
        }
    };

    const handleRegex = () => {
        // Simple mock regex test
        setOutput(`Matches found for "${input}"`);
    };

    return (
        <div className="bg-slate-900 rounded-3xl p-8 border border-white/10 shadow-2xl space-y-8">
            <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-purple-500/20 rounded-2xl flex items-center justify-center text-purple-400">
                    <Code size={32} />
                </div>
                <div>
                    <h2 className="text-3xl font-black text-white uppercase tracking-tighter">Codeverse Machine</h2>
                    <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">Developer Utilities & Tools</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-slate-800 p-6 rounded-2xl border border-white/5 space-y-4">
                    <h3 className="text-xl font-bold text-white">Input / Sandbox</h3>
                    <textarea 
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        className="w-full h-48 bg-slate-950 text-white font-mono p-4 rounded-xl border border-slate-700 focus:border-purple-500 outline-none"
                    />
                    <div className="flex gap-2">
                        <button onClick={handleFormat} className="bg-purple-600 hover:bg-purple-500 text-white font-bold py-2 px-4 rounded-xl transition">
                            Format JSON
                        </button>
                        <button onClick={handleRegex} className="bg-slate-700 hover:bg-slate-600 text-white font-bold py-2 px-4 rounded-xl transition">
                            Test Regex
                        </button>
                    </div>
                </div>

                <div className="bg-slate-800 p-6 rounded-2xl border border-white/5 space-y-4">
                    <h3 className="text-xl font-bold text-white">Output</h3>
                    <div className="w-full h-48 bg-slate-950 text-purple-300 font-mono p-4 rounded-xl border border-slate-700 overflow-y-auto">
                        {output || 'Tool results will appear here...'}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CodeToolsHub;
