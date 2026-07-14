import React, { useState } from 'react';
import { Play, FunctionSquare, Settings, Zap, Code } from 'lucide-react';

const ManimLab: React.FC = () => {
    const [concept, setConcept] = useState('Euler\'s Formula');
    const [duration, setDuration] = useState('5s');
    const [loading, setLoading] = useState(false);

    const handleRender = () => {
        setLoading(true);
        setTimeout(() => setLoading(false), 3000);
    };

    return (
        <div className="p-8 space-y-8 bg-slate-950 min-h-screen text-slate-100">
            <header className="space-y-2">
                <h1 className="text-3xl font-black text-white tracking-tighter">Manim Animation Lab</h1>
                <p className="text-slate-400 font-medium">Programmatic mathematical visualizations.</p>
            </header>

            <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 bg-slate-900 p-6 rounded-2xl border border-white/10 space-y-4">
                    <h3 className="text-lg font-bold flex items-center gap-2"><Code size={18} className="text-emerald-400"/> Animation Script</h3>
                    <div className="bg-slate-950 p-4 rounded-xl border border-slate-700 font-mono text-xs text-emerald-300 h-40 overflow-y-auto">
                        {`class ExampleAnimation(Scene):
    def construct(self):
        circle = Circle()
        square = Square()
        self.play(Create(circle))
        self.play(ReplacementTransform(circle, square))
        self.wait()`}
                    </div>
                    <div className="flex gap-4">
                        <select value={concept} onChange={(e) => setConcept(e.target.value)} className="bg-slate-800 text-white p-3 rounded-xl border border-slate-700 outline-none flex-grow">
                            <option>Euler's Formula</option>
                            <option>Fourier Series</option>
                            <option>Linear Transformation</option>
                            <option>Fractal Tree</option>
                        </select>
                        <button onClick={handleRender} disabled={loading} className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-6 py-3 rounded-xl transition flex items-center gap-2">
                            {loading ? <Zap className="animate-spin" /> : <Play />}
                            {loading ? 'Rendering...' : 'Render Animation'}
                        </button>
                    </div>
                </div>

                <div className="bg-slate-900 p-6 rounded-2xl border border-white/10 space-y-4">
                    <h3 className="text-lg font-bold flex items-center gap-2"><Settings size={18} className="text-blue-400"/> Settings</h3>
                    <div className="space-y-4">
                        <div>
                            <label className="text-xs text-slate-400 font-bold uppercase tracking-wider">Duration</label>
                            <input type="range" min="1" max="60" value={parseInt(duration)} onChange={(e) => setDuration(`${e.target.value}s`)} className="w-full h-2 bg-slate-700 rounded-full appearance-none cursor-pointer accent-emerald-500" />
                            <span className="text-sm font-bold text-white">{duration}</span>
                        </div>
                        <div className="bg-slate-800 p-4 rounded-xl border border-slate-700">
                            <h4 className="text-sm font-bold text-white flex items-center gap-2"><FunctionSquare size={16} /> Library Features</h4>
                            <ul className="text-xs text-slate-400 mt-2 space-y-1 list-disc list-inside">
                                <li>Python-based scripting</li>
                                <li>LaTeX formula support</li>
                                <li>High-quality rendering</li>
                                <li>Precise timing control</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default ManimLab;
