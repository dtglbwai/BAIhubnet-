import React, { useEffect, useMemo, useState } from 'react';
import { Plus, Trash2, Download, Printer, AlertCircle } from 'lucide-react';

// FPS Statement Generator: enter transactions, get correct totals, export a clean statement.
// Money is kept in paise (integers) so totals never suffer float rounding errors.
// Drafts are saved in this browser only.

type Txn = { id: string; date: string; description: string; quantity: string; amount: string };

type Statement = {
    holder: string;
    reference: string;
    periodFrom: string;
    periodTo: string;
    transactions: Txn[];
};

const STORAGE_KEY = 'fps_statement_v1';

const newId = () => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;

const emptyTxn = (): Txn => ({ id: newId(), date: '', description: '', quantity: '', amount: '' });

const emptyStatement = (): Statement => ({
    holder: '',
    reference: '',
    periodFrom: '',
    periodTo: '',
    transactions: [emptyTxn()],
});

function loadDraft(): Statement {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
            const parsed = JSON.parse(raw) as Statement;
            if (Array.isArray(parsed.transactions) && parsed.transactions.length > 0) return parsed;
        }
    } catch {
        // Unreadable or blocked storage: start with an empty statement.
    }
    return emptyStatement();
}

// "1234.5" -> 123450 paise. Rejects anything that is not a plain positive amount with at most 2 decimals.
function toPaise(value: string): number | null {
    const v = value.trim();
    if (!/^\d+(\.\d{1,2})?$/.test(v)) return null;
    const paise = Math.round(Number(v) * 100);
    return paise > 0 ? paise : null;
}

const formatMoney = (paise: number) =>
    (paise / 100).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

function rowProblems(t: Txn, periodFrom: string, periodTo: string): string[] {
    const problems: string[] = [];
    if (!t.date) problems.push('date missing');
    if (!t.description.trim()) problems.push('description missing');
    if (toPaise(t.amount) === null) problems.push('amount must be a positive number (max 2 decimals)');
    if (t.quantity.trim() && !/^\d+(\.\d+)?$/.test(t.quantity.trim())) problems.push('quantity must be a number');
    if (t.date && periodFrom && t.date < periodFrom) problems.push('date is before the period start');
    if (t.date && periodTo && t.date > periodTo) problems.push('date is after the period end');
    return problems;
}

const FPSStatementGenerator: React.FC = () => {
    const [statement, setStatement] = useState<Statement>(loadDraft);
    const [message, setMessage] = useState<string | null>(null);

    useEffect(() => {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(statement));
        } catch {
            // Storage unavailable: the statement still works for this visit.
        }
    }, [statement]);

    const problemsById = useMemo(() => {
        const map: Record<string, string[]> = {};
        statement.transactions.forEach(t => {
            const p = rowProblems(t, statement.periodFrom, statement.periodTo);
            if (p.length) map[t.id] = p;
        });
        return map;
    }, [statement]);

    const invalidCount = Object.keys(problemsById).length;
    const validTotal = statement.transactions.reduce((sum, t) => {
        const paise = toPaise(t.amount);
        return paise !== null && !problemsById[t.id] ? sum + paise : sum;
    }, 0);
    const validCount = statement.transactions.length - invalidCount;

    const update = (patch: Partial<Statement>) => setStatement(s => ({ ...s, ...patch }));

    const updateTxn = (id: string, patch: Partial<Txn>) =>
        setStatement(s => ({
            ...s,
            transactions: s.transactions.map(t => (t.id === id ? { ...t, ...patch } : t)),
        }));

    const addTxn = () => setStatement(s => ({ ...s, transactions: [...s.transactions, emptyTxn()] }));

    const removeTxn = (id: string) =>
        setStatement(s => ({
            ...s,
            transactions: s.transactions.length > 1 ? s.transactions.filter(t => t.id !== id) : s.transactions,
        }));

    const sortedForStatement = useMemo(
        () => [...statement.transactions].sort((a, b) => a.date.localeCompare(b.date)),
        [statement.transactions]
    );

    const exportCsv = () => {
        if (invalidCount > 0) {
            setMessage(`Fix ${invalidCount} row(s) before exporting. Nothing was exported.`);
            return;
        }
        const esc = (v: string) => `"${v.replace(/"/g, '""')}"`;
        const lines = [
            ['Holder', statement.holder],
            ['Reference', statement.reference],
            ['Period', `${statement.periodFrom} to ${statement.periodTo}`],
            [],
            ['Date', 'Description', 'Quantity', 'Amount (INR)'],
            ...sortedForStatement.map(t => [t.date, t.description.trim(), t.quantity.trim(), formatMoney(toPaise(t.amount) ?? 0)]),
            [],
            ['Total', `${validCount} transactions`, '', formatMoney(validTotal)],
        ];
        const csv = lines.map(row => row.map(esc).join(',')).join('\n');
        const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
        const a = document.createElement('a');
        a.href = url;
        a.download = `fps-statement-${statement.reference || 'draft'}.csv`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(url);
        setMessage('Statement exported as CSV.');
    };

    const printStatement = () => {
        if (invalidCount > 0) {
            setMessage(`Fix ${invalidCount} row(s) before printing.`);
            return;
        }
        window.print();
    };

    const inputClass =
        'w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-500';

    return (
        <div className="p-8 space-y-8 bg-slate-50 min-h-screen">
            <header className="space-y-2 print:hidden">
                <h1 className="text-3xl font-black text-slate-950 tracking-tighter">FPS Statement Generator</h1>
                <p className="text-slate-600 font-medium">
                    Enter transactions, check the totals, then export or print a clean statement. Your draft is saved in this browser.
                </p>
            </header>

            <section className="bg-white rounded-3xl border border-slate-200 p-6 space-y-4 print:hidden">
                <h2 className="font-bold text-slate-950">Statement details</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <label className="space-y-1 text-sm font-semibold text-slate-700">
                        Holder name
                        <input className={inputClass} value={statement.holder} onChange={e => update({ holder: e.target.value })} />
                    </label>
                    <label className="space-y-1 text-sm font-semibold text-slate-700">
                        Reference / ID
                        <input className={inputClass} value={statement.reference} onChange={e => update({ reference: e.target.value })} />
                    </label>
                    <label className="space-y-1 text-sm font-semibold text-slate-700">
                        Period from
                        <input type="date" className={inputClass} value={statement.periodFrom} onChange={e => update({ periodFrom: e.target.value })} />
                    </label>
                    <label className="space-y-1 text-sm font-semibold text-slate-700">
                        Period to
                        <input type="date" className={inputClass} value={statement.periodTo} onChange={e => update({ periodTo: e.target.value })} />
                    </label>
                </div>
                {statement.periodFrom && statement.periodTo && statement.periodFrom > statement.periodTo && (
                    <p className="text-sm text-rose-700 flex items-center gap-2">
                        <AlertCircle size={16} /> The period start is after the period end.
                    </p>
                )}
            </section>

            <section className="bg-white rounded-3xl border border-slate-200 p-6 space-y-4 print:hidden">
                <div className="flex items-center justify-between flex-wrap gap-3">
                    <h2 className="font-bold text-slate-950">Transactions</h2>
                    <button
                        type="button"
                        onClick={addTxn}
                        className="flex items-center gap-2 px-3 py-2 rounded-lg bg-teal-600 text-white text-sm font-semibold hover:bg-teal-700"
                    >
                        <Plus size={16} /> Add row
                    </button>
                </div>

                <div className="space-y-3">
                    {statement.transactions.map((t, index) => {
                        const problems = problemsById[t.id];
                        return (
                            <div
                                key={t.id}
                                className={`grid grid-cols-1 md:grid-cols-12 gap-3 rounded-xl border p-3 ${problems ? 'border-rose-300 bg-rose-50/40' : 'border-slate-200'}`}
                            >
                                <div className="md:col-span-2 text-xs font-bold text-slate-500 md:self-center">#{index + 1}</div>
                                <input
                                    type="date"
                                    aria-label={`Row ${index + 1} date`}
                                    className={`${inputClass} md:col-span-2`}
                                    value={t.date}
                                    onChange={e => updateTxn(t.id, { date: e.target.value })}
                                />
                                <input
                                    aria-label={`Row ${index + 1} description`}
                                    placeholder="Description"
                                    className={`${inputClass} md:col-span-4`}
                                    value={t.description}
                                    onChange={e => updateTxn(t.id, { description: e.target.value })}
                                />
                                <input
                                    aria-label={`Row ${index + 1} quantity`}
                                    placeholder="Qty"
                                    inputMode="decimal"
                                    className={`${inputClass} md:col-span-1`}
                                    value={t.quantity}
                                    onChange={e => updateTxn(t.id, { quantity: e.target.value })}
                                />
                                <input
                                    aria-label={`Row ${index + 1} amount`}
                                    placeholder="Amount"
                                    inputMode="decimal"
                                    className={`${inputClass} md:col-span-2`}
                                    value={t.amount}
                                    onChange={e => updateTxn(t.id, { amount: e.target.value })}
                                />
                                <button
                                    type="button"
                                    onClick={() => removeTxn(t.id)}
                                    aria-label={`Remove row ${index + 1}`}
                                    className="md:col-span-1 flex items-center justify-center rounded-lg border border-slate-300 text-slate-600 hover:bg-slate-100 py-2"
                                >
                                    <Trash2 size={16} />
                                </button>
                                {problems && (
                                    <p className="md:col-span-12 text-xs text-rose-700">{problems.join(' · ')}</p>
                                )}
                            </div>
                        );
                    })}
                </div>

                <div className="flex items-center justify-between flex-wrap gap-4 pt-4 border-t border-slate-200">
                    <div>
                        <div className="text-xs font-bold uppercase tracking-widest text-slate-500">Total</div>
                        <div className="text-3xl font-black text-slate-950">
                            ₹{formatMoney(validTotal)}{' '}
                            <span className="text-sm font-semibold text-slate-500">
                                from {validCount} valid row(s)
                            </span>
                        </div>
                        {invalidCount > 0 && (
                            <div className="text-sm text-rose-700 mt-1">{invalidCount} row(s) need fixing before export.</div>
                        )}
                    </div>
                    <div className="flex gap-3">
                        <button
                            type="button"
                            onClick={exportCsv}
                            className="flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-300 text-slate-800 font-semibold text-sm hover:bg-slate-100"
                        >
                            <Download size={16} /> Export CSV
                        </button>
                        <button
                            type="button"
                            onClick={printStatement}
                            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-950 text-white font-semibold text-sm hover:bg-slate-800"
                        >
                            <Printer size={16} /> Print
                        </button>
                    </div>
                </div>
                {message && <p className="text-sm text-slate-700">{message}</p>}
            </section>

            {/* Printable statement: hidden on screen, shown only when printing. */}
            <section className="hidden print:block bg-white text-black p-6">
                <h1 className="text-2xl font-bold">Statement</h1>
                <p>Holder: {statement.holder}</p>
                <p>Reference: {statement.reference}</p>
                <p>
                    Period: {statement.periodFrom} to {statement.periodTo}
                </p>
                <table className="w-full mt-4 text-sm border-collapse">
                    <thead>
                        <tr className="border-b border-black text-left">
                            <th className="py-1">Date</th>
                            <th className="py-1">Description</th>
                            <th className="py-1 text-right">Qty</th>
                            <th className="py-1 text-right">Amount (INR)</th>
                        </tr>
                    </thead>
                    <tbody>
                        {sortedForStatement.map(t => (
                            <tr key={t.id} className="border-b border-slate-300">
                                <td className="py-1">{t.date}</td>
                                <td className="py-1">{t.description}</td>
                                <td className="py-1 text-right">{t.quantity}</td>
                                <td className="py-1 text-right">{formatMoney(toPaise(t.amount) ?? 0)}</td>
                            </tr>
                        ))}
                    </tbody>
                    <tfoot>
                        <tr className="font-bold">
                            <td className="py-2" colSpan={3}>
                                Total ({validCount} transactions)
                            </td>
                            <td className="py-2 text-right">{formatMoney(validTotal)}</td>
                        </tr>
                    </tfoot>
                </table>
            </section>
        </div>
    );
};

export default FPSStatementGenerator;
