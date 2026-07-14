import React, { useState, useCallback } from 'react';
import { 
    Scissors, FileText, Zap, Filter, 
    BarChart3, RefreshCw, Copy, Check,
    Settings2, History, Trash2,
    ArrowRight, MessageSquare
} from 'lucide-react';

interface ReductionAction {
    id: string;
    type: 'trim' | 'summarize' | 'compress' | 'filter';
    timestamp: number;
    originalTokens: number;
    reducedTokens: number;
    method: string;
}

const TokenReducer: React.FC = () => {
    const [inputText, setInputText] = useState('');
    const [outputText, setOutputText] = useState('');
    const [isProcessing, setIsProcessing] = useState(false);
    const [history, setHistory] = useState<ReductionAction[]>([]);
    const [copied, setCopied] = useState(false);
    
    // Simple token estimator (roughly 4 chars per token)
    const estimateTokens = useCallback((text: string) => Math.ceil(text.length / 4), []);

    const [stats, setStats] = useState({
        original: 0,
        reduced: 0,
        saved: 0,
        percentage: 0
    });

    const handleAction = async (type: 'trim' | 'summarize' | 'compress' | 'filter') => {
        if (!inputText) return;
        
        setIsProcessing(true);
        // Simulate AI processing delay
        await new Promise(resolve => setTimeout(resolve, 800));
        
        let result = inputText;
        let method = '';
        
        switch (type) {
            case 'trim':
                // Simulate trimming old context (keep last 50%)
                result = inputText.slice(inputText.length / 2);
                method = 'Context Trimming (50%)';
                break;
            case 'summarize':
                // Simulate summarization
                result = "Summary: " + inputText.slice(0, 100) + "... [Summarized for efficiency]";
                method = 'Context Summarization';
                break;
            case 'compress':
                // Simulate prompt compression (removing fluff)
                result = inputText.replace(/\s+/g, ' ').replace(/[.,!?;:]/g, '');
                method = 'Whitespace & Punctuation Compression';
                break;
            case 'filter':
                // Simulate removing non-essential parts
                result = inputText.split('\n').filter(line => line.length > 20).join('\n');
                method = 'Low-Density Information Filtering';
                break;
        }
        
        const originalTokens = estimateTokens(inputText);
        const reducedTokens = estimateTokens(result);
        const saved = originalTokens - reducedTokens;
        const percentage = originalTokens > 0 ? (saved / originalTokens) * 100 : 0;
        
        setOutputText(result);
        setStats({ original: originalTokens, reduced: reducedTokens, saved, percentage });
        
        setHistory(prev => [{
            id: Math.random().toString(36).substring(2, 9),
            type,
            timestamp: Date.now(),
            originalTokens,
            reducedTokens,
            method
        }, ...prev].slice(0, 10));
        
        setIsProcessing(false);
    };

    const copyToClipboard = (text: string) => {
        navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="flex-1 overflow-hidden bg-[#050608] flex flex-col font-sans text-slate-300">
            {/* Header */}
            <header className="p-6 border-b border-white/5 bg-[#08090c]/50 backdrop-blur-xl flex items-center justify-between">
                <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-500 shadow-[0_0_15px_rgba(245,158,11,0.1)]">
                        <Zap size={24} />
                    </div>
                    <div>
                        <h1 className="text-xl font-black tracking-tight text-white uppercase italic">
                            TOKEN<span className="text-amber-500">.REDUCER</span>
                        </h1>
                        <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-1 italic">Prompt Optimization Infrastructure</p>
                    </div>
                </div>

                <div className="flex items-center space-x-3">
                    <div className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 flex items-center space-x-3">
                        <div className="flex flex-col">
                            <span className="text-[8px] font-black text-slate-500 uppercase tracking-widest">Efficiency</span>
                            <span className="text-xs font-black text-emerald-500">{stats.percentage.toFixed(1)}%</span>
                        </div>
                        <div className="w-px h-6 bg-white/10" />
                        <div className="flex flex-col">
                            <span className="text-[8px] font-black text-slate-500 uppercase tracking-widest">Saved</span>
                            <span className="text-xs font-black text-white">{stats.saved} tk</span>
                        </div>
                    </div>
                    <button className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-slate-400 hover:text-white transition-all">
                        <Settings2 size={20} />
                    </button>
                </div>
            </header>

            <div className="flex-1 overflow-hidden flex">
                {/* Main Workspace */}
                <main className="flex-1 overflow-y-auto no-scrollbar p-8 bg-[#050608]">
                    <div className="max-w-6xl mx-auto space-y-8">
                        
                        {/* Editor Section */}
                        <div className="grid grid-cols-2 gap-8 h-[600px]">
                            {/* Input Area */}
                            <div className="flex flex-col space-y-4">
                                <div className="flex items-center justify-between px-2">
                                    <div className="flex items-center space-x-2">
                                        <MessageSquare size={14} className="text-amber-500" />
                                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Source Input</span>
                                    </div>
                                    <span className="text-[10px] font-bold text-slate-600 uppercase tracking-widest">{estimateTokens(inputText)} Tokens estimated</span>
                                </div>
                                <div className="flex-1 relative group">
                                    <div className="absolute -inset-1 bg-gradient-to-br from-amber-500/20 to-orange-600/20 rounded-[2rem] blur opacity-0 group-hover:opacity-100 transition duration-500" />
                                    <textarea 
                                        value={inputText}
                                        onChange={(e) => setInputText(e.target.value)}
                                        placeholder="Paste your prompt or chat history here..."
                                        className="w-full h-full bg-[#0d0e12] border border-white/5 rounded-[2rem] p-8 text-sm text-slate-300 focus:outline-none focus:border-amber-500/50 resize-none font-mono selection:bg-amber-500/20"
                                    />
                                    {inputText && (
                                        <button 
                                            onClick={() => setInputText('')}
                                            className="absolute bottom-6 right-6 p-3 rounded-2xl bg-white/5 text-slate-500 hover:text-white transition-all"
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    )}
                                </div>
                            </div>

                            {/* Output Area */}
                            <div className="flex flex-col space-y-4">
                                <div className="flex items-center justify-between px-2">
                                    <div className="flex items-center space-x-2">
                                        <Zap size={14} className="text-emerald-500" />
                                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Optimized Result</span>
                                    </div>
                                    <span className="text-[10px] font-bold text-slate-600 uppercase tracking-widest">{stats.reduced} Tokens estimated</span>
                                </div>
                                <div className="flex-1 relative">
                                    <div className="w-full h-full bg-[#0d0e12]/50 border border-white/5 rounded-[2rem] p-8 text-sm text-slate-400 font-mono overflow-y-auto no-scrollbar relative">
                                        {isProcessing ? (
                                            <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/40 backdrop-blur-sm rounded-[2rem] space-y-4">
                                                <RefreshCw size={32} className="text-amber-500 animate-spin" />
                                                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-amber-500 italic">Optimizing Tokens...</p>
                                            </div>
                                        ) : outputText ? (
                                            <p className="whitespace-pre-wrap">{outputText}</p>
                                        ) : (
                                            <div className="h-full flex flex-col items-center justify-center opacity-20 space-y-4">
                                                <BarChart3 size={48} />
                                                <p className="text-xs font-bold uppercase tracking-widest">Awaiting Command</p>
                                            </div>
                                        )}
                                    </div>
                                    {outputText && !isProcessing && (
                                        <button 
                                            onClick={() => copyToClipboard(outputText)}
                                            className={`absolute bottom-6 right-6 px-6 py-3 rounded-2xl flex items-center space-x-3 text-[10px] font-black uppercase tracking-widest transition-all ${
                                                copied ? 'bg-emerald-500 text-white' : 'bg-white text-black hover:bg-amber-500 hover:text-white'
                                            }`}
                                        >
                                            {copied ? <Check size={14} /> : <Copy size={14} />}
                                            <span>{copied ? 'Copied' : 'Copy Optimized'}</span>
                                        </button>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Action Panel */}
                        <div className="grid grid-cols-4 gap-6">
                            {[
                                { id: 'trim', label: 'Context Trimmer', desc: 'Keep recent context', icon: <Scissors size={20} />, color: 'bg-blue-500' },
                                { id: 'summarize', label: 'Summarizer', desc: 'Condense history', icon: <FileText size={20} />, color: 'bg-purple-500' },
                                { id: 'compress', label: 'Aggressive Comp', desc: 'Remove redundancy', icon: <Zap size={20} />, color: 'bg-orange-500' },
                                { id: 'filter', label: 'Content Filter', desc: 'Remove fluff', icon: <Filter size={20} />, color: 'bg-emerald-500' }
                            ].map((action) => (
                                <button
                                    key={action.id}
                                    onClick={() => handleAction(action.id as 'trim' | 'summarize' | 'compress' | 'filter')}
                                    disabled={!inputText || isProcessing}
                                    className="group p-6 rounded-[2.5rem] bg-[#0d0e12] border border-white/5 hover:border-white/20 transition-all text-left relative overflow-hidden disabled:opacity-50"
                                >
                                    <div className={`w-12 h-12 rounded-2xl ${action.color}/10 border border-${action.color.split('-')[1]}-500/20 flex items-center justify-center text-${action.color.split('-')[1]}-500 mb-4 group-hover:scale-110 transition-transform`}>
                                        {action.icon}
                                    </div>
                                    <h3 className="text-sm font-black text-white uppercase tracking-tight mb-1">{action.label}</h3>
                                    <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{action.desc}</p>
                                    <ArrowRight size={14} className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transition-all text-white" />
                                </button>
                            ))}
                        </div>

                        {/* History Feed */}
                        <div className="space-y-6">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center space-x-3">
                                    <History size={18} className="text-slate-500" />
                                    <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-white">Optimization Logs</h3>
                                </div>
                                <button onClick={() => setHistory([])} className="text-[10px] font-bold text-slate-700 hover:text-red-500 transition-colors uppercase tracking-widest">Clear Records</button>
                            </div>
                            
                            <div className="grid grid-cols-2 gap-4">
                                {history.length === 0 ? (
                                    <div className="col-span-2 py-12 border border-dashed border-white/5 rounded-[2.5rem] flex flex-col items-center justify-center opacity-20 italic">
                                        <History size={32} className="mb-2" />
                                        <p className="text-[10px] uppercase tracking-widest font-black">No Recent Records</p>
                                    </div>
                                ) : (
                                    history.map(item => (
                                        <div key={item.id} className="bg-[#0d0e12] border border-white/5 rounded-3xl p-5 flex items-center justify-between group">
                                            <div className="flex items-center space-x-4">
                                                <div className="w-10 h-10 rounded-2xl bg-white/5 flex items-center justify-center text-slate-500">
                                                    {item.type === 'trim' ? <Scissors size={18} /> : 
                                                     item.type === 'summarize' ? <FileText size={18} /> : 
                                                     item.type === 'compress' ? <Zap size={18} /> : <Filter size={18} />}
                                                </div>
                                                <div>
                                                    <p className="text-[10px] font-black text-amber-500 uppercase tracking-widest">{item.method}</p>
                                                    <p className="text-[8px] font-bold text-slate-600 uppercase tracking-widest">{new Date(item.timestamp).toLocaleTimeString()}</p>
                                                </div>
                                            </div>
                                            <div className="text-right">
                                                <div className="flex items-center space-x-2 justify-end">
                                                    <span className="text-xs font-black text-white">{item.reducedTokens}</span>
                                                    <span className="text-[10px] font-bold text-slate-600">/ {item.originalTokens} tk</span>
                                                </div>
                                                <span className="text-[10px] font-black text-emerald-500 uppercase tracking-widest">-{Math.round(((item.originalTokens - item.reducedTokens) / item.originalTokens) * 100)}%</span>
                                            </div>
                                        </div>
                                    ))
                                )}
                            </div>
                        </div>

                    </div>
                </main>
            </div>
        </div>
    );
};

export default TokenReducer;
