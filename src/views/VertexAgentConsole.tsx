import React, { useState, useEffect, useRef } from 'react';
import { 
    Cpu, Brain, Workflow, ShieldCheck,
    Play, Loader2
} from 'lucide-react';

const VertexAgentConsole: React.FC = () => {
    const [task, setTask] = useState('');
    const [isProcessing, setIsProcessing] = useState(false);
    const [logs, setLogs] = useState<string[]>([]);
    const [activeStrategy, setActiveStrategy] = useState('rahul-standard');
    const logEndRef = useRef<HTMLDivElement>(null);

    const strategies = [
        { id: 'rahul-standard', name: 'Agentic Workflow', icon: <Brain size={12} />, desc: 'Reflection & Planning' },
        { id: 'niyi-standard', name: 'Neural Output', icon: <Cpu size={12} />, desc: '1% Elite Insights' },
        { id: 'logicbase', name: 'LogicBase Swarm', icon: <Workflow size={12} />, desc: 'Multi-Agent Ops' },
        { id: 'cyber-guardian', name: 'Cyber Sentinel', icon: <ShieldCheck size={12} />, desc: 'Security Audit' }
    ];

    const addLog = (msg: string) => {
        setLogs(prev => [...prev, `[${new Date().toLocaleTimeString()}] ${msg}`]);
    };

    useEffect(() => {
        if (logEndRef.current) {
            logEndRef.current.scrollIntoView({ behavior: 'smooth' });
        }
    }, [logs]);

    const [hitlActive, setHitlActive] = useState(false);

    const handleOrchestrate = async () => {
        if (!task.trim()) return;
        
        setIsProcessing(true);
        setLogs([]);
        addLog(`Engaging ${strategies.find(s => s.id === activeStrategy)?.name} strategy...`);
        
        try {
            // Simulated Swarm Phase 1: Planning
            await new Promise(r => setTimeout(r, 800));
            
            // First, get the orchestration plan
            const response = await fetch('/api/vertex/orchestrate', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ task, context: 'Global Hub', strategyId: activeStrategy })
            });

            const data = await response.json();
            if (data.error) throw new Error(data.error);

            if (hitlActive) {
                addLog("HITL: Waiting for manual verification of roadmap...");
                return; // Wait for user to click "Approve"
            }

            await proceedWithExecution();
        } catch (err: unknown) {
            const message = err instanceof Error ? err.message : 'Unknown error';
            addLog(`FAILURE: ${message}`);
            setIsProcessing(false);
        }
    };

    const proceedWithExecution = async () => {
        try {
            // Actually execute using the strategic engine
            const execResponse = await fetch('/api/vertex/execute', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ 
                    prompt: task, 
                    strategyId: activeStrategy,
                    strategyName: strategies.find(s => s.id === activeStrategy)?.name 
                })
            });
            await execResponse.json();
            
            addLog("Cycle complete. Agent state synchronized.");
        } catch (err: unknown) {
            const message = err instanceof Error ? err.message : 'Unknown error';
            addLog(`FAILURE: ${message}`);
        } finally {
            setIsProcessing(false);
        }
    };

    return (
        <div className="flex-1 bg-slate-50 font-sans">
            {/* Header */}
            <header className="px-8 py-6 border-b border-slate-200 bg-white flex items-center justify-between">
                <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-xl bg-slate-900 flex items-center justify-center text-white">
                        <Cpu size={20} />
                    </div>
                    <div>
                        <h1 className="text-sm font-bold tracking-tight uppercase text-slate-900">
                            Vertex Agent Console
                        </h1>
                        <p className="text-[10px] text-slate-500 uppercase tracking-widest">Autonomous Core Active</p>
                    </div>
                </div>

                <div className="flex items-center space-x-4">
                     <button 
                        onClick={() => setHitlActive(!hitlActive)}
                        className={`px-3 py-1.5 rounded-lg border transition-all text-[10px] font-bold uppercase tracking-widest ${hitlActive ? 'bg-amber-100 text-amber-900 border-amber-200' : 'bg-slate-100 border-slate-200 text-slate-600'}`}
                    >
                        HITL: {hitlActive ? 'Active' : 'Off'}
                    </button>
                    <button className="px-3 py-1.5 rounded-lg bg-slate-900 text-white text-[10px] font-bold uppercase tracking-widest flex items-center space-x-2">
                        <span>Force Sync</span>
                    </button>
                </div>
            </header>

            {/* Metrics Dashboard */}
            <div className="px-8 py-6 grid grid-cols-4 gap-6">
                {[
                    { label: 'Active Agents', value: '14', color: 'text-indigo-600' },
                    { label: 'Tasks Completed', value: '1,294', color: 'text-emerald-600' },
                    { label: 'Avg Latency', value: '42ms', color: 'text-amber-600' },
                    { label: 'System Load', value: '28%', color: 'text-slate-900' },
                ].map((stat) => (
                    <div key={stat.label} className="bg-white p-5 rounded-2xl border border-slate-200">
                        <p className="text-[10px] font-bold uppercase text-slate-400 mb-1">{stat.label}</p>
                        <p className={`text-2xl font-black ${stat.color}`}>{stat.value}</p>
                    </div>
                ))}
            </div>

            <div className="flex-1 overflow-hidden flex p-6 pt-0 gap-6">
                {/* Left Panel: Command Input & Planning */}
                <div className="w-1/3 flex flex-col space-y-6 overflow-y-auto no-scrollbar">
                    <section className="bg-white border border-slate-200 rounded-2xl p-6">
                        <h2 className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-4">Command Directive</h2>
                        
                        <div className="relative">
                            <textarea
                                value={task}
                                onChange={(e) => setTask(e.target.value)}
                                placeholder="Describe a complex autonomous goal..."
                                className="w-full h-32 bg-slate-50 border border-slate-200 rounded-xl p-4 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-slate-400 transition-all resize-none"
                            />
                            <button 
                                onClick={handleOrchestrate}
                                disabled={isProcessing || !task}
                                className="absolute bottom-4 right-4 w-8 h-8 rounded-lg bg-slate-900 text-white flex items-center justify-center hover:bg-slate-700 transition-all disabled:opacity-50"
                            >
                                {isProcessing ? <Loader2 size={16} className="animate-spin" /> : <Play size={16} fill="currentColor" />}
                            </button>
                        </div>

                        <div className="mt-6 space-y-3">
                            <h3 className="text-[9px] font-black uppercase tracking-widest text-slate-500 italic">Select Strategic Protocol</h3>
                            <div className="grid grid-cols-2 gap-2">
                                {strategies.map((strategy) => (
                                    <button
                                        key={strategy.id}
                                        onClick={() => setActiveStrategy(strategy.id)}
                                        className={`p-3 rounded-xl border transition-all text-left group ${
                                            activeStrategy === strategy.id 
                                            ? 'bg-amber-500/10 border-amber-500/50' 
                                            : 'bg-black/5 border-black/5 hover:border-black/20'
                                        }`}
                                    >
                                        <div className="flex items-center space-x-2 mb-1">
                                            <div className={`${activeStrategy === strategy.id ? 'text-amber-600' : 'text-slate-400'}`}>
                                                {strategy.icon}
                                            </div>
                                            <span className={`text-[10px] font-black uppercase tracking-tight ${activeStrategy === strategy.id ? 'text-slate-900' : 'text-slate-400'}`}>
                                                {strategy.name}
                                            </span>
                                        </div>
                                        <p className="text-[8px] font-bold text-slate-500 group-hover:text-slate-900 transition-colors uppercase tracking-widest">{strategy.desc}</p>
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="mt-6 flex flex-wrap gap-2">
                            {['Build Agency', 'YouTube Script', 'Audit Security', 'Launch Swarm'].map((tag) => (
                                <button 
                                    key={tag}
                                    onClick={() => setTask(`Automate a process to ${tag.toLowerCase()}`)}
                                    className="px-3 py-1.5 rounded-lg bg-black/5 border border-black/5 text-[9px] font-bold text-slate-500 hover:text-amber-600 hover:border-amber-500/30 transition-all uppercase tracking-wider"
                                >
                                    {tag}
                                </button>
                            ))}
                        </div>
                    </section>
                </div>
            </div>
        </div>
    );
};

export default VertexAgentConsole;
