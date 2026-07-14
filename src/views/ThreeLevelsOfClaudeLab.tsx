import React from 'react';
import { threeLevelsOfClaude } from '../data/threeLevelsOfClaude';
import Layout from '../components/Layout';
import { motion } from 'motion/react';
import { BookOpen, Briefcase, Zap } from 'lucide-react';

const icons = [BookOpen, Briefcase, Zap];

const ThreeLevelsOfClaudeLab: React.FC = () => {
    return (
        <Layout title="3 Levels Of Claude" onBack={() => {}} showBack={false}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {threeLevelsOfClaude.map((level, index) => {
                    const Icon = icons[index];
                    return (
                        <motion.div
                            key={level.level}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className={`p-6 rounded-3xl border ${level.color} ${level.borderColor} space-y-6`}
                        >
                            <div className="flex items-center gap-3">
                                <div className={`p-3 rounded-2xl bg-white ${level.iconColor} shadow-sm`}>
                                    <Icon size={24} />
                                </div>
                                <h3 className={`font-black text-2xl uppercase tracking-tighter ${level.textColor}`}>{level.level}</h3>
                            </div>
                            
                            <div className="space-y-4">
                                {level.items.map((item, i) => (
                                    <div key={i} className="bg-white/50 p-4 rounded-xl border border-black/5 shadow-sm">
                                        <h4 className="font-black text-slate-900 text-sm mb-1">{item.title}</h4>
                                        <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    );
                })}
            </div>
        </Layout>
    );
};

export default ThreeLevelsOfClaudeLab;
