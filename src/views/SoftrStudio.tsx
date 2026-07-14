import React, { useState } from 'react';
import { Search, Plus, Filter } from 'lucide-react';

const SoftrStudio: React.FC = () => {
  const initialData = [
    { id: '1', name: 'User Access', status: 'Active', role: 'Admin' },
    { id: '2', name: 'Security Audit', status: 'Pending', role: 'Editor' },
    { id: '3', name: 'Performance Logs', status: 'Active', role: 'Viewer' },
  ];
  const [data] = useState(initialData);
  const [selectedItem, setSelectedItem] = useState(data[0]);

  return (
    <div className="p-8 space-y-8 bg-slate-50 min-h-screen">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tighter">Softr Studio</h1>
          <p className="text-slate-500 font-medium">Build apps from data.</p>
        </div>
        <button className="flex items-center gap-2 bg-indigo-600 text-white px-6 py-3 rounded-full font-bold hover:bg-indigo-700">
            <Plus size={18} />
            New App
        </button>
      </header>

      <div className="grid grid-cols-3 gap-8">
      <div className="col-span-2 bg-white p-8 rounded-3xl border border-slate-100 shadow-sm space-y-6">
        <div className="flex gap-4">
            <div className="flex-grow flex items-center bg-slate-50 rounded-full px-4 border border-slate-100">
                <Search size={18} className="text-slate-400" />
                <input className="bg-transparent p-3 w-full" placeholder="Search data..." />
            </div>
            <button className="flex items-center gap-2 border border-slate-200 px-6 py-3 rounded-full font-bold">
                <Filter size={18} />
                Filter
            </button>
        </div>
        
        <table className="w-full">
            <thead className="text-left text-slate-500 text-xs uppercase tracking-widest font-bold">
                <tr>
                    <th className="p-4">Name</th>
                    <th className="p-4">Status</th>
                    <th className="p-4">Role</th>
                </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
                {data.map(item => (
                    <tr key={item.id} className="hover:bg-slate-50 cursor-pointer" onClick={() => setSelectedItem(item)}>
                        <td className="p-4 font-bold">{item.name}</td>
                        <td className="p-4"><span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold">{item.status}</span></td>
                        <td className="p-4">{item.role}</td>
                    </tr>
                ))}
            </tbody>
        </table>
      </div>

      <div className="col-span-1 bg-white p-8 rounded-3xl border border-slate-100 shadow-sm space-y-4">
        <h2 className="text-2xl font-bold tracking-tighter">Details</h2>
        <p className="text-slate-500">Selected: <span className="font-bold text-slate-900">{selectedItem.name}</span></p>
        <p className="text-slate-500">Status: <span className="font-bold text-slate-900">{selectedItem.status}</span></p>
        <p className="text-slate-500">Role: <span className="font-bold text-slate-900">{selectedItem.role}</span></p>
      </div>
      </div>
    </div>
  );
};

export default SoftrStudio;
