import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, Wand2, RefreshCw } from 'lucide-react';

const VidrushLab: React.FC = () => {
    const [prompt, setPrompt] = useState('');
    const [isGenerating, setIsGenerating] = useState(false);
    const [videoUrl, setVideoUrl] = useState<string | null>(null);

    const handleGenerate = async () => {
        if (!prompt) return;
        setIsGenerating(true);
        setVideoUrl(null);

        try {
            // Simulated API call
            await new Promise(resolve => setTimeout(resolve, 2000));
            setVideoUrl("https://assets.mixkit.co/videos/preview/mixkit-abstract-laser-lights-background-32115-large.mp4");
        } catch (error) {
            console.error('Generation failed:', error);
        } finally {
            setIsGenerating(false);
        }
    };

    return (
        <div className="space-y-12 animate-in fade-in duration-700 max-w-5xl mx-auto pb-20">
            <div className="space-y-4 pt-4">
                <h1 className="text-5xl font-black text-slate-900 tracking-tighter uppercase">Vidrush AI</h1>
                <p className="text-lg text-slate-500 font-medium max-w-2xl">
                    Generate cinematic AI videos from simple text descriptions.
                </p>
            </div>

            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xl space-y-6">
                <div className="relative group">
                    <Sparkles className="absolute left-6 top-1/2 -translate-y-1/2 text-indigo-500" size={20} />
                    <input 
                        type="text"
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                        placeholder="Describe your video..."
                        className="w-full bg-slate-50 border border-slate-200 focus:border-indigo-500 rounded-2xl pl-16 pr-6 py-5 text-lg font-bold placeholder:text-slate-400 focus:outline-none focus:ring-4 focus:ring-indigo-500/10 transition-all"
                    />
                    <button 
                        onClick={handleGenerate}
                        disabled={isGenerating || !prompt}
                        className="absolute right-4 top-2 bottom-2 px-8 bg-indigo-600 text-white rounded-xl font-black uppercase text-xs hover:bg-indigo-700 transition-all disabled:opacity-50"
                    >
                        {isGenerating ? <RefreshCw className="animate-spin" size={16} /> : <Wand2 size={16} />}
                    </button>
                </div>

                {videoUrl && (
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="rounded-3xl overflow-hidden shadow-2xl bg-slate-900 aspect-video flex items-center justify-center"
                    >
                        <video src={videoUrl} controls className="w-full h-full object-cover" />
                    </motion.div>
                )}
            </div>
        </div>
    );
};

export default VidrushLab;
