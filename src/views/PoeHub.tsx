import React from 'react';
import { Bot, ExternalLink, Sparkles, Zap, Search } from 'lucide-react';

const platforms = [
    { id: 'lmarena', name: 'LMSYS Chatbot Arena', desc: 'Test premium models side-by-side.', icon: <Sparkles className="text-yellow-400" />, url: 'https://lmarena.ai/' },
    { id: 'openrouter', name: 'OpenRouter (Free)', desc: 'Gateway for free premium models.', icon: <Zap className="text-blue-400" />, url: 'https://openrouter.ai/collections/free-models' },
    { id: 'zerotwo', name: 'ZeroTwo AI', desc: 'Aggregator for major text models.', icon: <Bot className="text-purple-400" />, url: 'https://zerotwo.ai/free-ai' },
    { id: 'google_ai', name: 'Google AI Studio', desc: 'Build with Gemini Pro.', icon: <Sparkles className="text-emerald-400" />, url: 'https://aistudio.google.com/' },
    { id: 'deepseek', name: 'DeepSeek Official', desc: 'Premium reasoning models.', icon: <Search className="text-cyan-400" />, url: 'https://chat.deepseek.com/' }
];

const PoeHub: React.FC = () => {
    return (
        <div className="bg-slate-900 rounded-3xl p-8 border border-white/10 shadow-2xl space-y-8">
            <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-pink-500/20 rounded-2xl flex items-center justify-center text-pink-400">
                    <Sparkles size={32} />
                </div>
                <div>
                    <h2 className="text-3xl font-black text-white uppercase tracking-tighter">Premium AI Access</h2>
                    <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">Unrestricted Access Portals</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {platforms.map(platform => (
                    <a 
                        key={platform.id}
                        href={platform.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-slate-800 p-6 rounded-2xl border border-white/5 hover:border-pink-500/50 transition-all group space-y-4"
                    >
                        <div className="flex justify-between items-start">
                            {platform.icon}
                            <ExternalLink size={16} className="text-slate-600 group-hover:text-pink-400" />
                        </div>
                        <h3 className="text-lg font-bold text-white">{platform.name}</h3>
                        <p className="text-slate-400 text-sm">{platform.desc}</p>
                    </a>
                ))}
            </div>
        </div>
    );
};

export default PoeHub;
