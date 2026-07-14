import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
    ExternalLink, Search, Filter, 
    Shield, ArrowRight, 
    Lock, ShieldCheck,
    Activity, Server, Users
} from 'lucide-react';

interface Feature {
    id: string;
    name: string;
    description: string;
    tags: string[];
    category: string;
    url: string;
    impact: 'High' | 'Medium' | 'Essential';
}

const BitwardenLab: React.FC = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');

    const categories = ['All', 'Encryption', 'Access Control', 'Audit & Compliance', 'Secrets Manager', 'Self-Hosting'];

    const features: Feature[] = [
        {
            id: '1',
            name: 'Zero-Knowledge Encryption',
            description: 'End-to-end AES-256 bit encryption where only the user holds the keys to decrypt their data.',
            tags: ['Encryption', 'AES-256', 'Privacy'],
            category: 'Encryption',
            impact: 'Essential',
            url: 'https://github.com/bitwarden/server'
        },
        {
            id: '2',
            name: 'Bitwarden Secrets Manager',
            description: 'End-to-end encrypted solution for managing infrastructure secrets, API keys, and machine credentials.',
            tags: ['Secrets', 'DevOps', 'Cloud'],
            category: 'Secrets Manager',
            impact: 'High',
            url: 'https://github.com/bitwarden/sdk'
        },
        {
            id: '3',
            name: 'Directory Connector',
            description: 'Sync your Bitwarden organization with Active Directory, LDAP, G Suite, or Azure AD.',
            tags: ['SSO', 'Identity', 'Enterprise'],
            category: 'Access Control',
            impact: 'High',
            url: 'https://github.com/bitwarden/directory-connector'
        },
        {
            id: '4',
            name: 'Event Logs & Auditing',
            description: 'Detailed activity logs for organizations to track user actions and security events.',
            tags: ['Compliance', 'Logging', 'Security'],
            category: 'Audit & Compliance',
            impact: 'High',
            url: 'https://github.com/bitwarden/server'
        },
        {
            id: '5',
            name: 'Self-Hosted Architecture',
            description: 'Deploy the entire Bitwarden stack on your own infrastructure for maximum data sovereignty.',
            tags: ['Docker', 'On-Premise', 'Ops'],
            category: 'Self-Hosting',
            impact: 'Essential',
            url: 'https://github.com/bitwarden/server'
        },
        {
            id: '6',
            name: 'Argon2 KDF Support',
            description: 'Advanced key derivation function support to protect against brute-force attacks.',
            tags: ['Hashing', 'Security', 'KDF'],
            category: 'Encryption',
            impact: 'High',
            url: 'https://github.com/bitwarden/server'
        },
        {
            id: '7',
            name: 'SCIM Support',
            description: 'Automated user provisioning and deprovisioning using the SCIM standard.',
            tags: ['Provisioning', 'Enterprise', 'IAM'],
            category: 'Access Control',
            impact: 'Medium',
            url: 'https://github.com/bitwarden/server'
        },
        {
            id: '8',
            name: 'FIPS 140-2 Compliance',
            description: 'Encryption modules that meet federal information processing standards for security.',
            tags: ['Compliance', 'Federal', 'Standard'],
            category: 'Audit & Compliance',
            impact: 'High',
            url: 'https://github.com/bitwarden/server'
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
                    <div className="w-12 h-12 bg-blue-700 rounded-2xl flex items-center justify-center text-white shadow-xl">
                        <Shield size={28} />
                    </div>
                    <div>
                        <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tighter flex items-center">
                            Bitwarden Security Lab
                            <div className="ml-3 px-2 py-0.5 bg-blue-100 text-blue-700 text-[8px] font-black rounded-full uppercase tracking-widest">
                                Vault Archive
                            </div>
                        </h2>
                        <p className="text-slate-400 font-bold uppercase tracking-[0.2em] text-[10px] mt-1">
                            Extracted Features & Security Architectures from Bitwarden Open Source
                        </p>
                    </div>
                </div>
                
                <div className="flex items-center space-x-3">
                    <div className="relative">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                        <input 
                            type="text"
                            placeholder="Search security features..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="bg-white border border-slate-100 rounded-full py-2 pl-12 pr-6 text-sm font-bold text-slate-900 focus:outline-none focus:ring-4 focus:ring-blue-50 transition-all w-64 shadow-sm"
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
                            ? 'bg-blue-700 text-white shadow-lg' 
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
                                        <Lock size={20} />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-black uppercase tracking-tighter text-slate-900 flex items-center">
                                            {feat.name}
                                            <ExternalLink size={12} className="ml-2 text-slate-300 opacity-0 group-hover:opacity-100 transition-opacity" />
                                        </h3>
                                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{feat.category}</p>
                                    </div>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <span className={`px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-widest ${
                                        feat.impact === 'Essential' ? 'bg-red-100 text-red-600' :
                                        feat.impact === 'High' ? 'bg-amber-100 text-amber-600' :
                                        'bg-blue-100 text-blue-600'
                                    }`}>
                                        {feat.impact} Impact
                                    </span>
                                </div>
                            </div>

                            <p className="text-sm font-medium text-slate-600 leading-relaxed mb-8">
                                {feat.description}
                            </p>

                            <div className="flex flex-wrap gap-2 mb-8">
                                {feat.tags.map(tag => (
                                    <span key={tag} className="px-3 py-1 bg-slate-50 text-slate-500 text-[8px] font-black uppercase tracking-widest rounded-lg border border-slate-100">
                                        {tag}
                                    </span>
                                ))}
                            </div>

                            <div className="flex items-center justify-between pt-6 border-t border-slate-50">
                                <div className="flex items-center space-x-2">
                                    <div className="w-2 h-2 rounded-full bg-blue-500" />
                                    <span className="text-[9px] font-black uppercase tracking-widest text-slate-400">Security Module</span>
                                </div>
                                <a 
                                    href={feat.url} 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className="flex items-center space-x-2 text-[10px] font-black uppercase tracking-widest text-slate-900 hover:text-blue-700 transition-colors"
                                >
                                    <span>View Specs</span>
                                    <ArrowRight size={14} />
                                </a>
                            </div>

                            {/* Decorative Icon */}
                            <div className="absolute -bottom-8 -right-8 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity pointer-events-none">
                                <ShieldCheck size={120} />
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>

            {filteredFeatures.length === 0 && (
                <div className="py-32 text-center">
                    <p className="text-slate-400 font-bold uppercase tracking-widest text-sm">No security modules found in this search.</p>
                </div>
            )}

            {/* Bottom Insight Panel */}
            <div className="bg-slate-900 rounded-[3rem] p-12 text-white relative overflow-hidden">
                <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <div>
                        <ShieldCheck className="text-blue-500 mb-6" size={32} />
                        <h3 className="text-3xl font-black uppercase tracking-tighter leading-tight">
                            Fortifying Global <br /> Data Security
                        </h3>
                        <p className="text-slate-400 font-medium text-sm mt-4 leading-relaxed max-w-md">
                            The Bitwarden Security Lab dissects the open-source architecture of the world's most trusted password manager. We focus on zero-knowledge proofs, end-to-end encryption protocols, and enterprise-grade access control systems.
                        </p>
                        <div className="mt-10 flex items-center space-x-6">
                            <div className="flex flex-col">
                                <span className="text-2xl font-black">256-bit</span>
                                <span className="text-[8px] font-black uppercase tracking-widest text-slate-500">Encryption Standard</span>
                            </div>
                            <div className="w-px h-8 bg-slate-800" />
                            <div className="flex flex-col">
                                <span className="text-2xl font-black">100%</span>
                                <span className="text-[8px] font-black uppercase tracking-widest text-slate-500">Open Source Core</span>
                            </div>
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        {[
                            { label: 'AES Encryption', icon: <Lock /> },
                            { label: 'Access Control', icon: <Users /> },
                            { label: 'Event Audits', icon: <Activity /> },
                            { label: 'Self-Hosting', icon: <Server /> }
                        ].map((feat, i) => (
                            <div key={i} className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 flex flex-col items-center justify-center space-y-3">
                                <div className="text-blue-500">{feat.icon}</div>
                                <span className="text-[9px] font-black uppercase tracking-widest text-white/60">{feat.label}</span>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="absolute top-0 right-0 w-full h-full opacity-10 pointer-events-none" 
                    style={{ backgroundImage: 'radial-gradient(circle at 100% 0%, #1d4ed8 0%, transparent 50%)' }} 
                />
            </div>
        </div>
    );
};

export default BitwardenLab;
