import React from 'react';
import { aiGuardrails } from '../data/aiGuardrails';
import Layout from '../components/Layout';
import { motion } from 'motion/react';
import { Shield } from 'lucide-react';

const AIGuardrailsLab: React.FC = () => {
    return (
        <Layout title="AI Guardrail Categories" onBack={() => {}} showBack={false}>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {aiGuardrails.map((cat, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                        className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 space-y-4 hover:shadow-md transition-shadow"
                    >
                        <div className="flex items-center gap-3">
                            <Shield className="text-emerald-600" size={20} />
                            <h3 className="font-black text-lg text-slate-900 uppercase tracking-tight">{cat.category}</h3>
                        </div>
                        <ul className="grid grid-cols-2 gap-2">
                            {cat.items.map((item, i) => (
                                <li key={i} className="text-xs text-slate-600 bg-slate-50 p-2 rounded-lg font-medium">
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </motion.div>
                ))}
            </div>
        </Layout>
    );
};

export default AIGuardrailsLab;
