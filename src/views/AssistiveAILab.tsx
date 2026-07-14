import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
    Accessibility, Search, Filter, 
    Eye, Volume2, MessageSquare, 
    Brain, Sparkles, ArrowRight, 
    Heart, Cpu, Activity,
    ExternalLink
} from 'lucide-react';

interface AssistiveTech {
    id: string;
    name: string;
    developer: string;
    targetDisability: 'Visual' | 'Hearing' | 'Speech' | 'Motor' | 'Cognitive' | 'Neurodiverse';
    latestModel: string;
    description: string;
    features: string[];
    url: string;
    status: 'Production' | 'Clinical Trial' | 'Research Beta';
}

const AssistiveAILab: React.FC = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');

    const categories = ['All', 'Visual', 'Hearing', 'Speech', 'Motor', 'Cognitive', 'Neurodiverse'];

    const technologies: AssistiveTech[] = [
        {
            id: '1',
            name: 'Be My Eyes AI (Virtual Volunteer)',
            developer: 'Be My Eyes & OpenAI / Google',
            targetDisability: 'Visual',
            latestModel: 'GPT-4o & Gemini 1.5 Pro Vision',
            description: 'Real-time multi-modal visual assistant providing detailed scene description, reading complex diagrams, and navigating physical spaces for blind and low-vision users.',
            features: ['Live Video Query', 'Spatial Awareness', 'Instant Text Reading'],
            url: 'https://www.bemyeyes.com/',
            status: 'Production'
        },
        {
            id: '2',
            name: 'Project Relate & Euphonia',
            developer: 'Google DeepMind',
            targetDisability: 'Speech',
            latestModel: 'Custom Atypical Conformer',
            description: 'Trained specifically on non-standard and dysarthric speech patterns (such as ALS, Cerebral Palsy, and Stroke survivors) to transcribe and repeat speech clearly.',
            features: ['Personalized Acoustic Models', 'Real-time Voice Synthesis', 'Assistant Integration'],
            url: 'https://sites.research.google/euphonia/about/',
            status: 'Production'
        },
        {
            id: '3',
            name: 'Neuralink N1 & BCI Decoder',
            developer: 'Neuralink Corp',
            targetDisability: 'Motor',
            latestModel: 'Spike-Sorting Neural Net v2',
            description: 'Implantable brain-computer interface utilizing high-bandwidth neural decoders to allow quadriplegic individuals to control computers and robotic limbs via intent alone.',
            features: ['Telepathic Cursor Control', 'Sub-millisecond Decoding', 'Multi-channel Telemetry'],
            url: 'https://neuralink.com/',
            status: 'Clinical Trial'
        },
        {
            id: '4',
            name: 'SignSpeak & SLAI Avatar',
            developer: 'SignSpeak AI',
            targetDisability: 'Hearing',
            latestModel: '3D Spatial Bi-directional Transformer',
            description: 'Bi-directional real-time sign language interpreter translating sign gestures into spoken words and generating photorealistic avatars signing spoken dialogue.',
            features: ['ASL/BSL Real-time Recognition', 'Emotional Prosody Mapping', 'Zero-latency Subtitling'],
            url: 'https://www.signspeak.ai/',
            status: 'Production'
        },
        {
            id: '5',
            name: 'Seeing AI v5',
            developer: 'Microsoft Research',
            targetDisability: 'Visual',
            latestModel: 'Azure Florence & Phi-3 Vision',
            description: 'Narrative camera app that audibly narrates the world, recognizing friends\' faces, identifying currency, reading handwritten notes, and detecting ambient lighting.',
            features: ['Facial Emotion Recognition', 'Barcode Product Audio', 'Document Structure Audio'],
            url: 'https://www.microsoft.com/en-us/ai/seeing-ai',
            status: 'Production'
        },
        {
            id: '6',
            name: 'Look to Speak & Eye-Control AI',
            developer: 'Google Experiments',
            targetDisability: 'Motor',
            latestModel: 'On-device MobileNet Gaze Tracker',
            description: 'Enables people with severe motor impairments to select pre-written phrases with their eyes using standard front-facing smartphone cameras.',
            features: ['No Extra Hardware Required', 'Customizable Vocabulary', 'Eye-gesture Calibration'],
            url: 'https://experiments.withgoogle.com/looktospeak',
            status: 'Production'
        },
        {
            id: '7',
            name: 'OrCam MyEye PRO',
            developer: 'OrCam Technologies',
            targetDisability: 'Visual',
            latestModel: 'Edge AI Computer Vision Core',
            description: 'Wearable smart camera attaching to eyeglass frames that instantly reads printed and digital text aloud and recognizes faces and products in real time.',
            features: ['Completely Offline Privacy', 'Interactive Smart Reading', 'Voice Activation'],
            url: 'https://www.orcam.com/',
            status: 'Production'
        },
        {
            id: '8',
            name: 'Goblin.tools (Executive AI)',
            developer: 'Bram De Buyser',
            targetDisability: 'Neurodiverse',
            latestModel: 'Fine-tuned Task Decomposition LLM',
            description: 'Specialized suite of cognitive tools designed for neurodivergent individuals (ADHD, Autism) to break down overwhelming tasks into scannable micro-steps and judge tone.',
            features: ['Magic Todo Breakdown', 'Formalizer Tone Judge', 'Cognitive Load Estimation'],
            url: 'https://goblin.tools/',
            status: 'Production'
        }
    ];

    const filteredTech = technologies.filter(tech => {
        const matchesCat = selectedCategory === 'All' || tech.targetDisability === selectedCategory;
        const matchesSearch = tech.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                             tech.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                             tech.developer.toLowerCase().includes(searchQuery.toLowerCase()) ||
                             tech.latestModel.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCat && matchesSearch;
    });

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-teal-600 rounded-2xl flex items-center justify-center text-white shadow-xl">
                        <Accessibility size={28} />
                    </div>
                    <div>
                        <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tighter flex items-center">
                            Assistive AI Lab
                            <div className="ml-3 px-2 py-0.5 bg-teal-100 text-teal-700 text-[8px] font-black rounded-full uppercase tracking-widest">
                                Inclusive Core
                            </div>
                        </h2>
                        <p className="text-slate-400 font-bold uppercase tracking-[0.2em] text-[10px] mt-1">
                            Latest AI Models & Assistive Technologies for Differently Abled Individuals
                        </p>
                    </div>
                </div>
                
                <div className="flex items-center space-x-3">
                    <div className="relative">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                        <input 
                            type="text"
                            placeholder="Search inclusive AI..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="bg-white border border-slate-100 rounded-full py-2 pl-12 pr-6 text-sm font-bold text-slate-900 focus:outline-none focus:ring-4 focus:ring-teal-50 transition-all w-64 shadow-sm"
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
                            ? 'bg-teal-600 text-white shadow-lg' 
                            : 'bg-white text-slate-400 hover:bg-slate-50 border border-slate-100'
                        }`}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <AnimatePresence mode="popLayout">
                    {filteredTech.map((tech, idx) => (
                        <motion.div
                            layout
                            key={tech.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            transition={{ delay: idx * 0.05 }}
                            className="bg-white border border-slate-100 rounded-[2.5rem] p-8 hover:shadow-2xl hover:shadow-teal-200/40 transition-all group relative overflow-hidden flex flex-col justify-between"
                        >
                            <div>
                                <div className="flex justify-between items-start mb-6">
                                    <div className="flex items-center space-x-3">
                                        <div className="w-10 h-10 bg-teal-50 rounded-xl flex items-center justify-center text-teal-700 border border-teal-100">
                                            {tech.targetDisability === 'Visual' ? <Eye size={20} /> : 
                                             tech.targetDisability === 'Hearing' ? <Volume2 size={20} /> :
                                             tech.targetDisability === 'Speech' ? <MessageSquare size={20} /> :
                                             tech.targetDisability === 'Motor' ? <Activity size={20} /> :
                                             <Brain size={20} />}
                                        </div>
                                        <div>
                                            <h3 className="text-lg font-black uppercase tracking-tighter text-slate-900 flex items-center">
                                                {tech.name}
                                                <ExternalLink size={12} className="ml-2 text-slate-300 opacity-0 group-hover:opacity-100 transition-opacity" />
                                            </h3>
                                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{tech.developer}</p>
                                        </div>
                                    </div>
                                    <span className={`px-2.5 py-1 rounded-full text-[8px] font-black uppercase tracking-widest ${
                                        tech.status === 'Production' ? 'bg-emerald-100 text-emerald-700' :
                                        tech.status === 'Clinical Trial' ? 'bg-amber-100 text-amber-700' :
                                        'bg-purple-100 text-purple-700'
                                    }`}>
                                        {tech.status}
                                    </span>
                                </div>

                                <div className="mb-4 inline-block px-3 py-1 bg-slate-50 border border-slate-100 rounded-lg text-[9px] font-mono text-teal-800 font-bold">
                                    Model: {tech.latestModel}
                                </div>

                                <p className="text-sm font-medium text-slate-600 leading-relaxed mb-6">
                                    {tech.description}
                                </p>

                                <div className="space-y-2 mb-8">
                                    <h4 className="text-[8px] font-black uppercase tracking-widest text-slate-400">Core Capabilities</h4>
                                    <div className="flex flex-wrap gap-2">
                                        {tech.features.map(feat => (
                                            <span key={feat} className="px-3 py-1 bg-teal-50 text-teal-700 text-[8px] font-black uppercase tracking-widest rounded-lg">
                                                {feat}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-center justify-between pt-6 border-t border-slate-50 mt-4">
                                <div className="flex items-center space-x-2">
                                    <Heart size={14} className="text-rose-500 fill-rose-500" />
                                    <span className="text-[9px] font-black uppercase tracking-widest text-slate-500">{tech.targetDisability} Assistive Core</span>
                                </div>
                                <a 
                                    href={tech.url} 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className="flex items-center space-x-2 text-[10px] font-black uppercase tracking-widest text-slate-900 hover:text-teal-600 transition-colors"
                                >
                                    <span>Launch Project</span>
                                    <ArrowRight size={14} />
                                </a>
                            </div>

                            {/* Decorative Background Icon */}
                            <div className="absolute -bottom-8 -right-8 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity pointer-events-none text-teal-900">
                                <Accessibility size={130} />
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>

            {filteredTech.length === 0 && (
                <div className="py-32 text-center">
                    <p className="text-slate-400 font-bold uppercase tracking-widest text-sm">No inclusive technologies found in this category.</p>
                </div>
            )}

            {/* Bottom Insight Panel */}
            <div className="bg-slate-900 rounded-[3rem] p-12 text-white relative overflow-hidden mt-12">
                <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <div>
                        <Sparkles className="text-teal-400 mb-6" size={32} />
                        <h3 className="text-3xl font-black uppercase tracking-tighter leading-tight">
                            Empowering Human <br /> Potential via Universal AI
                        </h3>
                        <p className="text-slate-400 font-medium text-sm mt-4 leading-relaxed max-w-md">
                            The true promise of artificial intelligence lies in universal accessibility. By engineering custom neural interfaces, real-time sensory translation models, and dysarthric speech decoders, modern AI is bridging physical and cognitive divides for over 1.3 billion differently abled people worldwide.
                        </p>
                        <div className="mt-10 flex items-center space-x-8">
                            <div className="flex flex-col">
                                <span className="text-2xl font-black text-teal-400">1.3B+</span>
                                <span className="text-[8px] font-black uppercase tracking-widest text-slate-500">People Impacted Globally</span>
                            </div>
                            <div className="w-px h-8 bg-slate-800" />
                            <div className="flex flex-col">
                                <span className="text-2xl font-black text-white">Multi-Modal</span>
                                <span className="text-[8px] font-black uppercase tracking-widest text-slate-500">Sensory Translation</span>
                            </div>
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        {[
                            { label: 'Vision Decoders', icon: <Eye /> },
                            { label: 'Speech Prosthetics', icon: <Volume2 /> },
                            { label: 'Neural Telemetry', icon: <Cpu /> },
                            { label: 'Cognitive Aid', icon: <Brain /> }
                        ].map((item, i) => (
                            <div key={i} className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 flex flex-col items-center justify-center space-y-3">
                                <div className="text-teal-400">{item.icon}</div>
                                <span className="text-[9px] font-black uppercase tracking-widest text-white/60 text-center">{item.label}</span>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="absolute top-0 right-0 w-full h-full opacity-10 pointer-events-none" 
                    style={{ backgroundImage: 'radial-gradient(circle at 100% 0%, #0d9488 0%, transparent 50%)' }} 
                />
            </div>
        </div>
    );
};

export default AssistiveAILab;
