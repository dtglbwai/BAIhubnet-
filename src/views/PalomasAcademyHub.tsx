import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
    BookOpen, Layers, PlayCircle, Award, Users, Sparkles
} from 'lucide-react';

const PalomasAcademyHub: React.FC = () => {
    const [courses] = useState([
        { id: 1, title: 'AI Agent Fundamentals', instructor: 'Palomas', level: 'Beginner' },
        { id: 2, title: 'Advanced Workflow Automation', instructor: 'Palomas', level: 'Advanced' },
        { id: 3, title: 'Prompt Engineering Mastery', instructor: 'Palomas', level: 'Intermediate' },
    ]);

    return (
        <div className="flex-1 bg-slate-950 p-8 text-white font-sans overflow-y-auto">
            <header className="mb-10">
                <h1 className="text-4xl font-black mb-2 flex items-center gap-3">
                    <Sparkles className="text-indigo-500" /> Palomas AI Academy
                </h1>
                <p className="text-slate-400 text-lg">Master the next generation of AI tools and automation.</p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                {[
                    { label: 'Enrolled Students', value: '12,450', icon: <Users /> },
                    { label: 'Active Courses', value: '24', icon: <BookOpen /> },
                    { label: 'Expert Modules', value: '108', icon: <Layers /> },
                    { label: 'Completion Rate', value: '94%', icon: <Award /> },
                ].map((stat, i) => (
                    <motion.div key={i} whileHover={{ y: -5 }} className="bg-slate-900 p-6 rounded-3xl border border-slate-800">
                        <div className="text-indigo-500 mb-4">{stat.icon}</div>
                        <h4 className="text-slate-400 text-sm font-bold uppercase">{stat.label}</h4>
                        <p className="text-3xl font-black mt-1">{stat.value}</p>
                    </motion.div>
                ))}
            </div>

            <section>
                <h2 className="text-2xl font-black mb-6">Featured Curriculum</h2>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {courses.map(course => (
                        <div key={course.id} className="bg-slate-900 p-6 rounded-3xl border border-slate-800 flex flex-col gap-4">
                            <div className="text-indigo-500 p-3 bg-indigo-500/10 rounded-2xl w-fit">
                                <PlayCircle />
                            </div>
                            <h3 className="text-xl font-bold">{course.title}</h3>
                            <div className="flex justify-between items-center text-sm text-slate-400 mt-auto pt-4 border-t border-slate-800">
                                <span>{course.instructor}</span>
                                <span className="bg-slate-800 px-3 py-1 rounded-full text-xs font-bold">{course.level}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default PalomasAcademyHub;
