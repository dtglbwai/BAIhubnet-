import React, { useState } from 'react';
import { Bot, GitBranch, Cpu, Zap } from 'lucide-react';
import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { StateGraph } from "@langchain/langgraph";

const LangChainLab: React.FC = () => {
    const [input, setInput] = useState('');
    const [output, setOutput] = useState('');
    const [loading, setLoading] = useState(false);

    const runLangChain = async () => {
        setLoading(true);
        // This is a placeholder for actual LangChain/LangGraph logic
        setOutput(`Simulated response for: ${input}`);
        setLoading(false);
    };

    return (
        <div className="p-8 space-y-8 bg-slate-50 min-h-screen">
            <header className="space-y-2">
                <h1 className="text-3xl font-black text-slate-950 tracking-tighter">LangChain & LangGraph Lab</h1>
                <p className="text-slate-600 font-medium">Experiment with LLM chains and graphs.</p>
            </header>

            <section className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4">
                <div className="flex flex-col gap-4">
                    <textarea 
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Enter your prompt for LangChain..."
                        className="w-full h-32 p-4 rounded-xl border border-slate-200 outline-none"
                    />
                    <button 
                        onClick={runLangChain}
                        disabled={loading}
                        className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-6 rounded-xl transition flex items-center justify-center gap-2"
                    >
                        {loading ? 'Processing...' : <><Cpu size={18} /> Run Chain</>}
                    </button>
                </div>
            </section>

            {output && (
                <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-2">
                    <h3 className="font-bold flex items-center gap-2 text-slate-900"><Bot size={18} /> Output</h3>
                    <p className="text-sm text-slate-700">{output}</p>
                </div>
            )}
        </div>
    );
};

export default LangChainLab;
