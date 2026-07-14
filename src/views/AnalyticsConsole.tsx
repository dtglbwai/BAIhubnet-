import React, { useState } from 'react';
import { Upload, Brain } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const AnalyticsConsole: React.FC = () => {
    const [data, setData] = useState<Record<string, string>[]>([]);

    const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                try {
                    const text = e.target?.result as string;
                    // Simple CSV parser for demo
                    const lines = text.split('\n');
                    const headers = lines[0].split(',');
                    const jsonData = lines.slice(1).map(line => {
                        const values = line.split(',');
                        const obj: Record<string, string> = {};
                        headers.forEach((h, i) => {
                            obj[h.trim()] = values[i]?.trim();
                        });
                        return obj;
                    });
                    setData(jsonData);
                } catch (error) {
                    console.error('Error parsing CSV', error);
                }
            };
            reader.readAsText(file);
        }
    };

    return (
        <div className="bg-slate-900 rounded-3xl p-8 border border-white/10 shadow-2xl space-y-8">
            <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-emerald-500/20 rounded-2xl flex items-center justify-center text-emerald-400">
                    <Brain size={32} />
                </div>
                <div>
                    <h2 className="text-3xl font-black text-white uppercase tracking-tighter">AI Analytics Console</h2>
                    <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">Data Science & Ingestion</p>
                </div>
            </div>

            <div className="bg-slate-800 p-6 rounded-2xl border border-white/5">
                <label className="flex items-center justify-center w-full h-32 px-4 transition bg-slate-900 border-2 border-slate-700 border-dashed rounded-md appearance-none cursor-pointer hover:border-emerald-500 focus:outline-none">
                    <span className="flex items-center space-x-2">
                        <Upload className="text-emerald-500" />
                        <span className="font-medium text-slate-400">Upload Dataset (CSV)</span>
                    </span>
                    <input type="file" onChange={handleFileUpload} className="hidden" />
                </label>
            </div>

            {data.length > 0 && (
                <div className="h-96 w-full bg-slate-800 p-6 rounded-2xl border border-white/5">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={data}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                            <XAxis dataKey={Object.keys(data[0])[0]} stroke="#94a3b8" />
                            <YAxis stroke="#94a3b8" />
                            <Tooltip contentStyle={{ backgroundColor: '#1e293b', borderColor: '#475569' }} />
                            <Bar dataKey={Object.keys(data[0])[1]} fill="#10b981" />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            )}
        </div>
    );
};

export default AnalyticsConsole;
