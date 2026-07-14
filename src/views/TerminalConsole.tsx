import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
    Terminal, 
    Zap, 
    Shield, 
    Cpu, 
    Wifi, 
    Activity,
    ChevronRight,
    Command,
    Maximize2,
    Minimize2,
    Trash2
} from 'lucide-react';

interface LogEntry {
    type: 'input' | 'output' | 'error' | 'success' | 'system';
    content: string;
    timestamp: string;
}

const TerminalConsole: React.FC = () => {
    const [input, setInput] = useState('');
    const [logs, setLogs] = useState<LogEntry[]>([
        { type: 'system', content: 'BAI-OS KERNEL v4.2.0-STABLE INITIALIZED', timestamp: new Date().toLocaleTimeString() },
        { type: 'system', content: 'ESTABLISHING SECURE TUNNEL TO NODE_SHARD_01...', timestamp: new Date().toLocaleTimeString() },
        { type: 'success', content: 'CONNECTION ESTABLISHED. AUTHENTICATED AS OPERATOR_0', timestamp: new Date().toLocaleTimeString() },
    ]);
    const [isFullScreen, setIsFullScreen] = useState(false);
    const [theme, setTheme] = useState<'matrix' | 'classic' | 'amber'>('classic');
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [logs]);

    const handleCommand = (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim()) return;

        const timestamp = new Date().toLocaleTimeString();
        const newLogs: LogEntry[] = [...logs, { type: 'input', content: input, timestamp }];
        
        // Command Logic Simulation
        const cmd = input.toLowerCase().trim();
        
        if (cmd === 'help') {
            newLogs.push({ type: 'output', content: 'Standard commands: help, clear, status, netstat, probe, sysinfo, whoami', timestamp });
            newLogs.push({ type: 'output', content: 'Linux Learning: linux_help', timestamp });
        } else if (cmd === 'linux_help') {
            newLogs.push({ type: 'output', content: 'Linux Commands: ls (list files), pwd (print directory), whoami (user), man [cmd] (manual), cat [file] (read file)', timestamp });
        } else if (cmd === 'clear') {
            setLogs([]);
            setInput('');
            return;
        } else if (cmd === 'ls') {
            newLogs.push({ type: 'output', content: 'Documents  Downloads  Music  Pictures  Videos  Desktop  src  package.json', timestamp });
        } else if (cmd === 'pwd') {
            newLogs.push({ type: 'output', content: '/home/operator_0', timestamp });
        } else if (cmd === 'whoami') {
            newLogs.push({ type: 'output', content: 'OPERATOR_0 @ BAI_CENTRAL_CORE (ROOT)', timestamp });
        } else if (cmd.startsWith('man ')) {
            const topic = cmd.split(' ')[1];
            newLogs.push({ type: 'output', content: `Manual page for ${topic}: [SIMULATED] This is a command to display documentation for ${topic}.`, timestamp });
        } else if (cmd.startsWith('cat ')) {
            const file = cmd.split(' ')[1];
            newLogs.push({ type: 'output', content: file ? `Content of ${file}: [SIMULATED FILE CONTENT]` : 'Usage: cat [filename]', timestamp });
        } else if (cmd === 'status') {
            newLogs.push({ type: 'success', content: 'SYSTEM: ACTIVE | UPTIME: 142:12:04 | NODES: 8/8 ONLINE', timestamp });
        } else if (cmd === 'sysinfo') {
            newLogs.push({ type: 'output', content: 'ARCH: ARM64-v8 | OS: BAI-Kernel-LTS | MEM: 16.4GB/32GB | CPU: 14%', timestamp });
        } else if (cmd === 'netstat') {
            newLogs.push({ type: 'output', content: 'PORT 80: LISTENING | PORT 443: ACTIVE | PORT 22: SHIELDED', timestamp });
        } else if (cmd.startsWith('probe')) {
            newLogs.push({ type: 'output', content: 'PROBING TARGET...', timestamp });
            setTimeout(() => {
                setLogs(prev => [...prev, { type: 'success', content: 'PROBE COMPLETE: 0 VULNERABILITIES DETECTED IN NODE_01', timestamp: new Date().toLocaleTimeString() }]);
            }, 1000);
        } else {
            newLogs.push({ type: 'error', content: `COMMAND NOT FOUND: ${cmd}`, timestamp });
        }

        setLogs(newLogs);
        setInput('');
    };

    const getThemeClasses = () => {
        switch (theme) {
            case 'matrix': return 'bg-black text-emerald-500 font-mono border-emerald-900/30';
            case 'amber': return 'bg-stone-950 text-amber-500 font-mono border-amber-900/30';
            default: return 'bg-slate-950 text-slate-300 font-mono border-white/10';
        }
    };

    return (
        <div className={`space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 ${isFullScreen ? 'fixed inset-0 z-50 bg-white p-10 overflow-auto' : ''}`}>
            <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-slate-900 rounded-2xl flex items-center justify-center text-white shadow-xl">
                        <Terminal size={28} />
                    </div>
                    <div>
                        <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tighter flex items-center">
                            Command
                            <div className="ml-3 px-2 py-0.5 bg-blue-100 text-blue-600 text-[8px] font-black rounded-full uppercase tracking-widest">
                                Kernel v4.2
                            </div>
                        </h2>
                        <p className="text-slate-400 font-bold uppercase tracking-[0.2em] text-[10px] mt-1">
                            Secure Shell Access & System Manipulation
                        </p>
                    </div>
                </div>

                <div className="flex items-center space-x-2 bg-slate-100 p-1 rounded-2xl">
                    {(['classic', 'matrix', 'amber'] as const).map(t => (
                        <button
                            key={t}
                            onClick={() => setTheme(t)}
                            className={`px-4 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all ${
                                theme === t ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-400 hover:text-slate-600'
                            }`}
                        >
                            {t}
                        </button>
                    ))}
                </div>
            </header>

            <div className={`relative flex flex-col rounded-[3rem] overflow-hidden shadow-2xl transition-all duration-500 ${isFullScreen ? 'h-[calc(100vh-180px)]' : 'h-[600px]'} ${getThemeClasses()} border`}>
                {/* Terminal Header */}
                <div className="flex items-center justify-between px-8 py-4 bg-white/5 border-b border-white/5">
                    <div className="flex items-center space-x-4">
                        <div className="flex space-x-2">
                            <div className="w-3 h-3 rounded-full bg-rose-500/20 border border-rose-500/50" />
                            <div className="w-3 h-3 rounded-full bg-amber-500/20 border border-amber-500/50" />
                            <div className="w-3 h-3 rounded-full bg-emerald-500/20 border border-emerald-500/50" />
                        </div>
                        <div className="flex items-center space-x-2 px-3 py-1 bg-white/5 rounded-full">
                            <Command size={10} className="opacity-50" />
                            <span className="text-[9px] font-black uppercase tracking-widest opacity-50">root@bai_central:~</span>
                        </div>
                    </div>
                    <div className="flex items-center space-x-4">
                        <button onClick={() => setIsFullScreen(!isFullScreen)} className="p-2 hover:bg-white/5 rounded-lg transition-colors">
                            {isFullScreen ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
                        </button>
                        <button onClick={() => setLogs([])} className="p-2 hover:bg-white/5 rounded-lg transition-colors text-rose-500">
                            <Trash2 size={16} />
                        </button>
                    </div>
                </div>

                {/* Log Display */}
                <div 
                    ref={scrollRef}
                    className="flex-1 overflow-y-auto p-10 space-y-2 text-sm leading-relaxed"
                >
                    <AnimatePresence initial={false}>
                        {logs.map((log, i) => (
                            <motion.div 
                                key={i}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="flex items-start space-x-4 group"
                            >
                                <span className="text-[9px] font-bold opacity-30 mt-1 select-none">{log.timestamp}</span>
                                <div className="flex-1">
                                    {log.type === 'input' && (
                                        <div className="flex items-center space-x-2">
                                            <ChevronRight size={14} className="text-blue-500" />
                                            <span className="font-bold">{log.content}</span>
                                        </div>
                                    )}
                                    {log.type === 'output' && <div className="pl-5 opacity-80">{log.content}</div>}
                                    {log.type === 'system' && <div className="pl-5 text-blue-400 font-black">{log.content}</div>}
                                    {log.type === 'success' && <div className="pl-5 text-emerald-400">{log.content}</div>}
                                    {log.type === 'error' && <div className="pl-5 text-rose-500 font-bold">!! {log.content}</div>}
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>

                {/* Input Area */}
                <div className="p-8 bg-white/5 border-t border-white/5">
                    <form onSubmit={handleCommand} className="flex items-center space-x-4">
                        <div className="flex items-center space-x-2 text-emerald-500 font-black">
                            <span>λ</span>
                            <ChevronRight size={16} />
                        </div>
                        <input 
                            autoFocus
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder="Type 'help' for available commands..."
                            className="flex-1 bg-transparent border-none outline-none font-mono text-base placeholder:opacity-20"
                        />
                        <button type="submit" className="p-3 bg-white/10 rounded-xl hover:bg-white/20 transition-all group">
                            <Zap size={16} className="group-hover:scale-125 transition-transform" />
                        </button>
                    </form>
                </div>
            </div>

            <footer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                    { label: 'Tunnel Status', value: 'Encrypted', icon: <Shield size={16} className="text-blue-500" /> },
                    { label: 'CPU Allocation', value: '2.4 GHz', icon: <Cpu size={16} className="text-amber-500" /> },
                    { label: 'Network Latency', value: '12ms', icon: <Wifi size={16} className="text-emerald-500" /> },
                    { label: 'Memory Buffer', value: 'Active', icon: <Activity size={16} className="text-purple-500" /> },
                ].map((stat, i) => (
                    <div key={i} className="bg-white border border-slate-100 p-6 rounded-[2rem] flex items-center justify-between shadow-sm">
                        <div className="flex items-center space-x-3">
                            <div className="p-2 bg-slate-50 rounded-xl">
                                {stat.icon}
                            </div>
                            <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">{stat.label}</span>
                        </div>
                        <span className="text-sm font-black text-slate-900">{stat.value}</span>
                    </div>
                ))}
            </footer>
        </div>
    );
};

export default TerminalConsole;
