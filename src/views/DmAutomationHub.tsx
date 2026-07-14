import React, { useState } from 'react';
import { Send, AlertTriangle, ExternalLink, Bot, CheckCircle } from 'lucide-react';

const DmAutomationHub: React.FC = () => {
    const [status, setStatus] = useState<'idle' | 'running' | 'failed' | 'success'>('idle');
    const [recipient, setRecipient] = useState('');
    const [message, setMessage] = useState('');

    const handleRunAutomation = () => {
        setStatus('running');
        // Simulate automation attempt
        setTimeout(() => {
            // Simulate random failure
            if (Math.random() > 0.5) {
                setStatus('failed');
            } else {
                setStatus('success');
            }
        }, 2000);
    };

    return (
        <div className="p-8 space-y-8 bg-slate-50 min-h-screen">
            <header className="space-y-2">
                <h1 className="text-3xl font-black text-slate-950 tracking-tighter">DM Automation Hub</h1>
                <p className="text-slate-600 font-medium">Automate your direct messaging securely.</p>
            </header>

            <section className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4">
                <div className="flex flex-col gap-4">
                    <input 
                        value={recipient}
                        onChange={(e) => setRecipient(e.target.value)}
                        placeholder="Recipient @handle or ID..."
                        className="w-full p-4 rounded-xl border border-slate-200 outline-none"
                    />
                    <textarea 
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Type your message here..."
                        className="w-full h-32 p-4 rounded-xl border border-slate-200 outline-none"
                    />
                    <button 
                        onClick={handleRunAutomation}
                        disabled={status === 'running'}
                        className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-6 rounded-xl transition flex items-center justify-center gap-2"
                    >
                        {status === 'running' ? 'Processing...' : <><Send size={18} /> Send Automated DM</>}
                    </button>
                </div>
            </section>

            {status === 'success' && (
                <div className="bg-emerald-50 p-6 rounded-3xl border border-emerald-100 text-emerald-800 flex items-center gap-4">
                    <CheckCircle size={32} />
                    <p className="font-bold">DM sent successfully!</p>
                </div>
            )}

            {status === 'failed' && (
                <div className="bg-amber-50 p-6 rounded-3xl border border-amber-100 text-amber-800 space-y-4">
                    <div className="flex items-center gap-4">
                        <AlertTriangle size={32} className="text-amber-500" />
                        <p className="font-bold">DM Automation Failed.</p>
                    </div>
                    <p className="text-sm">The automation failed. Please try again or use our open-source alternative.</p>
                    <div className="flex flex-col gap-2">
                        <a 
                            href="https://app.notion.com/p/FreeFlow-The-Free-Open-Source-Wispr-Flow-Alternative-39813313097a81ab97cbedd182f9155b?source=copy_link"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 bg-white text-amber-800 font-semibold px-4 py-2 rounded-xl border border-amber-200 hover:bg-amber-100 transition"
                        >
                            <ExternalLink size={16} /> Open FreeFlow Alternative
                        </a>
                        <a 
                            href="https://app.notion.com/p/39613313097a81bbbc13e191806180b3"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 bg-white text-amber-800 font-semibold px-4 py-2 rounded-xl border border-amber-200 hover:bg-amber-100 transition"
                        >
                            <ExternalLink size={16} /> Open Alternative Solution
                        </a>
                    </div>
                </div>
            )}
        </div>
    );
};

export default DmAutomationHub;
