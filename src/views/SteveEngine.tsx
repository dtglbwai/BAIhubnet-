import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
    Video, Play, 
    Monitor, Smartphone, Square, 
    RefreshCcw, Film,
    UserCircle, Zap
} from 'lucide-react';

const SteveEngine: React.FC = () => {
    const [prompt, setPrompt] = useState('');
    const [isGenerating, setIsGenerating] = useState(false);
    const [format, setFormat] = useState<'animation' | 'live'>('animation');
    const [ratio, setRatio] = useState<'16:9' | '9:16' | '1:1'>('16:9');
    const [voiceover, setVoiceover] = useState('Matthew (US)');

    const generateVideo = () => {
        setIsGenerating(true);
        setTimeout(() => setIsGenerating(false), 3000);
    };

    return (
        <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-1000">
            {/* Header */}
            <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
                <div className="space-y-1">
                    <h2 className="text-4xl font-black text-slate-900 uppercase tracking-tighter flex items-center">
                        <Video className="mr-4 text-orange-600" size={36} />
                        Steve Vision
                    </h2>
                    <p className="text-slate-400 font-bold uppercase tracking-[0.2em] text-[10px]">Instant AI Video & Animation Factory</p>
                </div>
                <div className="flex items-center space-x-2 bg-orange-50 px-4 py-2 rounded-full border border-orange-100">
                    <span className="w-2 h-2 bg-orange-500 rounded-full animate-pulse" />
                    <span className="text-[10px] font-black uppercase tracking-widest text-orange-600">Motion_Core: Active</span>
                </div>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Configuration Sidebar */}
                <div className="lg:col-span-4 space-y-6">
                    <div className="bg-white rounded-[3rem] border border-slate-100 p-8 shadow-sm space-y-8">
                        {/* Prompt Area */}
                        <div className="space-y-4">
                            <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] px-2">Production Script</h3>
                            <textarea 
                                value={prompt}
                                onChange={(e) => setPrompt(e.target.value)}
                                placeholder="Explain why quantum computing is the future of data processing..."
                                className="w-full h-40 bg-slate-50 border border-slate-100 rounded-2xl p-6 text-sm font-bold focus:outline-none focus:border-orange-500 transition-all resize-none shadow-inner"
                            />
                        </div>

                        {/* Format Selection */}
                        <div className="space-y-4">
                            <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] px-2">Visual Format</h3>
                            <div className="flex gap-2">
                                {(['animation', 'live'] as const).map(f => (
                                    <button
                                        key={f}
                                        onClick={() => setFormat(f)}
                                        className={`flex-1 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                                            format === f 
                                            ? 'bg-slate-900 text-white shadow-xl' 
                                            : 'bg-slate-50 text-slate-400 hover:bg-slate-100'
                                        }`}
                                    >
                                        {f}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Aspect Ratio */}
                        <div className="space-y-4">
                            <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] px-2">Aspect Ratio</h3>
                            <div className="flex justify-between gap-2">
                                {[
                                    { id: '16:9', icon: <Monitor size={14} />, label: 'Wide' },
                                    { id: '9:16', icon: <Smartphone size={14} />, label: 'Vertical' },
                                    { id: '1:1', icon: <Square size={14} />, label: 'Square' }
                                ].map(r => (
                                    <button
                                        key={r.id}
                                        onClick={() => setRatio(r.id as '16:9' | '9:16' | '1:1')}
                                        className={`flex-1 flex flex-col items-center py-3 rounded-xl space-y-1 transition-all ${
                                            ratio === r.id 
                                            ? 'bg-orange-600 text-white shadow-lg shadow-orange-100' 
                                            : 'bg-slate-50 text-slate-400 hover:bg-slate-100'
                                        }`}
                                    >
                                        {r.icon}
                                        <span className="text-[8px] font-black uppercase">{r.label}</span>
                                    </button>
                                ))}
                            </div>
                        </div>

                         {/* Voice Selection */}
                         <div className="space-y-4">
                            <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] px-2">Narrator Profile</h3>
                            <select 
                                value={voiceover}
                                onChange={(e) => setVoiceover(e.target.value)}
                                className="w-full bg-slate-50 border border-slate-100 rounded-xl p-3 text-[10px] font-black uppercase tracking-widest focus:outline-none focus:border-orange-500"
                            >
                                <option>Matthew (US) - Deep</option>
                                <option>Aria (UK) - Energetic</option>
                                <option>Joanna (US) - Professional</option>
                                <option>Brian (AU) - Friendly</option>
                            </select>
                        </div>

                        <button 
                            onClick={generateVideo}
                            disabled={isGenerating || !prompt}
                            className="w-full py-6 bg-slate-900 text-white rounded-[2rem] font-black uppercase tracking-widest text-xs flex items-center justify-center space-x-3 hover:bg-slate-800 disabled:opacity-50 transition-all shadow-2xl"
                        >
                            {isGenerating ? <RefreshCcw size={18} className="animate-spin" /> : <Play size={18} className="fill-orange-400 text-orange-400" />}
                            <span>{isGenerating ? 'Rendering Engine...' : 'Initialize Production'}</span>
                        </button>
                    </div>
                </div>

                {/* Work Area / Preview */}
                <div className="lg:col-span-8 space-y-8">
                    <div className="bg-white rounded-[4.5rem] border border-slate-100 shadow-sm p-12 lg:p-16 min-h-[600px] flex flex-col items-center justify-center overflow-hidden relative">
                         {!isGenerating ? (
                            <div className="flex flex-col items-center space-y-8 relative z-10">
                                <div className="w-32 h-32 bg-orange-50 text-orange-600 rounded-[3rem] flex items-center justify-center animate-pulse">
                                    <Film size={64} />
                                </div>
                                <div className="text-center space-y-4">
                                     <h3 className="text-4xl font-black text-slate-900 uppercase tracking-tighter">Production Ready</h3>
                                     <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px] max-w-sm mx-auto">
                                        Your sequence will manifest here using the selected temporal motion nodes.
                                     </p>
                                </div>
                            </div>
                         ) : (
                             <div className="space-y-12 w-full max-w-xl text-center">
                                 <div className="relative">
                                    <div className="w-full h-80 bg-slate-50 rounded-[3rem] flex flex-col items-center justify-center overflow-hidden border border-slate-100 shadow-inner">
                                        <div className="flex space-x-2">
                                            {[1, 2, 3].map(i => (
                                                <motion.div 
                                                    key={i}
                                                    animate={{ height: [20, 60, 20], opacity: [0.3, 1, 0.3] }}
                                                    transition={{ repeat: Infinity, duration: 1, delay: i * 0.2 }}
                                                    className="w-2 bg-orange-500 rounded-full"
                                                />
                                            ))}
                                        </div>
                                    </div>
                                    <div className="absolute top-6 left-6 flex items-center space-x-2">
                                        <div className="w-2 h-2 bg-red-500 rounded-full animate-blink" />
                                        <span className="text-[10px] font-black uppercase text-red-500 tracking-widest">Rendering</span>
                                    </div>
                                 </div>
                                 <div className="space-y-4">
                                     <p className="text-xs font-black uppercase tracking-[0.3em] text-slate-400 italic">Synthesizing Temporal Frames...</p>
                                     <div className="h-1 bg-slate-100 rounded-full overflow-hidden">
                                         <motion.div 
                                            initial={{ width: 0 }}
                                            animate={{ width: '100%' }}
                                            transition={{ duration: 3 }}
                                            className="h-full bg-slate-900" 
                                         />
                                     </div>
                                 </div>
                             </div>
                         )}

                         {/* Background Accent */}
                         <div className="absolute top-0 right-0 p-12 opacity-[0.02]">
                             <UserCircle size={400} />
                         </div>
                    </div>

                    {/* Feature Highlight */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {[
                            { title: 'Live Assets', desc: '100M+ Stock Media' },
                            { title: 'Voice AI', desc: 'Natural Text-to-Speech' },
                            { title: 'Auto-Sync', desc: 'Sync Audio to Motion' }
                        ].map((f, i) => (
                            <div key={i} className="bg-white border border-slate-100 rounded-3xl p-8 shadow-sm flex items-start space-x-4">
                                <div className="w-10 h-10 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400">
                                    <Zap size={20} />
                                </div>
                                <div>
                                    <h4 className="text-[10px] font-black text-slate-900 uppercase tracking-widest">{f.title}</h4>
                                    <p className="text-slate-400 text-[10px] font-bold uppercase tracking-wider mt-1">{f.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SteveEngine;
