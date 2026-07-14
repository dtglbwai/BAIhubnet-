import React from 'react';
import { productivityTools } from '../data/productivityTools';
import Layout from '../components/Layout';
import { motion } from 'motion/react';
import { LayoutGrid } from 'lucide-react';

const ProductivityToolsHub: React.FC = () => {
    return (
        <Layout title="100 AI Tools For Productivity" onBack={() => {}} showBack={false}>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {productivityTools.map((cat, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                        className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 space-y-4 hover:shadow-md transition-shadow"
                    >
                        <div className="flex items-center gap-3">
                            <LayoutGrid className="text-indigo-600" size={20} />
                            <h3 className="font-black text-lg text-slate-900 uppercase tracking-tight">{cat.category}</h3>
                        </div>
                        <ul className="space-y-2">
                            {cat.tools.map((tool, i) => (
                                <li key={i} className="text-sm text-slate-600 bg-slate-50 p-2 rounded-lg font-medium">
                                    {tool}
                                </li>
                            ))}
                        </ul>
                    </motion.div>
                ))}
            </div>
        </Layout>
    );
};

export default ProductivityToolsHub;
