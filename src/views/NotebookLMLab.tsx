import React from 'react';
import { notebookLM } from '../data/notebookLM';
import Layout from '../components/Layout';
import { motion } from 'motion/react';
import { BookOpenText } from 'lucide-react';

const NotebookLMLab: React.FC = () => {
    return (
        <Layout title="10 Ways to Use NotebookLM" onBack={() => {}} showBack={false}>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
                {notebookLM.map((item) => (
                    <motion.div
                        key={item.id}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="bg-white p-6 rounded-3xl shadow-sm border border-blue-100 space-y-3 hover:shadow-blue-50 transition-shadow"
                    >
                        <div className="flex items-center gap-3">
                            <div className="text-blue-600 bg-blue-50 w-8 h-8 rounded-full flex items-center justify-center text-xs font-black">
                                {String(item.id).padStart(2, '0')}
                            </div>
                            <h3 className="font-black text-slate-900">{item.title}</h3>
                        </div>
                        <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                    </motion.div>
                ))}
            </div>
        </Layout>
    );
};

export default NotebookLMLab;
