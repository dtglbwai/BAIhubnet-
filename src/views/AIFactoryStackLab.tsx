import React from 'react';
import { aiFactoryStack } from '../data/aiFactoryStack';
import Layout from '../components/Layout';
import { motion } from 'motion/react';
import { Brain, Search, Database, Bot, Zap, Shield, CheckSquare } from 'lucide-react';

const icons = [Brain, Search, Database, Bot, Zap, Shield, CheckSquare];

const AIFactoryStackLab: React.FC = () => {
    return (
        <Layout title="The AI Factory Stack" onBack={() => {}} showBack={false}>
            <div className="max-w-4xl mx-auto space-y-6">
                {aiFactoryStack.map((item, index) => {
                    const Icon = icons[index];
                    return (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex items-center gap-6"
                        >
                            <div className="bg-indigo-50 p-4 rounded-2xl text-indigo-600">
                                <Icon size={32} />
                            </div>
                            <div className="flex-1">
                                <div className="flex items-baseline gap-2 mb-1">
                                    <h3 className="font-black text-2xl text-slate-900 tracking-tight">{item.title}</h3>
                                    <span className="text-sm text-slate-500 font-medium italic">{item.subtitle}</span>
                                </div>
                                <p className="text-slate-600 mb-3">{item.desc}</p>
                                <div className="inline-block bg-slate-900 text-white text-xs font-black px-3 py-1 rounded-full tracking-widest">
                                    {item.output}
                                </div>
                            </div>
                        </motion.div>
                    );
                })}
            </div>
        </Layout>
    );
};

export default AIFactoryStackLab;
