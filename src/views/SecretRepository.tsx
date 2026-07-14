import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
    Terminal, Copy, Check, 
    Search, BookOpen, 
    ShieldAlert, Zap, Layers,
    Github, Trash2, ExternalLink, Star, GitFork
} from 'lucide-react';
import { SECRET_COMMANDS } from '../data/secretPrompts';
import { db } from '../lib/firebase';
import { collection, query, deleteDoc, doc, onSnapshot, orderBy } from 'firebase/firestore';

interface SavedItem {
    id: string;
    repoId: number;
    name: string;
    full_name: string;
    description: string;
    html_url: string;
    stargazers_count: number;
    forks_count: number;
    language: string;
    category: string;
}

const SecretRepository: React.FC = () => {
    const [search, setSearch] = useState('');
    const [copiedId, setCopiedId] = useState<string | null>(null);
    const [activeTab, setActiveTab] = useState<'commands' | 'github'>('commands');
    const [savedItems, setSavedItems] = useState<SavedItem[]>([]);

    useEffect(() => {
        const q = query(collection(db, 'saved_items'), orderBy('saved_at', 'desc'));
        const unsubscribe = onSnapshot(q, (snapshot) => {
            const items: SavedItem[] = [];
            snapshot.forEach((doc) => {
                items.push({ id: doc.id, ...doc.data() } as SavedItem);
            });
            setSavedItems(items);
        });
        return () => unsubscribe();
    }, []);

    const filteredCommands = SECRET_COMMANDS.filter(c => 
        c.command.toLowerCase().includes(search.toLowerCase()) || 
        c.description.toLowerCase().includes(search.toLowerCase()) ||
        c.tags.some(t => t.toLowerCase().includes(search.toLowerCase()))
    );

    const filteredGithub = savedItems.filter(item => 
        item.name.toLowerCase().includes(search.toLowerCase()) ||
        item.description.toLowerCase().includes(search.toLowerCase()) ||
        item.full_name.toLowerCase().includes(search.toLowerCase())
    );

    const deleteItem = async (itemId: string) => {
        await deleteDoc(doc(db, 'saved_items', itemId));
    };

    const copyToClipboard = (cmd: string, id: string) => {
        navigator.clipboard.writeText(cmd);
        setCopiedId(id);
        setTimeout(() => setCopiedId(null), 2000);
    };

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
            <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
                <div>
                    <h2 className="text-4xl font-black text-slate-900 uppercase tracking-tighter flex items-center">
                        <Terminal className="mr-4 text-indigo-600" size={36} />
                        Secret Repository
                    </h2>
                    <p className="text-slate-400 font-bold uppercase tracking-[0.2em] text-[10px] mt-1">Classified Creative Command Index_v4</p>
                </div>
                <div className="flex flex-col md:flex-row items-center gap-4 w-full md:w-auto">
                    <div className="flex bg-slate-100 p-1 rounded-2xl">
                        <button 
                            onClick={() => setActiveTab('commands')}
                            className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === 'commands' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
                        >
                            Commands
                        </button>
                        <button 
                            onClick={() => setActiveTab('github')}
                            className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === 'github' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
                        >
                            Saved Tools ({savedItems.length})
                        </button>
                    </div>
                    <div className="relative group w-full md:w-64">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-indigo-500 transition-colors" size={16} />
                        <input 
                            type="text"
                            placeholder="Search Vault..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full bg-white border border-slate-100 rounded-xl pl-10 pr-4 py-2 text-[10px] font-black uppercase tracking-widest focus:outline-none focus:ring-2 focus:ring-indigo-100 transition-all shadow-sm"
                        />
                    </div>
                </div>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                {/* Stats Bar */}
                <div className="lg:col-span-1 space-y-6">
                    <div className="bg-slate-900 rounded-[2.5rem] p-10 text-white space-y-8 relative overflow-hidden group">
                        <div className="relative z-10 space-y-6">
                            <div className="flex items-center space-x-3 text-rose-400">
                                <ShieldAlert size={24} />
                                <h3 className="text-xl font-black uppercase tracking-tighter">Vault Protocol</h3>
                            </div>
                            <p className="text-slate-400 text-sm font-medium leading-relaxed">
                                Access to these components is restricted to verified creative nodes. Data is persisted via neural-cloud sync.
                            </p>
                            <div className="pt-4 border-t border-white/5 space-y-4">
                                <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest">
                                    <span className="text-slate-500">Node Sync</span>
                                    <span className="text-emerald-400 font-mono">STATUS: ACTIVE</span>
                                </div>
                                <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest">
                                    <span className="text-slate-500">Database</span>
                                    <span className="text-blue-400">FIRESTORE_V1</span>
                                </div>
                            </div>
                        </div>
                        <div className="absolute -bottom-12 -right-12 w-48 h-48 bg-indigo-600/10 rounded-full blur-3xl" />
                    </div>

                    <div className="bg-white rounded-[2.5rem] p-8 border border-slate-100 shadow-sm space-y-6">
                        <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center">
                            <Zap size={14} className="mr-2 text-indigo-500" />
                            Repository Density
                        </h4>
                        <div className="space-y-4">
                            {[
                                { label: 'Security', val: savedItems.filter(i => i.category === 'security').length * 10 || 20 },
                                { label: 'AI Assets', val: savedItems.filter(i => i.category === 'ai').length * 10 || 35 },
                                { label: 'DevOps', val: savedItems.filter(i => i.category === 'devops').length * 10 || 15 }
                            ].map(st => (
                                <div key={st.label} className="space-y-2">
                                    <div className="flex justify-between text-[8px] font-black uppercase tracking-widest">
                                        <span>{st.label}</span>
                                        <span>{st.val}%</span>
                                    </div>
                                    <div className="h-1.5 bg-slate-50 rounded-full overflow-hidden">
                                        <motion.div 
                                            initial={{ width: 0 }}
                                            animate={{ width: `${Math.min(st.val, 100)}%` }}
                                            className="h-full bg-indigo-500"
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Content Area */}
                <div className="lg:col-span-3 space-y-6">
                    <div className="flex items-center space-x-3 text-slate-400 mb-2 px-4">
                        <Layers size={18} />
                        <span className="text-[10px] font-black uppercase tracking-widest">
                            {activeTab === 'commands' ? 'Resolved Command Chain' : 'Persistent Tool Registry'}
                        </span>
                    </div>

                    <AnimatePresence mode="wait">
                        <motion.div 
                            key={activeTab}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="grid grid-cols-1 gap-6"
                        >
                            {activeTab === 'commands' ? (
                                filteredCommands.map((cmd) => (
                                    <motion.div 
                                        key={cmd.id}
                                        layout
                                        className="bg-white rounded-[2rem] border border-slate-100 p-8 shadow-sm hover:shadow-xl transition-all group relative overflow-hidden"
                                    >
                                        <div className="flex flex-col md:flex-row justify-between items-start gap-6 relative z-10">
                                            <div className="space-y-4 flex-1">
                                                <div className="flex items-center space-x-3">
                                                    <div className={`px-3 py-1 rounded-lg text-[8px] font-black uppercase tracking-[0.2em] ${
                                                        cmd.category === 'temporal' ? 'bg-indigo-50 text-indigo-600' :
                                                        cmd.category === 'semantic' ? 'bg-rose-50 text-rose-600' :
                                                        'bg-slate-900 text-white'
                                                    }`}>
                                                        {cmd.category}
                                                    </div>
                                                </div>
                                                <h3 className="text-xl font-black text-slate-900 tracking-tighter uppercase">{cmd.command}</h3>
                                                <p className="text-slate-400 text-xs font-medium leading-relaxed max-w-xl">
                                                    {cmd.description}
                                                </p>
                                            </div>
                                            <button 
                                                onClick={() => copyToClipboard(cmd.command, cmd.id)}
                                                className={`p-5 rounded-2xl transition-all flex items-center justify-center ${
                                                    copiedId === cmd.id 
                                                    ? 'bg-emerald-500 text-white shadow-lg' 
                                                    : 'bg-slate-50 text-slate-400 hover:bg-slate-900 hover:text-white'
                                                }`}
                                            >
                                                {copiedId === cmd.id ? <Check size={20} /> : <Copy size={20} />}
                                            </button>
                                        </div>
                                    </motion.div>
                                ))
                            ) : (
                                filteredGithub.map((item) => (
                                    <motion.div 
                                        key={item.id}
                                        layout
                                        className="bg-white rounded-[2rem] border border-slate-100 p-8 shadow-sm hover:shadow-xl transition-all group relative overflow-hidden"
                                    >
                                        <div className="flex flex-col md:flex-row justify-between items-start gap-6 relative z-10">
                                            <div className="space-y-4 flex-1">
                                                <div className="flex items-center space-x-3">
                                                    <div className="bg-slate-900 text-white px-3 py-1 rounded-lg text-[8px] font-black uppercase tracking-[0.2em] flex items-center">
                                                        <Github size={10} className="mr-2" />
                                                        {item.category}
                                                    </div>
                                                    {item.language && (
                                                        <span className="text-[8px] font-bold text-slate-300 uppercase tracking-widest">{item.language}</span>
                                                    )}
                                                </div>
                                                <h3 className="text-xl font-black text-slate-900 tracking-tighter uppercase">{item.name}</h3>
                                                <p className="text-slate-400 text-xs font-medium leading-relaxed max-w-xl">
                                                    {item.description}
                                                </p>
                                                <div className="flex items-center space-x-4">
                                                    <div className="flex items-center space-x-1 text-amber-500">
                                                        <Star size={12} fill="currentColor" />
                                                        <span className="text-[10px] font-black">{(item.stargazers_count / 1000).toFixed(1)}k</span>
                                                    </div>
                                                    <div className="flex items-center space-x-1 text-slate-300">
                                                        <GitFork size={12} />
                                                        <span className="text-[10px] font-black">{(item.forks_count / 1000).toFixed(1)}k</span>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="flex items-center space-x-2">
                                                <a 
                                                    href={item.html_url}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="p-5 bg-slate-50 text-slate-400 hover:bg-slate-900 hover:text-white rounded-2xl transition-all"
                                                >
                                                    <ExternalLink size={20} />
                                                </a>
                                                <button 
                                                    onClick={() => deleteItem(item.id)}
                                                    className="p-5 bg-rose-50 text-rose-400 hover:bg-rose-500 hover:text-white rounded-2xl transition-all"
                                                >
                                                    <Trash2 size={20} />
                                                </button>
                                            </div>
                                        </div>
                                    </motion.div>
                                ))
                            )}

                            {((activeTab === 'commands' && filteredCommands.length === 0) || 
                              (activeTab === 'github' && filteredGithub.length === 0)) && (
                                <div className="py-20 text-center space-y-4 opacity-20">
                                    <BookOpen size={48} className="mx-auto" />
                                    <p className="text-sm font-black uppercase tracking-widest">Archive Empty</p>
                                </div>
                            )}
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
};

export default SecretRepository;
