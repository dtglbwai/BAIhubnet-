import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
    Code, Server, Settings, Database, 
    ShieldCheck, GitBranch, 
    Cpu
} from 'lucide-react';

const SkTechDevHub: React.FC = () => {
    const [services] = useState([
        { id: 1, name: 'Core Engine', status: 'Optimal', version: 'v2.4.1' },
        { id: 2, name: 'Database Connector', status: 'Syncing', version: 'v1.8.0' },
        { id: 3, name: 'API Gateway', status: 'Active', version: 'v3.0.5' },
    ]);

    return (
        <div className="flex-1 bg-stone-950 p-8 text-stone-100 font-sans overflow-y-auto">
            <header className="mb-10">
                <h1 className="text-4xl font-black mb-2 flex items-center gap-3">
                    <Cpu className="text-emerald-500" /> Sk.TechDev Hub
                </h1>
                <p className="text-stone-400 text-lg">Integrated development environment and infrastructure management.</p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                {[
                    { label: 'Active Services', value: '42', icon: <Server /> },
                    { label: 'Code Commits', value: '1.2k', icon: <GitBranch /> },
                    { label: 'System Health', value: '99.9%', icon: <ShieldCheck /> },
                    { label: 'Configs Loaded', value: '15', icon: <Settings /> },
                ].map((stat, i) => (
                    <motion.div key={i} whileHover={{ y: -5 }} className="bg-stone-900 p-6 rounded-3xl border border-stone-800">
                        <div className="text-emerald-500 mb-4">{stat.icon}</div>
                        <h4 className="text-stone-400 text-sm font-bold uppercase">{stat.label}</h4>
                        <p className="text-3xl font-black mt-1">{stat.value}</p>
                    </motion.div>
                ))}
            </div>

            <section>
                <h2 className="text-2xl font-black mb-6">Service Status</h2>
                <div className="grid grid-cols-1 gap-4">
                    {services.map(service => (
                        <div key={service.id} className="bg-stone-900 p-6 rounded-3xl border border-stone-800 flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className="text-emerald-500 bg-emerald-500/10 p-3 rounded-2xl">
                                    <Code />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold">{service.name}</h3>
                                    <span className="text-sm text-stone-400 font-mono">version: {service.version}</span>
                                </div>
                            </div>
                            <div className={`px-4 py-2 rounded-full text-xs font-bold flex items-center gap-2 ${
                                service.status === 'Optimal' ? 'bg-emerald-500/20 text-emerald-500' : 
                                service.status === 'Syncing' ? 'bg-amber-500/20 text-amber-500' : 'bg-stone-800 text-stone-400'
                            }`}>
                                <Database size={14} /> {service.status}
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default SkTechDevHub;
