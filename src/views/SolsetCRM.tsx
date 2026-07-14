import React, { useState } from 'react';
import { Users, Plus, Mail, Building } from 'lucide-react';
import { Contact } from '../types';

const SolsetCRM: React.FC = () => {
  const [contacts] = useState<Contact[]>([
        { id: '1', name: 'John Doe', email: 'john@example.com', company: 'Acme Corp', status: 'lead' },
        { id: '2', name: 'Jane Smith', email: 'jane@example.com', company: 'Globex', status: 'customer' },
    ]);

  return (
    <div className="p-8 space-y-8 bg-slate-50 min-h-screen">
      <header className="flex items-center justify-between">
        <div className="flex items-center gap-4">
            <Users className="text-blue-600" size={40} />
            <div>
            <h1 className="text-4xl font-black text-slate-900 tracking-tighter">Solset CRM</h1>
            <p className="text-slate-500 font-medium">Manage your relationships and pipeline.</p>
            </div>
        </div>
        <button className="px-6 py-3 bg-blue-600 text-white rounded-xl font-bold flex items-center gap-2 hover:bg-blue-700">
            <Plus size={20} />
            Add Contact
        </button>
      </header>
      
      <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
        <table className="w-full text-left">
            <thead>
                <tr className="border-b border-slate-100 text-slate-400 font-medium">
                    <th className="pb-4">Name</th>
                    <th className="pb-4">Email</th>
                    <th className="pb-4">Company</th>
                    <th className="pb-4">Status</th>
                </tr>
            </thead>
            <tbody>
                {contacts.map(c => (
                    <tr key={c.id} className="border-b border-slate-50 last:border-0 hover:bg-slate-50">
                        <td className="py-4 font-bold text-slate-900 flex items-center gap-2"><Users size={16} className="text-slate-400" />{c.name}</td>
                        <td className="py-4 text-slate-600 flex items-center gap-2"><Mail size={16} className="text-slate-400" />{c.email}</td>
                        <td className="py-4 text-slate-600 flex items-center gap-2"><Building size={16} className="text-slate-400" />{c.company}</td>
                        <td className="py-4">
                            <span className={`px-3 py-1 rounded-full text-xs font-bold ${c.status === 'customer' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                                {c.status.toUpperCase()}
                            </span>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
      </div>
    </div>
  );
};

export default SolsetCRM;
