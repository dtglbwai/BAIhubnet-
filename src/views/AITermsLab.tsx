import React from 'react';
import { aiTerms } from '../data/aiTerms';
import Layout from '../components/Layout';
import { motion } from 'motion/react';

const AITermsLab: React.FC = () => {
    return (
        <Layout title="AI Terms 2026" onBack={() => {}} showBack={false}>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {aiTerms.map((term) => (
                    <motion.div
                        key={term.id}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow"
                    >
                        <div className="flex items-center gap-3 mb-3">
                            <span className="text-2xl font-black text-indigo-600 bg-indigo-50 w-10 h-10 rounded-xl flex items-center justify-center">
                                {term.id}
                            </span>
                            <h3 className="font-black text-lg text-slate-900 tracking-tight">{term.term}</h3>
                        </div>
                        <p className="text-sm text-slate-600 leading-relaxed">{term.def}</p>
                    </motion.div>
                ))}
            </div>
        </Layout>
    );
};

export default AITermsLab;
