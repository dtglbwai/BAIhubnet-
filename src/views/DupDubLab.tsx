import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
    ExternalLink, Search, Filter, 
    Mic2, ArrowRight, 
    Video, Languages, PenTool,
    AudioLines, UserCircle, Wand2, Sparkles
} from 'lucide-react';

interface Feature {
    id: string;
    name: string;
    description: string;
    tags: string[];
    category: string;
    url: string;
    capabilities: string[];
}

const DupDubLab: React.FC = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');

    const categories = ['All', 'Voice', 'Video', 'Writing', 'Translation', 'Tools'];

    const features: Feature[] = [
        {
            id: '1',
            name: 'AI Voiceover',
            description: 'Convert text to ultra-realistic speech with over 500+ voices across 70+ languages.',
            tags: ['TTS', 'Audio', 'Multilingual'],
            category: 'Voice',
            capabilities: ['Emotion Control', 'Speed Adjustment', 'Multi-speaker Support'],
            url: 'https://www.dupdub.com/ai-voiceover'
        },
        {
            id: '2',
            name: 'Talking Photo',
            description: 'Bring static photos to life with AI-driven lip-sync and expressive facial animations.',
            tags: ['Avatar', 'Video', 'Animation'],
            category: 'Video',
            capabilities: ['Photo to Video', 'Lip-sync', 'Expression Mapping'],
            url: 'https://www.dupdub.com/talking-photo'
        },
        {
            id: '3',
            name: 'AI Video Translation',
            description: 'Automatically translate and dub videos into multiple languages while preserving the original voice characteristics.',
            tags: ['Dubbing', 'Localization', 'AI'],
            category: 'Translation',
            capabilities: ['Automatic Translation', 'Voice Matching', 'Subtitle Generation'],
            url: 'https://www.dupdub.com/video-translation'
        },
        {
            id: '4',
            name: 'AI Writing Assistant',
            description: 'Generate high-quality scripts, blog posts, and marketing copy tailored for voice and video content.',
            tags: ['GPT', 'Copywriting', 'Creative'],
            category: 'Writing',
            capabilities: ['Script Writing', 'Text Expansion', 'Style Transfer'],
            url: 'https://www.dupdub.com/ai-writing'
        },
        {
            id: '5',
            name: 'AI Voice Cloning',
            description: 'Create a perfect digital twin of any voice with just a few minutes of audio data.',
            tags: ['Cloning', 'Pro', 'Audio'],
            category: 'Voice',
            capabilities: ['High Fidelity', 'Emotion Preservation', 'Fast Training'],
            url: 'https://www.dupdub.com/voice-cloning'
        },
        {
            id: '6',
            name: 'AI Subtitle Generator',
            description: 'Transcribe audio and generate perfectly timed subtitles for your videos automatically.',
            tags: ['Tools', 'Accessibility', 'Video'],
            category: 'Tools',
            capabilities: ['SRT/VTT Export', 'Timecode Sync', 'Auto-Correction'],
            url: 'https://www.dupdub.com/subtitle-generator'
        },
        {
            id: '7',
            name: 'Personalized AI Avatar',
            description: 'Generate hyper-realistic digital avatars for training, marketing, and customer service.',
            tags: ['Virtual Human', 'Metaverse', 'Video'],
            category: 'Video',
            capabilities: ['Custom Appearance', 'Gestures', 'Interactive'],
            url: 'https://www.dupdub.com/ai-avatar'
        },
        {
            id: '8',
            name: 'Audio Transcription',
            description: 'Convert speech to text with high accuracy, supporting various accents and noisy environments.',
            tags: ['STT', 'Data', 'Efficiency'],
            category: 'Tools',
            capabilities: ['Punctuation', 'Speaker ID', 'Export Options'],
            url: 'https://www.dupdub.com/transcription'
        }
    ];

    const filteredFeatures = features.filter(feat => {
        const matchesCategory = selectedCategory === 'All' || feat.category === selectedCategory;
        const matchesSearch = feat.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                             feat.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                             feat.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
        return matchesCategory && matchesSearch;
    });

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-pink-600 rounded-2xl flex items-center justify-center text-white shadow-xl">
                        <Mic2 size={28} />
                    </div>
                    <div>
                        <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tighter flex items-center">
                            DupDub Creative Lab
                            <div className="ml-3 px-2 py-0.5 bg-pink-100 text-pink-600 text-[8px] font-black rounded-full uppercase tracking-widest">
                                Content Hub
                            </div>
                        </h2>
                        <p className="text-slate-400 font-bold uppercase tracking-[0.2em] text-[10px] mt-1">
                            Integrated AI Voice, Video, and Writing Tools
                        </p>
                    </div>
                </div>
                
                <div className="flex items-center space-x-3">
                    <div className="relative">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                        <input 
                            type="text"
                            placeholder="Search creative tools..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="bg-white border border-slate-100 rounded-full py-2 pl-12 pr-6 text-sm font-bold text-slate-900 focus:outline-none focus:ring-4 focus:ring-pink-50 transition-all w-64 shadow-sm"
                        />
                    </div>
                    <button className="p-2.5 bg-white border border-slate-100 rounded-xl text-slate-400 hover:text-slate-900 transition-all shadow-sm">
                        <Filter size={18} />
                    </button>
                </div>
            </header>

            <div className="flex items-center space-x-2 overflow-x-auto no-scrollbar pb-2">
                {categories.map(cat => (
                    <button
                        key={cat}
                        onClick={() => setSelectedCategory(cat)}
                        className={`px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap ${
                            selectedCategory === cat 
                            ? 'bg-pink-600 text-white shadow-lg' 
                            : 'bg-white text-slate-400 hover:bg-slate-50 border border-slate-100'
                        }`}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <AnimatePresence mode="popLayout">
                    {filteredFeatures.map((feat, idx) => (
                        <motion.div
                            layout
                            key={feat.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            transition={{ delay: idx * 0.05 }}
                            className="bg-white border border-slate-100 rounded-[2.5rem] p-8 hover:shadow-2xl hover:shadow-slate-200/50 transition-all group relative overflow-hidden"
                        >
                            <div className="flex justify-between items-start mb-6">
                                <div className="flex items-center space-x-3">
                                    <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-slate-900 border border-slate-100">
                                        {feat.category === 'Voice' ? <AudioLines size={20} /> : 
                                         feat.category === 'Video' ? <Video size={20} /> :
                                         feat.category === 'Writing' ? <PenTool size={20} /> :
                                         feat.category === 'Translation' ? <Languages size={20} /> :
                                         <Wand2 size={20} />}
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-black uppercase tracking-tighter text-slate-900 flex items-center">
                                            {feat.name}
                                            <ExternalLink size={12} className="ml-2 text-slate-300 opacity-0 group-hover:opacity-100 transition-opacity" />
                                        </h3>
                                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{feat.category}</p>
                                    </div>
                                </div>
                                <div className="flex items-center space-x-1.5">
                                    <Sparkles size={14} className="text-pink-500" />
                                    <span className="text-[10px] font-black text-pink-600 uppercase tracking-widest">AI Core</span>
                                </div>
                            </div>

                            <p className="text-sm font-medium text-slate-600 leading-relaxed mb-8">
                                {feat.description}
                            </p>

                            <div className="space-y-3 mb-8">
                                <h4 className="text-[8px] font-black uppercase tracking-widest text-slate-400">Capabilities</h4>
                                <div className="flex flex-wrap gap-2">
                                    {feat.capabilities.map(cap => (
                                        <span key={cap} className="px-3 py-1 bg-pink-50 text-pink-600 text-[8px] font-black uppercase tracking-widest rounded-lg">
                                            {cap}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <div className="flex flex-wrap gap-2 mb-8">
                                {feat.tags.map(tag => (
                                    <span key={tag} className="px-3 py-1 bg-slate-50 text-slate-500 text-[8px] font-black uppercase tracking-widest rounded-lg border border-slate-100">
                                        {tag}
                                    </span>
                                ))}
                            </div>

                            <div className="flex items-center justify-between pt-6 border-t border-slate-50">
                                <div className="flex items-center space-x-2">
                                    <div className="w-2 h-2 rounded-full bg-pink-500" />
                                    <span className="text-[9px] font-black uppercase tracking-widest text-slate-400">Creative Engine</span>
                                </div>
                                <a 
                                    href={feat.url} 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className="flex items-center space-x-2 text-[10px] font-black uppercase tracking-widest text-slate-900 hover:text-pink-600 transition-colors"
                                >
                                    <span>Launch Tool</span>
                                    <ArrowRight size={14} />
                                </a>
                            </div>

                            {/* Decorative Icon */}
                            <div className="absolute -bottom-8 -right-8 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity pointer-events-none">
                                {feat.category === 'Voice' ? <AudioLines size={120} /> : <Video size={120} />}
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>

            {filteredFeatures.length === 0 && (
                <div className="py-32 text-center">
                    <p className="text-slate-400 font-bold uppercase tracking-widest text-sm">No creative tools found in this search.</p>
                </div>
            )}

            {/* Bottom Insight Panel */}
            <div className="bg-slate-900 rounded-[3rem] p-12 text-white relative overflow-hidden">
                <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <div>
                        <Sparkles className="text-pink-500 mb-6" size={32} />
                        <h3 className="text-3xl font-black uppercase tracking-tighter leading-tight">
                            The Future of <br /> Digital Storytelling
                        </h3>
                        <p className="text-slate-400 font-medium text-sm mt-4 leading-relaxed max-w-md">
                            DupDub's integrated creative suite bridges the gap between imagination and content. By combining ultra-realistic voices with dynamic video generation and intelligent writing assistants, we empower creators to build without boundaries.
                        </p>
                        <div className="mt-10 flex items-center space-x-6">
                            <div className="flex flex-col">
                                <span className="text-2xl font-black">500+</span>
                                <span className="text-[8px] font-black uppercase tracking-widest text-slate-500">Global Voices</span>
                            </div>
                            <div className="w-px h-8 bg-slate-800" />
                            <div className="flex flex-col">
                                <span className="text-2xl font-black">70+</span>
                                <span className="text-[8px] font-black uppercase tracking-widest text-slate-500">Languages Covered</span>
                            </div>
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        {[
                            { label: 'AI Voiceover', icon: <Mic2 /> },
                            { label: 'Talking Photo', icon: <UserCircle /> },
                            { label: 'Translation', icon: <Languages /> },
                            { label: 'Writing AI', icon: <PenTool /> }
                        ].map((feat, i) => (
                            <div key={i} className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 flex flex-col items-center justify-center space-y-3">
                                <div className="text-pink-500">{feat.icon}</div>
                                <span className="text-[9px] font-black uppercase tracking-widest text-white/60">{feat.label}</span>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="absolute top-0 right-0 w-full h-full opacity-10 pointer-events-none" 
                    style={{ backgroundImage: 'radial-gradient(circle at 100% 0%, #db2777 0%, transparent 50%)' }} 
                />
            </div>
        </div>
    );
};

export default DupDubLab;
