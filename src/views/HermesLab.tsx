import React, { useEffect, useState } from 'react';
import { Terminal, CheckCircle, XCircle, Loader2, Info } from 'lucide-react';

// Hermes Agent by Nous Research. Its documented interface is the `hermes` CLI and a
// messaging gateway. No programmatic API is documented, so this lab only checks the
// install and shows the official setup steps. It does not send prompts to Hermes.

type Status = { installed: boolean; firstLine?: string } | null;

const STEPS = [
    { title: 'Install (Linux, macOS, WSL2)', cmd: 'curl -fsSL https://hermes-agent.nousresearch.com/install.sh | bash' },
    { title: 'Install (Windows PowerShell)', cmd: 'iex (irm https://hermes-agent.nousresearch.com/install.ps1)' },
    { title: 'Reload the shell, then run the setup wizard', cmd: 'hermes setup' },
    { title: 'Choose a provider and model', cmd: 'hermes model' },
    { title: 'Start an interactive chat', cmd: 'hermes' },
];

export default function HermesLab() {
    const [status, setStatus] = useState<Status>(null);
    const [failed, setFailed] = useState(false);

    useEffect(() => {
        fetch('/api/hermes/status')
            .then((r) => r.json())
            .then((d: { installed: boolean; firstLine?: string }) => setStatus(d))
            .catch(() => setFailed(true));
    }, []);

    return (
        <div className="min-h-screen bg-slate-50 p-4 md:p-8 animate-in fade-in duration-700">
            <div className="max-w-4xl mx-auto space-y-6">
                <header>
                    <h1 className="text-4xl font-black text-slate-900 tracking-tighter flex items-center gap-3">
                        <Terminal size={32} className="text-slate-700" /> Hermes Agent
                    </h1>
                    <p className="text-slate-500 mt-2">
                        Setup and status for Nous Research’s Hermes Agent, a self-improving agent that runs on your own machine.
                    </p>
                </header>

                <section className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 flex items-center gap-3">
                    {failed ? (
                        <><XCircle className="text-rose-600" size={22} /><span className="text-sm text-slate-700">Could not check the server. Is it running?</span></>
                    ) : !status ? (
                        <><Loader2 className="animate-spin text-slate-400" size={22} /><span className="text-sm text-slate-700">Checking the server…</span></>
                    ) : status.installed ? (
                        <><CheckCircle className="text-emerald-600" size={22} /><span className="text-sm text-slate-700">The <code>hermes</code> command is on the server. {status.firstLine && <span className="text-slate-400">({status.firstLine})</span>}</span></>
                    ) : (
                        <><XCircle className="text-slate-400" size={22} /><span className="text-sm text-slate-700">The <code>hermes</code> command was not found on the server’s PATH.</span></>
                    )}
                </section>

                <section className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 space-y-4">
                    <h2 className="text-lg font-black text-slate-900">Official setup</h2>
                    {STEPS.map((s) => (
                        <div key={s.cmd} className="space-y-1">
                            <div className="text-sm font-semibold text-slate-600">{s.title}</div>
                            <pre className="bg-slate-900 text-slate-100 rounded-lg p-3 overflow-x-auto text-xs">{s.cmd}</pre>
                        </div>
                    ))}
                </section>

                <section className="bg-amber-50 rounded-2xl border border-amber-200 p-6 flex gap-3">
                    <Info size={20} className="text-amber-700 shrink-0" />
                    <div className="text-sm text-slate-700 space-y-2">
                        <p className="font-semibold">What this lab cannot do yet</p>
                        <p>The official docs describe the CLI and a messaging gateway, but no programmatic API. This lab does not send prompts to Hermes, so use the CLI or gateway directly until an API is documented.</p>
                    </div>
                </section>
            </div>
        </div>
    );
}
