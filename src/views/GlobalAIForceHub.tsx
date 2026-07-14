import React from 'react';
import { motion } from 'motion/react';
import { 
    Video, Image as ImageIcon, Mic2, FileText, Workflow, 
    Facebook, Instagram, Youtube, Sparkles, Zap, 
    ArrowUpRight, Play, Clock, TrendingUp, PenTool, MessageSquare, Briefcase, Target
} from 'lucide-react';

interface Tool {
    name: string;
    description: string;
    icon: React.ReactNode;
    color: string;
    url: string;
    status?: 'new' | 'trending' | 'popular';
}

interface ToolCategory {
    title: string;
    icon: React.ReactNode;
    tools: Tool[];
}

const forceCategories: ToolCategory[] = [
    {
        title: 'Prompt Force',
        icon: <PenTool size={20} />,
        tools: [
            { name: 'PromptBase', description: 'Marketplace for high-end prompts', icon: <FileText />, color: 'text-emerald-400', url: 'https://promptbase.com' },
            { name: 'ChatHub', description: 'All-in-one chatbot aggregator', icon: <MessageSquare />, color: 'text-blue-400', url: 'https://chathub.gg', status: 'popular' },
            { name: 'FlowGPT', description: 'Community driven prompt library', icon: <TrendingUp />, color: 'text-indigo-400', url: 'https://flowgpt.com' },
            { name: 'PromptHero', description: 'Stable Diffusion & MJ prompt search', icon: <ImageIcon />, color: 'text-rose-400', url: 'https://prompthero.com' }
        ]
    },
    {
        title: 'Video Force',
        icon: <Video size={20} />,
        tools: [
            { name: 'Kling AI', description: 'Next-gen video generation', icon: <Video />, color: 'text-blue-400', url: 'https://klingai.com', status: 'trending' },
            { name: 'Luma Dream Machine', description: 'High-fidelity cinematic video', icon: <Sparkles />, color: 'text-indigo-400', url: 'https://lumalabs.ai/dream-machine' },
            { name: 'Runway Gen-3', description: 'Professional AI video editing', icon: <Zap />, color: 'text-amber-400', url: 'https://runwayml.com' },
            { name: 'Sora', description: 'OpenAI realistic video (Coming soon)', icon: <Play />, color: 'text-emerald-400', url: 'https://openai.com/sora' }
        ]
    },
    {
        title: 'Image Force',
        icon: <ImageIcon size={20} />,
        tools: [
            { name: 'Flux.1', description: 'Ultimate image generation model', icon: <ImageIcon />, color: 'text-rose-400', url: 'https://blackforestlabs.ai', status: 'new' },
            { name: 'Midjourney', description: 'Artistic high-end visuals', icon: <Sparkles />, color: 'text-blue-400', url: 'https://midjourney.com' },
            { name: 'Leonardo AI', description: 'Custom model training & generation', icon: <Zap />, color: 'text-orange-400', url: 'https://leonardo.ai' },
            { name: 'DALL-E 3', description: 'Precise prompt following', icon: <FileText />, color: 'text-emerald-400', url: 'https://openai.com/dall-e-3' }
        ]
    },
    {
        title: 'Voice Force',
        icon: <Mic2 size={20} />,
        tools: [
            { name: 'ElevenLabs', description: 'World-class voice cloning', icon: <Mic2 />, color: 'text-indigo-400', url: 'https://elevenlabs.io', status: 'popular' },
            { name: 'HeyGen', description: 'AI talking avatar generation', icon: <Sparkles />, color: 'text-rose-400', url: 'https://heygen.com' },
            { name: 'Suno AI', description: 'Full song & music generation', icon: <Play />, color: 'text-amber-400', url: 'https://suno.com' },
            { name: 'Udio', description: 'Pro-grade music production', icon: <TrendingUp />, color: 'text-blue-400', url: 'https://udio.com' }
        ]
    },
    {
        title: 'Content Force',
        icon: <FileText size={20} />,
        tools: [
            { name: 'Claude 3.5 Sonnet', description: 'Smartest reasoning & coding', icon: <Zap />, color: 'text-orange-400', url: 'https://anthropic.com', status: 'popular' },
            { name: 'GPT-4o', description: 'Omni-model for everything', icon: <Sparkles />, color: 'text-emerald-400', url: 'https://chatgpt.com' },
            { name: 'Gemini 1.5 Pro', description: 'Massive context & Google integration', icon: <Sparkles />, color: 'text-blue-400', url: 'https://gemini.google.com' },
            { name: 'Jasper', description: 'Enterprise marketing writing', icon: <TrendingUp />, color: 'text-indigo-400', url: 'https://jasper.ai' }
        ]
    },
    {
        title: 'Creative Force',
        icon: <Zap size={20} />,
        tools: [
            { name: 'Viggle AI', description: 'Character movement & video', icon: <Video />, color: 'text-indigo-400', url: 'https://viggle.ai', status: 'trending' },
            { name: 'Hedra', description: 'Next-gen character animation', icon: <Mic2 />, color: 'text-amber-400', url: 'https://hedra.com' },
            { name: 'SeaArt AI', description: 'Comprehensive AI art tool', icon: <ImageIcon />, color: 'text-rose-400', url: 'https://seaart.ai' },
            { name: 'Canva Magic', description: 'Design automation suite', icon: <Sparkles />, color: 'text-blue-400', url: 'https://canva.com' }
        ]
    },
    {
        title: 'Agency Force',
        icon: <Briefcase size={20} />,
        tools: [
            { name: 'GoHighLevel', description: 'All-in-one marketing platform', icon: <TrendingUp />, color: 'text-blue-500', url: 'https://gohighlevel.com', status: 'popular' },
            { name: 'Instantly.ai', description: 'Scale cold email outreach', icon: <Zap />, color: 'text-indigo-400', url: 'https://instantly.ai' },
            { name: 'PhantomBuster', description: 'Automate social media lead gen', icon: <Workflow />, color: 'text-rose-400', url: 'https://phantombuster.com' },
            { name: 'Apollo.io', description: 'B2B database & sales engagement', icon: <Target />, color: 'text-blue-400', url: 'https://apollo.io' }
        ]
    },
    {
        title: 'Automation Force',
        icon: <Workflow size={20} />,
        tools: [
            { name: 'n8n', description: 'Self-hosted workflow automation', icon: <Zap />, color: 'text-orange-500', url: 'https://n8n.io', status: 'trending' },
            { name: 'Make.com', description: 'Visual automation builder', icon: <Workflow />, color: 'text-blue-500', url: 'https://make.com' },
            { name: 'Zapier', description: 'Standard app integration hub', icon: <Zap />, color: 'text-orange-400', url: 'https://zapier.com' },
            { name: 'Bardeen', description: 'Browser-based automation', icon: <Sparkles />, color: 'text-indigo-400', url: 'https://bardeen.ai' }
        ]
    }
];

const forceHacks = [
    { title: "One-Click Face Swap", desc: "Using Remaker AI & Discord bots", category: "Video" },
    { title: "Infinite Zoom Effect", desc: "Stable Diffusion + After Effects", category: "Image" },
    { title: "Voice Cloning Hack", desc: "Clean audio with ElevenLabs", category: "Voice" },
    { title: "Auto-Subtitle System", desc: "Python + OpenAI Whisper", category: "Automation" }
];

const GlobalAIForceHub: React.FC = () => {
    return (
        <div className="flex-1 overflow-y-auto no-scrollbar bg-[#08090c] p-8">
            <header className="mb-12">
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center justify-between"
                >
                    <div>
                        <h1 className="text-4xl font-black tracking-tighter text-white mb-2 italic">
                            GLOBAL AI <span className="text-amber-400">FORCE</span>
                        </h1>
                        <p className="text-slate-400 text-sm font-medium tracking-wide uppercase">
                            The definitive standard for AI features & tools
                        </p>
                    </div>
                    <div className="flex items-center space-x-4">
                        <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-blue-500 hover:border-blue-500/50 transition-all">
                            <Facebook size={20} />
                        </a>
                        <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-red-500 hover:border-red-500/50 transition-all">
                            <Youtube size={20} />
                        </a>
                        <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-pink-500 hover:border-pink-500/50 transition-all">
                            <Instagram size={20} />
                        </a>
                    </div>
                </motion.div>
                
                <div className="h-px bg-gradient-to-r from-amber-400/50 via-indigo-500/20 to-transparent mt-8" />
            </header>

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                {/* Main Tools Catalog */}
                <div className="xl:col-span-2 space-y-12">
                    {forceCategories.map((category, idx) => (
                        <section key={category.title}>
                            <motion.div 
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: idx * 0.1 }}
                                className="flex items-center space-x-3 mb-6"
                            >
                                <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-500">
                                    {category.icon}
                                </div>
                                <h2 className="text-xl font-black tracking-tight text-slate-200 uppercase italic">{category.title}</h2>
                            </motion.div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {category.tools.map((tool, tIdx) => (
                                    <motion.a
                                        key={tool.name}
                                        href={tool.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: (idx * 0.1) + (tIdx * 0.05) }}
                                        className="group bg-[#0f111e] border border-white/5 rounded-2xl p-5 hover:border-amber-500/30 transition-all shadow-lg hover:shadow-amber-500/5 relative overflow-hidden"
                                    >
                                        <div className="absolute top-0 left-0 w-1 h-full bg-transparent group-hover:bg-amber-500 transition-colors" />
                                        
                                        <div className="flex items-start justify-between">
                                            <div className={`p-3 rounded-xl bg-white/5 ${tool.color} group-hover:scale-110 transition-transform`}>
                                                {tool.icon}
                                            </div>
                                            {tool.status && (
                                                <span className={`text-[8px] font-black px-2 py-0.5 rounded-full uppercase tracking-widest ${
                                                    tool.status === 'new' ? 'bg-emerald-500/20 text-emerald-400' : 
                                                    tool.status === 'trending' ? 'bg-amber-500/20 text-amber-400' : 
                                                    'bg-blue-500/20 text-blue-400'
                                                }`}>
                                                    {tool.status}
                                                </span>
                                            )}
                                        </div>

                                        <div className="mt-4">
                                            <h3 className="text-white font-bold tracking-tight flex items-center space-x-2">
                                                <span>{tool.name}</span>
                                                <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                                            </h3>
                                            <p className="text-slate-500 text-xs mt-1 leading-relaxed">{tool.description}</p>
                                        </div>
                                    </motion.a>
                                ))}
                            </div>
                        </section>
                    ))}
                </div>

                {/* Sidebar Feed & Stats */}
                <div className="space-y-8">
                    <section className="bg-[#0f111e] border border-white/5 rounded-3xl p-6">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-sm font-black uppercase tracking-widest text-amber-400 italic">FORCE Feed</h3>
                            <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
                        </div>
                        
                        <div className="space-y-6">
                            {[
                                { title: "Kling AI releases 1.5 update with 1080p", time: "2h ago", icon: <Video size={14} />, color: "text-blue-400" },
                                { title: "Flux.1 Dev model dominating benchmarks", time: "5h ago", icon: <ImageIcon size={14} />, color: "text-rose-400" },
                                { title: "New automation blueprint for YouTube", time: "1d ago", icon: <Workflow size={14} />, color: "text-orange-400" },
                                { title: "Global AI Force reaches 500k members", time: "2d ago", icon: <TrendingUp size={14} />, color: "text-emerald-400" }
                            ].map((news, i) => (
                                <div key={i} className="flex space-x-4 group cursor-pointer">
                                    <div className={`mt-1 shrink-0 ${news.color}`}>
                                        {news.icon}
                                    </div>
                                    <div>
                                        <p className="text-xs font-bold text-slate-200 leading-snug group-hover:text-amber-400 transition-colors">
                                            {news.title}
                                        </p>
                                        <span className="text-[10px] text-slate-500 mt-1 block">{news.time}</span>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <button className="w-full mt-8 py-3 rounded-xl border border-white/10 text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-white hover:bg-white/5 transition-all">
                            View All Updates
                        </button>
                    </section>

                    <section className="bg-gradient-to-br from-amber-500 to-amber-700 rounded-3xl p-6 text-white relative overflow-hidden group">
                        <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-white/10 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700" />
                        <Zap className="absolute top-4 right-4 opacity-20" size={40} />
                        
                        <h3 className="text-lg font-black uppercase italic tracking-tighter leading-tight mb-2">
                            Master the<br />Force
                        </h3>
                        <p className="text-white/80 text-xs font-medium leading-relaxed mb-6">
                            Get exclusive tutorials, prompts, and automation blueprints.
                        </p>
                        
                        <button className="bg-white text-amber-600 px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest hover:scale-105 transition-transform flex items-center space-x-2">
                            <span>Join Community</span>
                            <ArrowUpRight size={12} strokeWidth={3} />
                        </button>
                    </section>

                    <section className="bg-[#0f111e] border border-white/5 rounded-3xl p-6">
                        <h3 className="text-sm font-black uppercase tracking-widest text-slate-400 mb-6 flex items-center space-x-2">
                            <Play size={14} className="text-red-500" />
                            <span>Latest Tutorials</span>
                        </h3>
                        
                        <div className="space-y-4">
                            {[
                                { title: "Flux.1 LoRA Training Guide", views: "12k", length: "15:20" },
                                { title: "AI Automation for Beginners", views: "45k", length: "12:45" },
                                { title: "Cinematic Video with Luma", views: "8k", length: "08:12" }
                            ].map((yt, i) => (
                                <div key={i} className="group cursor-pointer">
                                    <div className="relative aspect-video rounded-xl bg-slate-800 overflow-hidden mb-2">
                                        <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <Play size={24} className="text-white" fill="currentColor" />
                                        </div>
                                        <div className="absolute bottom-2 right-2 px-1.5 py-0.5 bg-black/80 rounded text-[9px] font-bold text-white">
                                            {yt.length}
                                        </div>
                                    </div>
                                    <p className="text-[11px] font-bold text-slate-200 line-clamp-1 group-hover:text-amber-400 transition-colors">{yt.title}</p>
                                    <p className="text-[9px] text-slate-500 mt-0.5">{yt.views} views</p>
                                </div>
                            ))}
                        </div>
                    </section>
                    <section className="bg-[#0f111e] border border-white/5 rounded-3xl p-6">
                        <h3 className="text-sm font-black uppercase tracking-widest text-slate-400 mb-6 flex items-center space-x-2">
                            <Clock size={14} className="text-amber-500" />
                            <span>AI Force Hacks</span>
                        </h3>
                        
                        <div className="space-y-4">
                            {forceHacks.map((hack, i) => (
                                <div key={i} className="p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-amber-500/20 transition-all group cursor-pointer">
                                    <div className="flex items-center justify-between mb-1">
                                        <span className="text-[8px] font-black uppercase tracking-widest text-amber-500">{hack.category} Hack</span>
                                        <ArrowUpRight size={10} className="text-slate-600 group-hover:text-amber-500" />
                                    </div>
                                    <p className="text-xs font-bold text-slate-200">{hack.title}</p>
                                    <p className="text-[10px] text-slate-500 mt-1">{hack.desc}</p>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>
            </div>
        </div>
    );
};

export default GlobalAIForceHub;
