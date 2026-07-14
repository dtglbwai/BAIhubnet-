import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
    Sparkles, BookOpen, Video, 
    MessageSquare, Users, Award, Zap
} from 'lucide-react';

const MariahBrunnerHub: React.FC = () => {
    const [courses] = useState([
        { id: 1, title: 'AI Foundations', level: 'Beginner' },
        { id: 2, title: 'Advanced Prompting', level: 'Advanced' },
        { id: 3, title: 'Business Automation', level: 'Intermediate' },
    ]);

    return (
        <div className="flex-1 bg-pink-50 p-8 text-pink-950 font-sans overflow-y-auto">
            <header className="mb-10">
                <h1 className="text-4xl font-black mb-2 flex items-center gap-3">
                    <Sparkles className="text-pink-600" /> Mariah Brunner AI Hub
                </h1>
                <p className="text-pink-800 text-lg">Learn AI with Mariah - Empowering your digital future.</p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                {[
                    { label: 'Courses', value: '45+', icon: <BookOpen /> },
                    { label: 'Community', value: '10k+', icon: <Users /> },
                    { label: 'Videos', value: '200+', icon: <Video /> },
                    { label: 'Certificates', value: '1.5k', icon: <Award /> },
                ].map((stat, i) => (
                    <motion.div key={i} whileHover={{ y: -5 }} className="bg-white p-6 rounded-3xl border border-pink-100 shadow-sm">
                        <div className="text-pink-600 mb-4">{stat.icon}</div>
                        <h4 className="text-pink-500 text-sm font-bold uppercase">{stat.label}</h4>
                        <p className="text-3xl font-black mt-1">{stat.value}</p>
                    </motion.div>
                ))}
            </div>

            <section>
                <h2 className="text-2xl font-black mb-6 text-pink-950">Featured Learning Paths</h2>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {courses.map(course => (
                        <div key={course.id} className="bg-white p-6 rounded-3xl border border-pink-100 shadow-sm flex flex-col gap-4">
                            <div className="text-pink-600 p-3 bg-pink-100 rounded-2xl w-fit">
                                <Zap />
                            </div>
                            <h3 className="text-xl font-bold">{course.title}</h3>
                            <div className="flex justify-between items-center text-sm text-pink-700 mt-auto pt-4 border-t border-pink-100">
                                <span>{course.level}</span>
                                <span className="bg-pink-100 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                                    <MessageSquare size={12} /> Join
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default MariahBrunnerHub;
