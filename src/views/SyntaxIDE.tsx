import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
    Terminal, Code2, Sparkles, Search, 
    FileCode, FolderTree, Play,
    Command, Cpu, Wand2,
    Settings2,
    ArrowRight,
    CheckCircle2,
    Trash2,
    ShieldCheck,
    Code,
    Activity,
    BarChart3,
    RefreshCw
} from 'lucide-react';

const SyntaxIDE: React.FC = () => {
    const [activeTab, setActiveTab] = useState('App.tsx');
    const [isComposerOpen, setIsComposerOpen] = useState(true);
    const [isGenerating, setIsGenerating] = useState(false);
    const [composerInput, setComposerInput] = useState('');
    const [diffLines, setDiffLines] = useState<number[]>([]);
    const [diffMode, setDiffMode] = useState<boolean>(false);
    const [editorMode, setEditorMode] = useState<'code' | 'preview' | 'review'>('code');

    const issues = [
        { id: 1, line: 37, message: 'Potential unhandled promise rejection in neural sync.', severity: 'error' },
        { id: 2, line: 14, message: 'Consider using useMemo for file filtering to avoid re-renders.', severity: 'warning' },
    ];

    const files = [
        { name: 'App.tsx', type: 'typescript', size: '12.4kb' },
        { name: 'server.ts', type: 'typescript', size: '4.2kb' },
        { name: 'types.ts', type: 'typescript', size: '1.1kb' },
        { name: 'styles.css', type: 'css', size: '8.9kb' },
    ];

    const codeContent = `import React from 'react';
import { motion } from 'motion/react';

export const NeuralInterface: React.FC = () => {
    const [state, setState] = React.useState('idle');

    // AI Generated Logic
    const handleSync = async () => {
        setState('syncing');
        await fetch('/api/v1/neural/sync');
        setState('complete');
    };

    return (
        <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="p-8 bg-slate-900 rounded-[2.5rem]"
        >
            <h1 className="text-white font-black uppercase">
                Neural Core v2.0
            </h1>
        </motion.div>
    );
};`;

    const [codeLines] = useState(codeContent.split('\n'));

    const handleApplyChanges = () => {
        setIsGenerating(true);
        // Simulate Cursor's "Apply" behavior
        setTimeout(() => {
            setIsGenerating(false);
            setDiffMode(true);
            setDiffLines([8, 9, 10, 11]); // Highlight lines as changed
            
            // Auto-accept after some time to simulate user confirmation
            setTimeout(() => {
                setDiffMode(false);
                setDiffLines([]);
                setComposerInput('');
            }, 3000);
        }, 1500);
    };

    return (
        <div className="h-[calc(100vh-180px)] flex flex-col space-y-4">
            {/* Top Toolbar */}
            <div className="flex items-center justify-between px-6 py-3 bg-white border border-slate-100 rounded-3xl shadow-[0_8px_16px_rgba(0,0,0,0.05),inset_0_2px_4px_rgba(255,255,255,0.8)]">
                <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-2">
                        <div className="relative group">
                            <div className="absolute inset-0 bg-slate-900 blur-md opacity-20 group-hover:opacity-40 transition-opacity" />
                            <div className="relative w-10 h-10 bg-gradient-to-br from-slate-700 via-slate-800 to-slate-900 rounded-2xl flex items-center justify-center shadow-[0_4px_12px_rgba(0,0,0,0.3),inset_0_2px_4px_rgba(255,255,255,0.2)] border-t border-slate-600">
                                <Code2 size={20} className="text-white drop-shadow-[0_2px_2px_rgba(0,0,0,0.5)]" />
                            </div>
                        </div>
                        <div className="flex flex-col text-left">
                            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-900 leading-tight">SYNTAX.AI</span>
                            <span className="text-[8px] font-bold text-slate-400 uppercase tracking-widest">Neural IDE Engine</span>
                        </div>
                    </div>
                    <div className="h-6 w-px bg-slate-100 mx-2" />
                    <div className="flex items-center space-x-1">
                        {files.map(file => (
                            <button 
                                key={file.name}
                                onClick={() => setActiveTab(file.name)}
                                className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all relative overflow-hidden group ${
                                    activeTab === file.name 
                                    ? 'bg-slate-900 text-white shadow-lg' 
                                    : 'text-slate-400 hover:text-slate-600 hover:bg-slate-50'
                                }`}
                            >
                                <span className="relative z-10">{file.name}</span>
                                {activeTab === file.name && (
                                    <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/5 to-white/10" />
                                )}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-3 px-4 py-2 bg-slate-50 rounded-2xl border border-slate-100 shadow-inner">
                        <div className="relative">
                            <div className="w-2 h-2 bg-emerald-500 rounded-full shadow-[0_0_8px_rgba(16,185,129,0.6)] animate-pulse" />
                        </div>
                        <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Index: 1,248 Files</span>
                    </div>
                    <button className="w-10 h-10 bg-white border border-slate-100 rounded-2xl flex items-center justify-center text-slate-400 hover:text-slate-900 hover:shadow-lg transition-all">
                        <Settings2 size={18} />
                    </button>
                </div>
            </div>

            <div className="flex-1 flex space-x-4 overflow-hidden">
                {/* Left: Sidebar (File Explorer) */}
                <div className="w-64 bg-white border border-slate-100 rounded-[2.5rem] p-6 flex flex-col space-y-6 shadow-[0_4px_20px_rgba(0,0,0,0.03)] overflow-y-auto no-scrollbar">
                    <div className="space-y-4">
                        <div className="flex items-center justify-between px-2">
                            <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 text-left">Project Tree</span>
                            <FolderTree size={14} className="text-slate-300" />
                        </div>
                        <div className="space-y-1">
                            {files.map(file => (
                                <div 
                                    key={file.name}
                                    className={`flex items-center justify-between p-3 rounded-2xl transition-all cursor-pointer group ${
                                        activeTab === file.name ? 'bg-slate-50 ring-1 ring-slate-100' : 'hover:bg-slate-50/50'
                                    }`}
                                >
                                    <div className="flex items-center space-x-3">
                                        <div className="w-8 h-8 bg-blue-50 rounded-xl flex items-center justify-center shadow-sm border border-blue-100">
                                            <FileCode size={14} className="text-blue-500" />
                                        </div>
                                        <span className={`text-[11px] font-bold ${activeTab === file.name ? 'text-slate-900' : 'text-slate-500'}`}>{file.name}</span>
                                    </div>
                                    <span className="text-[8px] font-black text-slate-300 opacity-0 group-hover:opacity-100 transition-opacity uppercase">{file.size}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="space-y-4 pt-4 border-t border-slate-50">
                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 px-2 text-left">Global Tools</span>
                        <div className="space-y-2">
                            {[
                                { icon: <Wand2 size={16} />, label: 'Refactor Plan', color: 'bg-indigo-50 text-indigo-600', border: 'border-indigo-100' },
                                { icon: <ShieldCheck size={16} />, label: 'Code Review', color: 'bg-rose-50 text-rose-600', border: 'border-rose-100' },
                                { icon: <Activity size={16} />, label: 'Neural Debug', color: 'bg-amber-50 text-amber-600', border: 'border-amber-100' },
                                { icon: <BarChart3 size={16} />, label: 'Debt Analytics', color: 'bg-blue-50 text-blue-600', border: 'border-blue-100' },
                                { icon: <RefreshCw size={16} />, label: 'PR Generator', color: 'bg-emerald-50 text-emerald-600', border: 'border-emerald-100' },
                                { icon: <Cpu size={16} />, label: 'Neural Logic', color: 'bg-slate-50 text-slate-900', border: 'border-slate-200' },
                                { icon: <Search size={16} />, label: 'Deep Search', color: 'bg-blue-50 text-blue-600', border: 'border-blue-100' },
                                { icon: <Terminal size={16} />, label: 'AI Terminal', color: 'bg-slate-900 text-white', border: 'border-slate-900' },
                                { icon: <Code size={16} />, label: 'EMRCodes Gen', color: 'bg-slate-900 text-white', border: 'border-slate-900' },
                            ].map((item, i) => (
                                <button key={i} className="w-full flex items-center space-x-4 p-4 rounded-3xl hover:scale-[1.02] transition-all border border-transparent hover:bg-white hover:border-slate-100 hover:shadow-xl hover:shadow-slate-100 group text-left">
                                    <div className={`w-10 h-10 ${item.color} ${item.border} rounded-2xl flex items-center justify-center border shadow-sm group-hover:shadow-md transition-shadow`}>
                                        {item.icon}
                                    </div>
                                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-700">{item.label}</span>
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Center: Editor Area */}
                <div className="flex-1 flex flex-col space-y-4 min-w-0">
                    <div className="flex-1 bg-[#0d1117] rounded-[2.5rem] border border-slate-800 shadow-2xl relative overflow-hidden flex flex-col">
                        {/* Editor Header */}
                        <div className="px-8 py-5 border-b border-white/5 flex items-center justify-between bg-white/[0.03] backdrop-blur-xl text-left">
                            <div className="flex items-center space-x-6">
                                <div className="flex space-x-2">
                                    <div className="w-3 h-3 rounded-full bg-rose-500/30 border border-rose-500/50 shadow-[0_0_8px_rgba(244,63,94,0.2)]" />
                                    <div className="w-3 h-3 rounded-full bg-amber-500/30 border border-amber-500/50 shadow-[0_0_8px_rgba(245,158,11,0.2)]" />
                                    <div className="w-3 h-3 rounded-full bg-emerald-500/30 border border-emerald-500/50 shadow-[0_0_8_rgba(16,185,129,0.2)]" />
                                </div>
                                <div className="flex items-center space-x-2">
                                    <FileCode size={14} className="text-blue-400" />
                                    <span className="text-[11px] font-mono font-bold text-white/60 tracking-tight">{activeTab}</span>
                                </div>
                            </div>
                            <div className="flex items-center space-x-3">
                                <div className="flex bg-white/5 p-1 rounded-xl border border-white/5">
                                    <button 
                                        onClick={() => setEditorMode('code')}
                                        className={`px-4 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-widest transition-all ${editorMode === 'code' ? 'bg-white/10 text-white shadow-lg' : 'text-white/40 hover:text-white'}`}
                                    >
                                        Code
                                    </button>
                                    <button 
                                        onClick={() => setEditorMode('review')}
                                        className={`px-4 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-widest transition-all ${editorMode === 'review' ? 'bg-white/10 text-white shadow-lg' : 'text-white/40 hover:text-white'}`}
                                    >
                                        Review
                                        {issues.length > 0 && <span className="ml-2 w-2 h-2 bg-rose-500 rounded-full inline-block shadow-[0_0_8px_rgba(244,63,94,0.5)]" />}
                                    </button>
                                    <button 
                                        onClick={() => setEditorMode('preview')}
                                        className={`px-4 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-widest transition-all ${editorMode === 'preview' ? 'bg-white/10 text-white shadow-lg' : 'text-white/40 hover:text-white'}`}
                                    >
                                        Preview
                                    </button>
                                </div>
                                <button className="px-5 py-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white rounded-xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center space-x-2 shadow-[0_8px_20px_rgba(16,185,129,0.3)] border-t border-white/20">
                                    <Play size={12} className="fill-white" />
                                    <span>Deploy</span>
                                </button>
                            </div>
                        </div>

                        {/* Code Display with Diff simulation */}
                        <div className="flex-1 p-8 font-mono text-sm leading-[1.6] overflow-y-auto no-scrollbar relative text-left">
                            {editorMode === 'review' ? (
                                <div className="space-y-6">
                                    <div className="flex items-center space-x-3 mb-8">
                                        <div className="w-10 h-10 bg-rose-500/20 rounded-2xl flex items-center justify-center text-rose-500 border border-rose-500/30">
                                            <ShieldCheck size={20} />
                                        </div>
                                        <div>
                                            <h4 className="text-sm font-black text-white uppercase tracking-widest">Neural Code Review</h4>
                                            <p className="text-[10px] text-white/40 font-bold uppercase tracking-widest">{issues.length} Issues Detected</p>
                                        </div>
                                    </div>
                                    <div className="space-y-4">
                                        {issues.map(issue => (
                                            <div key={issue.id} className="p-6 bg-white/[0.03] border border-white/5 rounded-3xl group hover:border-rose-500/30 transition-all cursor-pointer">
                                                <div className="flex items-start justify-between mb-2">
                                                    <div className="flex items-center space-x-3">
                                                        <span className={`text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded ${issue.severity === 'error' ? 'bg-rose-500/20 text-rose-400' : 'bg-amber-500/20 text-amber-400'}`}>
                                                            {issue.severity}
                                                        </span>
                                                        <span className="text-[10px] font-bold text-white/40 uppercase">Line {issue.line}</span>
                                                    </div>
                                                    <button className="text-white/20 group-hover:text-white/60 transition-colors">
                                                        <ArrowRight size={14} />
                                                    </button>
                                                </div>
                                                <p className="text-xs font-bold text-white/80 leading-relaxed">{issue.message}</p>
                                                <div className="mt-4 flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                    <button className="px-3 py-1.5 bg-rose-500/20 text-rose-400 rounded-lg text-[9px] font-black uppercase tracking-widest hover:bg-rose-500 hover:text-white transition-all">Fix Issue</button>
                                                    <button className="px-3 py-1.5 bg-white/5 text-white/40 rounded-lg text-[9px] font-black uppercase tracking-widest hover:text-white transition-all">Dismiss</button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            ) : (
                                codeLines.map((line, i) => {
                                    const lineNum = i + 1;
                                    const isDiffed = diffMode && diffLines.includes(lineNum);
                                    
                                    return (
                                        <div key={i} className={`flex group relative ${isDiffed ? 'bg-emerald-500/10' : ''}`}>
                                            {isDiffed && (
                                                <div className="absolute left-0 top-0 bottom-0 w-1 bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]" />
                                            )}
                                            <span className={`w-12 select-none text-right pr-6 ${isDiffed ? 'text-emerald-400 font-bold' : 'text-white/20'}`}>
                                                {lineNum}
                                            </span>
                                            <span className={`text-white/80 whitespace-pre ${isDiffed ? 'text-emerald-200 font-bold' : ''} transition-colors px-2 rounded`}>
                                                {line}
                                            </span>
                                            {isDiffed && (
                                                <div className="absolute right-8 top-1/2 -translate-y-1/2 flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                    <button className="p-1 bg-emerald-500 text-white rounded shadow-lg hover:scale-110 transition-transform">
                                                        <CheckCircle2 size={12} />
                                                    </button>
                                                    <button className="p-1 bg-rose-50 text-white rounded shadow-lg hover:scale-110 transition-transform">
                                                        <Trash2 size={12} />
                                                    </button>
                                                </div>
                                            )}
                                        </div>
                                    );
                                })
                            )}

                            {/* Floating AI Status (Cmd+K Bubble Simulation) */}
                            <AnimatePresence>
                                {isGenerating && (
                                    <motion.div 
                                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                                        animate={{ opacity: 1, scale: 1, y: 0 }}
                                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                                        className="absolute bottom-12 left-1/2 -translate-x-1/2 w-96 p-6 bg-slate-800 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] z-30 border border-white/10 backdrop-blur-2xl"
                                    >
                                        <div className="flex items-center justify-between mb-4">
                                            <div className="flex items-center space-x-3">
                                                <div className="w-8 h-8 bg-indigo-500 rounded-xl flex items-center justify-center animate-pulse shadow-lg">
                                                    <Sparkles size={16} className="text-white" />
                                                </div>
                                                <div className="flex flex-col text-left">
                                                    <span className="text-[10px] font-black uppercase tracking-widest text-white">Generating Patch...</span>
                                                    <span className="text-[8px] text-white/40 font-bold">Neural Engine v4.2</span>
                                                </div>
                                            </div>
                                            <div className="text-[9px] font-black text-indigo-400 bg-indigo-400/10 px-2 py-0.5 rounded uppercase">ESC to cancel</div>
                                        </div>
                                        <div className="space-y-3">
                                            <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                                                <motion.div 
                                                    initial={{ width: "0%" }}
                                                    animate={{ width: "100%" }}
                                                    transition={{ duration: 1.5, ease: "easeInOut" }}
                                                    className="h-full bg-gradient-to-r from-indigo-500 to-blue-500"
                                                />
                                            </div>
                                            <p className="text-[10px] text-white/60 font-medium italic text-left">"Implementing async neural interface logic..."</p>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </div>

                    {/* Terminal Area (AI Terminal) */}
                    <div className="h-56 bg-[#0d1117] rounded-[2.5rem] border border-slate-800 shadow-xl overflow-hidden flex flex-col group">
                        <div className="px-8 py-4 border-b border-white/5 flex items-center justify-between bg-white/[0.02] text-left">
                            <div className="flex items-center space-x-4">
                                <Terminal size={14} className="text-white/40" />
                                <span className="text-[10px] font-black uppercase tracking-widest text-white/40">Neural Terminal</span>
                            </div>
                            <div className="flex items-center space-x-2">
                                <div className="flex space-x-1">
                                    <div className="w-2 h-2 rounded-full bg-emerald-500/40" />
                                    <div className="w-2 h-2 rounded-full bg-emerald-500/20" />
                                </div>
                                <span className="text-[9px] font-bold text-white/20 uppercase tracking-tighter">Ready</span>
                            </div>
                        </div>
                        <div className="flex-1 p-8 font-mono text-[11px] leading-relaxed overflow-y-auto no-scrollbar text-left">
                            <div className="space-y-2">
                                <div className="flex items-center space-x-3">
                                    <span className="text-emerald-500/60 font-black">➜</span>
                                    <span className="text-white/80">project-root</span>
                                    <span className="text-indigo-400 font-bold">git:(main)</span>
                                    <span className="text-white/40">npm run dev</span>
                                </div>
                                <div className="p-4 bg-white/[0.02] border border-white/5 rounded-2xl space-y-1">
                                    <p className="text-white/40 italic">// AI Suggestion:</p>
                                    <p className="text-indigo-300 font-black">➜ Try running 'npm run lint --fix' to resolve 3 module errors</p>
                                    <button className="mt-2 px-3 py-1 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-[9px] font-black uppercase tracking-widest text-white/60 transition-all">
                                        Execute AI Recommendation
                                    </button>
                                </div>
                                <p className="text-white/20">VITE v5.2.0 ready in 1.2s</p>
                                <p className="text-white/20">➜ Local: http://localhost:3000</p>
                                <div className="flex items-center space-x-2 pt-2">
                                    <span className="animate-pulse w-1.5 h-4 bg-indigo-500/60" />
                                    <input className="bg-transparent border-none outline-none text-white/80 p-0 m-0 w-full" placeholder="Type command..." />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right: AI Composer (Cursor Cmd+L / Cmd+I style) */}
                <AnimatePresence>
                    {isComposerOpen && (
                        <motion.div 
                            initial={{ width: 0, opacity: 0, x: 20 }}
                            animate={{ width: 420, opacity: 1, x: 0 }}
                            exit={{ width: 0, opacity: 0, x: 20 }}
                            className="bg-white border border-slate-100 rounded-[2.5rem] shadow-[0_20px_80px_rgba(0,0,0,0.15)] flex flex-col overflow-hidden relative"
                        >
                            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-indigo-500 via-blue-500 to-emerald-500" />
                            
                            <div className="p-8 border-b border-slate-50 flex items-center justify-between bg-slate-50/30 text-left">
                                <div className="flex items-center space-x-4">
                                    <div className="relative group">
                                        <div className="absolute inset-0 bg-indigo-500 blur-lg opacity-20 group-hover:opacity-40 transition-opacity" />
                                        <div className="relative w-10 h-10 bg-gradient-to-br from-indigo-500 via-indigo-600 to-blue-600 rounded-2xl flex items-center justify-center shadow-[0_4px_12px_rgba(79,70,229,0.3),inset_0_2px_4px_rgba(255,255,255,0.3)] border-t border-indigo-400">
                                            <Sparkles size={20} className="text-white drop-shadow-[0_2px_2px_rgba(0,0,0,0.2)]" />
                                        </div>
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="text-xs font-black uppercase tracking-widest text-slate-900 leading-tight">Neural Composer</span>
                                        <span className="text-[9px] font-black text-indigo-500/60 uppercase tracking-widest italic">GPT-4o + Claude-3.5 Mode</span>
                                    </div>
                                </div>
                                <button 
                                    onClick={() => setIsComposerOpen(false)}
                                    className="w-8 h-8 flex items-center justify-center hover:bg-slate-100 rounded-xl transition-all text-slate-400 hover:text-slate-900"
                                >
                                    <ArrowRight size={16} />
                                </button>
                            </div>

                            <div className="flex-1 p-8 overflow-y-auto no-scrollbar space-y-8 text-left">
                                {/* Context Selection Simulation */}
                                <div className="space-y-3">
                                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Context (3 Files Selected)</span>
                                    <div className="flex flex-wrap gap-2">
                                        {['App.tsx', 'Neural.ts', 'styles.css'].map(ctx => (
                                            <div key={ctx} className="px-3 py-1.5 bg-slate-50 border border-slate-100 rounded-xl flex items-center space-x-2 shadow-sm group hover:border-indigo-200 transition-colors cursor-pointer">
                                                <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full" />
                                                <span className="text-[10px] font-bold text-slate-600">{ctx}</span>
                                                <Trash2 size={10} className="text-slate-300 opacity-0 group-hover:opacity-100 transition-opacity hover:text-rose-500" />
                                            </div>
                                        ))}
                                        <button className="px-3 py-1.5 border border-dashed border-slate-200 rounded-xl text-[10px] font-black text-slate-400 uppercase tracking-widest hover:border-indigo-400 hover:text-indigo-400 transition-all">+ Add @</button>
                                    </div>
                                </div>

                                {/* Chat History */}
                                <div className="space-y-6">
                                    <div className="flex space-x-4 items-start">
                                        <div className="w-8 h-8 rounded-xl bg-slate-900 shadow-lg flex items-center justify-center shrink-0 border-t border-slate-700">
                                            <span className="text-[10px] font-black text-white">AI</span>
                                        </div>
                                        <div className="flex-1 space-y-3 text-left">
                                            <div className="p-5 bg-slate-50 rounded-[2rem] rounded-tl-none text-[11px] font-bold text-slate-600 leading-relaxed shadow-sm border border-slate-100">
                                                I've analyzed the <span className="text-indigo-600">App.tsx</span> file. I can optimize the <span className="bg-indigo-100 px-1 rounded font-mono">framer-motion</span> exit animations and consolidate the sync state.
                                            </div>
                                            <div className="flex space-x-2">
                                                <button className="px-3 py-1.5 bg-white border border-slate-100 rounded-xl text-[9px] font-black uppercase tracking-widest text-slate-500 hover:bg-slate-50 transition-all">Explain logic</button>
                                                <button className="px-3 py-1.5 bg-white border border-slate-100 rounded-xl text-[9px] font-black uppercase tracking-widest text-slate-500 hover:bg-slate-50 transition-all">Fix Types</button>
                                            </div>
                                        </div>
                                    </div>

                                    {isGenerating && (
                                        <div className="flex space-x-4 items-start animate-pulse">
                                            <div className="w-8 h-8 rounded-xl bg-indigo-600 shadow-lg shadow-indigo-200 flex items-center justify-center shrink-0 border-t border-indigo-400">
                                                <Sparkles size={14} className="text-white" />
                                            </div>
                                            <div className="flex-1">
                                                <div className="p-5 bg-indigo-50/50 border border-indigo-100 rounded-[2rem] rounded-tl-none space-y-2">
                                                    <div className="h-2 w-32 bg-indigo-200 rounded-full" />
                                                    <div className="h-2 w-48 bg-indigo-100 rounded-full" />
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Composer Input (The Cmd+K Input) */}
                            <div className="p-8 bg-white border-t border-slate-50">
                                <div className="relative group">
                                    <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-blue-500 rounded-[2.5rem] blur opacity-0 group-focus-within:opacity-10 transition-opacity" />
                                    <div className="relative bg-white border border-slate-100 rounded-[2.5rem] overflow-hidden shadow-2xl shadow-indigo-100/20">
                                        <div className="px-6 pt-6 flex items-center space-x-2 text-[10px] font-black text-slate-300 uppercase tracking-widest">
                                            <Command size={12} />
                                            <span>Chat or Edit</span>
                                        </div>
                                        <textarea 
                                            value={composerInput}
                                            onChange={(e) => setComposerInput(e.target.value)}
                                            placeholder="Optimize animations and add error boundaries..."
                                            className="w-full h-28 p-6 text-[11px] font-bold text-slate-900 placeholder:text-slate-300 border-none focus:ring-0 resize-none no-scrollbar text-left"
                                        />
                                        <div className="px-6 pb-6 flex items-center justify-between">
                                            <div className="flex items-center space-x-2">
                                                <div className="flex -space-x-2">
                                                    <div className="w-6 h-6 rounded-lg bg-indigo-100 border border-indigo-200 flex items-center justify-center text-indigo-600 text-[10px] font-black">@</div>
                                                    <div className="w-6 h-6 rounded-lg bg-emerald-100 border border-emerald-200 flex items-center justify-center text-emerald-600 text-[10px] font-black">#</div>
                                                </div>
                                                <div className="h-4 w-px bg-slate-100 mx-1" />
                                                <button className="p-2 hover:bg-slate-50 rounded-xl transition-colors text-slate-400">
                                                    <Paperclip size={14} className="-rotate-45" />
                                                </button>
                                            </div>
                                            <div className="flex items-center space-x-2">
                                                <div className="text-[9px] font-black text-slate-300 uppercase tracking-tighter mr-2 hidden md:block">Cmd + Enter</div>
                                                <button 
                                                    onClick={handleApplyChanges}
                                                    disabled={!composerInput.trim()}
                                                    className="px-6 py-2.5 bg-slate-900 hover:bg-slate-800 disabled:opacity-30 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all shadow-xl shadow-slate-200 flex items-center space-x-2 border-t border-slate-700"
                                                >
                                                    <Sparkles size={12} />
                                                    <span>Apply</span>
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="mt-4 flex items-center justify-center space-x-4 opacity-40">
                                    <div className="flex items-center space-x-1">
                                        <kbd className="px-1.5 py-0.5 bg-slate-100 rounded text-[8px] font-black">Cmd</kbd>
                                        <kbd className="px-1.5 py-0.5 bg-slate-100 rounded text-[8px] font-black">L</kbd>
                                        <span className="text-[8px] font-bold uppercase tracking-widest ml-1">Chat</span>
                                    </div>
                                    <div className="flex items-center space-x-1">
                                        <kbd className="px-1.5 py-0.5 bg-slate-100 rounded text-[8px] font-black">Cmd</kbd>
                                        <kbd className="px-1.5 py-0.5 bg-slate-100 rounded text-[8px] font-black">I</kbd>
                                        <span className="text-[8px] font-bold uppercase tracking-widest ml-1">Composer</span>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
};

// Internal Paperclip Icon for UI
const Paperclip = ({ size, className }: { size: number, className: string }) => (
    <svg 
        xmlns="http://www.w3.org/2000/svg" 
        width={size} 
        height={size} 
        viewBox="0 0 24 24" 
        fill="none" 
        stroke="currentColor" 
        strokeWidth="2" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
        className={className}
    >
        <path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.51a2 2 0 0 1-2.83-2.83l8.49-8.48" />
    </svg>
);

export default SyntaxIDE;
