import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
    Brain, Search, Image as ImageIcon, 
    Video, Mic, Sparkles, 
    History, Wand2,
    ChevronRight, Settings,
    Loader2
} from 'lucide-react';

type Tool = 'thinking' | 'grounding' | 'media' | 'voice';

const NeuralStudio: React.FC = () => {
    const [activeTool, setActiveTool] = useState<Tool>('thinking');
    const [selectedModel, setSelectedModel] = useState('gemini-1.5-pro');
    const [prompt, setPrompt] = useState('');
    const [isProcessing, setIsProcessing] = useState(false);
    const [messages, setMessages] = useState<{role: 'user' | 'ai', content: string, type?: 'text' | 'image' | 'video' | 'search', image?: string, video?: string}[]>([]);
    const [isListening, setIsListening] = useState(false);
    
    const scrollRef = useRef<HTMLDivElement>(null);

    const models = [
        { id: 'gemini-1.5-pro', name: 'Gemini 1.5 Pro' },
        { id: 'claude-3-5-sonnet', name: 'Claude 3.5 Sonnet' },
        { id: 'deepseek-v3', name: 'DeepSeek V3' }
    ];

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages]);

    const handleExecute = async () => {
        if (!prompt.trim()) return;
        
        const userMsg = { role: 'user' as const, content: prompt };
        setMessages(prev => [...prev, userMsg]);
        setPrompt('');
        setIsProcessing(true);

        try {
            const endpoint = activeTool === 'thinking' ? '/api/neural/think' : 
                            activeTool === 'grounding' ? '/api/neural/ground' :
                            '/api/neural/generate';
            
            const response = await fetch(endpoint, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ prompt: userMsg.content, tool: activeTool, model: selectedModel })
            });
            
            const data = await response.json();
            
            if (data.error) throw new Error(data.error);

            setMessages(prev => [...prev, { 
                role: 'ai', 
                content: data.text || 'Process completed successfully.',
                type: data.type || 'text',
                image: data.image,
                video: data.video
            }]);
        } catch (err: unknown) {
            setMessages(prev => [...prev, { role: 'ai', content: `Error: ${err instanceof Error ? err.message : 'Unknown error'}` }]);
        } finally {
            setIsProcessing(false);
        }
    };

    const tools = [
        { id: 'thinking', label: 'High Reasoning', icon: <Brain size={18} />, color: 'from-purple-600 to-indigo-600', desc: 'Deep logical synthesis' },
        { id: 'grounding', label: 'Grounding', icon: <Search size={18} />, color: 'from-blue-600 to-cyan-600', desc: 'Real-time web & maps' },
        { id: 'media', label: 'Media Gen', icon: <Wand2 size={18} />, color: 'from-rose-600 to-orange-600', desc: 'Neural image & video' },
        { id: 'voice', label: 'Live Stream', icon: <Mic size={18} />, color: 'from-emerald-600 to-teal-600', desc: 'Real-time voice API' },
    ];

    return (
        <div className="h-[calc(100vh-12rem)] flex flex-col gap-6">
            {/* Tool & Model Selector */}
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                {tools.map((tool) => (
                    <button
                        key={tool.id}
                        onClick={() => setActiveTool(tool.id as Tool)}
                        className={`relative p-6 rounded-[2.5rem] border transition-all overflow-hidden group ${
                            activeTool === tool.id 
                            ? 'bg-white border-slate-200 shadow-xl' 
                            : 'bg-white/50 border-slate-100 hover:border-slate-200 hover:bg-white'
                        }`}
                    >
                        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-4 shadow-lg transition-transform group-hover:scale-110 ${
                            activeTool === tool.id ? `bg-gradient-to-br ${tool.color} text-white` : 'bg-slate-50 text-slate-400'
                        }`}>
                            {tool.icon}
                        </div>
                        <div className="text-left">
                            <h4 className={`text-xs font-black uppercase tracking-widest ${activeTool === tool.id ? 'text-slate-900' : 'text-slate-400'}`}>
                                {tool.label}
                            </h4>
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter mt-1">{tool.desc}</p>
                        </div>
                        {activeTool === tool.id && (
                            <motion.div 
                                layoutId="activeTool"
                                className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-blue-500 to-transparent"
                            />
                        )}
                    </button>
                ))}
                
                {/* Model Selector */}
                <div className="p-6 rounded-[2.5rem] bg-white border border-slate-100 shadow-xl">
                    <h4 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-4">Neural Model</h4>
                    <select 
                        value={selectedModel}
                        onChange={(e) => setSelectedModel(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-3 text-xs font-bold text-slate-900 outline-none"
                    >
                        {models.map(m => <option key={m.id} value={m.id}>{m.name}</option>)}
                    </select>
                </div>
            </div>

            <div className="flex-1 flex gap-6 min-h-0">
                {/* Main Console */}
                <div className="flex-1 bg-white rounded-[3.5rem] border border-slate-100 shadow-2xl overflow-hidden flex flex-col">
                    <div className="p-8 border-b border-slate-50 flex items-center justify-between bg-slate-50/30">
                        <div className="flex items-center space-x-3">
                            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                            <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">System Ready: {activeTool.toUpperCase()}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                            <button className="p-2 text-slate-300 hover:text-slate-900 transition-colors"><History size={18} /></button>
                            <button className="p-2 text-slate-300 hover:text-slate-900 transition-colors"><Settings size={18} /></button>
                        </div>
                    </div>

                    <div 
                        ref={scrollRef}
                        className="flex-1 p-8 overflow-y-auto no-scrollbar space-y-8"
                    >
                        {messages.length === 0 ? (
                            <div className="h-full flex flex-col items-center justify-center text-center space-y-6 opacity-30">
                                <Brain size={80} className="text-slate-200" />
                                <div className="space-y-2">
                                    <h2 className="text-2xl font-black uppercase tracking-tighter text-slate-900">Neural Workspace</h2>
                                    <p className="text-xs font-bold uppercase tracking-widest">Select a protocol and initiate synthesis</p>
                                </div>
                            </div>
                        ) : (
                            messages.map((msg, i) => (
                                <motion.div 
                                    key={i}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                                >
                                    <div className={`max-w-[80%] p-6 rounded-[2rem] shadow-sm ${
                                        msg.role === 'user' 
                                        ? 'bg-slate-900 text-white rounded-tr-none' 
                                        : 'bg-slate-50 text-slate-900 rounded-tl-none border border-slate-100'
                                    }`}>
                                        <p className="text-sm font-bold leading-relaxed whitespace-pre-wrap">{msg.content}</p>
                                        {msg.type === 'image' && (
                                            <div className="mt-4 rounded-xl overflow-hidden shadow-lg bg-slate-200 aspect-square flex items-center justify-center relative min-w-[200px] max-w-[400px]">
                                                {msg.image ? (
                                                    <img src={msg.image} className="absolute inset-0 w-full h-full object-cover" alt="Neural Synthesis" referrerPolicy="no-referrer" />
                                                ) : (
                                                    <ImageIcon size={40} className="text-slate-400" />
                                                )}
                                            </div>
                                        )}
                                        {msg.type === 'video' && (
                                            <div className="mt-4 rounded-xl overflow-hidden shadow-lg bg-slate-900 aspect-video flex items-center justify-center relative min-w-[250px] max-w-[400px]">
                                                {msg.video ? (
                                                    <video src={msg.video} controls className="absolute inset-0 w-full h-full object-cover" />
                                                ) : (
                                                    <Video size={40} className="text-slate-600" />
                                                )}
                                            </div>
                                        )}
                                    </div>
                                </motion.div>
                            ))
                        )}
                        {isProcessing && (
                            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
                                <div className="bg-slate-50 p-6 rounded-[2rem] rounded-tl-none border border-slate-100 flex items-center space-x-3">
                                    <Loader2 className="animate-spin text-blue-500" size={16} />
                                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Thinking...</span>
                                </div>
                            </motion.div>
                        )}
                    </div>

                    <div className="p-8 bg-white border-t border-slate-50">
                        <div className="relative group">
                            <div className="absolute inset-0 bg-blue-500 blur-2xl opacity-0 group-focus-within:opacity-5 transition-opacity" />
                            <div className="relative bg-slate-50 border border-slate-100 rounded-[2.5rem] flex items-center p-2 shadow-inner focus-within:ring-8 focus-within:ring-blue-50/50 transition-all">
                                <input 
                                    type="text" 
                                    value={prompt}
                                    onChange={(e) => setPrompt(e.target.value)}
                                    onKeyDown={(e) => e.key === 'Enter' && handleExecute()}
                                    placeholder={
                                        activeTool === 'thinking' ? "Deep reason about..." :
                                        activeTool === 'grounding' ? "Find information about..." :
                                        activeTool === 'media' ? "Generate image/video of..." :
                                        "Voice command interface..."
                                    }
                                    className="flex-1 bg-transparent border-none focus:ring-0 px-8 py-4 text-sm font-bold text-slate-900 placeholder:text-slate-300"
                                />
                                <div className="flex items-center space-x-2">
                                    <button 
                                        onClick={() => setIsListening(!isListening)}
                                        className={`p-4 rounded-full transition-all ${isListening ? 'bg-rose-500 text-white shadow-lg' : 'text-slate-400 hover:text-slate-900'}`}
                                    >
                                        <Mic size={20} />
                                    </button>
                                    <button 
                                        onClick={handleExecute}
                                        disabled={!prompt.trim() || isProcessing}
                                        className="p-4 bg-slate-900 text-white rounded-full shadow-xl shadow-slate-200 hover:scale-105 active:scale-95 transition-all disabled:opacity-50 disabled:scale-100"
                                    >
                                        <ArrowRight size={20} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Info Sidebar */}
                <div className="w-80 space-y-6">
                    <div className="bg-slate-900 rounded-[3rem] p-8 text-white space-y-8 shadow-2xl">
                        <div className="flex flex-col">
                            <span className="text-[10px] font-black text-blue-400 uppercase tracking-widest">Protocol Stats</span>
                            <h3 className="text-lg font-black uppercase tracking-tighter">NEURAL_METRICS</h3>
                        </div>

                        <div className="space-y-4">
                            {[
                                { label: 'Latency', value: '42ms', color: 'bg-emerald-500' },
                                { label: 'Token Density', value: '1.2M', color: 'bg-blue-500' },
                                { label: 'Grounding Parity', value: '99.2%', color: 'bg-indigo-500' }
                            ].map((stat, i) => (
                                <div key={i} className="space-y-2">
                                    <div className="flex justify-between text-[8px] font-black uppercase tracking-widest text-slate-400">
                                        <span>{stat.label}</span>
                                        <span>{stat.value}</span>
                                    </div>
                                    <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                                        <motion.div 
                                            initial={{ width: 0 }}
                                            animate={{ width: '80%' }}
                                            className={`h-full ${stat.color}`}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="pt-8 border-t border-white/5">
                            <p className="text-[9px] font-bold text-slate-500 leading-relaxed uppercase tracking-widest">
                                Active Model: <span className="text-slate-300">gemini-3.1-pro-preview</span>
                            </p>
                        </div>
                    </div>

                    <div className="bg-blue-600 rounded-[3rem] p-8 text-white relative overflow-hidden group cursor-pointer shadow-xl shadow-blue-100">
                        <Sparkles size={100} className="absolute -right-10 -bottom-10 opacity-20 group-hover:scale-110 transition-transform" />
                        <h4 className="text-xl font-black uppercase tracking-tighter relative z-10">Advanced Lab</h4>
                        <p className="text-blue-100 text-[10px] font-bold uppercase tracking-widest mt-2 relative z-10">Neural experimental protocols</p>
                        <div className="mt-12 flex items-center text-[8px] font-black uppercase tracking-widest relative z-10">
                            <span>Open Studio</span>
                            <ChevronRight size={12} className="ml-2" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const ArrowRight: React.FC<{ size?: number, className?: string }> = ({ size = 20, className }) => (
    <ChevronRight size={size} className={className} />
);

export default NeuralStudio;
