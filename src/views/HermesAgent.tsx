import React, { useState } from 'react';
import { Brain, Terminal, Zap, Bot, Send } from 'lucide-react';

const HermesAgent: React.FC = () => {
    const [input, setInput] = useState('');
    const [messages, setMessages] = useState<{ role: 'user' | 'agent'; text: string }[]>([
        { role: 'agent', text: 'Hermes initialized. How can I assist you with your operations today?' }
    ]);

    const handleSend = () => {
        if (!input.trim()) return;
        setMessages([...messages, { role: 'user', text: input }]);
        setInput('');
        setTimeout(() => {
            setMessages(prev => [...prev, { role: 'agent', text: `Processing request: "${input}"...` }]);
        }, 500);
    };

    return (
        <div className="p-8 space-y-8 bg-slate-50 min-h-screen">
            <header className="flex items-center justify-between">
                <div className="space-y-1">
                    <h1 className="text-3xl font-black text-slate-950 tracking-tighter flex items-center gap-3">
                        <Bot className="text-amber-500" size={32} />
                        HERMES AGENT
                    </h1>
                    <p className="text-slate-500 font-medium italic">Advanced Agentic Messaging & Protocol System</p>
                </div>
                <div className="flex items-center gap-2 bg-emerald-50 text-emerald-700 px-4 py-2 rounded-full text-xs font-black uppercase tracking-widest border border-emerald-100">
                    <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    System Active
                </div>
            </header>

            <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                    { label: 'Latency', value: '14ms', icon: <Zap size={18} /> },
                    { label: 'Uptime', value: '99.99%', icon: <Brain size={18} /> },
                    { label: 'Protocol', value: 'MCP v2.1', icon: <Terminal size={18} /> },
                ].map(stat => (
                    <div key={stat.label} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex items-center justify-between">
                        <div>
                            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">{stat.label}</p>
                            <p className="text-2xl font-black text-slate-900">{stat.value}</p>
                        </div>
                        <div className="text-indigo-500">{stat.icon}</div>
                    </div>
                ))}
            </section>

            <section className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm flex flex-col h-[500px]">
                <div className="flex-1 overflow-y-auto space-y-4 pr-4">
                    {messages.map((m, i) => (
                        <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                            <div className={`p-4 rounded-2xl max-w-[80%] ${m.role === 'user' ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-800'}`}>
                                {m.text}
                            </div>
                        </div>
                    ))}
                </div>
                <div className="mt-6 flex gap-4">
                    <input 
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Enter command for Hermes..."
                        className="flex-1 bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-indigo-500 outline-none"
                    />
                    <button onClick={handleSend} className="bg-indigo-600 text-white p-4 rounded-2xl hover:bg-indigo-700 transition">
                        <Send size={24} />
                    </button>
                </div>
            </section>
        </div>
    );
};

export default HermesAgent;
