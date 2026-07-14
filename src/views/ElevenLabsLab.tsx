import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
    Mic2, 
    Play, 
    Pause, 
    Volume2, 
    Activity, 
    Sparkles, 
    Wand2, 
    History,
    RefreshCcw,
    Download,
    Share2,
    CheckCircle2,
    AlertCircle
} from 'lucide-react';

interface Voice {
    voice_id: string;
    name: string;
    preview_url?: string;
    labels?: Record<string, string>;
}

const VOICE_ANALYSIS_STATS = [
    { label: 'Stability', value: 75 },
    { label: 'Clarity', value: 92 },
    { label: 'Emotive Range', value: 64 },
];

const PRE_CALCULATED_BARS = Array.from({ length: 24 }).map((_, i) => [
    10, 
    20 + (i % 7) * 5 + Math.sin(i) * 10, 
    10
]);

const ElevenLabsLab: React.FC = () => {
    const [text, setText] = useState('');
    const [voices, setVoices] = useState<Voice[]>([]);
    const [selectedVoice, setSelectedVoice] = useState<string>('');
    const [isGenerating, setIsGenerating] = useState(false);
    const [audioUrl, setAudioUrl] = useState<string | null>(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [history, setHistory] = useState<{id: string, text: string, date: string}[]>([]);

    const audioRef = React.useRef<HTMLAudioElement | null>(null);

    useEffect(() => {
        let isMounted = true;
        const loadVoices = async () => {
            try {
                const res = await fetch('/api/elevenlabs/voices');
                if (!res.ok) throw new Error('Failed to fetch voices');
                const data = await res.json();
                if (isMounted) {
                    setVoices(data.voices || []);
                    if (data.voices?.length > 0) {
                        setSelectedVoice(data.voices[0].voice_id);
                    }
                }
            } catch (err) {
                console.error(err);
                if (isMounted) {
                    setError('ElevenLabs synchronization failed. Verify API configuration.');
                }
            }
        };
        loadVoices();
        return () => { isMounted = false; };
    }, []);

    const handleGenerate = async () => {
        if (!text.trim()) return;
        setIsGenerating(true);
        setError(null);
        setAudioUrl(null);

        try {
            const res = await fetch('/api/elevenlabs/tts', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ text, voiceId: selectedVoice })
            });

            if (!res.ok) throw new Error('TTS Generation failed');

            const blob = await res.blob();
            const url = URL.createObjectURL(blob);
            setAudioUrl(url);
            
            // Add to history
            setHistory(prev => [{
                id: Math.random().toString(36).substr(2, 9),
                text: text.length > 30 ? text.substring(0, 30) + '...' : text,
                date: new Date().toLocaleTimeString()
            }, ...prev]);

        } catch (err) {
            console.error(err);
            setError('Speech synthesis failed. Check network or API limits.');
        } finally {
            setIsGenerating(false);
        }
    };

    const togglePlay = () => {
        if (!audioRef.current) return;
        if (isPlaying) {
            audioRef.current.pause();
        } else {
            audioRef.current.play();
        }
        setIsPlaying(!isPlaying);
    };

    return (
        <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* Header */}
            <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div className="flex items-center space-x-4">
                    <div className="w-14 h-14 bg-rose-600 rounded-[1.5rem] flex items-center justify-center text-white shadow-2xl shadow-rose-200">
                        <Mic2 size={30} />
                    </div>
                    <div>
                        <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tighter flex items-center">
                            Soundography
                            <div className="ml-3 px-2 py-0.5 bg-rose-100 text-rose-600 text-[8px] font-black rounded-full uppercase tracking-widest">
                                ElevenLabs Engine
                            </div>
                        </h2>
                        <p className="text-slate-400 font-bold uppercase tracking-[0.2em] text-[10px] mt-1">
                            Neural Voice Synthesis & Linguistic Fluidity
                        </p>
                    </div>
                </div>

                <div className="flex items-center space-x-4">
                    <div className="flex flex-col items-end">
                        <span className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Neural Load</span>
                        <div className="flex items-center space-x-1 mt-1">
                            {[1, 2, 3, 4, 5].map(i => (
                                <div key={i} className={`w-1.5 h-3 rounded-full ${i <= 2 ? 'bg-rose-500' : 'bg-slate-200'}`} />
                            ))}
                        </div>
                    </div>
                </div>
            </header>

            {error && (
                <motion.div 
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 bg-rose-50 border border-rose-100 rounded-2xl flex items-center space-x-3 text-rose-600"
                >
                    <AlertCircle size={18} />
                    <span className="text-xs font-bold uppercase tracking-tight">{error}</span>
                </motion.div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                {/* Main Console */}
                <div className="lg:col-span-8 space-y-8">
                    <div className="bg-white rounded-[3rem] border border-slate-100 shadow-sm p-10 space-y-8 relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-8 text-slate-50 pointer-events-none">
                            <Volume2 size={200} strokeWidth={0.5} />
                        </div>

                        <div className="relative z-10 space-y-6">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center space-x-3">
                                    <div className="w-8 h-8 bg-slate-900 rounded-xl flex items-center justify-center text-white">
                                        <Wand2 size={16} />
                                    </div>
                                    <h3 className="text-lg font-black text-slate-900 uppercase tracking-tight">Synthesis Input</h3>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Model:</span>
                                    <span className="px-2 py-0.5 bg-slate-100 rounded-md text-[8px] font-black uppercase text-slate-600">Multilingual v2</span>
                                </div>
                            </div>

                            <textarea 
                                value={text}
                                onChange={(e) => setText(e.target.value)}
                                placeholder="Enter text to synthesize into neural speech..."
                                className="w-full h-48 bg-slate-50 border border-slate-100 rounded-[2.5rem] p-8 text-lg font-medium text-slate-900 placeholder:text-slate-200 focus:outline-none focus:ring-4 focus:ring-rose-500/10 focus:border-rose-500/50 transition-all resize-none shadow-inner"
                            />

                            <div className="flex flex-col md:flex-row gap-4">
                                <div className="flex-1">
                                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-3 ml-2">Select Neural Profile</p>
                                    <select 
                                        value={selectedVoice}
                                        onChange={(e) => setSelectedVoice(e.target.value)}
                                        className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 text-sm font-bold text-slate-900 focus:outline-none focus:border-rose-500/50 transition-all appearance-none cursor-pointer"
                                    >
                                        {voices.map(voice => (
                                            <option key={voice.voice_id} value={voice.voice_id}>
                                                {voice.name} {voice.labels?.accent ? `(${voice.labels.accent})` : ''}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                                <button 
                                    onClick={handleGenerate}
                                    disabled={isGenerating || !text.trim()}
                                    className="px-12 py-5 bg-slate-900 text-white rounded-[2rem] font-black uppercase tracking-widest text-[10px] flex items-center justify-center space-x-3 hover:bg-rose-600 hover:scale-105 transition-all shadow-xl disabled:opacity-50 group"
                                >
                                    {isGenerating ? (
                                        <RefreshCcw className="animate-spin" size={16} />
                                    ) : (
                                        <Sparkles size={16} className="text-rose-400 group-hover:text-white" />
                                    )}
                                    <span>{isGenerating ? 'Synthesizing...' : 'Generate Neural Audio'}</span>
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Output Player */}
                    <AnimatePresence>
                        {audioUrl && (
                            <motion.div 
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                className="bg-slate-950 rounded-[3rem] p-10 text-white shadow-2xl relative overflow-hidden"
                            >
                                <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
                                    <div className="flex items-center space-x-6">
                                        <button 
                                            onClick={togglePlay}
                                            className="w-20 h-20 bg-white text-slate-950 rounded-full flex items-center justify-center hover:scale-110 active:scale-95 transition-all shadow-2xl shadow-white/20"
                                        >
                                            {isPlaying ? <Pause size={32} /> : <Play size={32} className="ml-1" />}
                                        </button>
                                        <div>
                                            <p className="text-[10px] font-black text-rose-500 uppercase tracking-[0.3em] mb-1">Generated Output</p>
                                            <h4 className="text-xl font-black uppercase tracking-tight">Audio_Manifest_01.mp3</h4>
                                        </div>
                                    </div>

                                    <div className="flex items-center space-x-4">
                                        <div className="flex space-x-1">
                                            {PRE_CALCULATED_BARS.map((heights, i) => (
                                                <motion.div 
                                                    key={i}
                                                    animate={{ 
                                                        height: isPlaying ? heights : 10
                                                    }}
                                                    transition={{ repeat: Infinity, duration: 0.5, delay: i * 0.05 }}
                                                    className="w-1 bg-white/20 rounded-full"
                                                />
                                            ))}
                                        </div>
                                    </div>

                                    <div className="flex items-center space-x-3">
                                        <a 
                                            href={audioUrl} 
                                            download="synthesis.mp3"
                                            className="p-4 bg-white/5 hover:bg-white/10 rounded-2xl transition-all"
                                        >
                                            <Download size={20} />
                                        </a>
                                        <button className="p-4 bg-white/5 hover:bg-white/10 rounded-2xl transition-all">
                                            <Share2 size={20} />
                                        </button>
                                    </div>
                                </div>
                                <audio 
                                    ref={audioRef} 
                                    src={audioUrl} 
                                    onEnded={() => setIsPlaying(false)}
                                    className="hidden" 
                                />
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* Sidebar */}
                <div className="lg:col-span-4 space-y-8">
                    {/* Voice Characteristics */}
                    <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm p-8 space-y-6">
                        <div className="flex items-center justify-between">
                            <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400">Voice Analytics</h4>
                            <Activity size={14} className="text-rose-500" />
                        </div>
                        <div className="space-y-4">
                            {VOICE_ANALYSIS_STATS.map(s => (
                                <div key={s.label} className="space-y-2">
                                    <div className="flex justify-between text-[8px] font-black text-slate-500 uppercase">
                                        <span>{s.label}</span>
                                        <span>{s.value}%</span>
                                    </div>
                                    <div className="h-1 bg-slate-100 rounded-full overflow-hidden">
                                        <div className="h-full bg-rose-500" style={{ width: `${s.value}%` }} />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* History */}
                    <div className="bg-slate-50 rounded-[2.5rem] p-8 space-y-6">
                        <div className="flex items-center justify-between">
                            <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400">Synthesis History</h4>
                            <History size={14} className="text-slate-400" />
                        </div>
                        <div className="space-y-4">
                            {history.length === 0 ? (
                                <p className="text-[10px] font-bold text-slate-300 uppercase italic text-center py-4">No recent manifests</p>
                            ) : (
                                history.map(item => (
                                    <div key={item.id} className="p-4 bg-white rounded-2xl border border-slate-100 shadow-sm flex items-center justify-between group">
                                        <div className="space-y-1">
                                            <p className="text-[9px] font-black text-slate-900 uppercase tracking-tight">{item.text}</p>
                                            <p className="text-[8px] font-bold text-slate-400 uppercase tracking-widest">{item.date}</p>
                                        </div>
                                        <CheckCircle2 size={12} className="text-emerald-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ElevenLabsLab;
