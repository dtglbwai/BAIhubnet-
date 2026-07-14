import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
    Code, Video, BookOpen, Users, 
    Award, Layers, PlayCircle
} from 'lucide-react';

const SanskarPrajapatiHub: React.FC = () => {
    const [tutorials] = useState([
        { id: 1, title: 'Mastering JavaScript', status: 'In Progress' },
        { id: 2, title: 'React Fundamentals', status: 'Completed' },
        { id: 3, title: 'Backend API Design', status: 'Upcoming' },
    ]);

    return (
        <div className="flex-1 bg-amber-50 p-8 text-amber-950 font-sans overflow-y-auto">
            <header className="mb-10">
                <h1 className="text-4xl font-black mb-2 flex items-center gap-3">
                    <Code className="text-amber-600" /> Sanskar Prajapati Hub
                </h1>
                <p className="text-amber-800 text-lg">Tech tutorials, coding insights, and development guides.</p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                {[
                    { label: 'Total Videos', value: '150+', icon: <Video /> },
                    { label: 'Subscribers', value: '50k+', icon: <Users /> },
                    { label: 'Tutorial Series', value: '15', icon: <Layers /> },
                    { label: 'Certificates', value: '2k', icon: <Award /> },
                ].map((stat, i) => (
                    <motion.div key={i} whileHover={{ y: -5 }} className="bg-white p-6 rounded-3xl border border-amber-100 shadow-sm">
                        <div className="text-amber-600 mb-4">{stat.icon}</div>
                        <h4 className="text-amber-500 text-sm font-bold uppercase">{stat.label}</h4>
                        <p className="text-3xl font-black mt-1">{stat.value}</p>
                    </motion.div>
                ))}
            </div>

            <section>
                <h2 className="text-2xl font-black mb-6 text-amber-950">Learning Series</h2>
                <div className="grid grid-cols-1 gap-4">
                    {tutorials.map(tutorial => (
                        <div key={tutorial.id} className="bg-white p-6 rounded-3xl border border-amber-100 shadow-sm flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className="text-amber-600 bg-amber-100 p-3 rounded-2xl">
                                    <BookOpen />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold">{tutorial.title}</h3>
                                    <span className="text-sm text-amber-700">Status: {tutorial.status}</span>
                                </div>
                            </div>
                            <button className="bg-amber-600 text-white px-4 py-2 rounded-full text-xs font-bold flex items-center gap-2 hover:bg-amber-700 transition">
                                <PlayCircle size={14} /> Watch
                            </button>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default SanskarPrajapatiHub;
