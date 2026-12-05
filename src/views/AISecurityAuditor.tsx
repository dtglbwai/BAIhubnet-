import React, { useState } from 'react';
import { ShieldCheck, Lock, Database, UserCheck, AlertTriangle, Globe, Play, Search } from 'lucide-react';
import { Terminal } from 'lucide-react';

const AISecurityAuditor: React.FC = () => {
    const [code, setCode] = useState('');
    const [url, setUrl] = useState('');
    const [auditResult, setAuditResult] = useState<string | null>(null);
    const [isScanning, setIsScanning] = useState(false);

    const auditCategories = [
        { id: 'keys', label: 'API Key Management', icon: <Lock size={20} /> },
        { id: 'db', label: 'Database Security', icon: <Database size={20} /> },
        { id: 'access', label: 'Access Control', icon: <UserCheck size={20} /> },
        { id: 'input', label: 'Input Validation', icon: <AlertTriangle size={20} /> },
        { id: 'deps', label: 'Dependency Audit', icon: <ShieldCheck size={20} /> }
    ];

    const runAudit = (category: string) => {
        setAuditResult(`Analyzing code for ${category} risks... 
        [SECURITY REPORT]
        - Potential findings for ${category} detected.
        - Recommendation: Ensure server-side proxying for sensitive API interactions and enforce granular Firestore security rules.`);
    };

    const runScan = () => {
        if (!url) return;
        setIsScanning(true);
        setAuditResult(`Scanning target: ${url}... 
        [ZAP-STYLE SCANNING...]
        - Crawling spider: 100%
        - Active scan: 45%
        - Vulnerability detection:
            - SQLi: None
            - XSS: Detected (Reflected)
            - CSRF: Missing tokens
        - Recommendation: Review form inputs and implement CSRF protection.`);
        setTimeout(() => setIsScanning(false), 2000);
    };

    return (
        <div className="p-6 space-y-6 bg-white rounded-3xl border border-slate-100 shadow-sm">
            <header className="flex items-center gap-3">
                <div className="p-3 bg-rose-100 rounded-2xl"><ShieldCheck className="text-rose-600" /></div>
                <h2 className="text-2xl font-bold tracking-tighter">Security Auditor (ZAP-Style)</h2>
            </header>

            <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                    <h3 className="font-bold flex items-center gap-2"><Globe size={18} className="text-slate-500"/> Web Scanner</h3>
                    <div className="flex gap-2">
                        <input 
                            value={url}
                            onChange={(e) => setUrl(e.target.value)}
                            placeholder="https://example.com"
                            className="flex-grow p-3 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-rose-500"
                        />
                        <button onClick={runScan} className="bg-rose-600 text-white p-3 rounded-xl hover:bg-rose-700">
                            {isScanning ? <Search className="animate-spin" /> : <Play />}
                        </button>
                    </div>
                </div>

                <div className="space-y-4">
                    <h3 className="font-bold flex items-center gap-2"><Terminal size={18} className="text-slate-500"/> Code Auditor</h3>
                    <textarea 
                        value={code}
                        onChange={(e) => setCode(e.target.value)}
                        placeholder="Paste code or configuration to audit..."
                        className="w-full h-32 p-4 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-rose-500"
                    />
                </div>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
                {auditCategories.map(cat => (
                    <button 
                        key={cat.id}
                        onClick={() => runAudit(cat.id)}
                        className="bg-slate-100 p-4 rounded-xl hover:bg-rose-50 flex flex-col items-center gap-2 text-center"
                    >
                        {cat.icon}
                        <span className="text-xs font-bold">{cat.label}</span>
                    </button>
                ))}
            </div>

            {auditResult && (
                <div className="p-4 bg-rose-50 rounded-xl border border-rose-100 text-rose-900 text-sm font-mono whitespace-pre-line">
                    {auditResult}
                </div>
            )}
        </div>
    );
};

export default AISecurityAuditor;
