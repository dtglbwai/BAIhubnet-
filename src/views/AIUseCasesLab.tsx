import React from 'react';
import { aiUseCases } from '../data/aiUseCases';
import Layout from '../components/Layout';
import { motion } from 'motion/react';
import { Network } from 'lucide-react';

const AIUseCasesLab: React.FC = () => {
    return (
        <Layout title="Real-World AI Use Cases" onBack={() => {}} showBack={false}>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {aiUseCases.map((cat, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 space-y-4 hover:shadow-md transition-shadow"
                    >
                        <div className="flex items-center gap-3">
                            <Network className="text-purple-600" size={20} />
                            <h3 className="font-black text-lg text-slate-900 uppercase tracking-tight">{cat.category}</h3>
                        </div>
                        <ul className="space-y-2">
                            {cat.cases.map((caseItem, i) => (
                                <li key={i} className="text-sm text-slate-600 bg-slate-50 p-3 rounded-lg font-medium border border-slate-100">
                                    {caseItem}
                                </li>
                            ))}
                        </ul>
                    </motion.div>
                ))}
            </div>
        </Layout>
    );
};

export default AIUseCasesLab;
