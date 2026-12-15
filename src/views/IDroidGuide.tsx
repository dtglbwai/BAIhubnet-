import React, { useMemo, useState } from 'react';
import { CheckCircle, AlertTriangle, XCircle, ExternalLink } from 'lucide-react';
import { assess, verdict, emptyInput, type Level, type DeviceInput } from '../lib/idroidCompatibility';

// Unofficial compatibility guide for iDroid (https://github.com/tiann/iDroid, GPL-3.0).
// Requirements below are taken from the project's README and KNOWN-ISSUES.md.
// This guide contains no iDroid code. It is not affiliated with or endorsed by
// the iDroid project, Apple or Google.

const icon = (level: Level) => {
    if (level === 'pass') return <CheckCircle size={18} className="text-emerald-600 shrink-0" />;
    if (level === 'warn') return <AlertTriangle size={18} className="text-amber-600 shrink-0" />;
    if (level === 'block') return <XCircle size={18} className="text-rose-600 shrink-0" />;
    return <AlertTriangle size={18} className="text-slate-400 shrink-0" />;
};

const SETUP_STEPS = [
    { title: 'Install the app', text: 'Download the latest APK from the project’s Releases page, install it, and open it.' },
    { title: 'Check device', text: 'The first-run guide checks the processor, kernel, memory, storage and GPU.' },
    { title: 'Allow processes', text: 'Lifts Android’s child-process limit (Developer options on Android 13+, ADB on Android 12) and allows background running.' },
    { title: 'Get firmware', text: 'Downloads iOS 27.2.1 for iPhone 14 (about 11 GB, resumable) from Apple’s servers, or uses an IPSW file already on the phone. Apple’s license applies.' },
    { title: 'Prepare', text: 'Unpacks and prepares the firmware on the phone (about two minutes).' },
    { title: 'Boot iOS', text: 'The first boot can take a few minutes at the Apple logo. Later boots take under a minute.' },
];

const KNOWN = [
    'On v0.1, a boot stuck at the Apple logo was fixed in v0.2. Uninstall v0.1 first, then reinstall and prepare the firmware again.',
    'Safari can freeze after its first frame on v0.4; this was fixed in v0.5.',
    'iOS shows Wi-Fi off and no cellular service, but still reaches the internet through Android’s connection.',
    'Android’s navigation gestures can clash with iOS’s edge swipes.',
    'Encrypted App Store apps do not run. Unencrypted .ipa builds can be installed.',
];

const IDroidGuide: React.FC = () => {
    const [input, setInput] = useState<DeviceInput>(emptyInput);
    const checks = useMemo(() => assess(input), [input]);
    const overall = verdict(checks);

    const set = <K extends keyof DeviceInput>(key: K, value: DeviceInput[K]) =>
        setInput(prev => ({ ...prev, [key]: value }));

    const field = 'w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-slate-500';
    const label = 'space-y-1 text-sm font-semibold text-slate-700';

    return (
        <div className="p-8 space-y-8 bg-slate-50 min-h-screen">
            <header className="space-y-2">
                <div className="text-xs font-bold uppercase tracking-widest text-slate-500">Unofficial guide</div>
                <h1 className="text-3xl font-black text-slate-950 tracking-tighter">iDroid compatibility check</h1>
                <p className="text-slate-600 font-medium max-w-3xl">
                    iDroid is an open-source (GPL-3.0) Android app that runs an unmodified iOS user space natively on
                    arm64 phones, without root or CPU emulation. This guide is based on the project’s public README and
                    known-issues list. It is not affiliated with or endorsed by the iDroid project, Apple or Google.
                    It is a work in progress, so check the project for current status.
                </p>
            </header>

            <section className="bg-white rounded-3xl border border-slate-200 p-6 space-y-5">
                <h2 className="font-bold text-slate-950">Check your phone</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <label className={label}>
                        Processor supports LSE atomics?
                        <select className={field} value={input.lse} onChange={e => set('lse', e.target.value as DeviceInput['lse'])}>
                            <option value="unknown">Not sure</option>
                            <option value="yes">Yes</option>
                            <option value="no">No (for example Cortex-A73 or A53 cores)</option>
                        </select>
                    </label>
                    <label className={label}>
                        Processor has pointer authentication (paca/pacg)?
                        <select className={field} value={input.pauth} onChange={e => set('pauth', e.target.value as DeviceInput['pauth'])}>
                            <option value="unknown">Not sure</option>
                            <option value="yes">Yes</option>
                            <option value="no">No</option>
                        </select>
                    </label>
                    <label className={label}>
                        Linux kernel version
                        <input className={field} placeholder="e.g. 5.10 or 6.1" value={input.kernel} onChange={e => set('kernel', e.target.value)} />
                    </label>
                    <label className="flex items-center gap-3 text-sm font-semibold text-slate-700 md:self-end pb-2">
                        <input type="checkbox" checked={input.pacBackport} onChange={e => set('pacBackport', e.target.checked)} />
                        My 5.10 kernel has the PAC key-control prctl backported (e.g. Android 5.10 GKI)
                    </label>
                    <label className={label}>
                        RAM (GB)
                        <input className={field} inputMode="decimal" placeholder="e.g. 8" value={input.ramGb} onChange={e => set('ramGb', e.target.value)} />
                    </label>
                    <label className={label}>
                        Free storage (GB)
                        <input className={field} inputMode="decimal" placeholder="e.g. 60" value={input.storageGb} onChange={e => set('storageGb', e.target.value)} />
                    </label>
                    <label className={label}>
                        Android version
                        <input className={field} inputMode="decimal" placeholder="e.g. 14" value={input.androidVersion} onChange={e => set('androidVersion', e.target.value)} />
                    </label>
                    <label className={label}>
                        GPU family
                        <select className={field} value={input.gpu} onChange={e => set('gpu', e.target.value as DeviceInput['gpu'])}>
                            <option value="unknown">Not sure</option>
                            <option value="adreno">Adreno (Qualcomm)</option>
                            <option value="mali">Mali (Arm)</option>
                            <option value="powervr">PowerVR (Imagination)</option>
                            <option value="other">Other</option>
                        </select>
                    </label>
                </div>

                <div className={`rounded-2xl p-4 font-bold ${overall.level === 'block' ? 'bg-rose-50 text-rose-800' : overall.level === 'warn' ? 'bg-amber-50 text-amber-800' : 'bg-emerald-50 text-emerald-800'}`}>
                    Result: {overall.title}
                </div>

                <ul className="space-y-3">
                    {checks.map(c => (
                        <li key={c.id} className="flex gap-3">
                            {icon(c.level)}
                            <div>
                                <div className="font-semibold text-slate-900 text-sm">{c.label}</div>
                                <div className="text-sm text-slate-600">{c.note}</div>
                            </div>
                        </li>
                    ))}
                </ul>
            </section>

            <section className="bg-white rounded-3xl border border-slate-200 p-6 space-y-4">
                <h2 className="font-bold text-slate-950">Setup steps (as described by the project)</h2>
                <ol className="space-y-3 list-decimal list-inside text-sm text-slate-700">
                    {SETUP_STEPS.map(s => (
                        <li key={s.title}>
                            <span className="font-semibold text-slate-900">{s.title}.</span> {s.text}
                        </li>
                    ))}
                </ol>
                <div className="rounded-xl bg-slate-950 text-slate-100 p-4 text-xs overflow-x-auto">
                    <div className="text-slate-400 mb-2"># Docker option (arm64 Linux 5.13+ or Apple Silicon Mac, 8 GB RAM for Docker, about 40 GB disk)</div>
                    <pre>{`docker run --rm -it \\
  --platform linux/arm64 \\
  --security-opt seccomp=unconfined \\
  -p 127.0.0.1:8080:8080 \\
  -v idroid-data:/data \\
  ghcr.io/tiann/idroid:latest`}</pre>
                </div>
            </section>

            <section className="bg-white rounded-3xl border border-slate-200 p-6 space-y-3">
                <h2 className="font-bold text-slate-950">Known limits</h2>
                <ul className="list-disc list-inside text-sm text-slate-700 space-y-2">
                    {KNOWN.map(k => <li key={k}>{k}</li>)}
                </ul>
            </section>

            <section className="bg-white rounded-3xl border border-slate-200 p-6">
                <h2 className="font-bold text-slate-950 mb-3">Sources</h2>
                <div className="flex flex-wrap gap-4 text-sm font-semibold text-slate-800">
                    <a className="flex items-center gap-1 underline" href="https://github.com/tiann/iDroid" target="_blank" rel="noopener noreferrer">Project repository <ExternalLink size={14} /></a>
                    <a className="flex items-center gap-1 underline" href="https://github.com/tiann/iDroid/blob/main/KNOWN-ISSUES.md" target="_blank" rel="noopener noreferrer">KNOWN-ISSUES.md <ExternalLink size={14} /></a>
                    <a className="flex items-center gap-1 underline" href="https://github.com/tiann/iDroid/blob/main/TRADEMARKS.md" target="_blank" rel="noopener noreferrer">Trademark policy <ExternalLink size={14} /></a>
                </div>
            </section>
        </div>
    );
};

export default IDroidGuide;
