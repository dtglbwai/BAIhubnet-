import React from 'react';
import { motion } from 'motion/react';
import { Server, Zap, Activity, Database, Cpu } from 'lucide-react';

const nodes = [
    { id: '1', name: 'Bharat Central-1', region: 'Delhi NCR', status: 'Operational', load: 68 },
    { id: '2', name: 'Bharat South-1', region: 'Bengaluru', status: 'Operational', load: 82 },
    { id: '3', name: 'Bharat West-1', region: 'Mumbai', status: 'Optimizing', load: 45 },
    { id: '4', name: 'Bharat East-1', region: 'Kolkata', status: 'Operational', load: 32 },
];

const services = [
    { id: 'llm', name: 'Bhasha-GPT', desc: 'Sovereign LLM', icon: <Zap /> },
    { id: 'vision', name: 'Drishti-AI', desc: 'Computer vision', icon: <Activity /> },
    { id: 'data', name: 'Veda-Lake', desc: 'Unified data lake', icon: <Database /> },
    { id: 'compute', name: 'Agni-Cloud', desc: 'GPU cluster', icon: <Cpu /> },
];

const BharatCloudAIGridView: React.FC = () => {
    return (
        <div className="space-y-12 p-12">
            <h1 className="text-4xl font-black uppercase tracking-tighter">BharatCloud AI Grid</h1>
            
            <section>
                <h3 className="text-xl font-black mb-6 uppercase tracking-widest text-slate-500">Infrastructure Nodes</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {nodes.map((node) => (
                        <motion.div key={node.id} whileHover={{ y: -5 }} className="bg-white border border-slate-100 rounded-[2.5rem] p-8 shadow-sm">
                            <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-slate-900 border border-slate-100 mb-6">
                                <Server size={20} />
                            </div>
                            <h4 className="text-sm font-black text-slate-900 uppercase tracking-widest">{node.name}</h4>
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">{node.region}</p>
                        </motion.div>
                    ))}
                </div>
            </section>

            <section>
                <h3 className="text-xl font-black mb-6 uppercase tracking-widest text-slate-500">Service Modules</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {services.map((service) => (
                        <motion.div key={service.id} whileHover={{ scale: 1.05 }} className="bg-blue-600 rounded-[2.5rem] p-8 text-white shadow-lg">
                            <div className="mb-6">{service.icon}</div>
                            <h3 className="text-xl font-black uppercase tracking-tighter mb-2">{service.name}</h3>
                            <p className="text-[10px] font-bold uppercase tracking-widest opacity-75">{service.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default BharatCloudAIGridView;
