import React from 'react';
import { ragEvolution } from '../data/ragEvolution';
import Layout from '../components/Layout';
import { motion } from 'motion/react';
import { Zap, Network, BrainCircuit } from 'lucide-react';

const icons = [Zap, Network, BrainCircuit];

const RAGEvolutionLab: React.FC = () => {
    return (
        <Layout title="RAG Evolution: Classic vs Graph vs Agentic" onBack={() => {}} showBack={false}>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {ragEvolution.map((rag, index) => {
                    const Icon = icons[index];
                    const borderColor = rag.theme === 'blue' ? 'border-blue-200' : rag.theme === 'green' ? 'border-green-200' : 'border-purple-200';
                    const bgColor = rag.theme === 'blue' ? 'bg-blue-50' : rag.theme === 'green' ? 'bg-green-50' : 'bg-purple-50';
                    const textColor = rag.theme === 'blue' ? 'text-blue-900' : rag.theme === 'green' ? 'text-green-900' : 'text-purple-900';
                    
                    return (
                        <motion.div
                            key={rag.type}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className={`p-6 rounded-3xl border ${bgColor} ${borderColor} space-y-6`}
                        >
                            <div className="flex items-center gap-3">
                                <div className={`p-3 rounded-2xl bg-white ${textColor} shadow-sm`}>
                                    <Icon size={24} />
                                </div>
                                <h3 className={`font-black text-2xl uppercase tracking-tighter ${textColor}`}>{rag.type}</h3>
                            </div>
                            
                            <div className="text-xs font-bold text-slate-500 uppercase tracking-widest">{rag.tagline}</div>
                            
                            <div className="space-y-2">
                                {rag.steps.map((step, i) => (
                                    <div key={i} className="bg-white/50 p-2 rounded-lg border border-black/5 text-xs font-medium text-slate-700">
                                        {i + 1}. {step}
                                    </div>
                                ))}
                            </div>

                            <div className="space-y-4 pt-4 border-t border-black/5">
                                <div>
                                    <h4 className="font-black text-slate-900 text-sm mb-1">Best For:</h4>
                                    <ul className="list-disc list-inside text-xs text-slate-600">
                                        {rag.bestFor.map((item, i) => <li key={i}>{item}</li>)}
                                    </ul>
                                </div>
                                <div>
                                    <h4 className="font-black text-slate-900 text-sm mb-1">Strengths:</h4>
                                    <p className="text-xs text-slate-600 italic">{rag.strengths}</p>
                                </div>
                                <div>
                                    <h4 className="font-black text-slate-900 text-sm mb-1">Limitation:</h4>
                                    <p className="text-xs text-rose-700 font-bold">{rag.limitations}</p>
                                </div>
                            </div>
                        </motion.div>
                    );
                })}
            </div>
        </Layout>
    );
};

export default RAGEvolutionLab;
