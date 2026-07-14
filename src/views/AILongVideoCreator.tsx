import React from 'react';
import { Play, Mic, Film, Music, CheckCircle } from 'lucide-react';

const AILongVideoCreator: React.FC = () => {
    return (
        <div className="p-10 bg-slate-50 min-h-screen space-y-8">
            <header className="text-center">
                <h1 className="text-4xl font-black uppercase tracking-tighter">AI Long Video Creator</h1>
                <p className="text-slate-600">Create Long AI Videos Without Learning Complex Editing</p>
            </header>

            <div className="grid md:grid-cols-2 gap-8">
                <div className="p-6 bg-white rounded-3xl shadow-sm border border-slate-100">
                    <h2 className="text-xl font-bold mb-4">How It Works</h2>
                    <div className="space-y-4">
                        <div className="p-4 bg-slate-50 rounded-xl">
                            <h3 className="font-bold flex items-center gap-2"><Play size={18}/> 1. Input</h3>
                            <p className="text-sm text-slate-600">Enter prompt or paste existing script.</p>
                        </div>
                        <div className="p-4 bg-slate-50 rounded-xl">
                            <h3 className="font-bold flex items-center gap-2"><Film size={18}/> 2. Customize</h3>
                            <p className="text-sm text-slate-600">Choose format, voice, and engine.</p>
                        </div>
                        <div className="p-4 bg-slate-50 rounded-xl">
                            <h3 className="font-bold flex items-center gap-2"><CheckCircle size={18}/> 3. Generate</h3>
                            <p className="text-sm text-slate-600">Automatic scenes, narration, music, and subtitles.</p>
                        </div>
                    </div>
                </div>

                <div className="p-6 bg-white rounded-3xl shadow-sm border border-slate-100">
                    <h2 className="text-xl font-bold mb-4">Key Features</h2>
                    <ul className="grid grid-cols-2 gap-4">
                        <li className="p-4 bg-indigo-50 text-indigo-900 rounded-xl font-bold flex items-center gap-2 text-sm"><Mic size={16}/> AI Voices</li>
                        <li className="p-4 bg-indigo-50 text-indigo-900 rounded-xl font-bold flex items-center gap-2 text-sm"><Music size={16}/> Royalty-free Music</li>
                        <li className="p-4 bg-indigo-50 text-indigo-900 rounded-xl font-bold flex items-center gap-2 text-sm">Automatic Subtitles</li>
                        <li className="p-4 bg-indigo-50 text-indigo-900 rounded-xl font-bold flex items-center gap-2 text-sm">HD Export</li>
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default AILongVideoCreator;
