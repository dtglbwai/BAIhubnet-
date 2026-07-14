import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Search, Globe, Shield, Lock, Unlock, Database } from 'lucide-react';
import { publicApis } from '../data/publicApis';

const PublicAPIsHub: React.FC = () => {
    const [searchTerm, setSearchTerm] = useState('');

    const filteredApis = publicApis.filter(api => 
        api.API.toLowerCase().includes(searchTerm.toLowerCase()) ||
        api.Category.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="flex-1 bg-neutral-950 p-8 text-neutral-100 font-sans overflow-y-auto">
            <header className="mb-10">
                <h1 className="text-4xl font-black mb-2 flex items-center gap-3">
                    <Database className="text-cyan-500" /> Public APIs Hub
                </h1>
                <p className="text-neutral-400 text-lg">A curated list of public APIs extracted from public-apis/public-apis.</p>
                <div className="mt-6 relative">
                    <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-neutral-500" />
                    <input 
                        type="text" 
                        placeholder="Search APIs or categories..." 
                        className="w-full bg-neutral-900 border border-neutral-800 rounded-full py-3 pl-12 pr-6 text-neutral-100 focus:outline-none focus:border-cyan-500"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredApis.map((api, i) => (
                    <motion.div key={i} whileHover={{ y: -5 }} className="bg-neutral-900 p-6 rounded-3xl border border-neutral-800 flex flex-col gap-3">
                        <h3 className="text-xl font-bold text-cyan-400">{api.API}</h3>
                        <p className="text-sm text-neutral-400 flex-grow">{api.Description}</p>
                        <div className="flex gap-2 text-xs font-bold text-neutral-500 mt-4 border-t border-neutral-800 pt-4">
                            <span className="flex items-center gap-1 bg-neutral-800 px-3 py-1 rounded-full">
                                {api.HTTPS ? <Lock size={12} /> : <Unlock size={12} />} HTTPS
                            </span>
                            <span className="flex items-center gap-1 bg-neutral-800 px-3 py-1 rounded-full">
                                <Globe size={12} /> {api.Category}
                            </span>
                            <span className="flex items-center gap-1 bg-neutral-800 px-3 py-1 rounded-full">
                                <Shield size={12} /> {api.Auth || 'None'}
                            </span>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default PublicAPIsHub;
