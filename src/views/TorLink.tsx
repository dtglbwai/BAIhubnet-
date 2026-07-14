import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
    Link2, BarChart3, Settings, Plus, 
    Trash2, QrCode, Globe, Layout, 
    Share2, Eye, MousePointer2, Smartphone, 
    Facebook, Instagram, Youtube,
    Zap, MoreVertical, Edit3, TrendingUp
} from 'lucide-react';

interface LinkItem {
    id: string;
    title: string;
    url: string;
    icon: string;
    type: 'link' | 'social' | 'header';
    clicks: number;
    enabled: boolean;
}

const TorLink: React.FC = () => {
    const [profile, setProfile] = useState({
        name: 'BAI HubNet Agent',
        bio: 'Autonomous Intelligence & Strategic Automation Hub',
        avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=BAI',
        theme: 'midnight'
    });

    const [links, setLinks] = useState<LinkItem[]>([
        { id: '1', title: 'Vertex AI Agentic Workflow', url: 'https://ais-dev-drlbfgdkmysm5v7gswu4er.asia-east1.run.app', icon: 'zap', type: 'link', clicks: 1240, enabled: true },
        { id: '2', title: 'Global AI Force Hub', url: 'https://facebook.com/groups/globalaiforce', icon: 'globe', type: 'link', clicks: 890, enabled: true },
        { id: '3', title: 'YouTube Tutorials', url: 'https://youtube.com', icon: 'youtube', type: 'link', clicks: 450, enabled: true },
        { id: 's1', title: 'Facebook', url: '#', icon: 'facebook', type: 'social', clicks: 0, enabled: true },
        { id: 's2', title: 'Instagram', url: '#', icon: 'instagram', type: 'social', clicks: 0, enabled: true },
    ]);

    const [activeTab, setActiveTab] = useState<'links' | 'appearance' | 'analytics' | 'settings'>('links');

    const addLink = () => {
        const newLink: LinkItem = {
            id: Date.now().toString(),
            title: 'New Feature Link',
            url: 'https://',
            icon: 'link',
            type: 'link',
            clicks: 0,
            enabled: true
        };
        setLinks([newLink, ...links]);
    };

    const deleteLink = (id: string) => {
        setLinks(links.filter(l => l.id !== id));
    };

    const toggleLink = (id: string) => {
        setLinks(links.map(l => l.id === id ? { ...l, enabled: !l.enabled } : l));
    };

    return (
        <div className="flex-1 overflow-hidden bg-[#050608] flex flex-col font-sans">
            {/* Header */}
            <header className="p-6 border-b border-white/5 bg-[#08090c]/50 backdrop-blur-xl flex items-center justify-between">
                <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-500">
                        <Link2 size={24} />
                    </div>
                    <div>
                        <h1 className="text-xl font-black tracking-tight text-white italic uppercase">
                            TOR<span className="text-indigo-500">LINK</span>
                        </h1>
                        <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-1">Universal Link Management System</p>
                    </div>
                </div>

                <div className="flex items-center space-x-3">
                    <button className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-[10px] font-bold text-slate-400 uppercase tracking-widest hover:text-white transition-all flex items-center space-x-2">
                        <QrCode size={14} />
                        <span>My QR</span>
                    </button>
                    <button className="px-4 py-2 rounded-xl bg-indigo-500 text-white text-[10px] font-black uppercase tracking-widest flex items-center space-x-2 shadow-lg shadow-indigo-500/20">
                        <Share2 size={14} />
                        <span>Share Profile</span>
                    </button>
                </div>
            </header>

            <div className="flex-1 overflow-hidden flex">
                {/* Sidebar Navigation */}
                <aside className="w-64 border-r border-white/5 p-6 flex flex-col space-y-2">
                    {[
                        { id: 'links', label: 'Links', icon: <Link2 size={18} /> },
                        { id: 'appearance', label: 'Appearance', icon: <Layout size={18} /> },
                        { id: 'analytics', label: 'Analytics', icon: <BarChart3 size={18} /> },
                        { id: 'settings', label: 'Settings', icon: <Settings size={18} /> }
                    ].map((item) => (
                        <button
                            key={item.id}
                            onClick={() => setActiveTab(item.id as 'links' | 'appearance' | 'analytics' | 'settings')}
                            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-2xl transition-all ${
                                activeTab === item.id 
                                ? 'bg-indigo-500 text-white shadow-lg shadow-indigo-500/20' 
                                : 'text-slate-400 hover:bg-white/5 hover:text-slate-200'
                            }`}
                        >
                            {item.icon}
                            <span className="text-sm font-bold">{item.label}</span>
                        </button>
                    ))}

                    <div className="mt-auto pt-6 border-t border-white/5">
                         <div className="bg-gradient-to-br from-indigo-600 to-purple-700 rounded-3xl p-5 text-white relative overflow-hidden group cursor-pointer">
                            <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-white/10 rounded-full blur-2xl group-hover:scale-125 transition-transform duration-500" />
                            <Zap className="mb-4 opacity-80" size={20} />
                            <h3 className="text-sm font-black uppercase tracking-tight mb-1 leading-tight">TorLink PRO</h3>
                            <p className="text-[10px] text-white/70 font-medium leading-relaxed">Unlock advanced analytics and custom domains.</p>
                         </div>
                    </div>
                </aside>

                {/* Main Content Area */}
                <main className="flex-1 overflow-y-auto no-scrollbar p-8 bg-[#050608]">
                    <div className="max-w-4xl mx-auto flex gap-12">
                        {/* Editor Section */}
                        <div className="flex-1 space-y-8">
                            {activeTab === 'links' && (
                                <section className="space-y-6">
                                    <div className="flex items-center justify-between">
                                        <h2 className="text-xl font-black text-white italic uppercase tracking-tight">Active Links</h2>
                                        <button 
                                            onClick={addLink}
                                            className="px-4 py-2 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-[10px] font-black uppercase tracking-widest hover:bg-indigo-500 hover:text-white transition-all flex items-center space-x-2"
                                        >
                                            <Plus size={14} />
                                            <span>Add New Link</span>
                                        </button>
                                    </div>

                                    <div className="space-y-4">
                                        {links.filter(l => l.type === 'link').map((link) => (
                                            <motion.div 
                                                layout
                                                key={link.id}
                                                className="bg-[#0f111e] border border-white/5 rounded-3xl p-5 group hover:border-indigo-500/30 transition-all shadow-xl"
                                            >
                                                <div className="flex items-start justify-between mb-4">
                                                    <div className="flex items-center space-x-4">
                                                        <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-slate-400">
                                                            {link.icon === 'zap' ? <Zap size={18} /> : <Globe size={18} />}
                                                        </div>
                                                        <div>
                                                            <div className="flex items-center space-x-2">
                                                                <input 
                                                                    defaultValue={link.title}
                                                                    className="bg-transparent border-none text-sm font-bold text-white focus:outline-none focus:ring-0 w-48"
                                                                />
                                                                <Edit3 size={12} className="text-slate-600 opacity-0 group-hover:opacity-100 transition-opacity" />
                                                            </div>
                                                            <input 
                                                                defaultValue={link.url}
                                                                className="bg-transparent border-none text-[10px] text-slate-500 focus:outline-none focus:ring-0 w-64 block mt-0.5"
                                                            />
                                                        </div>
                                                    </div>
                                                    <div className="flex items-center space-x-2">
                                                        <button 
                                                            onClick={() => toggleLink(link.id)}
                                                            className={`w-10 h-6 rounded-full transition-colors relative ${link.enabled ? 'bg-emerald-500' : 'bg-slate-800'}`}
                                                        >
                                                            <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${link.enabled ? 'left-5' : 'left-1'}`} />
                                                        </button>
                                                        <button className="p-2 text-slate-600 hover:text-white transition-colors">
                                                            <MoreVertical size={16} />
                                                        </button>
                                                    </div>
                                                </div>

                                                <div className="flex items-center justify-between pt-4 border-t border-white/5">
                                                    <div className="flex items-center space-x-6">
                                                        <div className="flex items-center space-x-2 text-[10px] font-bold text-slate-500">
                                                            <MousePointer2 size={12} />
                                                            <span>{link.clicks} clicks</span>
                                                        </div>
                                                        <div className="flex items-center space-x-2 text-[10px] font-bold text-slate-500">
                                                            <TrendingUp size={12} className="text-emerald-500" />
                                                            <span>+12% vs last week</span>
                                                        </div>
                                                    </div>
                                                    <button 
                                                        onClick={() => deleteLink(link.id)}
                                                        className="text-slate-700 hover:text-red-500 transition-colors"
                                                    >
                                                        <Trash2 size={14} />
                                                    </button>
                                                </div>
                                            </motion.div>
                                        ))}
                                    </div>
                                </section>
                            )}

                            {activeTab === 'analytics' && (
                                <section className="space-y-8">
                                    <div className="grid grid-cols-3 gap-6">
                                        {[
                                            { label: 'Total Views', value: '45.2k', delta: '+2.5%', icon: <Eye size={20} />, color: 'text-blue-400' },
                                            { label: 'Total Clicks', value: '12.8k', delta: '+8.1%', icon: <MousePointer2 size={20} />, color: 'text-amber-400' },
                                            { label: 'CTR', value: '28.3%', delta: '+1.2%', icon: <Zap size={20} />, color: 'text-emerald-400' }
                                        ].map((stat, i) => (
                                            <div key={i} className="bg-[#0f111e] border border-white/5 rounded-3xl p-6">
                                                <div className="flex items-center justify-between mb-4">
                                                    <div className={`p-2 rounded-xl bg-white/5 ${stat.color}`}>{stat.icon}</div>
                                                    <span className="text-[10px] font-black text-emerald-500">{stat.delta}</span>
                                                </div>
                                                <p className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-1">{stat.label}</p>
                                                <h3 className="text-2xl font-black text-white">{stat.value}</h3>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="bg-[#0f111e] border border-white/5 rounded-3xl p-8">
                                        <h3 className="text-sm font-black uppercase tracking-widest text-white mb-6">Device Distribution</h3>
                                        <div className="space-y-6">
                                            {[
                                                { name: 'Mobile', value: 72, icon: <Smartphone size={16} /> },
                                                { name: 'Desktop', value: 24, icon: <Globe size={16} /> },
                                                { name: 'Other', value: 4, icon: <MoreVertical size={16} /> }
                                            ].map((device) => (
                                                <div key={device.name} className="space-y-2">
                                                    <div className="flex items-center justify-between">
                                                        <div className="flex items-center space-x-2 text-xs font-bold text-slate-300">
                                                            {device.icon}
                                                            <span>{device.name}</span>
                                                        </div>
                                                        <span className="text-xs font-black text-white">{device.value}%</span>
                                                    </div>
                                                    <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                                                        <div className="h-full bg-indigo-500 rounded-full" style={{ width: `${device.value}%` }} />
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </section>
                            )}

                            {activeTab === 'appearance' && (
                                <section className="space-y-8">
                                    <div className="bg-[#0f111e] border border-white/5 rounded-3xl p-8">
                                        <h3 className="text-sm font-black uppercase tracking-widest text-white mb-8 italic">Profile Customization</h3>
                                        
                                        <div className="flex items-center space-x-8 mb-10">
                                            <div className="relative group">
                                                <img 
                                                    src={profile.avatar} 
                                                    alt="Avatar" 
                                                    className="w-24 h-24 rounded-[2rem] bg-indigo-500/20 border-2 border-indigo-500/30"
                                                />
                                                <div className="absolute inset-0 bg-black/60 rounded-[2rem] opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center cursor-pointer">
                                                    <Edit3 size={20} className="text-white" />
                                                </div>
                                            </div>
                                            <div className="flex-1 space-y-4">
                                                <div>
                                                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-1.5 block">Display Name</label>
                                                    <input 
                                                        value={profile.name}
                                                        onChange={(e) => setProfile({...profile, name: e.target.value})}
                                                        className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-2 text-sm text-white focus:outline-none focus:border-indigo-500/50"
                                                    />
                                                </div>
                                                <div>
                                                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-1.5 block">Short Bio</label>
                                                    <textarea 
                                                        value={profile.bio}
                                                        onChange={(e) => setProfile({...profile, bio: e.target.value})}
                                                        className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-2 text-xs text-slate-400 focus:outline-none focus:border-indigo-500/50 resize-none h-20"
                                                    />
                                                </div>
                                            </div>
                                        </div>

                                        <div className="space-y-4">
                                            <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-500">Global Themes</h4>
                                            <div className="grid grid-cols-4 gap-4">
                                                {['midnight', 'nebula', 'forest', 'crimson'].map((t) => (
                                                    <button 
                                                        key={t}
                                                        onClick={() => setProfile({...profile, theme: t})}
                                                        className={`aspect-square rounded-2xl border-2 transition-all ${
                                                            profile.theme === t ? 'border-indigo-500 scale-105' : 'border-white/5 hover:border-white/20'
                                                        }`}
                                                    >
                                                        <div className={`w-full h-full rounded-xl bg-gradient-to-br ${
                                                            t === 'midnight' ? 'from-slate-900 to-black' :
                                                            t === 'nebula' ? 'from-purple-900 to-indigo-900' :
                                                            t === 'forest' ? 'from-emerald-900 to-slate-900' :
                                                            'from-red-900 to-slate-900'
                                                        }`} />
                                                    </button>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </section>
                            )}
                        </div>

                        {/* Mobile Preview Section */}
                        <div className="w-80 shrink-0">
                            <div className="sticky top-8">
                                <div className="relative w-full aspect-[9/19] rounded-[3rem] border-[8px] border-slate-800 shadow-2xl bg-black overflow-hidden group">
                                    {/* Phone Notch */}
                                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-slate-800 rounded-b-2xl z-50" />
                                    
                                    {/* Preview Content */}
                                    <div className={`absolute inset-0 p-6 overflow-y-auto no-scrollbar bg-gradient-to-b ${
                                        profile.theme === 'midnight' ? 'from-slate-900 to-black' :
                                        profile.theme === 'nebula' ? 'from-purple-950 to-indigo-950' :
                                        profile.theme === 'forest' ? 'from-emerald-950 to-slate-950' :
                                        'from-red-950 to-black'
                                    }`}>
                                        <div className="pt-10 flex flex-col items-center text-center">
                                            <img src={profile.avatar} alt="P" className="w-20 h-20 rounded-full border-2 border-white/20 mb-4" />
                                            <h4 className="text-white font-black text-lg italic">{profile.name}</h4>
                                            <p className="text-[10px] text-slate-400 mt-2 leading-relaxed px-4">{profile.bio}</p>
                                        </div>

                                        <div className="mt-8 space-y-3">
                                            {links.filter(l => l.enabled && l.type === 'link').map((link) => (
                                                <a 
                                                    key={link.id}
                                                    href={link.url}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="block w-full py-3.5 px-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/10 text-white text-[11px] font-bold text-center hover:scale-[1.02] active:scale-[0.98] transition-all"
                                                >
                                                    {link.title}
                                                </a>
                                            ))}
                                        </div>

                                        <div className="mt-8 flex items-center justify-center space-x-4">
                                            {links.filter(l => l.enabled && l.type === 'social').map((link) => (
                                                <a key={link.id} href={link.url} className="text-white/60 hover:text-white transition-colors">
                                                    {link.icon === 'facebook' && <Facebook size={18} />}
                                                    {link.icon === 'instagram' && <Instagram size={18} />}
                                                    {link.icon === 'youtube' && <Youtube size={18} />}
                                                </a>
                                            ))}
                                        </div>

                                        <div className="mt-12 flex justify-center">
                                            <div className="flex items-center space-x-1.5 opacity-40">
                                                <Link2 size={12} className="text-white" />
                                                <span className="text-[8px] font-black text-white tracking-[0.2em] uppercase">Powered by TorLink</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <p className="text-[10px] text-center font-bold text-slate-500 uppercase tracking-widest mt-6">Live Profile Preview</p>
                            </div>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
};

export default TorLink;
