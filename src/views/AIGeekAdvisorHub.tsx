import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
    Brain, Lightbulb, TrendingUp, Search, 
    BookOpen, CheckCircle, MessageSquare
} from 'lucide-react';

const AIGeekAdvisorHub: React.FC = () => {
    const [adviceTopics] = useState([
        { id: 1, title: 'Top AI Tools for 2026', category: 'General' },
        { id: 2, title: 'Optimizing Agent Workflows', category: 'Technical' },
        { id: 3, title: 'AI Ethics & Compliance', category: 'Business' },
    ]);

    return (
        <div className="flex-1 bg-neutral-950 p-8 text-neutral-100 font-sans overflow-y-auto">
            <header className="mb-10">
                <h1 className="text-4xl font-black mb-2 flex items-center gap-3">
                    <Brain className="text-amber-500" /> AI Geek Advisor
                </h1>
                <p className="text-neutral-400 text-lg">Expert insights, tool reviews, and AI strategy.</p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                {[
                    { label: 'Tools Reviewed', value: '350+', icon: <Search /> },
                    { label: 'Expert Guides', value: '85', icon: <BookOpen /> },
                    { label: 'Market Growth', value: '42%', icon: <TrendingUp /> },
                    { label: 'Advice Given', value: '1.2k', icon: <MessageSquare /> },
                ].map((stat, i) => (
                    <motion.div key={i} whileHover={{ y: -5 }} className="bg-neutral-900 p-6 rounded-3xl border border-neutral-800">
                        <div className="text-amber-500 mb-4">{stat.icon}</div>
                        <h4 className="text-neutral-400 text-sm font-bold uppercase">{stat.label}</h4>
                        <p className="text-3xl font-black mt-1">{stat.value}</p>
                    </motion.div>
                ))}
            </div>

            <section>
                <h2 className="text-2xl font-black mb-6">Latest Advisor Insights</h2>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {adviceTopics.map(topic => (
                        <div key={topic.id} className="bg-neutral-900 p-6 rounded-3xl border border-neutral-800 flex flex-col gap-4">
                            <div className="text-amber-500 p-3 bg-amber-500/10 rounded-2xl w-fit">
                                <Lightbulb />
                            </div>
                            <h3 className="text-xl font-bold">{topic.title}</h3>
                            <div className="flex justify-between items-center text-sm text-neutral-400 mt-auto pt-4 border-t border-neutral-800">
                                <span>{topic.category}</span>
                                <span className="bg-neutral-800 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                                    <CheckCircle size={12} /> Read
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default AIGeekAdvisorHub;
