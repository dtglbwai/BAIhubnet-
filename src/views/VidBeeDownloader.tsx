import React, { useState } from 'react';
import { Download, Link, Rss, Clock, CheckCircle, AlertCircle } from 'lucide-react';

const VidBeeDownloader: React.FC = () => {
    const [url, setUrl] = useState('');
    const [rss, setRss] = useState('');
    const [downloads, setDownloads] = useState<{ id: number; name: string; progress: number; status: 'downloading' | 'completed' | 'error' }[]>([]);

    const handleDownload = () => {
        if (!url) return;
        const newDownload = { id: Date.now(), name: 'Video_' + Date.now(), progress: 0, status: 'downloading' as const };
        setDownloads([...downloads, newDownload]);
        
        // Simulate download progress
        let progress = 0;
        const interval = setInterval(() => {
            progress += 10;
            setDownloads(prev => prev.map(d => d.id === newDownload.id ? { ...d, progress: progress > 100 ? 100 : progress, status: progress >= 100 ? 'completed' : 'downloading' } : d));
            if (progress >= 100) clearInterval(interval);
        }, 500);
    };

    return (
        <div className="p-8 space-y-8 bg-slate-900 min-h-screen text-white rounded-3xl">
            <header className="space-y-2">
                <h1 className="text-3xl font-black text-white tracking-tighter">VidBee Downloader</h1>
                <p className="text-slate-400 font-medium">Download videos from 1000+ websites.</p>
            </header>

            <section className="bg-slate-800 p-6 rounded-2xl border border-white/5 space-y-4">
                <h3 className="text-lg font-bold flex items-center gap-2"><Download size={18} className="text-purple-400"/> New Download</h3>
                <div className="flex gap-4">
                    <input 
                        value={url}
                        onChange={(e) => setUrl(e.target.value)}
                        placeholder="Paste video URL here..."
                        className="flex-grow bg-slate-950 text-white font-mono p-4 rounded-xl border border-slate-700 outline-none"
                    />
                    <button onClick={handleDownload} className="bg-purple-600 hover:bg-purple-500 text-white font-bold px-6 py-3 rounded-xl transition">
                        Download
                    </button>
                </div>
            </section>

            <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-slate-800 p-6 rounded-2xl border border-white/5 space-y-4">
                    <h3 className="text-lg font-bold flex items-center gap-2"><Rss size={18} className="text-orange-400"/> RSS Auto Download</h3>
                    <input 
                        value={rss}
                        onChange={(e) => setRss(e.target.value)}
                        placeholder="Paste RSS feed URL..."
                        className="w-full bg-slate-950 text-white font-mono p-4 rounded-xl border border-slate-700 outline-none"
                    />
                    <button className="w-full bg-orange-600 hover:bg-orange-500 text-white font-bold py-3 rounded-xl transition">
                        Subscribe
                    </button>
                </div>

                <div className="bg-slate-800 p-6 rounded-2xl border border-white/5 space-y-4">
                    <h3 className="text-lg font-bold flex items-center gap-2"><Clock size={18} className="text-blue-400"/> Download Manager</h3>
                    <div className="space-y-4">
                        {downloads.map(d => (
                            <div key={d.id} className="bg-slate-950 p-4 rounded-xl border border-slate-700 flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-bold">{d.name}</p>
                                    <p className="text-xs text-slate-400">{d.progress}%</p>
                                </div>
                                {d.status === 'downloading' && <div className="w-24 h-2 bg-slate-700 rounded-full"><div className="h-full bg-purple-500 rounded-full" style={{ width: `${d.progress}%` }}></div></div>}
                                {d.status === 'completed' && <CheckCircle size={20} className="text-emerald-400" />}
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default VidBeeDownloader;
