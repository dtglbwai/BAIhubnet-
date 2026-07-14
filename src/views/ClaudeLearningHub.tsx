import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
    ChevronRight, ChevronDown, Folder, FileText, 
    Video, Github, BookOpen, Scroll, 
    Play, ExternalLink, MessageCircle,
    Menu, X, Sparkles, Code
} from 'lucide-react';

interface Resource {
    title: string;
    url: string;
    desc?: string;
}

interface Category {
    id: string;
    name: string;
    icon: React.ReactNode;
    resources: Resource[];
}

const ClaudeLearningHub: React.FC = () => {
    const [activeCategory, setActiveCategory] = useState<string>('getting-started');
    const [expandedFolders, setExpandedFolders] = useState<Record<string, boolean>>({
        'getting-started': true,
        'courses-videos': true,
        'github-repos': true,
        'guides-docs': true,
        'papers-books': true
    });
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);

    const categories: Category[] = [
        {
            id: 'getting-started',
            name: 'Getting Started',
            icon: <Play size={16} className="text-blue-400" />,
            resources: [
                { title: 'Mastering Claude Code in 30 Minutes', url: '#', desc: 'A rapid start guide for developers.' },
                { title: 'Claude Code Best Practices (Code w/ Claude)', url: '#', desc: 'Write better code with Claude.' },
                { title: 'The Complete Guide to CLAUDE.md', url: '#', desc: 'Understanding the system instructions.' }
            ]
        },
        {
            id: 'courses-videos',
            name: 'Courses & Videos',
            icon: <Video size={16} className="text-purple-400" />,
            resources: [
                { title: 'Claude FULL COURSE — Build & Automate (1 Hour)', url: '#', desc: 'Comprehensive tutorial on automation.' },
                { title: 'Setup Claude Code better than 99% of People with Manthan', url: '#', desc: 'Expert setup guide.' },
                { title: 'The NEW Way to Use Claude Code in 2026 (Loops)', url: '#', desc: 'Advanced techniques and loops.' }
            ]
        },
        {
            id: 'github-repos',
            name: 'GitHub Repos',
            icon: <Github size={16} className="text-slate-400" />,
            resources: [
                { title: 'Claude Code (Official) — anthropics/claude-code', url: '#' },
                { title: 'Claude Cookbooks — anthropics/claude-cookbooks', url: '#' },
                { title: 'Claude Agent SDK — anthropics/claude-agent-sdk', url: '#' }
            ]
        },
        {
            id: 'guides-docs',
            name: 'Guides & Docs',
            icon: <BookOpen size={16} className="text-emerald-400" />,
            resources: [
                { title: 'Claude Prompting Best Practices', url: '#' },
                { title: 'The Complete Guide to Building Skills', url: '#' },
                { title: "Claude's Constitution", url: '#' }
            ]
        },
        {
            id: 'papers-books',
            name: 'Papers & Books',
            icon: <Scroll size={16} className="text-amber-400" />,
            resources: [
                { title: 'ReAct • Chain-of-Thought • Reflexion (arXiv)', url: '#' },
                { title: 'AI Engineering — Chip Huyen', url: '#' }
            ]
        }
    ];

    const toggleFolder = (id: string) => {
        setExpandedFolders(prev => ({ ...prev, [id]: !prev[id] }));
        setActiveCategory(id);
    };

    return (
        <div className="flex h-[calc(100vh-120px)] bg-[#0d1117] rounded-3xl overflow-hidden border border-slate-800 shadow-2xl font-sans text-slate-300">
            {/* Sidebar (Explorer) */}
            <AnimatePresence mode="wait">
                {isSidebarOpen && (
                    <motion.aside 
                        initial={{ width: 0, opacity: 0 }}
                        animate={{ width: 280, opacity: 1 }}
                        exit={{ width: 0, opacity: 0 }}
                        className="border-r border-slate-800 bg-[#0d1117] flex flex-col overflow-hidden"
                    >
                        <div className="p-4 border-b border-slate-800 flex items-center justify-between">
                            <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">Explorer</span>
                            <button onClick={() => setIsSidebarOpen(false)} className="text-slate-500 hover:text-white">
                                <Menu size={14} />
                            </button>
                        </div>
                        
                        <div className="flex-1 overflow-y-auto no-scrollbar py-2">
                            <div className="px-4 py-2">
                                <div className="flex items-center space-x-2 text-slate-400 hover:text-white cursor-pointer group mb-1">
                                    <ChevronDown size={14} />
                                    <span className="text-xs font-bold uppercase tracking-tight">Claude-Learning-Resources</span>
                                </div>
                                
                                <div className="ml-4 space-y-1">
                                    {categories.map(cat => (
                                        <div key={cat.id}>
                                            <div 
                                                onClick={() => toggleFolder(cat.id)}
                                                className={`flex items-center space-x-2 px-2 py-1.5 rounded-md cursor-pointer transition-colors ${activeCategory === cat.id ? 'bg-slate-800 text-white' : 'hover:bg-slate-800/50 text-slate-400'}`}
                                            >
                                                {expandedFolders[cat.id] ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                                                <Folder size={14} className={activeCategory === cat.id ? 'text-blue-400' : 'text-slate-500'} />
                                                <span className="text-[11px] font-medium">{cat.id}/</span>
                                            </div>
                                            
                                            {expandedFolders[cat.id] && (
                                                <div className="ml-6 mt-1 space-y-0.5 border-l border-slate-800/50">
                                                    {cat.resources.map((res, i) => (
                                                        <div 
                                                            key={i}
                                                            className="flex items-center space-x-2 px-3 py-1 text-[10px] text-slate-500 hover:text-slate-300 cursor-pointer hover:bg-white/5 rounded-r-md"
                                                        >
                                                            <FileText size={12} className="text-blue-400/60" />
                                                            <span className="truncate">{res.title.replace(/\s+/g, '-').toLowerCase().substring(0, 20)}.md</span>
                                                        </div>
                                                    ))}
                                                </div>
                                            )}
                                        </div>
                                    ))}
                                    
                                    <div className="flex items-center space-x-2 px-2 py-1.5 text-white bg-slate-800/50 rounded-md">
                                        <FileText size={14} className="text-orange-400" />
                                        <span className="text-[11px] font-bold">README.md</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.aside>
                )}
            </AnimatePresence>

            {/* Main Area (Editor) */}
            <main className="flex-1 flex flex-col overflow-hidden bg-[#0d1117]">
                {/* Tabs */}
                <div className="h-10 bg-[#161b22] border-b border-slate-800 flex items-center px-4 space-x-px">
                    {!isSidebarOpen && (
                        <button onClick={() => setIsSidebarOpen(true)} className="mr-4 text-slate-500 hover:text-white">
                            <Menu size={14} />
                        </button>
                    )}
                    <div className="bg-[#0d1117] h-full px-4 border-t-2 border-orange-500 flex items-center space-x-2">
                        <FileText size={14} className="text-orange-400" />
                        <span className="text-xs font-medium text-slate-200">README.md</span>
                        <X size={12} className="text-slate-500 hover:text-white cursor-pointer" />
                    </div>
                    <div className="bg-[#161b22] h-full px-4 flex items-center space-x-2 opacity-50 hover:opacity-100 transition-opacity cursor-pointer">
                        <Code size={14} className="text-blue-400" />
                        <span className="text-xs font-medium text-slate-400">getting-started.md</span>
                        <X size={12} className="text-slate-500 hover:text-white" />
                    </div>
                    
                    <div className="ml-auto flex items-center space-x-4 pr-4">
                        <button className="flex items-center space-x-2 text-[10px] font-bold text-slate-500 hover:text-white uppercase tracking-widest transition-colors">
                            <Play size={12} fill="currentColor" />
                            <span>Preview</span>
                        </button>
                    </div>
                </div>

                {/* Content area */}
                <div className="flex-1 overflow-y-auto p-12 no-scrollbar">
                    <div className="max-w-4xl mx-auto space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
                        {/* Header */}
                        <div className="space-y-6">
                            <div className="flex items-center justify-between">
                                <h1 className="text-4xl md:text-5xl font-black text-white tracking-tight leading-tight">
                                    Best free resources to learn Claude <span className="text-orange-500 animate-pulse">🎇</span>
                                </h1>
                            </div>
                            <p className="text-slate-400 text-lg leading-relaxed max-w-2xl">
                                A curated collection of the best videos, repos, guides, books, and papers to go from zero to building with Claude.
                            </p>
                        </div>

                        {/* Resource Sections */}
                        <div className="grid grid-cols-1 gap-12 pb-20">
                            {categories.map((cat) => (
                                <section key={cat.id} id={cat.id} className="space-y-6 group">
                                    <div className="flex items-center space-x-3">
                                        <div className="w-10 h-10 rounded-xl bg-slate-800/50 border border-slate-700 flex items-center justify-center">
                                            {cat.icon}
                                        </div>
                                        <h2 className="text-2xl font-black text-white uppercase tracking-tight group-hover:text-orange-500 transition-colors italic">
                                            {cat.name}
                                        </h2>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        {cat.resources.map((res, i) => (
                                            <a 
                                                key={i}
                                                href={res.url}
                                                className="block p-5 bg-[#161b22] border border-slate-800 rounded-2xl hover:border-orange-500/50 hover:bg-slate-800/40 transition-all group/card relative overflow-hidden"
                                            >
                                                <div className="absolute top-0 right-0 p-3 opacity-0 group-hover/card:opacity-100 transition-opacity">
                                                    <ExternalLink size={14} className="text-orange-500" />
                                                </div>
                                                <div className="flex items-center space-x-3 mb-2">
                                                    <div className="w-1.5 h-1.5 rounded-full bg-orange-500" />
                                                    <h3 className="text-sm font-bold text-slate-200 group-hover/card:text-white transition-colors">
                                                        {res.title}
                                                    </h3>
                                                </div>
                                                {res.desc && (
                                                    <p className="text-xs text-slate-500 leading-relaxed pl-4 line-clamp-2">
                                                        {res.desc}
                                                    </p>
                                                )}
                                            </a>
                                        ))}
                                    </div>
                                </section>
                            ))}
                        </div>

                        {/* Footer / Call to action */}
                        <div className="pt-12 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-6">
                            <div className="flex items-center space-x-3">
                                <div className="w-12 h-12 rounded-2xl bg-orange-500 flex items-center justify-center text-white shadow-lg shadow-orange-500/20">
                                    <MessageCircle size={24} />
                                </div>
                                <div>
                                    <h3 className="text-lg font-black text-white italic">Want the full list?</h3>
                                    <p className="text-sm text-slate-500">Comment <span className="text-orange-500 font-bold">"Claude"</span> for every link</p>
                                </div>
                            </div>
                            
                            <div className="flex items-center space-x-4">
                                <div className="w-16 h-16 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center relative group overflow-hidden">
                                    <div className="absolute inset-0 bg-orange-500/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
                                    <Sparkles size={32} className="text-slate-700 group-hover:text-orange-500 transition-colors" />
                                </div>
                                <div className="text-right">
                                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-500">Curated by</p>
                                    <p className="text-sm font-black text-white italic">@leadgenman</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default ClaudeLearningHub;
