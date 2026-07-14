import React from 'react';
import { Target, AlignLeft, BarChart, Type, Brain, Eye } from 'lucide-react';

const TIPS = [
    {
        title: 'Avoide Generic Objective Statements',
        description: 'Move beyond "Seeking a challenging role." Focus on: where I\'ve been, where I am, and where I\'m going.',
        icon: <Target className="text-red-500" />
    },
    {
        title: 'Break Walls of Text',
        description: 'Recruiters scan rather than read. Use short bullet points (3-5 per role) with plenty of whitespace.',
        icon: <AlignLeft className="text-orange-500" />
    },
    {
        title: 'List Results, Not Duties',
        description: 'Don\'t just list responsibilities. Use the PAR (Problem, Action, Result) method to show impact (e.g., "Increased open rates by 15%").',
        icon: <BarChart className="text-amber-500" />
    },
    {
        title: 'Consistent Formatting',
        description: 'Stick to one font and a clear H1/H2/H3 structure. Clean alignment improves readability.',
        icon: <Type className="text-green-500" />
    },
    {
        title: 'Skip Buzzword Stuffing',
        description: 'Avoid vague terms like "team player." List specific tools and mirror keywords from the job description.',
        icon: <Brain className="text-blue-500" />
    },
    {
        title: 'Clear Visual Hierarchy',
        description: 'Order your CV logically: Summary, Experience, then Education. Keep hobbies brief for the coffee chat.',
        icon: <Eye className="text-purple-500" />
    }
];

const CvTipsDashboard: React.FC = () => {
    return (
        <div className="p-8 space-y-8 bg-slate-50 min-h-screen">
            <header className="space-y-2">
                <h1 className="text-3xl font-black text-slate-950 tracking-tighter">CV OPTIMIZATION GUIDE</h1>
                <p className="text-slate-600 font-medium">6 mistakes recruiters wish you knew to make your CV impossible to skip.</p>
            </header>

            <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {TIPS.map((tip, i) => (
                    <div key={i} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex flex-col gap-4">
                        <div className="p-3 bg-slate-100 rounded-2xl w-fit">
                            {tip.icon}
                        </div>
                        <div>
                            <h3 className="font-black text-slate-950 text-lg">{tip.title}</h3>
                            <p className="text-sm text-slate-600 mt-1">{tip.description}</p>
                        </div>
                    </div>
                ))}
            </section>
        </div>
    );
};

export default CvTipsDashboard;
