import React from 'react';
import { Palette, Layers, PenTool, Image as ImageIcon } from 'lucide-react';

const AffinityStudioHub: React.FC = () => {
  const tools = [
    { title: 'Vector Design', icon: <PenTool size={24} />, color: 'text-purple-600' },
    { title: 'Photo Editing', icon: <ImageIcon size={24} />, color: 'text-blue-600' },
    { title: 'Layout Publishing', icon: <Layers size={24} />, color: 'text-emerald-600' },
  ];

  return (
    <div className="p-8 space-y-8 bg-slate-50 min-h-screen">
      <header className="flex items-center gap-4">
        <Palette className="text-purple-600" size={40} />
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tighter">Affinity Studio Hub</h1>
          <p className="text-slate-500 font-medium">Creative design and asset management workspace.</p>
        </div>
      </header>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {tools.map((tool, idx) => (
          <div key={idx} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm transition-all space-y-4">
            <div className={`p-4 rounded-2xl bg-slate-100 w-fit ${tool.color}`}>
              {tool.icon}
            </div>
            <h3 className="text-xl font-bold text-slate-900">{tool.title}</h3>
          </div>
        ))}
      </div>
    </div>
  );
};
export default AffinityStudioHub;
