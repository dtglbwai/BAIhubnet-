import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
    ShieldAlert, Terminal, Zap, 
    Search, Server, Lock, Database, Activity,
    AlertTriangle, Network, Hash
} from 'lucide-react';

interface Exploit {
    id: string;
    name: string;
    type: 'exploit' | 'implant' | 'framework' | 'scanner';
    target: string;
    status: 'ready' | 'deployed' | 'deprecated';
    description: string;
    code: string;
}

const ShadowBrokerVault: React.FC = () => {
    const [activeTab, setActiveTab] = useState<'inventory' | 'fuzzbunch' | 'network' | 'logs'>('inventory');
    const [terminalOutput, setTerminalOutput] = useState<string[]>([]);
    const [isScanning, setIsScanning] = useState(false);
    const terminalEndRef = useRef<HTMLDivElement>(null);

    const exploits: Exploit[] = [
        { id: 'eb1', name: 'ETERNALBLUE', type: 'exploit', target: 'SMBv1 (MS17-010)', status: 'ready', description: 'Advanced SMBv1 remote code execution exploit targeting Windows systems.', code: 'exploit -t SMBv1 -p 445 --target-id 0x01' },
        { id: 'dp1', name: 'DOUBLEPULSAR', type: 'implant', target: 'Multi-OS Kernel', status: 'deployed', description: 'Stealthy kernel-mode implant and backdoor for persistent access.', code: 'implant --type ring0 --stealth-mode high' },
        { id: 'er1', name: 'ETERNALROMANCE', type: 'exploit', target: 'SMBv1/v2', status: 'ready', description: 'Remote exploit leveraging information disclosure and pipe vulnerabilities.', code: 'exploit -t SMBv2 --pipe-mode async' },
        { id: 'fb1', name: 'FUZZBUNCH', type: 'framework', target: 'System Orchestration', status: 'ready', description: 'The core exploitation framework for managing and executing plugins.', code: 'fuzzbunch.exe --fb-config-path ./config' },
        { id: 'ds1', name: 'DANDERSPRITZ', type: 'framework', target: 'C2 Control', status: 'ready', description: 'Advanced command and control platform for multi-target management.', code: 'dsz.py --connect-back-host 127.0.0.1' },
        { id: 'oj1', name: 'ODDJOB', type: 'implant', target: 'HTTP/HTTPS', status: 'deprecated', description: 'HTTP-based command and control tool for specific target environments.', code: 'oddjob.exe --port 443 --proto https' }
    ];

    const addTerminalLine = (line: string) => {
        setTerminalOutput(prev => [...prev, `[${new Date().toLocaleTimeString()}] ${line}`].slice(-50));
    };

    useEffect(() => {
        terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [terminalOutput]);

    const runCommand = (cmd: string) => {
        addTerminalLine(`EXECUTING: ${cmd}`);
        setTimeout(() => {
            if (cmd.includes('exploit')) {
                addTerminalLine('Target: 192.168.1.104');
                addTerminalLine('Probing SMBv1 stack... SUCCESS');
                addTerminalLine('Sending shellcode... 100%');
                addTerminalLine('Exploit successful. Remote session established.');
            } else if (cmd.includes('implant')) {
                addTerminalLine('Deploying kernel-mode module...');
                addTerminalLine('Patching IDT... DONE');
                addTerminalLine('Implant active. Listening for triggers.');
            } else {
                addTerminalLine('Command completed successfully.');
            }
        }, 800);
    };

    const startScan = () => {
        setIsScanning(true);
        addTerminalLine('Initializing network scan: Range 10.0.0.0/24');
        setTimeout(() => addTerminalLine('Scanning port 445 (SMB)... 12 hosts responding'), 1000);
        setTimeout(() => addTerminalLine('Scanning port 3389 (RDP)... 4 hosts responding'), 2000);
        setTimeout(() => {
            addTerminalLine('Vulnerability check: 3 hosts susceptible to ETERNALBLUE');
            setIsScanning(false);
        }, 3000);
    };

    return (
        <div className="flex-1 overflow-hidden bg-[#020305] flex flex-col font-mono text-[#00ff41]">
            {/* Cyber Header */}
            <header className="p-6 border-b border-[#00ff41]/10 bg-black flex items-center justify-between z-10">
                <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 rounded-lg bg-[#00ff41]/5 border border-[#00ff41]/20 flex items-center justify-center text-[#00ff41] shadow-[0_0_15px_rgba(0,255,65,0.1)]">
                        <ShieldAlert size={28} />
                    </div>
                    <div>
                        <h1 className="text-xl font-bold tracking-widest uppercase italic">
                            SHADOW<span className="text-white">.BROKERS</span>
                        </h1>
                        <p className="text-[10px] font-bold text-[#00ff41]/40 uppercase tracking-[0.3em] mt-1">Equation Group Tools Archive</p>
                    </div>
                </div>

                <div className="flex items-center space-x-6">
                    <div className="flex items-center space-x-3 px-4 py-2 bg-[#00ff41]/5 border border-[#00ff41]/20 rounded-md">
                        <Activity size={14} className="animate-pulse" />
                        <span className="text-[10px] font-bold uppercase tracking-widest">System Status: ONLINE</span>
                    </div>
                    <div className="h-8 w-px bg-[#00ff41]/10" />
                    <button className="relative p-2 text-[#00ff41]/60 hover:text-[#00ff41] transition-colors">
                        <Lock size={20} />
                    </button>
                    <button className="px-5 py-2.5 rounded-md bg-[#00ff41] text-black text-[10px] font-black uppercase tracking-widest hover:shadow-[0_0_20px_rgba(0,255,65,0.4)] transition-all">
                        Decompress Files
                    </button>
                </div>
            </header>

            <div className="flex-1 overflow-hidden flex">
                {/* Side Nav */}
                <aside className="w-64 border-r border-[#00ff41]/10 p-6 space-y-2 bg-black/50">
                    {[
                        { id: 'inventory', label: 'Exploit Vault', icon: <Database size={18} /> },
                        { id: 'fuzzbunch', label: 'FuzzBunch Console', icon: <Terminal size={18} /> },
                        { id: 'network', label: 'Target Grid', icon: <Network size={18} /> },
                        { id: 'logs', label: 'Operation Logs', icon: <Hash size={18} /> }
                    ].map(item => (
                        <button
                            key={item.id}
                            onClick={() => setActiveTab(item.id as 'inventory' | 'fuzzbunch' | 'network' | 'logs')}
                            className={`w-full flex items-center space-x-3 px-4 py-3 rounded transition-all border ${
                                activeTab === item.id 
                                ? 'bg-[#00ff41]/10 border-[#00ff41]/50 text-[#00ff41] shadow-[inset_0_0_10px_rgba(0,255,65,0.1)]' 
                                : 'border-transparent text-[#00ff41]/40 hover:bg-[#00ff41]/5 hover:text-[#00ff41]/70'
                            }`}
                        >
                            {item.icon}
                            <span className="text-[10px] font-bold uppercase tracking-widest">{item.label}</span>
                        </button>
                    ))}

                    <div className="pt-8 mt-8 border-t border-[#00ff41]/10">
                        <div className="bg-[#00ff41]/5 border border-[#00ff41]/20 rounded-lg p-5 space-y-4">
                            <div className="flex items-center space-x-2">
                                <AlertTriangle size={14} className="text-amber-500" />
                                <h4 className="text-[10px] font-black uppercase tracking-widest">Active Leak</h4>
                            </div>
                            <p className="text-[10px] text-[#00ff41]/60 leading-relaxed font-bold">Lost In Translation: EternalBlue, DoublePulsar, DanderSpritz included in latest dump.</p>
                            <div className="w-full h-1 bg-[#00ff41]/10 rounded-full overflow-hidden">
                                <motion.div 
                                    animate={{ width: ['0%', '100%'] }}
                                    transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                                    className="h-full bg-[#00ff41]" 
                                />
                            </div>
                        </div>
                    </div>
                </aside>

                {/* Main Content */}
                <main className="flex-1 overflow-y-auto no-scrollbar p-8 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]">
                    <AnimatePresence mode="wait">
                        {activeTab === 'inventory' && (
                            <motion.div 
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                className="grid grid-cols-2 gap-8"
                            >
                                {exploits.map(exploit => (
                                    <div key={exploit.id} className="bg-black/80 border border-[#00ff41]/20 rounded-lg p-6 group hover:border-[#00ff41]/50 transition-all shadow-[0_5px_20px_rgba(0,0,0,0.5)]">
                                        <div className="flex items-start justify-between mb-4">
                                            <div className="flex items-center space-x-3">
                                                <div className="p-2 rounded bg-[#00ff41]/5 border border-[#00ff41]/20 text-[#00ff41]">
                                                    {exploit.type === 'exploit' ? <Zap size={20} /> : <Database size={20} />}
                                                </div>
                                                <div>
                                                    <h3 className="text-lg font-bold tracking-tighter text-white">{exploit.name}</h3>
                                                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#00ff41]/50">{exploit.type} // {exploit.target}</span>
                                                </div>
                                            </div>
                                            <div className={`px-2 py-1 rounded text-[8px] font-black uppercase tracking-widest ${
                                                exploit.status === 'ready' ? 'bg-emerald-500/20 text-emerald-500 border border-emerald-500/30' :
                                                exploit.status === 'deployed' ? 'bg-blue-500/20 text-blue-500 border border-blue-500/30' :
                                                'bg-red-500/20 text-red-500 border border-red-500/30'
                                            }`}>
                                                {exploit.status}
                                            </div>
                                        </div>
                                        <p className="text-xs text-[#00ff41]/70 mb-6 leading-relaxed h-12 overflow-hidden">
                                            {exploit.description}
                                        </p>
                                        <div className="p-3 bg-black border border-[#00ff41]/10 rounded font-mono text-[10px] text-[#00ff41]/40 mb-6 group-hover:text-[#00ff41]/80 transition-colors">
                                            <code>{exploit.code}</code>
                                        </div>
                                        <button 
                                            onClick={() => {
                                                setActiveTab('fuzzbunch');
                                                runCommand(exploit.code);
                                            }}
                                            className="w-full py-3 border border-[#00ff41]/30 rounded text-[10px] font-black uppercase tracking-widest hover:bg-[#00ff41] hover:text-black transition-all"
                                        >
                                            Prepare Deployment
                                        </button>
                                    </div>
                                ))}
                            </motion.div>
                        )}

                        {activeTab === 'fuzzbunch' && (
                            <motion.div 
                                initial={{ opacity: 0, scale: 0.98 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 1.02 }}
                                className="h-full flex flex-col space-y-6"
                            >
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center space-x-3">
                                        <Terminal size={20} className="text-[#00ff41]" />
                                        <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-white">FUZZBUNCH EXPLOTATION FRAMEWORK v3.5.1</h2>
                                    </div>
                                    <div className="flex items-center space-x-4">
                                        <button onClick={() => setTerminalOutput([])} className="text-[10px] text-[#00ff41]/40 hover:text-[#00ff41]">CLEAR_LOGS</button>
                                        <div className="h-4 w-px bg-[#00ff41]/20" />
                                        <span className="text-[10px] text-[#00ff41]/40 tracking-widest">FB_ACTIVE_SESSION: [NONE]</span>
                                    </div>
                                </div>

                                <div className="flex-1 bg-black/90 border border-[#00ff41]/20 rounded-lg p-6 font-mono text-xs overflow-y-auto no-scrollbar shadow-[inset_0_0_30px_rgba(0,255,65,0.05)]">
                                    <div className="space-y-1">
                                        <p className="text-[#00ff41]/40 mb-4">-- FUZZBUNCH INITIALIZED -- LOADED 42 EXPLOITS -- 18 IMPLANTS --</p>
                                        {terminalOutput.map((line, i) => (
                                            <p key={i} className="leading-relaxed">
                                                <span className="text-[#00ff41]/30 mr-2">{'>'}</span>
                                                {line}
                                            </p>
                                        ))}
                                        <div ref={terminalEndRef} />
                                    </div>
                                </div>

                                <div className="flex space-x-4">
                                    <div className="flex-1 relative">
                                        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[#00ff41]/40">{'>'}</div>
                                        <input 
                                            type="text" 
                                            placeholder="Enter command (e.g., use ETERNALBLUE, scan, deploy...)"
                                            onKeyDown={(e) => {
                                                if (e.key === 'Enter') {
                                                    const val = (e.target as HTMLInputElement).value;
                                                    if (val) {
                                                        runCommand(val);
                                                        (e.target as HTMLInputElement).value = '';
                                                    }
                                                }
                                            }}
                                            className="w-full bg-black border border-[#00ff41]/20 rounded-lg pl-10 pr-6 py-4 text-sm focus:outline-none focus:border-[#00ff41]/50 text-[#00ff41]"
                                        />
                                    </div>
                                    <button 
                                        onClick={startScan}
                                        disabled={isScanning}
                                        className="px-8 rounded-lg bg-[#00ff41]/10 border border-[#00ff41]/30 flex items-center space-x-2 text-[10px] font-black uppercase tracking-widest hover:bg-[#00ff41] hover:text-black transition-all disabled:opacity-50"
                                    >
                                        <Search size={14} />
                                        <span>Target_Scan</span>
                                    </button>
                                </div>
                            </motion.div>
                        )}

                        {activeTab === 'network' && (
                            <motion.div 
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="h-full relative overflow-hidden bg-black/40 rounded-3xl border border-[#00ff41]/10 p-12"
                            >
                                <div className="absolute inset-0 bg-[linear-gradient(rgba(0,255,65,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,65,0.02)_1px,transparent_1px)] bg-[size:50px_50px]" />
                                
                                <div className="relative z-10 grid grid-cols-5 gap-12 h-full content-center">
                                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(i => (
                                        <div key={i} className="flex flex-col items-center space-y-4">
                                            <div className={`w-16 h-16 rounded-xl border flex items-center justify-center transition-all cursor-pointer relative group ${
                                                i % 3 === 0 ? 'border-red-500/50 bg-red-500/10 text-red-500 shadow-[0_0_20px_rgba(239,68,68,0.2)]' : 
                                                'border-[#00ff41]/20 bg-[#00ff41]/5 text-[#00ff41]/40 hover:text-[#00ff41] hover:border-[#00ff41]/50'
                                            }`}>
                                                <Server size={24} />
                                                <div className={`absolute -top-1 -right-1 w-3 h-3 rounded-full border border-black ${i % 3 === 0 ? 'bg-red-500' : 'bg-[#00ff41]/20'}`} />
                                                <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-xl" />
                                            </div>
                                            <p className="text-[8px] font-bold tracking-widest text-[#00ff41]/40 uppercase">Target_ID: {100 + i}</p>
                                        </div>
                                    ))}
                                </div>

                                <div className="absolute top-12 right-12 text-right">
                                    <h3 className="text-xl font-bold italic text-white uppercase tracking-tighter">Target Acquisition Grid</h3>
                                    <p className="text-[10px] font-bold text-[#00ff41]/40 uppercase mt-1">Network segment: 172.16.42.0/24</p>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </main>
            </div>
        </div>
    );
};

export default ShadowBrokerVault;
