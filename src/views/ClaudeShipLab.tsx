import React, { useState } from 'react';
import { GitBranch, CheckCircle, Circle, ShieldAlert, Rocket, Copy, Trash2, Terminal } from 'lucide-react';

// Claude Ship: a gated release checklist. A release is only recorded when every
// required gate is ticked. This view does not run git or deploy anything; the
// real pipeline is scripts/claude-ship.sh, run from a terminal.

const STORAGE_KEY = 'claude_ship_log_v1';

type Gate = {
    id: string;
    label: string;
    cmd: string;
    stopIf: string;
    required: boolean;
};

const GATES: Gate[] = [
    { id: 'branch', label: 'On a feature branch, not main', cmd: 'git rev-parse --abbrev-ref HEAD', stopIf: 'You are on main. Create a branch first: git checkout -b feat/<name>', required: true },
    { id: 'secrets', label: 'No .env or secret files staged', cmd: 'git status --short', stopIf: 'A real .env or key file is in the change set. Remove it; keep only .env.example.', required: true },
    { id: 'install', label: 'Dependencies install from the lockfile', cmd: 'npm ci', stopIf: 'Lockfile out of sync with package.json. Fix the lockfile, do not hand-edit it.', required: true },
    { id: 'lint', label: 'Lint passes', cmd: 'npm run lint', stopIf: 'Any new lint error. Warnings in touched files get reviewed, not ignored.', required: true },
    { id: 'types', label: 'Typecheck passes', cmd: 'npx tsc --noEmit', stopIf: 'Any type error in a file you touched.', required: true },
    { id: 'build', label: 'Production build passes', cmd: 'npm run build', stopIf: 'Build fails, or dist/ is missing or empty.', required: true },
    { id: 'tests', label: 'Tests pass (if the project has tests)', cmd: 'npm test --if-present', stopIf: 'Any failing test. Do not skip or delete tests to get green.', required: true },
    { id: 'smoke', label: 'Changed screen opens in dev server', cmd: 'npm run dev', stopIf: 'The changed screen crashes, or its sidebar item does not open.', required: true },
    { id: 'changelog', label: 'Version bumped and CHANGELOG entry written', cmd: 'npm version patch --no-git-tag-version', stopIf: 'No changelog line describing what changed and why.', required: true },
    { id: 'pr', label: 'Pull request opened with gate results', cmd: 'gh pr create --fill', stopIf: 'Optional. Skip if you ship straight from a trusted branch.', required: false },
    { id: 'deploy', label: 'Deploy target confirmed', cmd: 'DEPLOY_CMD="<your deploy command>" scripts/claude-ship.sh "<summary>"', stopIf: 'Deploy target unknown. Skip it rather than guessing a host.', required: false },
];

const SCRIPT_USAGE = `# dry run: prints every step, changes nothing
DRY_RUN=1 scripts/claude-ship.sh "Add Claude Ship release checklist" minor

# real run: gates, version bump, changelog, commit, push, PR
scripts/claude-ship.sh "Add Claude Ship release checklist" minor

# optional deploy, only after the gates pass
DEPLOY_CMD="npx vercel --prod" scripts/claude-ship.sh "Fix login redirect" patch`;

type ReleaseEntry = {
    id: string;
    version: string;
    summary: string;
    date: string;
    optionalDone: number;
};

function loadLog(): ReleaseEntry[] {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        return raw ? (JSON.parse(raw) as ReleaseEntry[]) : [];
    } catch {
        return [];
    }
}

const ClaudeShipLab: React.FC = () => {
    const [checked, setChecked] = useState<Record<string, boolean>>({});
    const [version, setVersion] = useState('0.1.1');
    const [summary, setSummary] = useState('');
    const [log, setLog] = useState<ReleaseEntry[]>(loadLog);
    const [notice, setNotice] = useState<string | null>(null);
    const [copied, setCopied] = useState(false);

    const requiredGates = GATES.filter(g => g.required);
    const requiredDone = requiredGates.filter(g => checked[g.id]).length;
    const allRequired = requiredDone === requiredGates.length;
    const versionValid = /^\d+\.\d+\.\d+$/.test(version);
    const summaryValid = summary.trim().length >= 10;
    const canShip = allRequired && versionValid && summaryValid;

    const toggle = (id: string) => setChecked(prev => ({ ...prev, [id]: !prev[id] }));

    const recordRelease = () => {
        if (!canShip) return;
        const entry: ReleaseEntry = {
            id: Date.now().toString(36),
            version,
            summary: summary.trim(),
            date: new Date().toISOString(),
            optionalDone: GATES.filter(g => !g.required && checked[g.id]).length,
        };
        const next = [entry, ...log];
        setLog(next);
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
        } catch {
            // Storage unavailable: the entry stays in memory for this session.
        }
        setChecked({});
        setSummary('');
        setNotice(`Release v${version} recorded.`);
    };

    const clearLog = () => {
        setLog([]);
        try {
            localStorage.removeItem(STORAGE_KEY);
        } catch {
            // ignore
        }
    };

    const copyUsage = async () => {
        try {
            await navigator.clipboard.writeText(SCRIPT_USAGE);
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
        } catch {
            setNotice('Clipboard blocked. Select the commands and copy them manually.');
        }
    };

    return (
        <div className="p-8 space-y-8 bg-slate-50 min-h-screen">
            <header className="space-y-2">
                <h1 className="text-3xl font-black text-slate-950 tracking-tighter">Claude Ship</h1>
                <p className="text-slate-600 font-medium">
                    Branch to release. Nothing is recorded as shipped until every required gate is ticked.
                </p>
            </header>

            <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-white rounded-2xl border border-slate-200 p-5">
                    <div className="text-xs font-bold uppercase tracking-widest text-slate-500">Required gates</div>
                    <div className="text-3xl font-black text-slate-950 mt-1">{requiredDone}/{requiredGates.length}</div>
                </div>
                <div className="bg-white rounded-2xl border border-slate-200 p-5">
                    <div className="text-xs font-bold uppercase tracking-widest text-slate-500">Releases recorded</div>
                    <div className="text-3xl font-black text-slate-950 mt-1">{log.length}</div>
                </div>
                <div className="bg-white rounded-2xl border border-slate-200 p-5">
                    <div className="text-xs font-bold uppercase tracking-widest text-slate-500">Ready to record</div>
                    <div className={`text-3xl font-black mt-1 ${canShip ? 'text-emerald-600' : 'text-slate-400'}`}>
                        {canShip ? 'Yes' : 'Not yet'}
                    </div>
                </div>
            </section>

            <section className="bg-white rounded-3xl border border-slate-200 p-6 space-y-4">
                <h2 className="text-lg font-bold text-slate-950 flex items-center gap-2">
                    <GitBranch size={18} /> Gates
                </h2>
                <ol className="space-y-3">
                    {GATES.map((gate, i) => (
                        <li key={gate.id} className="border border-slate-200 rounded-2xl p-4">
                            <button
                                type="button"
                                onClick={() => toggle(gate.id)}
                                className="flex items-start gap-3 w-full text-left"
                                aria-pressed={!!checked[gate.id]}
                            >
                                {checked[gate.id]
                                    ? <CheckCircle size={20} className="text-emerald-600 mt-0.5 shrink-0" />
                                    : <Circle size={20} className="text-slate-400 mt-0.5 shrink-0" />}
                                <div className="flex-1">
                                    <div className="flex items-center gap-2 flex-wrap">
                                        <span className="text-xs font-bold text-slate-400">{String(i + 1).padStart(2, '0')}</span>
                                        <span className="font-semibold text-slate-900">{gate.label}</span>
                                        <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded ${gate.required ? 'bg-indigo-100 text-indigo-700' : 'bg-slate-100 text-slate-500'}`}>
                                            {gate.required ? 'required' : 'optional'}
                                        </span>
                                    </div>
                                    <code className="block mt-2 text-xs bg-slate-900 text-cyan-300 rounded-lg px-3 py-2 overflow-x-auto">{gate.cmd}</code>
                                    <p className="mt-2 text-xs text-amber-700 flex items-start gap-1">
                                        <ShieldAlert size={14} className="shrink-0 mt-0.5" />
                                        <span>Stop if: {gate.stopIf}</span>
                                    </p>
                                </div>
                            </button>
                        </li>
                    ))}
                </ol>
            </section>

            <section className="bg-white rounded-3xl border border-slate-200 p-6 space-y-4">
                <h2 className="text-lg font-bold text-slate-950 flex items-center gap-2">
                    <Rocket size={18} /> Record release
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <label className="space-y-1">
                        <span className="text-xs font-bold uppercase tracking-widest text-slate-500">Version (x.y.z)</span>
                        <input
                            className="w-full border border-slate-300 rounded-lg px-3 py-2 font-mono text-sm"
                            value={version}
                            onChange={e => setVersion(e.target.value.trim())}
                        />
                        {!versionValid && <span className="text-xs text-rose-600">Use the form 1.2.3</span>}
                    </label>
                    <label className="space-y-1 md:col-span-2">
                        <span className="text-xs font-bold uppercase tracking-widest text-slate-500">What changed (10+ characters)</span>
                        <input
                            className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
                            value={summary}
                            onChange={e => setSummary(e.target.value)}
                            placeholder="e.g. Add Claude Ship release checklist"
                        />
                    </label>
                </div>
                <div className="flex items-center gap-3 flex-wrap">
                    <button
                        type="button"
                        onClick={recordRelease}
                        disabled={!canShip}
                        className="px-4 py-2 rounded-lg font-semibold text-sm bg-indigo-600 text-white disabled:bg-slate-300 disabled:cursor-not-allowed"
                    >
                        Record release
                    </button>
                    {!allRequired && <span className="text-xs text-slate-500">Tick every required gate first.</span>}
                    {notice && <span className="text-xs text-emerald-700">{notice}</span>}
                </div>
            </section>

            <section className="bg-slate-950 rounded-3xl p-6 space-y-3">
                <div className="flex items-center justify-between">
                    <h2 className="text-lg font-bold text-white flex items-center gap-2">
                        <Terminal size={18} /> Run it from a terminal
                    </h2>
                    <button
                        type="button"
                        onClick={copyUsage}
                        className="flex items-center gap-2 text-xs font-semibold px-3 py-1.5 rounded-lg bg-slate-800 text-slate-200 hover:bg-slate-700"
                    >
                        <Copy size={14} /> {copied ? 'Copied' : 'Copy commands'}
                    </button>
                </div>
                <pre className="text-xs text-cyan-300 overflow-x-auto whitespace-pre-wrap">{SCRIPT_USAGE}</pre>
                <p className="text-xs text-slate-400">
                    This page checks and records gates. The script does the git, version, and PR work. Optional gates are not required for a release.
                </p>
            </section>

            <section className="bg-white rounded-3xl border border-slate-200 p-6 space-y-4">
                <div className="flex items-center justify-between">
                    <h2 className="text-lg font-bold text-slate-950">Release log</h2>
                    {log.length > 0 && (
                        <button type="button" onClick={clearLog} className="flex items-center gap-1 text-xs font-semibold text-rose-600 hover:text-rose-700">
                            <Trash2 size={14} /> Clear log
                        </button>
                    )}
                </div>
                {log.length === 0 ? (
                    <p className="text-sm text-slate-500">No releases recorded yet.</p>
                ) : (
                    <ul className="divide-y divide-slate-200">
                        {log.map(entry => (
                            <li key={entry.id} className="py-3 flex items-start justify-between gap-4">
                                <div>
                                    <div className="font-mono text-sm font-bold text-slate-900">v{entry.version}</div>
                                    <div className="text-sm text-slate-700">{entry.summary}</div>
                                </div>
                                <div className="text-right text-xs text-slate-500 shrink-0">
                                    <div>{new Date(entry.date).toLocaleString()}</div>
                                    <div>{entry.optionalDone} optional gate(s) ticked</div>
                                </div>
                            </li>
                        ))}
                    </ul>
                )}
            </section>
        </div>
    );
};

export default ClaudeShipLab;
