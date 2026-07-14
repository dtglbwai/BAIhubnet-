import React, { useState } from 'react';
import { Map as LucideMap, Layers, Search, Bot } from 'lucide-react';

const GeoAxisLab: React.FC = () => {
    const [region, setRegion] = useState('');
    const [isAnalyzing, setIsAnalyzing] = useState(false);

    const handleAnalyze = () => {
        setIsAnalyzing(true);
        setTimeout(() => setIsAnalyzing(false), 2000);
    };

    return (
        <div className="bg-slate-900 rounded-3xl p-8 border border-white/10 shadow-2xl space-y-8">
            <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-emerald-500/20 rounded-2xl flex items-center justify-center text-emerald-400">
                    <LucideMap size={32} />
                </div>
                <div>
                    <h2 className="text-3xl font-black text-white uppercase tracking-tighter">GeoAxis.AI</h2>
                    <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">Geospatial Intelligence & Mapping</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 bg-slate-800 p-6 rounded-2xl border border-white/5 space-y-6">
                    <div className="flex items-center gap-4">
                        <input 
                            value={region}
                            onChange={(e) => setRegion(e.target.value)}
                            placeholder="Enter coordinates or region name..."
                            className="flex-1 bg-slate-950 text-white p-4 rounded-xl border border-slate-700 outline-none"
                        />
                        <button onClick={handleAnalyze} disabled={isAnalyzing} className="bg-emerald-600 hover:bg-emerald-500 text-white px-6 py-4 rounded-xl font-bold flex items-center gap-2">
                            <Search size={20}/>
                            {isAnalyzing ? 'Analyzing...' : 'Scan Region'}
                        </button>
                    </div>
                    
                    <div className="aspect-video bg-slate-950 rounded-2xl border border-slate-700 flex items-center justify-center text-slate-500">
                        <LucideMap size={64} className="opacity-20" />
                        <span className="ml-4">Interactive Map View Placeholder</span>
                    </div>
                </div>

                <div className="space-y-6">
                    <div className="bg-slate-800 p-6 rounded-2xl border border-white/5 space-y-4">
                        <h3 className="text-lg font-bold text-white flex items-center gap-2"><Layers size={18} className="text-emerald-400"/> AI Layers</h3>
                        <div className="space-y-2">
                            {['Topography', 'Infrastructure', 'Climate Data', 'Population Density'].map(layer => (
                                <div key={layer} className="p-3 bg-slate-900 rounded-xl text-sm text-slate-300 border border-white/5">
                                    {layer}
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="bg-slate-800 p-6 rounded-2xl border border-white/5 space-y-4">
                        <h3 className="text-lg font-bold text-white flex items-center gap-2"><Bot size={18} className="text-emerald-400"/> Analysis Insights</h3>
                        <p className="text-sm text-slate-400">Select a region to trigger geospatial analysis.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default GeoAxisLab;
