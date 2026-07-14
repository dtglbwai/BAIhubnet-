import React from 'react';
import { Youtube } from 'lucide-react';

const YouTubeChannelViewer: React.FC = () => {
  return (
    <div className="p-8 space-y-8 bg-slate-50 min-h-screen">
      <header className="flex items-center gap-4">
        <Youtube className="text-red-600" size={40} />
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tighter">Jaisidehustles Channel</h1>
          <p className="text-slate-500 font-medium">Integrated content stream.</p>
        </div>
      </header>
      
      <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
        <p className="text-slate-600">YouTube channel content integration enabled.</p>
        {/* Real integration would go here */}
      </div>
    </div>
  );
};

export default YouTubeChannelViewer;
