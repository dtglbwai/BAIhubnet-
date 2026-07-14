import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
    Stethoscope, Microscope, Activity, Database, 
    ShieldCheck, HeartPulse
} from 'lucide-react';

const MedviAIHub: React.FC = () => {
    const [diagnostics] = useState([
        { id: 1, type: 'Imaging Analysis', status: 'Complete', result: 'Clear' },
        { id: 2, type: 'Lab Results', status: 'Pending', result: '-' },
        { id: 3, type: 'Patient Records', status: 'Synced', result: 'Verified' },
    ]);

    return (
        <div className="flex-1 bg-slate-50 p-8 text-slate-900 font-sans overflow-y-auto">
            <header className="mb-10">
                <h1 className="text-4xl font-black mb-2 flex items-center gap-3">
                    <Stethoscope className="text-teal-600" /> Medvi AI Hub
                </h1>
                <p className="text-slate-600 text-lg">AI-driven diagnostic assistance and medical insights.</p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                {[
                    { label: 'Scans Analyzed', value: '1.2k', icon: <Microscope /> },
                    { label: 'Patient Data Points', value: '50k+', icon: <Database /> },
                    { label: 'Diagnostic Accuracy', value: '99.2%', icon: <ShieldCheck /> },
                    { label: 'Active Sessions', value: '14', icon: <Activity /> },
                ].map((stat, i) => (
                    <motion.div key={i} whileHover={{ y: -5 }} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
                        <div className="text-teal-600 mb-4">{stat.icon}</div>
                        <h4 className="text-slate-500 text-sm font-bold uppercase">{stat.label}</h4>
                        <p className="text-3xl font-black mt-1">{stat.value}</p>
                    </motion.div>
                ))}
            </div>

            <section>
                <h2 className="text-2xl font-black mb-6">Recent Diagnostics</h2>
                <div className="grid grid-cols-1 gap-4">
                    {diagnostics.map(item => (
                        <div key={item.id} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className="text-teal-600 bg-teal-50 p-3 rounded-2xl">
                                    <HeartPulse />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold">{item.type}</h3>
                                    <span className="text-sm text-slate-500">Status: {item.status}</span>
                                </div>
                            </div>
                            <div className="font-black text-lg bg-slate-100 px-4 py-2 rounded-full">
                                {item.result}
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default MedviAIHub;
