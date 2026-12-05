import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
    Shield, ShieldAlert, ShieldCheck, 
    Terminal, Lock, 
    Activity, Eye, AlertTriangle,
    Flag, BookOpen, Globe, Fingerprint,
    Database, Zap, UserCheck,
    BarChart3, FileSearch
} from 'lucide-react';
import { ArrowUpRight } from 'lucide-react';

const CyberSecurityLab: React.FC = () => {
    const [activeTab, setActiveTab] = useState<'simulations' | 'standards' | 'vulnerabilities' | 'auditing'>('simulations');
    const [terminalLogs] = useState([
        { time: '10:00:01', msg: 'System initialized. Vertex AI Security Agent standing by.', type: 'info' },
        { time: '10:00:05', msg: 'Loading training environment: "Offensive Kali Suite"', type: 'process' },
        { time: '10:00:08', msg: 'Attaching Raspberry Pi 5 Virtual Node (ARM64)...', type: 'process' },
        { time: '10:00:10', msg: 'Environment ready. All simulations strictly sandbox isolated.', type: 'success' },
    ]);

    const standards = [
        { name: 'OWASP Top 10', progress: 85, status: 'In Progress', icon: <Globe size={20} className="text-blue-500" /> },
        { name: 'NIST Framework', progress: 40, status: 'Learning', icon: <ShieldCheck size={20} className="text-emerald-500" /> },
        { name: 'ISO/IEC 27001', progress: 10, status: 'Started', icon: <Database size={20} className="text-indigo-500" /> },
        { name: 'CIS Controls', progress: 0, status: 'Pending', icon: <Lock size={20} className="text-slate-500" /> },
    ];

    const simulations = [
        { id: 1, title: 'Network Reconnaissance', level: 'Beginner', duration: '45m', score: 92, status: 'Completed' },
        { id: 2, title: 'SQL Injection Defense', level: 'Intermediate', duration: '1h 20m', score: 0, status: 'Active' },
        { id: 3, title: 'Kali Offensive Suite', level: 'Advanced', duration: '3h', score: 0, status: 'Active' },
        { id: 4, title: 'Pi-Based Hardware Hacking', level: 'Advanced', duration: '2h 30m', score: 0, status: 'Locked' },
    ];

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-slate-900 rounded-2xl flex items-center justify-center text-blue-400 shadow-xl border border-blue-500/20">
                        <Shield size={28} />
                    </div>
                    <div>
                        <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tighter flex items-center">
                            Vertex AI
                            <div className="ml-3 px-2 py-0.5 bg-blue-100 text-blue-600 text-[8px] font-black rounded-full uppercase tracking-widest">
                                Security Lab
                            </div>
                        </h2>
                        <p className="text-slate-400 font-bold uppercase tracking-[0.2em] text-[10px] mt-1">
                            Agentic Ethical Hacking Training & Standards
                        </p>
                    </div>
                </div>
                
                <nav className="flex items-center space-x-1 bg-slate-100/50 p-1 rounded-2xl border border-slate-200/50 backdrop-blur-md">
                    {(['simulations', 'standards', 'vulnerabilities', 'auditing'] as const).map(tab => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`px-5 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all ${
                                activeTab === tab 
                                ? 'bg-white text-slate-900 shadow-sm border border-slate-200' 
                                : 'text-slate-400 hover:text-slate-600'
                            }`}
                        >
                            {tab}
                        </button>
                    ))}
                </nav>
            </header>

            <AnimatePresence mode="wait">
                {activeTab === 'simulations' && (
                    <motion.div 
                        key="simulations"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="grid grid-cols-1 lg:grid-cols-3 gap-8"
                    >
                        {/* Simulation Lab Main View */}
                        <div className="lg:col-span-2 space-y-8">
                            <div className="bg-white border border-slate-100 rounded-[3rem] p-10 shadow-sm relative overflow-hidden">
                                <div className="absolute top-0 right-0 p-10 opacity-5">
                                    <Zap size={200} className="text-blue-600" />
                                </div>
                                <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10">
                                    <div className="space-y-1">
                                        <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tight">Active Simulation</h3>
                                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Practice Scenario: SQL Injection Remediation</p>
                                    </div>
                                    <div className="flex items-center space-x-3">
                                        <span className="px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-[8px] font-black uppercase tracking-widest animate-pulse">Live Sandbox</span>
                                        <button className="px-6 py-3 bg-slate-900 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-slate-800 transition-all">
                                            Start Lab
                                        </button>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                                    {[
                                        { label: 'Security Score', value: '74/100', icon: <Activity className="text-blue-500" /> },
                                        { label: 'Threats Detected', value: '12', icon: <ShieldAlert className="text-rose-500" /> },
                                        { label: 'Skills Applied', value: '08', icon: <Zap className="text-amber-500" /> },
                                    ].map((stat, i) => (
                                        <div key={i} className="p-6 bg-slate-50 rounded-3xl border border-slate-100">
                                            <div className="flex items-center space-x-3 mb-2">
                                                {stat.icon}
                                                <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">{stat.label}</span>
                                            </div>
                                            <p className="text-2xl font-black text-slate-900 tracking-tight">{stat.value}</p>
                                        </div>
                                    ))}
                                </div>

                                <div className="bg-slate-900 rounded-[2.5rem] p-8 text-white">
                                    <div className="flex items-center justify-between mb-6">
                                        <h4 className="text-xs font-black uppercase tracking-tight text-blue-400">Agentic Analysis Console</h4>
                                        <Terminal size={16} className="text-slate-500" />
                                    </div>
                                    <div className="space-y-3 font-mono text-[10px] leading-relaxed max-h-[200px] overflow-y-auto custom-scrollbar">
                                        {terminalLogs.map((log, i) => (
                                            <div key={i} className="flex items-start space-x-3 opacity-80 hover:opacity-100 transition-opacity">
                                                <span className="text-slate-500 shrink-0">[{log.time}]</span>
                                                <span className={
                                                    log.type === 'success' ? 'text-emerald-400' : 
                                                    log.type === 'error' ? 'text-rose-400' : 
                                                    log.type === 'process' ? 'text-blue-400' : 'text-slate-300'
                                                }>
                                                    {log.type === 'process' && '> '}
                                                    {log.msg}
                                                </span>
                                            </div>
                                        ))}
                                        <div className="flex items-center space-x-2 text-blue-400 animate-pulse">
                                            <span>_</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {simulations.map((sim) => (
                                    <div key={sim.id} className="bg-white border border-slate-100 rounded-[2.5rem] p-8 shadow-sm hover:shadow-xl transition-all group">
                                        <div className="flex justify-between items-start mb-6">
                                            <div className="p-3 bg-slate-50 rounded-2xl group-hover:scale-110 transition-transform">
                                                <Flag size={20} className={sim.status === 'Completed' ? 'text-emerald-500' : 'text-slate-400'} />
                                            </div>
                                            <span className={`px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest ${
                                                sim.status === 'Completed' ? 'bg-emerald-100 text-emerald-600' : 
                                                sim.status === 'Active' ? 'bg-blue-100 text-blue-600' : 'bg-slate-100 text-slate-400'
                                            }`}>
                                                {sim.status}
                                            </span>
                                        </div>
                                        <h4 className="text-lg font-black text-slate-900 uppercase tracking-tight mb-1">{sim.title}</h4>
                                        <div className="flex items-center space-x-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                                            <span>{sim.level}</span>
                                            <span>•</span>
                                            <span>{sim.duration}</span>
                                        </div>
                                        {sim.score > 0 && (
                                            <div className="mt-4 pt-4 border-t border-slate-50 flex items-center justify-between">
                                                <span className="text-[10px] font-black text-slate-900">Score: {sim.score}%</span>
                                                <BarChart3 size={14} className="text-emerald-500" />
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Sidebar */}
                        <div className="space-y-8">
                            <div className="bg-blue-600 rounded-[3rem] p-10 text-white relative overflow-hidden group">
                                <div className="absolute bottom-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform">
                                    <UserCheck size={120} />
                                </div>
                                <div className="relative z-10 space-y-6">
                                    <h3 className="text-2xl font-black uppercase tracking-tighter leading-tight">Ethics <br /> Certification</h3>
                                    <p className="text-blue-100 text-xs font-medium leading-relaxed">
                                        Complete the Ethical Standard Compliance module to unlock advanced agentic simulations.
                                    </p>
                                    <div className="space-y-4">
                                        <div className="h-1.5 w-full bg-blue-400/30 rounded-full overflow-hidden">
                                            <div className="h-full w-2/3 bg-white" />
                                        </div>
                                        <div className="flex justify-between text-[10px] font-black uppercase tracking-widest">
                                            <span>Progress</span>
                                            <span>66%</span>
                                        </div>
                                    </div>
                                    <button className="w-full py-4 bg-white/20 hover:bg-white/30 rounded-2xl font-black uppercase tracking-widest text-[9px] transition-all border border-white/20">
                                        Resume Learning
                                    </button>
                                </div>
                            </div>

                            <div className="bg-white border border-slate-100 rounded-[3rem] p-8 shadow-sm">
                                <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-6 flex items-center space-x-2">
                                    <BookOpen size={14} className="text-blue-500" />
                                    <span>Knowledge Base</span>
                                </h4>
                                <div className="space-y-4">
                                    {[
                                        'Reconnaissance Fundamentals',
                                        'OWASP API Security',
                                        'Container Hardening',
                                        'Cloud Perimeter Defense'
                                    ].map((item, i) => (
                                        <div key={i} className="p-4 bg-slate-50 hover:bg-slate-100 rounded-2xl border border-slate-100 transition-colors cursor-pointer group flex items-center justify-between">
                                            <span className="text-[10px] font-black uppercase tracking-tight text-slate-600 group-hover:text-slate-900">{item}</span>
                                            <Eye size={14} className="text-slate-300 group-hover:text-blue-500" />
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}

                {activeTab === 'standards' && (
                    <motion.div 
                        key="standards"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="bg-white border border-slate-100 rounded-[3rem] p-10 shadow-sm"
                    >
                        <div className="mb-10 flex justify-between items-center">
                            <div className="space-y-1">
                                <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tight">Compliance Standards</h3>
                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Global Cybersecurity Framework Alignment</p>
                            </div>
                            <button className="px-6 py-3 bg-blue-600 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest flex items-center space-x-2">
                                <ShieldCheck size={14} /> <span>Audit All</span>
                            </button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {standards.map((std, i) => (
                                <div key={i} className="p-8 bg-slate-50 rounded-[2.5rem] border border-slate-100 hover:border-blue-200 hover:bg-white hover:shadow-xl transition-all group">
                                    <div className="flex items-center justify-between mb-6">
                                        <div className="p-4 bg-white rounded-2xl shadow-sm border border-slate-100 group-hover:scale-110 transition-transform">
                                            {std.icon}
                                        </div>
                                        <span className={`px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest ${
                                            std.status === 'In Progress' ? 'bg-blue-100 text-blue-600' :
                                            std.status === 'Learning' ? 'bg-emerald-100 text-emerald-600' :
                                            'bg-slate-100 text-slate-400'
                                        }`}>
                                            {std.status}
                                        </span>
                                    </div>
                                    <h4 className="text-xl font-black text-slate-900 uppercase tracking-tight mb-2">{std.name}</h4>
                                    <div className="space-y-4">
                                        <div className="h-1.5 w-full bg-slate-200 rounded-full overflow-hidden">
                                            <div className="h-full bg-blue-500 transition-all duration-1000" style={{ width: `${std.progress}%` }} />
                                        </div>
                                        <div className="flex justify-between items-center">
                                            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Mastery Level</span>
                                            <span className="text-sm font-black text-slate-900">{std.progress}%</span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                )}

                {activeTab === 'auditing' && (
                    <motion.div 
                        key="auditing"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="space-y-8"
                    >
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                            <div className="lg:col-span-2 bg-white border border-slate-100 rounded-[3rem] p-10 shadow-sm">
                                <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight mb-8">Agentic Vulnerability Auditing</h3>
                                <div className="space-y-6">
                                    <div className="p-8 bg-slate-900 rounded-[2.5rem] text-white space-y-6">
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center space-x-3">
                                                <div className="w-10 h-10 bg-blue-500/20 rounded-xl flex items-center justify-center text-blue-400">
                                                    <Fingerprint size={20} />
                                                </div>
                                                <h4 className="text-sm font-black uppercase tracking-tight">Target System Scan Simulation</h4>
                                            </div>
                                            <div className="flex items-center space-x-2">
                                                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                                                <span className="text-[8px] font-black uppercase tracking-widest text-slate-400">Isolated Instance</span>
                                            </div>
                                        </div>
                                        <div className="space-y-4">
                                            <div className="grid grid-cols-2 gap-4">
                                                <div className="p-4 bg-white/5 border border-white/10 rounded-2xl">
                                                    <p className="text-[8px] font-black text-slate-500 uppercase tracking-widest mb-1">Ports Analyzed</p>
                                                    <p className="text-xl font-black">1,024</p>
                                                </div>
                                                <div className="p-4 bg-white/5 border border-white/10 rounded-2xl">
                                                    <p className="text-[8px] font-black text-slate-500 uppercase tracking-widest mb-1">Potential Vectors</p>
                                                    <p className="text-xl font-black text-rose-400">03</p>
                                                </div>
                                            </div>
                                            <div className="bg-white/5 p-5 rounded-2xl border border-white/10 font-mono text-[10px] text-slate-400 italic">
                                                "Vertex AI Agent: Scanning virtual network stack for OWASP configuration weaknesses. No real-world targets detected. Educational sandbox mode active."
                                            </div>
                                        </div>
                                    </div>

                                    <div className="space-y-4">
                                        {[
                                            { vector: 'Unencrypted Credential Storage', severity: 'Critical', impact: 'High', standard: 'CWE-256' },
                                            { vector: 'Insecure Direct Object Reference', severity: 'High', impact: 'Medium', standard: 'OWASP-A4' },
                                            { vector: 'Leaked Metadata in Headers', severity: 'Low', impact: 'Minimal', standard: 'OWASP-A6' },
                                        ].map((v, i) => (
                                            <div key={i} className="flex items-center justify-between p-6 bg-slate-50 rounded-3xl border border-slate-100 group hover:bg-white hover:shadow-lg transition-all">
                                                <div className="flex items-center space-x-4">
                                                    <div className={`p-3 rounded-2xl ${
                                                        v.severity === 'Critical' ? 'bg-rose-50 text-rose-500' :
                                                        v.severity === 'High' ? 'bg-amber-50 text-amber-500' : 'bg-slate-100 text-slate-400'
                                                    }`}>
                                                        <AlertTriangle size={18} />
                                                    </div>
                                                    <div>
                                                        <h5 className="text-sm font-black text-slate-900 uppercase tracking-tight">{v.vector}</h5>
                                                        <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">{v.standard} • Impact: {v.impact}</p>
                                                    </div>
                                                </div>
                                                <button className="px-4 py-2 bg-white border border-slate-200 text-slate-600 rounded-xl text-[8px] font-black uppercase tracking-widest hover:text-blue-600 transition-colors">
                                                    Analyze
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-8">
                                <div className="bg-slate-900 rounded-[3rem] p-10 text-white space-y-8">
                                    <h4 className="text-xl font-black uppercase tracking-tight flex items-center space-x-3">
                                        <FileSearch className="text-blue-400" />
                                        <span>Training Log</span>
                                    </h4>
                                    <div className="space-y-4">
                                        {[
                                            { date: '2023-10-25', action: 'Port Scan Simulation', user: 'SecureAdmin' },
                                            { date: '2023-10-24', action: 'Credential Audit', user: 'SecurityAgent_AI' },
                                            { date: '2023-10-24', action: 'Ethics Certification', user: 'SecureAdmin' },
                                        ].map((log, i) => (
                                            <div key={i} className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/10 text-[9px] font-black uppercase tracking-widest">
                                                <div>
                                                    <p className="text-slate-500">{log.date}</p>
                                                    <p className="text-slate-100">{log.action}</p>
                                                </div>
                                                <span className="text-blue-400">{log.user}</span>
                                            </div>
                                        ))}
                                    </div>
                                    <button className="w-full py-4 bg-blue-600 text-white rounded-2xl font-black uppercase tracking-widest text-[9px]">
                                        Export Audit History
                                    </button>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <footer className="bg-white border border-slate-100 rounded-[2.5rem] px-10 py-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm text-slate-400">
                <div className="flex items-center space-x-8">
                    <div className="flex items-center space-x-3">
                        <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-900">Security Sandbox: Hardened</span>
                    </div>
                    <div className="flex items-center space-x-3 text-[10px] font-black uppercase tracking-widest">
                        <ShieldCheck size={14} className="text-slate-300" />
                        <span>Ethics Verified Platform</span>
                    </div>
                </div>
                <div className="flex items-center space-x-6">
                    <button className="flex items-center space-x-2 text-[10px] font-black uppercase tracking-widest text-blue-600 hover:translate-x-1 transition-transform group">
                        <span>Lab Documentation</span>
                        <ArrowUpRight size={14} />
                    </button>
                    <button className="flex items-center space-x-2 text-[10px] font-black uppercase tracking-widest text-slate-500 hover:text-slate-900 transition-colors">
                        <span>Report Issue</span>
                        <Terminal size={14} />
                    </button>
                </div>
            </footer>
        </div>
    );
};

export default CyberSecurityLab;
