import React from 'react';
import { aiComparisons } from '../data/aiComparisons';
import Layout from '../components/Layout';
import { motion } from 'motion/react';
import { Check, X, Star } from 'lucide-react';

const AIComparisonsLab: React.FC = () => {
    return (
        <Layout title="Smartest AIs of 2026: Feature Breakdown" onBack={() => {}} showBack={false}>
            <div className="overflow-x-auto bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
                <table className="w-full text-sm text-left">
                    <thead>
                        <tr className="text-slate-500 uppercase text-xs">
                            <th className="p-4">Capability</th>
                            {aiComparisons.models.map(model => <th key={model} className="p-4 text-center">{model}</th>)}
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {aiComparisons.capabilities.map((cap, i) => (
                            <tr key={i}>
                                <td className="p-4 font-bold text-slate-900">{cap.name}</td>
                                {cap.ratings.map((rating, j) => (
                                    <td key={j} className="p-4 text-center">
                                        <div className="flex justify-center">
                                            {rating === true && <Check className="text-emerald-500" size={18} />}
                                            {rating === false && <X className="text-rose-500" size={18} />}
                                            {rating === 'star' && <Star className="text-amber-500" size={18} />}
                                        </div>
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </Layout>
    );
};

export default AIComparisonsLab;
