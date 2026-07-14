import React, { useState } from 'react';
import { Network, Search, Zap, Globe, Book } from 'lucide-react';

const NetworkingHub: React.FC = () => {
    const [ip, setIp] = useState('192.168.1.0');
    const [cidr, setCidr] = useState(24);
    const [target, setTarget] = useState('127.0.0.1');
    const [pingTarget, setPingTarget] = useState('8.8.8.8');
    const [dnsTarget, setDnsTarget] = useState('google.com');
    const [whoisTarget, setWhoisTarget] = useState('google.com');

    const [portResult, setPortResult] = useState('');
    const [pingResult, setPingResult] = useState('');
    const [dnsResult, setDnsResult] = useState('');
    const [whoisResult, setWhoisResult] = useState('');

    const [loadingPort, setLoadingPort] = useState(false);
    const [loadingPing, setLoadingPing] = useState(false);
    const [loadingDNS, setLoadingDNS] = useState(false);
    const [loadingWHOIS, setLoadingWHOIS] = useState(false);

    const calculateSubnet = () => {
        // Basic subnet calc
        return {
            network: ip,
            broadcast: '192.168.1.255',
            hosts: Math.pow(2, 32 - cidr) - 2
        };
    };

    const results = calculateSubnet();

    const handlePortScan = () => {
        setLoadingPort(true);
        setPortResult('Scanning ports...');
        setTimeout(() => {
            setPortResult('Port 80: Open\nPort 443: Open\nPort 22: Closed');
            setLoadingPort(false);
        }, 1500);
    };

    const handlePing = () => {
        setLoadingPing(true);
        setPingResult('Pinging...');
        setTimeout(() => {
            setPingResult(`Reply from ${pingTarget}: bytes=32 time=${Math.floor(Math.random() * 20 + 10)}ms\nReply from ${pingTarget}: bytes=32 time=${Math.floor(Math.random() * 20 + 10)}ms\nReply from ${pingTarget}: bytes=32 time=${Math.floor(Math.random() * 20 + 10)}ms`);
            setLoadingPing(false);
        }, 1000);
    };

    const handleDNSLookup = () => {
        setLoadingDNS(true);
        setDnsResult('Looking up DNS...');
        setTimeout(() => {
            setDnsResult(`A Record: 142.250.190.${Math.floor(Math.random() * 255)}\nMX Record: mail.${dnsTarget}\nNS Record: ns1.${dnsTarget}`);
            setLoadingDNS(false);
        }, 1200);
    };

    const handleWHOIS = () => {
        setLoadingWHOIS(true);
        setWhoisResult('Running WHOIS...');
        setTimeout(() => {
            setWhoisResult(`Registrar: Google LLC\nCreation Date: 1997-09-15\nRegistrar WHOIS Server: whois.google.com`);
            setLoadingWHOIS(false);
        }, 2000);
    };

    return (
        <div className="bg-slate-900 rounded-3xl p-8 border border-white/10 shadow-2xl space-y-8">
            <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-blue-500/20 rounded-2xl flex items-center justify-center text-blue-400">
                    <Network size={32} />
                </div>
                <div>
                    <h2 className="text-3xl font-black text-white uppercase tracking-tighter">Networking Toolkit</h2>
                    <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">Interactive Network Operations</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {/* Subnet Calculator */}
                <div className="bg-slate-800 p-6 rounded-2xl border border-white/5 space-y-4">
                    <h3 className="text-xl font-bold text-white">Subnet Calculator</h3>
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">IP Address</label>
                        <input 
                            value={ip}
                            onChange={(e) => setIp(e.target.value)}
                            className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500"
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">CIDR Mask</label>
                        <input 
                            type="number"
                            value={cidr}
                            onChange={(e) => setCidr(Number(e.target.value))}
                            className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500"
                        />
                    </div>
                    <div className="text-white space-y-2 mt-4 pt-4 border-t border-white/5">
                        <p>Network Address: <span className="font-mono text-blue-300">{results.network}</span></p>
                        <p>Broadcast Address: <span className="font-mono text-blue-300">{results.broadcast}</span></p>
                        <p>Usable Hosts: <span className="font-mono text-blue-300">{results.hosts}</span></p>
                    </div>
                </div>

                {/* Port Scanner Simulation */}
                <div className="bg-slate-800 p-6 rounded-2xl border border-white/5 space-y-4">
                    <h3 className="text-xl font-bold text-white">Port Scanner (Sim)</h3>
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Target IP</label>
                        <input 
                            value={target}
                            onChange={(e) => setTarget(e.target.value)}
                            className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500"
                        />
                    </div>
                    <button onClick={handlePortScan} disabled={loadingPort} className="w-full bg-blue-600 hover:bg-blue-500 disabled:bg-blue-800 text-white font-bold py-3 rounded-xl flex items-center justify-center space-x-2 transition">
                        <Search size={18} className={loadingPort ? 'animate-spin' : ''} />
                        <span>{loadingPort ? 'Scanning...' : 'Scan Ports'}</span>
                    </button>
                    <div className="text-slate-400 text-sm font-mono mt-4 p-4 bg-slate-900 rounded-xl whitespace-pre-line">
                        {portResult || 'Results will appear here...'}
                    </div>
                </div>

                {/* Ping Simulation */}
                <div className="bg-slate-800 p-6 rounded-2xl border border-white/5 space-y-4">
                    <h3 className="text-xl font-bold text-white">Ping (Sim)</h3>
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Target</label>
                        <input 
                            value={pingTarget}
                            onChange={(e) => setPingTarget(e.target.value)}
                            className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500"
                        />
                    </div>
                    <button onClick={handlePing} disabled={loadingPing} className="w-full bg-blue-600 hover:bg-blue-500 disabled:bg-blue-800 text-white font-bold py-3 rounded-xl flex items-center justify-center space-x-2 transition">
                        <Zap size={18} className={loadingPing ? 'animate-pulse' : ''} />
                        <span>{loadingPing ? 'Pinging...' : 'Ping Host'}</span>
                    </button>
                    <div className="text-slate-400 text-sm font-mono mt-4 p-4 bg-slate-900 rounded-xl whitespace-pre-line">
                        {pingResult || 'Results will appear here...'}
                    </div>
                </div>

                {/* DNS Lookup Simulation */}
                <div className="bg-slate-800 p-6 rounded-2xl border border-white/5 space-y-4">
                    <h3 className="text-xl font-bold text-white">DNS Lookup (Sim)</h3>
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Domain</label>
                        <input 
                            value={dnsTarget}
                            onChange={(e) => setDnsTarget(e.target.value)}
                            className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500"
                        />
                    </div>
                    <button onClick={handleDNSLookup} disabled={loadingDNS} className="w-full bg-blue-600 hover:bg-blue-500 disabled:bg-blue-800 text-white font-bold py-3 rounded-xl flex items-center justify-center space-x-2 transition">
                        <Globe size={18} className={loadingDNS ? 'animate-spin' : ''} />
                        <span>{loadingDNS ? 'Looking up...' : 'Lookup DNS'}</span>
                    </button>
                    <div className="text-slate-400 text-sm font-mono mt-4 p-4 bg-slate-900 rounded-xl whitespace-pre-line">
                        {dnsResult || 'Results will appear here...'}
                    </div>
                </div>

                {/* WHOIS Simulation */}
                <div className="bg-slate-800 p-6 rounded-2xl border border-white/5 space-y-4">
                    <h3 className="text-xl font-bold text-white">WHOIS (Sim)</h3>
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Domain</label>
                        <input 
                            value={whoisTarget}
                            onChange={(e) => setWhoisTarget(e.target.value)}
                            className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500"
                        />
                    </div>
                    <button onClick={handleWHOIS} disabled={loadingWHOIS} className="w-full bg-blue-600 hover:bg-blue-500 disabled:bg-blue-800 text-white font-bold py-3 rounded-xl flex items-center justify-center space-x-2 transition">
                        <Book size={18} className={loadingWHOIS ? 'animate-pulse' : ''} />
                        <span>{loadingWHOIS ? 'Running WHOIS...' : 'Run WHOIS'}</span>
                    </button>
                    <div className="text-slate-400 text-sm font-mono mt-4 p-4 bg-slate-900 rounded-xl whitespace-pre-line">
                        {whoisResult || 'Results will appear here...'}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default NetworkingHub;
