import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
    Layout, Box, Layers, ShieldCheck, 
    Code2, CheckCircle2, AlertCircle,
    ArrowRight, Info, Search, RefreshCw,
    Network, Database, Server, Settings,
    BarChart3, PencilLine, Share2, Download
} from 'lucide-react';

type Tab = 'solid' | 'patterns' | 'clean-code' | 'audit';

interface SOLIDCheck {
    id: string;
    principle: string;
    description: string;
    status: 'pass' | 'fail' | 'warn';
    recommendation: string;
}

const ArchitectureLab: React.FC = () => {
    const [activeTab, setActiveTab] = useState<Tab>('solid');
    const [codeSnippet, setCodeSnippet] = useState('');
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    
    const [solidResults, setSolidResults] = useState<SOLIDCheck[]>([]);

    const analyzeCode = useCallback(async () => {
        if (!codeSnippet) return;
        
        setIsAnalyzing(true);
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        const results: SOLIDCheck[] = [
            { 
                id: 's', 
                principle: 'Single Responsibility', 
                description: 'Classes should have only one reason to change.',
                status: codeSnippet.length > 200 ? 'fail' : 'pass',
                recommendation: 'Consider extracting user validation logic into a separate Service.'
            },
            { 
                id: 'o', 
                principle: 'Open/Closed', 
                description: 'Entities should be open for extension, but closed for modification.',
                status: codeSnippet.includes('switch') || codeSnippet.includes('if') ? 'warn' : 'pass',
                recommendation: 'Use Strategy pattern to handle multiple logic branches without modifying the core class.'
            },
            { 
                id: 'l', 
                principle: 'Liskov Substitution', 
                description: 'Subtypes must be substitutable for their base types.',
                status: 'pass',
                recommendation: 'Interface contracts appear consistent.'
            },
            { 
                id: 'i', 
                principle: 'Interface Segregation', 
                description: 'Clients should not be forced to depend on methods they do not use.',
                status: codeSnippet.includes('interface') && codeSnippet.split('interface').length > 1 ? 'warn' : 'pass',
                recommendation: 'Break down large interfaces into smaller, role-specific ones.'
            },
            { 
                id: 'd', 
                principle: 'Dependency Inversion', 
                description: 'Depend on abstractions, not concretions.',
                status: codeSnippet.includes('new ') ? 'fail' : 'pass',
                recommendation: 'Implement Dependency Injection to decouple your components.'
            }
        ];
        
        setSolidResults(results);
        setIsAnalyzing(false);
    }, [codeSnippet]);

    return (
        <div className="flex-1 overflow-hidden bg-[#f8fafc] flex flex-col font-sans text-slate-900">
            {/* Architectural Header */}
            <header className="p-8 border-b border-slate-200 bg-white flex items-center justify-between z-10 shadow-sm">
                <div className="flex items-center space-x-5">
                    <div className="w-14 h-14 rounded-2xl bg-indigo-600 flex items-center justify-center text-white shadow-lg shadow-indigo-200">
                        <Layout size={30} />
                    </div>
                    <div>
                        <h1 className="text-2xl font-black tracking-tight text-slate-900 uppercase">
                            ARCHITECT<span className="text-indigo-600">.LAB</span>
                        </h1>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mt-1">Inspired by Rahul Rajat Singh</p>
                    </div>
                </div>

                <div className="flex items-center space-x-6">
                    <div className="flex items-center space-x-3 px-4 py-2 rounded-xl bg-indigo-50 border border-indigo-100">
                        <ShieldCheck size={16} className="text-indigo-600" />
                        <span className="text-[11px] font-black uppercase tracking-widest text-indigo-700">Standards Compliant</span>
                    </div>
                    <div className="h-8 w-px bg-slate-200" />
                    <button className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-400 hover:text-indigo-600 hover:border-indigo-200 transition-all">
                        <Settings size={20} />
                    </button>
                </div>
            </header>

            <div className="flex-1 overflow-hidden flex">
                {/* Side Palette */}
                <aside className="w-72 border-r border-slate-200 p-8 flex flex-col bg-white">
                    <div className="space-y-2 flex-1">
                        {[
                            { id: 'solid', label: 'SOLID Checker', icon: <Layers size={18} />, desc: 'Principle Audit' },
                            { id: 'patterns', label: 'Design Patterns', icon: <Box size={18} />, desc: 'System Blueprints' },
                            { id: 'clean-code', label: 'Clean Code', icon: <Code2 size={18} />, desc: 'Refactoring Hub' },
                            { id: 'audit', label: 'Arch Audit', icon: <BarChart3 size={18} />, desc: 'Health Metrics' }
                        ].map(item => (
                            <button
                                key={item.id}
                                onClick={() => setActiveTab(item.id as Tab)}
                                className={`w-full flex items-center space-x-4 px-5 py-4 rounded-2xl transition-all border ${
                                    activeTab === item.id 
                                    ? 'bg-indigo-600 border-indigo-600 text-white shadow-xl shadow-indigo-100' 
                                    : 'bg-transparent border-transparent text-slate-500 hover:bg-slate-50 hover:text-slate-900'
                                }`}
                            >
                                <div className={`${activeTab === item.id ? 'text-white' : 'text-slate-400'}`}>
                                    {item.icon}
                                </div>
                                <div className="text-left">
                                    <p className="text-[11px] font-black uppercase tracking-widest">{item.label}</p>
                                    <p className={`text-[9px] font-bold opacity-60 ${activeTab === item.id ? 'text-indigo-100' : 'text-slate-400'}`}>{item.desc}</p>
                                </div>
                            </button>
                        ))}
                    </div>

                    <div className="pt-8 border-t border-slate-100 space-y-4">
                        <div className="p-5 rounded-[1.5rem] bg-amber-50 border border-amber-100">
                            <div className="flex items-center space-x-3 mb-3">
                                <Info size={16} className="text-amber-600" />
                                <h4 className="text-[10px] font-black uppercase tracking-widest text-amber-800 italic text-nowrap">Architect Tip</h4>
                            </div>
                            <p className="text-[10px] font-bold text-amber-900/60 leading-relaxed italic">
                                "Premature optimization is the root of all evil. Focus on Clean Code first."
                            </p>
                        </div>
                    </div>
                </aside>

                {/* Main Drawing Board */}
                <main className="flex-1 overflow-y-auto no-scrollbar p-12 bg-slate-50/50 relative">
                    <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:24px_24px] opacity-40 pointer-events-none" />
                    
                    <div className="max-w-5xl mx-auto relative z-10">
                        <AnimatePresence mode="wait">
                            {activeTab === 'solid' && (
                                <motion.div 
                                    key="solid"
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -20 }}
                                    className="space-y-8"
                                >
                                    <div className="grid grid-cols-3 gap-8">
                                        <div className="col-span-2 space-y-4">
                                            <div className="flex items-center justify-between px-2">
                                                <div className="flex items-center space-x-3">
                                                    <PencilLine size={16} className="text-indigo-600" />
                                                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Class Source Code</span>
                                                </div>
                                                <button onClick={() => setCodeSnippet('')} className="text-[10px] font-black uppercase text-slate-400 hover:text-red-500">Reset</button>
                                            </div>
                                            <div className="relative group">
                                                <div className="absolute -inset-1 bg-gradient-to-br from-indigo-500/10 to-purple-500/10 rounded-[2rem] blur opacity-0 group-hover:opacity-100 transition duration-500" />
                                                <textarea 
                                                    value={codeSnippet}
                                                    onChange={(e) => setCodeSnippet(e.target.value)}
                                                    placeholder="Paste your TypeScript/C# class here for SOLID analysis..."
                                                    className="w-full h-80 bg-white border border-slate-200 rounded-[2rem] p-8 text-sm text-slate-700 font-mono focus:outline-none focus:border-indigo-400 shadow-sm resize-none"
                                                />
                                                <button 
                                                    onClick={analyzeCode}
                                                    disabled={!codeSnippet || isAnalyzing}
                                                    className="absolute bottom-6 right-6 px-8 py-4 rounded-2xl bg-indigo-600 text-white text-[11px] font-black uppercase tracking-widest shadow-xl shadow-indigo-200 hover:scale-105 active:scale-95 transition-all flex items-center space-x-3 disabled:opacity-50"
                                                >
                                                    {isAnalyzing ? <RefreshCw size={16} className="animate-spin" /> : <Search size={16} />}
                                                    <span>{isAnalyzing ? 'Analyzing...' : 'Run Audit'}</span>
                                                </button>
                                            </div>
                                        </div>

                                        <div className="bg-white border border-slate-200 rounded-[2rem] p-8 shadow-sm flex flex-col justify-center items-center text-center space-y-6">
                                            <div className="w-20 h-20 rounded-full border-4 border-slate-50 bg-indigo-50 flex items-center justify-center text-indigo-600">
                                                <ShieldCheck size={36} />
                                            </div>
                                            <div>
                                                <h3 className="text-lg font-black text-slate-900 uppercase">Architecture Score</h3>
                                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1 italic">Audit v1.4.2</p>
                                            </div>
                                            <div className="text-5xl font-black text-indigo-600 tracking-tighter">
                                                {solidResults.length > 0 ? (solidResults.filter(r => r.status === 'pass').length / solidResults.length * 100).toFixed(0) : '0'}%
                                            </div>
                                        </div>
                                    </div>

                                    {solidResults.length > 0 && (
                                        <div className="grid grid-cols-1 gap-4">
                                            {solidResults.map((result, i) => (
                                                <motion.div 
                                                    initial={{ opacity: 0, x: -20 }}
                                                    animate={{ opacity: 1, x: 0 }}
                                                    transition={{ delay: i * 0.1 }}
                                                    key={result.id} 
                                                    className="bg-white border border-slate-200 rounded-3xl p-6 flex items-start space-x-6 hover:border-indigo-200 transition-all group"
                                                >
                                                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 ${
                                                        result.status === 'pass' ? 'bg-emerald-50 text-emerald-600' :
                                                        result.status === 'warn' ? 'bg-amber-50 text-amber-600' :
                                                        'bg-rose-50 text-rose-600'
                                                    }`}>
                                                        {result.status === 'pass' ? <CheckCircle2 size={24} /> : <AlertCircle size={24} />}
                                                    </div>
                                                    <div className="flex-1">
                                                        <div className="flex items-center justify-between mb-1">
                                                            <h4 className="text-sm font-black text-slate-900 uppercase tracking-tight">{result.principle}</h4>
                                                            <span className={`text-[8px] font-black uppercase px-2 py-0.5 rounded ${
                                                                result.status === 'pass' ? 'bg-emerald-100 text-emerald-700' :
                                                                result.status === 'warn' ? 'bg-amber-100 text-amber-700' :
                                                                'bg-rose-100 text-rose-700'
                                                            }`}>{result.status}</span>
                                                        </div>
                                                        <p className="text-xs text-slate-500 mb-3">{result.description}</p>
                                                        <div className="flex items-center space-x-2 text-[10px] font-bold text-slate-400 italic">
                                                            <ArrowRight size={12} className="text-indigo-500" />
                                                            <span>{result.recommendation}</span>
                                                        </div>
                                                    </div>
                                                </motion.div>
                                            ))}
                                        </div>
                                    )}
                                </motion.div>
                            )}

                            {activeTab === 'patterns' && (
                                <motion.div 
                                    key="patterns"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="grid grid-cols-3 gap-8"
                                >
                                    {[
                                        { title: 'Microservices', icon: <Network size={24} />, complexity: 'High', latency: 'Med', desc: 'Decoupled services scaling independently.' },
                                        { title: 'Clean Architecture', icon: <Layers size={24} />, complexity: 'Med', latency: 'Low', desc: 'Domain-centric layers with clear boundaries.' },
                                        { title: 'Serverless', icon: <Server size={24} />, complexity: 'Low', latency: 'High', desc: 'Event-driven compute with zero infrastructure management.' },
                                        { title: 'Event Sourcing', icon: <Database size={24} />, complexity: 'V. High', latency: 'Low', desc: 'Storing state as a sequence of immutable events.' },
                                        { title: 'CQRS', icon: <RefreshCw size={24} />, complexity: 'High', latency: 'Low', desc: 'Separating read and write models for massive scale.' },
                                        { title: 'API Gateway', icon: <ArrowRight size={24} />, complexity: 'Low', latency: 'Med', desc: 'Central entry point for service orchestration.' }
                                    ].map((pattern, i) => (
                                        <div key={i} className="bg-white border border-slate-200 rounded-[2.5rem] p-8 hover:border-indigo-500 hover:shadow-2xl hover:shadow-indigo-100 transition-all group cursor-pointer">
                                            <div className="w-14 h-14 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-indigo-600 group-hover:text-white transition-all mb-6">
                                                {pattern.icon}
                                            </div>
                                            <h3 className="text-lg font-black text-slate-900 uppercase tracking-tight mb-2 italic">{pattern.title}</h3>
                                            <p className="text-xs text-slate-500 leading-relaxed mb-6 italic">{pattern.desc}</p>
                                            <div className="flex items-center space-x-3 pt-6 border-t border-slate-50">
                                                <div className="text-[8px] font-black uppercase text-slate-400">Scale: <span className="text-slate-900 italic">{pattern.complexity}</span></div>
                                                <div className="w-1 h-1 rounded-full bg-slate-200" />
                                                <div className="text-[8px] font-black uppercase text-slate-400">Perf: <span className="text-slate-900 italic">{pattern.latency}</span></div>
                                            </div>
                                        </div>
                                    ))}
                                </motion.div>
                            )}

                            {activeTab === 'clean-code' && (
                                <motion.div 
                                    key="clean-code"
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="bg-white border border-slate-200 rounded-[3rem] p-12 shadow-sm text-center max-w-2xl mx-auto space-y-8"
                                >
                                    <div className="w-24 h-24 rounded-full bg-indigo-50 mx-auto flex items-center justify-center text-indigo-600">
                                        <Code2 size={40} />
                                    </div>
                                    <div className="space-y-4">
                                        <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tighter italic leading-none">Clean Code Refactorer</h2>
                                        <p className="text-sm text-slate-500 max-w-md mx-auto italic">
                                            Transform legacy "spaghetti" code into elegant, readable, and maintainable software based on Uncle Bob's and Rahul's principles.
                                        </p>
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <button className="py-4 rounded-2xl bg-indigo-600 text-white text-[11px] font-black uppercase tracking-widest shadow-lg shadow-indigo-100 flex items-center justify-center space-x-3">
                                            <Download size={16} />
                                            <span>Export Guidelines</span>
                                        </button>
                                        <button className="py-4 rounded-2xl bg-slate-50 border border-slate-200 text-slate-900 text-[11px] font-black uppercase tracking-widest flex items-center justify-center space-x-3">
                                            <Share2 size={16} />
                                            <span>Share Findings</span>
                                        </button>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </main>
            </div>
        </div>
    );
};

export default ArchitectureLab;
