import React, { useState } from 'react';
import { Video, Scissors, Sparkles, Film, Wand2, Settings, Zap, PlayCircle } from 'lucide-react';

const VideoCreationHub: React.FC = () => {
    const [prompt, setPrompt] = useState('');
    const [loading, setLoading] = useState(false);
    const [duration, setDuration] = useState('10s');
    const [style, setStyle] = useState('Cinematic');

    const handleGenerate = () => {
        setLoading(true);
        setTimeout(() => setLoading(false), 3000); // Simulate longer API call
    };

    return (
        <div className="bg-slate-900 rounded-3xl p-8 border border-white/10 shadow-2xl space-y-8">
            <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-purple-500/20 rounded-2xl flex items-center justify-center text-purple-400">
                    <Video size={32} />
                </div>
                <div>
                    <h2 className="text-3xl font-black text-white uppercase tracking-tighter">Unlimited AI Video Creator</h2>
                    <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">High-Fidelity Generative Video Production</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 bg-slate-800 p-6 rounded-2xl border border-white/5 space-y-4">
                    <h3 className="text-lg font-bold text-white flex items-center gap-2"><Sparkles size={18} className="text-purple-400"/> Generative Prompt</h3>
                    <textarea 
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                        placeholder="Describe the cinematic scene, lighting, action, and style you want to generate..."
                        className="w-full h-40 bg-slate-950 text-white font-mono p-4 rounded-xl border border-slate-700 outline-none"
                    />
                    <div className="flex items-center gap-4">
                        <select value={duration} onChange={(e) => setDuration(e.target.value)} className="bg-slate-950 text-white p-3 rounded-xl border border-slate-700 outline-none">
                            <option>5s</option>
                            <option>10s</option>
                            <option>30s</option>
                            <option>60s</option>
                        </select>
                        <select value={style} onChange={(e) => setStyle(e.target.value)} className="bg-slate-950 text-white p-3 rounded-xl border border-slate-700 outline-none">
                            <option>Cinematic</option>
                            <option>Anime</option>
                            <option>Photorealistic</option>
                            <option>Abstract</option>
                        </select>
                        <button onClick={handleGenerate} disabled={loading} className="flex-grow bg-purple-600 hover:bg-purple-500 text-white font-bold py-3 rounded-xl transition flex items-center justify-center gap-2">
                            {loading ? <Zap className="animate-spin" /> : <PlayCircle />}
                            {loading ? 'Generating...' : 'Generate Unlimited Video'}
                        </button>
                    </div>
                </div>

                <div className="bg-slate-800 p-6 rounded-2xl border border-white/5 space-y-4">
                    <h3 className="text-lg font-bold text-white flex items-center gap-2"><Settings size={18} className="text-blue-400"/> Quick Tools</h3>
                    <div className="space-y-2">
                        {[
                            { name: 'Trim Footage', icon: Scissors },
                            { name: 'Apply Transitions', icon: Wand2 },
                            { name: 'Color Grade', icon: Sparkles },
                            { name: 'Auto-Caption', icon: Film }
                        ].map((tool) => (
                            <button key={tool.name} className="w-full flex items-center gap-3 p-4 rounded-xl bg-slate-700/50 hover:bg-slate-700 transition">
                                <tool.icon size={20} className="text-blue-400"/>
                                <span>{tool.name}</span>
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            <div className="bg-slate-800 p-8 rounded-2xl border border-white/5">
                <h3 className="text-xl font-bold text-white mb-6">Advanced Processing Suite</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {[
                        { title: 'Frame Interpolation', desc: 'Smooth high-FPS motion' },
                        { title: 'Voice Cloning', desc: 'Neural narration sync' },
                        { title: 'Music Sync', desc: 'Beat-accurate audio' },
                        { title: 'Background Removal', desc: 'Advanced AI masking' },
                        { title: 'Resolution Upscale', desc: '4K AI enhancement' },
                        { title: 'Style Transfer', desc: 'Apply artistic filters' },
                        { title: 'Lip Sync', desc: 'AI speech animation' },
                        { title: 'Scene Detection', desc: 'Automated storyboarding' }
                    ].map((feature, i) => (
                        <div key={i} className="bg-slate-900 p-4 rounded-xl border border-white/5">
                            <h4 className="text-sm font-bold text-white mb-1">{feature.title}</h4>
                            <p className="text-xs text-slate-400">{feature.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default VideoCreationHub;
