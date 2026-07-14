import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
    GraduationCap, Target, BarChart3, 
    BookOpen, Zap, Award, Code, Bot
} from 'lucide-react';

const SkillwynHub: React.FC = () => {
    const [skills] = useState([
        { id: 1, title: 'AI Prompt Engineering', level: 'Advanced', progress: 85 },
        { id: 2, title: 'Full-Stack Development', level: 'Intermediate', progress: 60 },
        { id: 3, title: 'DevOps & CI/CD', level: 'Beginner', progress: 40 },
    ]);

    return (
        <div className="flex-1 bg-violet-950 p-8 text-violet-100 font-sans overflow-y-auto">
            <header className="mb-10">
                <h1 className="text-4xl font-black mb-2 flex items-center gap-3">
                    <GraduationCap className="text-violet-300" /> Skillwyn Hub
                </h1>
                <p className="text-violet-300 text-lg">Master new skills, track progress, and unlock potential.</p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                {[
                    { label: 'Skills Mastered', value: '24', icon: <Award /> },
                    { label: 'Active Projects', value: '12', icon: <Target /> },
                    { label: 'Learning Hours', value: '450+', icon: <BookOpen /> },
                    { label: 'Growth Trend', value: '+15%', icon: <BarChart3 /> },
                ].map((stat, i) => (
                    <motion.div key={i} whileHover={{ y: -5 }} className="bg-violet-900 p-6 rounded-3xl border border-violet-800">
                        <div className="text-violet-300 mb-4">{stat.icon}</div>
                        <h4 className="text-violet-300/70 text-sm font-bold uppercase">{stat.label}</h4>
                        <p className="text-3xl font-black mt-1">{stat.value}</p>
                    </motion.div>
                ))}
            </div>

            <section>
                <h2 className="text-2xl font-black mb-6">Learning Dashboard</h2>
                <div className="grid grid-cols-1 gap-4">
                    {skills.map(skill => (
                        <div key={skill.id} className="bg-violet-900 p-6 rounded-3xl border border-violet-800 flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className="text-violet-300 bg-violet-300/10 p-3 rounded-2xl">
                                    <Zap />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold">{skill.title}</h3>
                                    <span className="text-sm text-violet-300/70">{skill.level}</span>
                                </div>
                            </div>
                            <div className="w-48 bg-violet-950 rounded-full h-3">
                                <div className="bg-violet-400 h-3 rounded-full" style={{ width: `${skill.progress}%` }}></div>
                            </div>
                            <span className="font-black text-lg">{skill.progress}%</span>
                        </div>
                    ))}
                </div>
            </section>
            <section className="mt-12">
                <h2 className="text-2xl font-black mb-6">Career with Harish Resources</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {[
                        { title: 'Job Search Strategy', icon: <Target /> },
                        { title: 'Interview Prep', icon: <Zap /> },
                        { title: 'Resume Builder', icon: <GraduationCap /> },
                    ].map((tool, i) => (
                        <div key={i} className="bg-violet-900 p-6 rounded-3xl border border-violet-800 flex items-center gap-4">
                            <div className="text-violet-300 bg-violet-300/10 p-3 rounded-2xl">
                                {tool.icon}
                            </div>
                            <h3 className="text-lg font-bold">{tool.title}</h3>
                        </div>
                    ))}
                </div>
            </section>
            <section className="mt-12">
                <h2 className="text-2xl font-black mb-6">HaiderTech Resources</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {[
                        { title: 'Web Development Guides', icon: <Code /> },
                        { title: 'Coding Tips & Tricks', icon: <Zap /> },
                        { title: 'Project Walkthroughs', icon: <BookOpen /> },
                    ].map((tool, i) => (
                        <div key={i} className="bg-violet-900 p-6 rounded-3xl border border-violet-800 flex items-center gap-4">
                            <div className="text-violet-300 bg-violet-300/10 p-3 rounded-2xl">
                                {tool.icon}
                            </div>
                            <h3 className="text-lg font-bold">{tool.title}</h3>
                        </div>
                    ))}
                </div>
            </section>
            <section className="mt-12">
                <h2 className="text-2xl font-black mb-6">AI with Ankit Resources</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {[
                        { title: 'WhatsApp AI Agent', icon: <Bot /> },
                        { title: 'n8n Installation Guide', icon: <Code /> },
                        { title: 'Voice & Image Parsing', icon: <Zap /> },
                    ].map((tool, i) => (
                        <div key={i} className="bg-violet-900 p-6 rounded-3xl border border-violet-800 flex items-center gap-4">
                            <div className="text-violet-300 bg-violet-300/10 p-3 rounded-2xl">
                                {tool.icon}
                            </div>
                            <h3 className="text-lg font-bold">{tool.title}</h3>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default SkillwynHub;
