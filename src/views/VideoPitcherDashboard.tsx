import React from 'react';
import { 
    Briefcase, 
    Users, 
    FileText, 
    Award, 
    Video
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

const stats = [
    { title: 'Total Jobs', val: '24', icon: <Briefcase />, color: 'text-amber-500' },
    { title: 'Total Applicants', val: '312', icon: <Users />, color: 'text-sky-500' },
    { title: 'Assessments', val: '186', icon: <FileText />, color: 'text-emerald-500' },
    { title: 'Hires', val: '32', icon: <Award />, color: 'text-indigo-500' },
];

const applicantData = [
    { name: 'May 1', count: 120 },
    { name: 'May 8', count: 150 },
    { name: 'May 15', count: 140 },
    { name: 'May 22', count: 180 },
    { name: 'May 29', count: 210 },
];

const skillData = [
    { skill: 'Communication', level: 92 },
    { skill: 'Problem Solving', level: 88 },
    { skill: 'Leadership', level: 75 },
    { skill: 'Technical', level: 70 },
    { skill: 'Teamwork', level: 68 },
];

const VideoPitcherDashboard: React.FC = () => {
    return (
        <div className="p-8 space-y-8 bg-slate-50 min-h-screen">
            <header className="flex justify-between items-center">
                <div className="space-y-1">
                    <h1 className="text-3xl font-black text-slate-950 tracking-tighter">videopitcher</h1>
                    <p className="text-slate-600 font-medium">Your All-in-One AI Hiring Platform</p>
                </div>
                <button className="bg-slate-950 text-white font-bold px-6 py-3 rounded-xl hover:bg-slate-800 transition">
                    Start Hiring Smarter Today →
                </button>
            </header>

            <section className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {stats.map((stat, i) => (
                    <div key={i} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
                        <div className={`p-3 bg-slate-50 rounded-2xl w-fit ${stat.color} mb-4`}>
                            {stat.icon}
                        </div>
                        <h3 className="text-sm font-bold text-slate-500">{stat.title}</h3>
                        <p className="text-2xl font-black text-slate-950 mt-1">{stat.val}</p>
                    </div>
                ))}
            </section>

            <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
                    <h3 className="font-black text-slate-950 mb-6">Applicants Overview</h3>
                    <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={applicantData}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                <XAxis dataKey="name" />
                                <YAxis />
                                <Tooltip />
                                <Area type="monotone" dataKey="count" stroke="#0ea5e9" fill="#e0f2fe" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
                    <h3 className="font-black text-slate-950 mb-6">Top Skills</h3>
                    <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={skillData} layout="vertical">
                                <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                                <XAxis type="number" domain={[0, 100]} />
                                <YAxis dataKey="skill" type="category" width={100} />
                                <Tooltip />
                                <Bar dataKey="level" fill="#6366f1" radius={[0, 4, 4, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </section>
            
            <section className="bg-amber-100 p-8 rounded-3xl border border-amber-200 shadow-sm flex items-center justify-between">
                <div>
                    <h3 className="text-2xl font-black text-amber-950">For the First 50 Users Only!</h3>
                    <p className="text-amber-800 font-medium">Get 20 FREE Video Assessments + Lifetime FREE Text Assessments with AI Analysis.</p>
                </div>
                <div className="flex gap-4 text-amber-950 font-bold">
                    <div className="flex items-center gap-2"><Video /> 20 FREE</div>
                    <div className="flex items-center gap-2"><FileText /> Lifetime FREE</div>
                </div>
            </section>
        </div>
    );
};

export default VideoPitcherDashboard;
