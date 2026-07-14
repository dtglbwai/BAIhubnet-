import React, { useState } from 'react';
import Layout from '../components/Layout';
import { Briefcase, ArrowRightLeft, History, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';

const BancsCoreLab: React.FC = () => {
    const [balance, setBalance] = useState(12500.50);
    const [transferAmount, setTransferAmount] = useState('');

    const handleTransfer = () => {
        const amount = parseFloat(transferAmount);
        if (amount > 0 && amount <= balance) {
            setBalance(balance - amount);
            setTransferAmount('');
        }
    };

    return (
        <Layout title="Bancs Core Banking" onBack={() => {}} showBack={false}>
            <div className="grid lg:grid-cols-3 gap-8">
                {/* Account Summary */}
                <div className="bg-emerald-900 p-8 rounded-3xl text-white shadow-xl space-y-6">
                    <div className="flex items-center gap-3 opacity-80">
                        <Briefcase size={20} />
                        <span className="font-bold uppercase tracking-widest text-xs">Primary Account</span>
                    </div>
                    <div className="text-5xl font-black tracking-tighter">
                        ${balance.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                    </div>
                    <p className="text-emerald-200 text-sm">Account **** 8923</p>
                </div>

                {/* Transfer Hub */}
                <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm space-y-6">
                    <h3 className="font-black text-slate-900 uppercase tracking-tight flex items-center gap-2">
                        <ArrowRightLeft size={18} className="text-indigo-600" />
                        Fund Transfer
                    </h3>
                    <input
                        type="number"
                        value={transferAmount}
                        onChange={(e) => setTransferAmount(e.target.value)}
                        placeholder="Amount"
                        className="w-full p-4 rounded-xl border border-slate-200"
                    />
                    <button
                        onClick={handleTransfer}
                        className="w-full bg-indigo-600 text-white p-4 rounded-xl font-bold hover:bg-indigo-700"
                    >
                        Transfer Funds
                    </button>
                </div>

                {/* Security Status */}
                <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm space-y-4">
                    <h3 className="font-black text-slate-900 uppercase tracking-tight flex items-center gap-2">
                        <ShieldCheck size={18} className="text-emerald-600" />
                        Security Status
                    </h3>
                    <div className="flex items-center gap-2 text-emerald-600 font-bold">
                        <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                        System Protected
                    </div>
                    <p className="text-slate-500 text-xs">All transactions are encrypted with BaNCS protocol standards.</p>
                </div>
            </div>

            {/* Transaction History */}
            <div className="mt-8 bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
                <h3 className="font-black text-slate-900 uppercase tracking-tight mb-6 flex items-center gap-2">
                    <History size={18} className="text-slate-400" />
                    Recent Transactions
                </h3>
                <div className="space-y-4">
                    {[
                        { title: 'Utility Payment', amount: '-$120.00', date: 'Jul 13, 2026' },
                        { title: 'Salary Deposit', amount: '+$5000.00', date: 'Jul 10, 2026' },
                        { title: 'Grocery Store', amount: '-$85.50', date: 'Jul 09, 2026' },
                    ].map((tx, i) => (
                        <div key={i} className="flex justify-between items-center p-4 bg-slate-50 rounded-xl">
                            <div>
                                <p className="font-bold">{tx.title}</p>
                                <p className="text-xs text-slate-500">{tx.date}</p>
                            </div>
                            <span className={`font-black ${tx.amount.startsWith('+') ? 'text-emerald-600' : 'text-slate-900'}`}>
                                {tx.amount}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </Layout>
    );
};

export default BancsCoreLab;
