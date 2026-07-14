import React, { useState } from 'react';
import { FileText, Calculator, MessageSquare, Send } from 'lucide-react';

export const PillooAILab = () => {
  const [invoices] = useState<{ id: number; client: string; amount: number; status: string }[]>([
    { id: 1, client: 'Acme Corp', amount: 500, status: 'Paid' },
    { id: 2, client: 'Globex', amount: 1200, status: 'Pending' },
  ]);

  return (
    <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 mt-8">
      <h2 className="text-2xl font-bold mb-6 text-slate-950 flex items-center gap-3">
        <Calculator className="text-indigo-600" />
        PillooAI Business Assistant
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-slate-50 p-6 rounded-xl border border-slate-100">
            <h3 className="font-semibold text-slate-900 mb-4 flex items-center gap-2"><FileText size={18} /> Invoices</h3>
            <ul className="space-y-3">
                {invoices.map(inv => (
                    <li key={inv.id} className="flex justify-between bg-white p-3 rounded-lg border border-slate-100">
                        <span>{inv.client}</span>
                        <span className="font-bold">${inv.amount} ({inv.status})</span>
                    </li>
                ))}
            </ul>
        </div>

        <div className="bg-slate-50 p-6 rounded-xl border border-slate-100">
            <h3 className="font-semibold text-slate-900 mb-4 flex items-center gap-2"><MessageSquare size={18} /> WhatsApp Assistant (Mock)</h3>
            <div className="bg-white p-4 rounded-lg border border-slate-100 h-40 mb-4 overflow-y-auto">
                <p className="text-slate-600 text-sm">Pilloo: Need help with your invoice for Acme Corp?</p>
            </div>
            <div className="flex gap-2">
                <input type="text" placeholder="Type message..." className="flex-1 p-2 rounded-lg border border-slate-200" />
                <button className="bg-indigo-600 text-white p-2 rounded-lg"><Send size={18} /></button>
            </div>
        </div>
      </div>
    </div>
  );
};
