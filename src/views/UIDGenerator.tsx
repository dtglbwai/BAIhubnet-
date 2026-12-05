import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
    Fingerprint, Copy, Check, RefreshCw, 
    Settings2, ShieldCheck, 
    Zap, Hash, Star, 
    Share2, History, Download
} from 'lucide-react';
import { v4 as uuidv4, v1 as uuidv1 } from 'uuid';
import { ulid } from 'ulid';
import { nanoid } from 'nanoid';

type IDType = 'uuidv4' | 'uuidv1' | 'ulid' | 'nanoid' | 'cuid2' | 'ksuid';

interface IDHistoryItem {
    id: string;
    type: IDType;
    timestamp: number;
}

const UIDGenerator: React.FC = () => {
    const [idType, setIDType] = useState<IDType>('uuidv4');
    const [nanoidLength, setNanoidLength] = useState(21);
    
    // Mock CUID2 and KSUID
    const generateCUID2 = () => 'z' + Math.random().toString(36).substring(2, 26);
    const generateKSUID = () => '1' + Math.random().toString(36).substring(2, 28);

    const generateID = useCallback((type: IDType) => {
        let newID = '';
        switch (type) {
            case 'uuidv4': newID = uuidv4(); break;
            case 'uuidv1': newID = uuidv1(); break;
            case 'ulid': newID = ulid(); break;
            case 'nanoid': newID = nanoid(nanoidLength); break;
            case 'cuid2': newID = generateCUID2(); break;
            case 'ksuid': newID = generateKSUID(); break;
        }
        return newID;
    }, [nanoidLength]);

    const [currentID, setCurrentID] = useState(() => generateID('uuidv4'));
    const [history, setHistory] = useState<IDHistoryItem[]>([]);
    const [copied, setCopied] = useState(false);

    const handleGenerate = useCallback(() => {
        const newID = generateID(idType);
        setCurrentID(newID);
        setHistory(prev => [{ id: newID, type: idType, timestamp: Date.now() }, ...prev].slice(0, 50));
    }, [generateID, idType]);

    const copyToClipboard = (text: string) => {
        navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const clearHistory = () => setHistory([]);

    const handleTypeChange = (type: IDType) => {
        setIDType(type);
        const newID = generateID(type);
        setCurrentID(newID);
        setHistory(prev => [{ id: newID, type: type, timestamp: Date.now() }, ...prev].slice(0, 50));
    };

    const handleLengthChange = (len: number) => {
        setNanoidLength(len);
        if (idType === 'nanoid') {
            const newID = nanoid(len);
            setCurrentID(newID);
            setHistory(prev => [{ id: newID, type: 'nanoid' as const, timestamp: Date.now() }, ...prev].slice(0, 50));
        }
    };

    const idConfigs: { type: IDType; label: string; desc: string }[] = [
        { type: 'uuidv4', label: 'UUID v4', desc: 'Randomly generated universally unique identifier.' },
        { type: 'ulid', label: 'ULID', desc: 'Universally Unique Lexicographically Sortable Identifier.' },
        { type: 'nanoid', label: 'NanoID', desc: 'Small, secure, URL-friendly, unique string ID.' },
        { type: 'uuidv1', label: 'UUID v1', desc: 'Time-based universally unique identifier.' },
        { type: 'cuid2', label: 'CUID2', desc: 'Next generation collision-resistant IDs.' },
        { type: 'ksuid', label: 'KSUID', desc: 'K-Sortable Unique Identifier (Segment).' }
    ];

    return (
        <div className="flex-1 overflow-hidden bg-[#0a0a0c] flex flex-col font-sans text-slate-300">
            {/* Minimalist Header */}
            <header className="p-8 flex items-center justify-between border-b border-white/5 bg-[#0a0a0c]/80 backdrop-blur-xl z-10">
                <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
                        <Fingerprint size={24} />
                    </div>
                    <div>
                        <h1 className="text-xl font-black text-white tracking-tight uppercase">
                            UID<span className="text-indigo-500">.GEN</span>
                        </h1>
                        <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-1 italic">Inspired by syumai.dev</p>
                    </div>
                </div>

                <div className="flex items-center space-x-6">
                    <div className="flex items-center space-x-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10">
                        <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">System Ready</span>
                    </div>
                    <button className="p-2 text-slate-500 hover:text-white transition-colors">
                        <Settings2 size={20} />
                    </button>
                </div>
            </header>

            <div className="flex-1 overflow-hidden flex">
                {/* Main Generator UI */}
                <main className="flex-1 overflow-y-auto no-scrollbar p-12">
                    <div className="max-w-4xl mx-auto space-y-12">
                        
                        {/* Display Area */}
                        <div className="relative group">
                            <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-[2.5rem] blur opacity-20 group-hover:opacity-40 transition duration-1000 group-hover:duration-200" />
                            <div className="relative bg-[#111116] border border-white/5 rounded-[2rem] p-10 flex flex-col items-center justify-center space-y-8 overflow-hidden">
                                <div className="absolute top-0 right-0 p-6 opacity-10">
                                    <ShieldCheck size={120} className="text-indigo-500" />
                                </div>

                                <div className="text-center space-y-2 relative z-10">
                                    <span className="text-[10px] font-black uppercase tracking-[0.4em] text-indigo-400 italic">Generated {idType}</span>
                                    <h2 className="text-3xl md:text-5xl font-black text-white break-all tracking-tighter leading-none selection:bg-indigo-500/30">
                                        {currentID}
                                    </h2>
                                </div>

                                <div className="flex items-center space-x-4 relative z-10">
                                    <button 
                                        onClick={() => copyToClipboard(currentID)}
                                        className={`px-8 py-4 rounded-2xl flex items-center space-x-3 text-xs font-black uppercase tracking-widest transition-all ${
                                            copied ? 'bg-emerald-500 text-white' : 'bg-white text-black hover:bg-indigo-500 hover:text-white'
                                        }`}
                                    >
                                        {copied ? <Check size={18} /> : <Copy size={18} />}
                                        <span>{copied ? 'Copied' : 'Copy ID'}</span>
                                    </button>
                                    <button 
                                        onClick={handleGenerate}
                                        className="p-4 rounded-2xl bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-all active:scale-95"
                                    >
                                        <RefreshCw size={20} />
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Configuration Grid */}
                        <div className="grid grid-cols-3 gap-6">
                            {idConfigs.map(config => (
                                <button
                                    key={config.type}
                                    onClick={() => handleTypeChange(config.type)}
                                    className={`p-6 rounded-[2rem] border text-left transition-all group ${
                                        idType === config.type 
                                        ? 'bg-indigo-500/10 border-indigo-500 text-white' 
                                        : 'bg-white/5 border-white/5 text-slate-500 hover:border-white/20'
                                    }`}
                                >
                                    <div className="flex items-center justify-between mb-4">
                                        <div className={`p-2.5 rounded-xl ${idType === config.type ? 'bg-indigo-500 text-white' : 'bg-white/5 text-slate-400 group-hover:text-white'}`}>
                                            <Hash size={18} />
                                        </div>
                                        {idType === config.type && <Star size={14} className="text-indigo-400 fill-current" />}
                                    </div>
                                    <h3 className={`text-sm font-black uppercase tracking-tight mb-2 ${idType === config.type ? 'text-white' : 'text-slate-300'}`}>
                                        {config.label}
                                    </h3>
                                    <p className="text-[10px] font-bold leading-relaxed opacity-60">
                                        {config.desc}
                                    </p>
                                </button>
                            ))}
                        </div>

                        {/* Advanced Settings */}
                        <AnimatePresence>
                            {idType === 'nanoid' && (
                                <motion.div 
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    className="p-8 rounded-[2rem] bg-white/5 border border-white/5 flex items-center justify-between"
                                >
                                    <div className="flex items-center space-x-4">
                                        <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-400">
                                            <Zap size={20} />
                                        </div>
                                        <div>
                                            <h4 className="text-xs font-black uppercase tracking-widest text-white">NanoID Custom Length</h4>
                                            <p className="text-[10px] font-bold text-slate-500">Adjust the security level and length of the generated ID.</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center space-x-6">
                                        <input 
                                            type="range" 
                                            min="5" 
                                            max="128" 
                                            value={nanoidLength} 
                                            onChange={(e) => handleLengthChange(parseInt(e.target.value))}
                                            className="w-48 accent-indigo-500"
                                        />
                                        <span className="text-xl font-black text-indigo-400 w-12 text-center">{nanoidLength}</span>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </main>

                {/* History Sidebar */}
                <aside className="w-96 border-l border-white/5 bg-[#0a0a0c]/50 p-8 flex flex-col">
                    <div className="flex items-center justify-between mb-8">
                        <div className="flex items-center space-x-3">
                            <History size={18} className="text-slate-500" />
                            <h3 className="text-xs font-black uppercase tracking-widest text-white">Generation Logs</h3>
                        </div>
                        <button 
                            onClick={clearHistory}
                            className="text-[10px] font-black uppercase text-slate-600 hover:text-red-500 transition-colors"
                        >
                            Wipe
                        </button>
                    </div>

                    <div className="flex-1 overflow-y-auto no-scrollbar space-y-3">
                        {history.length === 0 && (
                            <div className="h-full flex flex-col items-center justify-center space-y-4 opacity-20 italic">
                                <Share2 size={40} />
                                <p className="text-xs font-bold uppercase tracking-widest text-center">No Activity Recorded</p>
                            </div>
                        )}
                        {history.map((item, i) => (
                            <div 
                                key={i} 
                                className="group p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-indigo-500/30 transition-all cursor-pointer relative"
                                onClick={() => copyToClipboard(item.id)}
                            >
                                <div className="flex items-center justify-between mb-2">
                                    <span className="text-[8px] font-black uppercase px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-400">
                                        {item.type}
                                    </span>
                                    <span className="text-[8px] font-bold text-slate-600">
                                        {new Date(item.timestamp).toLocaleTimeString()}
                                    </span>
                                </div>
                                <p className="text-[11px] font-mono text-slate-400 break-all leading-relaxed group-hover:text-white transition-colors">
                                    {item.id}
                                </p>
                                <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <Copy size={12} className="text-indigo-400" />
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-8 pt-8 border-t border-white/5 space-y-4">
                        <button className="w-full py-4 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-[10px] font-black uppercase tracking-widest flex items-center justify-center space-x-3 hover:bg-indigo-500 hover:text-white transition-all">
                            <Download size={14} />
                            <span>Export Session JSON</span>
                        </button>
                    </div>
                </aside>
            </div>
        </div>
    );
};

export default UIDGenerator;
