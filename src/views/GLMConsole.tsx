import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
    Cpu, Zap, Brain, Network, 
    MessageSquare, Globe, 
    Code2, Sparkles,
    Layers, Activity, Shield,
    ArrowUpRight, Share2, Settings2,
    Bot
} from 'lucide-react';

interface GLMMessage {
    role: 'user' | 'assistant';
    type: 'text' | 'image' | 'code' | 'search';
    content: string;
    asset?: string;
    code?: string;
    output?: string;
    results?: { title: string; snippet: string }[];
}

const GLMConsole: React.FC = () => {
    const [activeModule, setActiveModule] = useState('chat');
    const [isProcessing, setIsProcessing] = useState(false);
    const [messages, setMessages] = useState<GLMMessage[]>([
        { role: 'assistant', type: 'text', content: 'Hello. I am the GLM-5 Engine. I have been optimized for complex reasoning, multi-language synthesis, and integrated tool execution. How can I assist you today?' }
    ]);
    const [input, setInput] = useState('');
    const [persona, setPersona] = useState('Default');

    const stats = [
        { label: 'Context Length', value: '1M Tokens', icon: <Layers size={14} />, color: 'text-indigo-500' },
        { label: 'Latency', value: '38ms', icon: <Zap size={14} />, color: 'text-amber-500' },
        { label: 'Neural Throughput', value: '4.2k t/s', icon: <Activity size={14} />, color: 'text-emerald-500' },
        { label: 'Safety Parity', value: '99.98%', icon: <Shield size={14} />, color: 'text-blue-500' },
    ];

    const simulateResponse = (userInput: string, typeOverride?: string) => {
        if (!userInput.trim() && !typeOverride) return;
        
        const content = userInput || (typeOverride === 'docs' ? 'Analyzing uploaded document: blueprint_v2.pdf' : 'Activating ' + typeOverride + ' module...');
        const newMessages: GLMMessage[] = [...messages, { role: 'user' as const, type: 'text' as const, content }];
        setMessages(newMessages);
        setInput('');
        setIsProcessing(true);

        // Simulated AI Logic Chain
        setTimeout(() => {
            const lowerInput = content.toLowerCase();
            let response: GLMMessage = { role: 'assistant', type: 'text', content: '' };

            if (typeOverride === 'docs' || lowerInput.includes('pdf') || lowerInput.includes('document')) {
                response = { 
                    role: 'assistant', 
                    type: 'text', 
                    content: 'Document analysis complete. I have extracted 12 key parameters from "blueprint_v2.pdf". The primary bottleneck identified is in the neural throughput synchronization layer.'
                };
            } else if (typeOverride === 'translation' || lowerInput.includes('translate')) {
                response = { 
                    role: 'assistant', 
                    type: 'text', 
                    content: 'Target Language: Chinese (Simplified)\n\n系统已完成多语言神经网络同步。当前语义一致性评分：0.998。'
                };
            } else if (lowerInput.includes('draw') || lowerInput.includes('image') || lowerInput.includes('generate')) {
                response = { 
                    role: 'assistant', 
                    type: 'image', 
                    content: 'Neural synthesis complete. Generated visual manifest based on your prompt: "' + userInput + '"',
                    asset: 'https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=1000&auto=format&fit=crop'
                };
            } else if (lowerInput.includes('code') || lowerInput.includes('python') || lowerInput.includes('script')) {
                response = { 
                    role: 'assistant', 
                    type: 'code', 
                    content: 'Executing code interpreter for data analysis...',
                    code: 'import numpy as np\nimport matplotlib.pyplot as plt\n\n# Data Synthesis\ndata = np.random.normal(0, 1, 1000)\nplt.hist(data, bins=30)\nplt.title("Neural Density Distribution")\nplt.show()',
                    output: 'Process finished with exit code 0. Distribution analysis complete.'
                };
            } else if (lowerInput.includes('search') || lowerInput.includes('news') || lowerInput.includes('latest')) {
                response = { 
                    role: 'assistant', 
                    type: 'search', 
                    content: 'Grounding response with real-time web agents...',
                    results: [
                        { title: 'GLM-4 Official Documentation', snippet: 'Latest updates on Mixture of Experts (MoE) architecture...' },
                        { title: 'Zhipu AI Research Lab', snippet: 'Pushing boundaries of cognitive intelligence and agentic workflows.' }
                    ]
                };
            } else {
                response = { 
                    role: 'assistant', 
                    type: 'text', 
                    content: 'Understood. Processing your request through the GLM-5 high-density neural fabric. Based on my analysis, I recommend a multi-stage approach to achieve optimal results in this specific domain.'
                };
            }

            setMessages(prev => [...prev, response]);
            setIsProcessing(false);
        }, 2000);
    };

    const capabilities = [
        { id: 'chat', name: 'Neural Chat', desc: 'Advanced reasoning engine', icon: <MessageSquare size={20} />, color: 'from-blue-500 to-indigo-600' },
        { id: 'code', name: 'Code Expert', desc: 'Python/C++/Rust synthesis', icon: <Code2 size={20} />, color: 'from-emerald-500 to-teal-600' },
        { id: 'search', name: 'Web Agent', desc: 'Real-time grounding', icon: <Globe size={20} />, color: 'from-amber-500 to-orange-600' },
        { id: 'multimodal', name: 'Vision X', desc: 'Image & Video analysis', icon: <Brain size={20} />, color: 'from-rose-500 to-pink-600' },
        { id: 'docs', name: 'Doc Intel', desc: 'PDF & File analysis', icon: <Layers size={20} />, color: 'from-violet-500 to-purple-600' },
        { id: 'translation', name: 'Linguistics', desc: 'Multi-lingual synthesis', icon: <Network size={20} />, color: 'from-cyan-500 to-blue-600' },
    ];

    return (
        <div className="space-y-8 pb-20">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div className="space-y-2">
                    <div className="flex items-center space-x-3">
                        <div className="relative group">
                            <div className="absolute inset-0 bg-indigo-500 blur-xl opacity-20 group-hover:opacity-40 transition-opacity" />
                            <div className="relative w-14 h-14 bg-gradient-to-br from-indigo-600 via-indigo-700 to-blue-800 rounded-3xl flex items-center justify-center shadow-[0_12px_24px_rgba(79,70,229,0.4),inset_0_2px_4px_rgba(255,255,255,0.3)] border-t border-indigo-400">
                                <Cpu size={32} className="text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]" />
                            </div>
                        </div>
                        <div className="flex flex-col">
                            <h1 className="text-4xl font-black uppercase tracking-tighter text-slate-900 leading-none">GLM-5 ENGINE</h1>
                            <span className="text-[10px] font-black text-indigo-500 uppercase tracking-[0.3em] mt-1 ml-1">General Language Model</span>
                        </div>
                    </div>
                    <p className="text-slate-500 font-medium max-w-xl text-sm">
                        High-performance AI backbone from Zhipu AI. Featuring massive context windows, multimodal neural synthesis, and state-of-the-art agentic reasoning.
                    </p>
                </div>
                
                <div className="flex items-center space-x-4">
                    <div className="flex -space-x-3">
                        {[1, 2, 3].map(i => (
                            <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-slate-100 flex items-center justify-center shadow-sm">
                                <Bot size={16} className="text-slate-400" />
                            </div>
                        ))}
                        <div className="w-10 h-10 rounded-full border-2 border-white bg-indigo-600 flex items-center justify-center shadow-sm text-white text-[10px] font-black">+12</div>
                    </div>
                    <button className="px-6 py-3 bg-slate-900 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-xl hover:scale-105 transition-all">
                        Connect API
                    </button>
                </div>
            </div>

            {/* Neural Stats HUD */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, i) => (
                    <div key={i} className="bg-white p-6 rounded-[2.5rem] border border-slate-100 shadow-sm flex items-center space-x-4 group hover:shadow-xl hover:shadow-slate-100 transition-all cursor-default">
                        <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400 group-hover:text-indigo-600 group-hover:bg-indigo-50 transition-colors">
                            {stat.icon}
                        </div>
                        <div className="flex flex-col">
                            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{stat.label}</span>
                            <span className="text-xl font-black text-slate-900">{stat.value}</span>
                        </div>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main Control Panel */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="bg-white rounded-[3rem] border border-slate-100 shadow-2xl overflow-hidden flex flex-col min-h-[500px]">
                        <div className="p-8 border-b border-slate-50 flex items-center justify-between bg-slate-50/30">
                            <div className="flex items-center space-x-4">
                                <div className="flex space-x-1.5">
                                    <div className="w-3 h-3 rounded-full bg-red-400/20" />
                                    <div className="w-3 h-3 rounded-full bg-amber-400/20" />
                                    <div className="w-3 h-3 rounded-full bg-emerald-400/20" />
                                </div>
                                <div className="h-4 w-px bg-slate-200" />
                                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Active Neural Link: China-East-1</span>
                            </div>
                            <div className="flex items-center space-x-2">
                                <button className="p-2 text-slate-400 hover:text-slate-900 transition-colors"><Settings2 size={16} /></button>
                                <button className="p-2 text-slate-400 hover:text-slate-900 transition-colors"><Share2 size={16} /></button>
                            </div>
                        </div>

                        <div className="flex-1 p-10 space-y-8 overflow-y-auto no-scrollbar">
                            {messages.map((msg, i) => (
                                <motion.div 
                                    key={i}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className={`flex items-start space-x-4 ${msg.role === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}
                                >
                                    <div className={`w-10 h-10 rounded-2xl flex items-center justify-center shadow-lg shrink-0 ${
                                        msg.role === 'user' ? 'bg-indigo-600' : 'bg-slate-900'
                                    }`}>
                                        {msg.role === 'user' ? <Bot size={20} className="text-white" /> : <Cpu size={20} className="text-white" />}
                                    </div>
                                    <div className="space-y-4 max-w-[85%]">
                                        <div className={`px-6 py-4 rounded-[2.5rem] text-sm font-medium shadow-xl ${
                                            msg.role === 'user' 
                                            ? 'bg-indigo-600 text-white rounded-tr-none' 
                                            : 'bg-white border border-slate-100 text-slate-800 rounded-tl-none'
                                        }`}>
                                            {msg.content}
                                        </div>

                                        {msg.type === 'image' && (
                                            <div className="bg-white p-2 rounded-[2.5rem] border border-slate-100 shadow-2xl overflow-hidden group">
                                                <img src={msg.asset} alt="Generated" className="w-full h-64 object-cover rounded-[2rem] group-hover:scale-105 transition-transform duration-700" />
                                                <div className="p-4 flex justify-between items-center">
                                                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">CogView Gen_4</span>
                                                    <button className="p-2 bg-slate-50 rounded-xl text-slate-400 hover:text-slate-900 transition-colors"><Share2 size={14} /></button>
                                                </div>
                                            </div>
                                        )}

                                        {msg.type === 'code' && (
                                            <div className="bg-slate-950 rounded-3xl border border-white/5 overflow-hidden shadow-2xl">
                                                <div className="px-6 py-3 bg-white/5 border-b border-white/5 flex items-center justify-between">
                                                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest font-mono">Python Interpreter</span>
                                                    <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                                                </div>
                                                <pre className="p-6 text-xs text-emerald-400 font-mono overflow-x-auto">
                                                    <code>{msg.code}</code>
                                                </pre>
                                                <div className="p-6 bg-black/40 border-t border-white/5">
                                                    <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">Terminal Output</p>
                                                    <p className="text-xs text-slate-300 font-mono">{msg.output}</p>
                                                </div>
                                            </div>
                                        )}

                                        {msg.type === 'search' && msg.results && (
                                            <div className="space-y-3">
                                                {msg.results.map((res, j) => (
                                                    <div key={j} className="bg-white p-5 rounded-[2rem] border border-slate-100 shadow-md hover:shadow-xl transition-all cursor-pointer group">
                                                        <div className="flex items-center justify-between mb-2">
                                                            <h5 className="text-sm font-black text-slate-900 group-hover:text-indigo-600 transition-colors">{res.title}</h5>
                                                            <Globe size={14} className="text-slate-300" />
                                                        </div>
                                                        <p className="text-xs text-slate-500 leading-relaxed">{res.snippet}</p>
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                </motion.div>
                            ))}
                            
                            {isProcessing && (
                                <motion.div 
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="flex items-center space-x-3"
                                >
                                    <div className="w-10 h-10 bg-indigo-600 rounded-2xl flex items-center justify-center animate-pulse shadow-lg shadow-indigo-100">
                                        <Sparkles size={20} className="text-white" />
                                    </div>
                                    <div className="px-6 py-4 bg-indigo-50 border border-indigo-100 text-indigo-600 rounded-[2rem] rounded-tl-none text-sm font-black italic">
                                        Neural Link Active: Reasoning through {persona} persona...
                                    </div>
                                </motion.div>
                            )}
                        </div>

                        <div className="p-8 bg-white border-t border-slate-100">
                            <div className="flex items-center space-x-4 mb-4">
                                <label className="cursor-pointer p-2 bg-slate-50 hover:bg-slate-100 rounded-xl transition-colors border border-slate-100 group">
                                    <input type="file" className="hidden" onChange={() => simulateResponse('', 'docs')} />
                                    <Layers size={14} className="text-slate-400 group-hover:text-indigo-600" />
                                </label>
                                <button onClick={() => simulateResponse('', 'translation')} className="p-2 bg-slate-50 hover:bg-slate-100 rounded-xl transition-colors border border-slate-100 group">
                                    <Network size={14} className="text-slate-400 group-hover:text-indigo-600" />
                                </button>
                                <div className="h-4 w-px bg-slate-100 mx-2" />
                                <span className="text-[9px] font-black uppercase tracking-widest text-slate-300">Quick Tools</span>
                            </div>
                            <div className="relative group">
                                <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-blue-500 rounded-[2.5rem] blur opacity-0 group-focus-within:opacity-10 transition-opacity" />
                                <div className="relative bg-slate-50 border border-slate-200 rounded-[2rem] flex items-center p-2 shadow-inner transition-all">
                                    <input 
                                        type="text" 
                                        value={input}
                                        onChange={(e) => setInput(e.target.value)}
                                        placeholder={`Message GLM-5 Engine (${persona})...`}
                                        className="flex-1 bg-transparent border-none focus:ring-0 px-6 text-sm font-bold text-slate-900 placeholder:text-slate-400"
                                        onKeyPress={(e) => e.key === 'Enter' && simulateResponse(input)}
                                    />
                                    <button 
                                        onClick={() => simulateResponse(input)}
                                        disabled={isProcessing || !input.trim()}
                                        className="w-12 h-12 bg-slate-900 hover:bg-indigo-600 text-white rounded-2xl flex items-center justify-center transition-all shadow-lg hover:shadow-indigo-200 disabled:opacity-50"
                                    >
                                        <ArrowUpRight size={20} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Sidebar Capabilities */}
                <div className="space-y-6">
                    <div className="bg-slate-900 rounded-[3rem] p-8 text-white space-y-8 shadow-2xl relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 blur-3xl -mr-32 -mt-32 group-hover:opacity-20 transition-opacity" />
                        
                        <div className="flex items-center justify-between relative">
                            <div className="flex flex-col">
                                <span className="text-[10px] font-black text-indigo-400 uppercase tracking-widest">Standard Suite</span>
                                <h3 className="text-xl font-black uppercase tracking-tighter">GLM-5 CAPABILITIES</h3>
                            </div>
                            <Sparkles size={24} className="text-indigo-400 animate-pulse" />
                        </div>

                        <div className="space-y-4 relative">
                            {capabilities.map((cap) => (
                                <button 
                                    key={cap.id}
                                    onClick={() => {
                                        setActiveModule(cap.id);
                                        simulateResponse('', cap.id);
                                    }}
                                    className={`w-full flex items-center space-x-4 p-4 rounded-[1.5rem] transition-all border ${
                                        activeModule === cap.id 
                                        ? 'bg-white/10 border-white/20 shadow-xl' 
                                        : 'bg-transparent border-white/5 hover:bg-white/5'
                                    }`}
                                >
                                    <div className={`w-12 h-12 bg-gradient-to-br ${cap.color} rounded-2xl flex items-center justify-center shadow-lg`}>
                                        {cap.icon}
                                    </div>
                                    <div className="flex flex-col text-left">
                                        <span className="text-[11px] font-black uppercase tracking-widest">{cap.name}</span>
                                        <span className="text-[9px] font-medium text-white/40">{cap.desc}</span>
                                    </div>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Agentic Tools Tooltip */}
                    <div className="bg-white rounded-[3rem] p-8 border border-slate-100 shadow-xl space-y-6">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-2">
                                <Activity size={18} className="text-slate-900" />
                                <span className="text-xs font-black uppercase tracking-widest">Persona Matrix</span>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-2">
                            {['Default', 'Researcher', 'Coder', 'Poet'].map((p) => (
                                <button 
                                    key={p}
                                    onClick={() => setPersona(p)}
                                    className={`py-3 px-4 rounded-2xl text-[9px] font-black uppercase tracking-widest transition-all border ${
                                        persona === p 
                                        ? 'bg-slate-900 text-white border-slate-900 shadow-lg' 
                                        : 'bg-slate-50 text-slate-400 border-transparent hover:border-slate-200'
                                    }`}
                                >
                                    {p}
                                </button>
                            ))}
                        </div>

                        <div className="h-px bg-slate-100" />

                        <div className="space-y-4">
                            <div className="flex items-center justify-between">
                                <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Neural MoE Map</span>
                                <span className="text-[8px] font-bold text-indigo-500 uppercase">8x8 Grid Active</span>
                            </div>
                            <div className="grid grid-cols-8 gap-1">
                                {Array.from({ length: 64 }).map((_, i) => (
                                    <motion.div 
                                        key={i}
                                        animate={{ 
                                            opacity: isProcessing ? [0.2, 1, 0.2] : 0.1,
                                            backgroundColor: isProcessing ? '#6366f1' : '#cbd5e1'
                                        }}
                                        transition={{ 
                                            duration: 1, 
                                            repeat: Infinity, 
                                            delay: (i % 20) * 0.1 
                                        }}
                                        className="w-full aspect-square rounded-sm"
                                    />
                                ))}
                            </div>
                        </div>

                        <div className="h-px bg-slate-100" />

                        <div className="space-y-3">
                            {[
                                { label: 'Web Browsing', status: 'Optimal' },
                                { label: 'Data Interpreter', status: 'Active' },
                                { label: 'Image Gen (CogView)', status: 'Optimal' },
                                { label: 'Neural Translation', status: 'Optimal' }
                            ].map((tool, i) => (
                                <div key={i} className="flex items-center justify-between p-3 bg-slate-50 rounded-2xl border border-transparent hover:border-slate-100 transition-all">
                                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{tool.label}</span>
                                    <span className={`text-[9px] font-black uppercase ${tool.status === 'Optimal' || tool.status === 'Active' ? 'text-emerald-500' : 'text-slate-300'}`}>{tool.status}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default GLMConsole;
