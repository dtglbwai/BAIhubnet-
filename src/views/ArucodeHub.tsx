import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
    Code, FileCode, Zap, Layers, PlayCircle, Coffee
} from 'lucide-react';

const ArucodeHub: React.FC = () => {
    const [tutorials] = useState([
        { id: 1, title: 'React 19 Hooks Guide', level: 'Intermediate', duration: '25m' },
        { id: 2, title: 'Building AI Agents', level: 'Advanced', duration: '45m' },
        { id: 3, title: 'Automation with Python', level: 'Beginner', duration: '30m' },
    ]);

    return (
        <div className="flex-1 bg-zinc-950 p-8 text-zinc-100 font-sans overflow-y-auto">
            <header className="mb-10">
                <h1 className="text-4xl font-black mb-2 flex items-center gap-3">
                    <Code className="text-sky-500" /> Arucode Hub
                </h1>
                <p className="text-zinc-400 text-lg">Coding tutorials, AI projects, and automation blueprints.</p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                {[
                    { label: 'Coding Tutorials', value: '150+', icon: <FileCode /> },
                    { label: 'Active Projects', value: '42', icon: <Layers /> },
                    { label: 'Automation Scripts', value: '89', icon: <Zap /> },
                    { label: 'Community Members', value: '5k+', icon: <Coffee /> },
                ].map((stat, i) => (
                    <motion.div key={i} whileHover={{ y: -5 }} className="bg-zinc-900 p-6 rounded-3xl border border-zinc-800">
                        <div className="text-sky-500 mb-4">{stat.icon}</div>
                        <h4 className="text-zinc-400 text-sm font-bold uppercase">{stat.label}</h4>
                        <p className="text-3xl font-black mt-1">{stat.value}</p>
                    </motion.div>
                ))}
            </div>

            <section>
                <h2 className="text-2xl font-black mb-6">Latest Tutorials</h2>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {tutorials.map(tutorial => (
                        <div key={tutorial.id} className="bg-zinc-900 p-6 rounded-3xl border border-zinc-800 flex flex-col gap-4">
                            <div className="text-sky-500 p-3 bg-sky-500/10 rounded-2xl w-fit">
                                <PlayCircle />
                            </div>
                            <h3 className="text-xl font-bold">{tutorial.title}</h3>
                            <div className="flex justify-between items-center text-sm text-zinc-400 mt-auto pt-4 border-t border-zinc-800">
                                <span>{tutorial.duration}</span>
                                <span className="bg-zinc-800 px-3 py-1 rounded-full text-xs font-bold">{tutorial.level}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default ArucodeHub;
