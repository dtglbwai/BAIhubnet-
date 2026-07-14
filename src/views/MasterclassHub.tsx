import React from 'react';
import { BookOpen } from 'lucide-react';

const MasterclassHub: React.FC = () => {
  return (
    <div className="p-8 space-y-8 bg-slate-50 min-h-screen">
      <header className="flex items-center gap-4">
        <BookOpen className="text-indigo-600" size={40} />
        <h1 className="text-4xl font-black text-slate-900 tracking-tighter">Masterclass Hub</h1>
      </header>
      <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
        <p className="text-slate-600">Masterclass content integration enabled.</p>
      </div>
    </div>
  );
};
export default MasterclassHub;
