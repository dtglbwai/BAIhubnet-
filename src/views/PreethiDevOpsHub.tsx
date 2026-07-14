import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
    Terminal, GitBranch, Server,
    Shield, Container, Play,
    CheckCircle
} from 'lucide-react';

const PreethiDevOpsHub: React.FC = () => {
    const [pipelines] = useState([
        { id: 1, name: 'Main API CI/CD', status: 'Success', branch: 'main' },
        { id: 2, name: 'Frontend Deploy', status: 'Running', branch: 'develop' },
        { id: 3, name: 'DB Migration', status: 'Pending', branch: 'feat/new-db' },
    ]);

    return (
        <div className="flex-1 bg-gray-950 p-8 text-gray-100 font-sans overflow-y-auto">
            <header className="mb-10">
                <h1 className="text-4xl font-black mb-2 flex items-center gap-3">
                    <Terminal className="text-emerald-500" /> Preethi DevOps Hub
                </h1>
                <p className="text-gray-400 text-lg">Infrastructure as Code & Automated Pipelines.</p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                {[
                    { label: 'Active Pipelines', value: '12', icon: <GitBranch /> },
                    { label: 'Cloud Nodes', value: '45', icon: <Server /> },
                    { label: 'Container Health', value: '98%', icon: <Container /> },
                    { label: 'Security Score', value: 'A+', icon: <Shield /> },
                ].map((stat, i) => (
                    <motion.div key={i} whileHover={{ y: -5 }} className="bg-gray-900 p-6 rounded-3xl border border-gray-800">
                        <div className="text-emerald-500 mb-4">{stat.icon}</div>
                        <h4 className="text-gray-400 text-sm font-bold uppercase">{stat.label}</h4>
                        <p className="text-3xl font-black mt-1">{stat.value}</p>
                    </motion.div>
                ))}
            </div>

            <section>
                <h2 className="text-2xl font-black mb-6">CI/CD Pipelines</h2>
                <div className="grid grid-cols-1 gap-4">
                    {pipelines.map(pipeline => (
                        <div key={pipeline.id} className="bg-gray-900 p-6 rounded-3xl border border-gray-800 flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className="text-emerald-500 bg-emerald-500/10 p-3 rounded-2xl">
                                    <Play />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold">{pipeline.name}</h3>
                                    <span className="text-sm text-gray-400 font-mono">branch: {pipeline.branch}</span>
                                </div>
                            </div>
                            <div className={`px-4 py-2 rounded-full text-xs font-bold flex items-center gap-2 ${
                                pipeline.status === 'Success' ? 'bg-emerald-500/20 text-emerald-500' : 
                                pipeline.status === 'Running' ? 'bg-amber-500/20 text-amber-500' : 'bg-gray-800 text-gray-400'
                            }`}>
                                <CheckCircle size={14} /> {pipeline.status}
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default PreethiDevOpsHub;
