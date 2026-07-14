import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
    Briefcase, Sparkles, Wand2, FileText, 
    CheckCircle2, Clock, XCircle, Search, 
    Filter, ArrowUpRight, Settings, Play,
    Bot, Database, Layout, Shield, Target,
    BarChart3, Layers, FileSearch, Zap
} from 'lucide-react';

interface JobApplication {
    id: string;
    company: string;
    role: string;
    status: 'Applied' | 'Interviewing' | 'Rejected' | 'Offer';
    date: string;
    score: number;
}

const JobAutomationLab: React.FC = () => {
    const [activeTab, setActiveTab] = useState<'dashboard' | 'auto_apply' | 'resume' | 'scrapper'>('dashboard');
    const [isAutomationRunning, setIsAutomationRunning] = useState(false);
    const [preferredLocation, setPreferredLocation] = useState('Remote / New York');
    const [careerInterest, setCareerInterest] = useState('AI & Machine Learning');
    const [resumeFile, setResumeFile] = useState<string | null>(null);

    const stats = [
        { label: 'Applications sent', value: '1,284', icon: <Briefcase className="text-blue-500" /> },
        { label: 'Interviews secured', value: '42', icon: <CheckCircle2 className="text-emerald-500" /> },
        { label: 'Optimization Score', value: '94%', icon: <Sparkles className="text-amber-500" /> },
        { label: 'Time Saved', value: '320h', icon: <Clock className="text-indigo-500" /> },
    ];

    const recentApplications: JobApplication[] = [
        { id: '1', company: 'TechFlow', role: 'Senior AI Engineer', status: 'Interviewing', date: '2h ago', score: 98 },
        { id: '2', company: 'CloudScale', role: 'Full Stack Developer', status: 'Applied', date: '5h ago', score: 85 },
        { id: '3', company: 'Nova Labs', role: 'Product Manager', status: 'Rejected', date: '1d ago', score: 92 },
        { id: '4', company: 'DataSync', role: 'Machine Learning Lead', status: 'Offer', date: '3d ago', score: 95 },
    ];

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center text-white shadow-xl rotate-3">
                        <Briefcase size={28} />
                    </div>
                    <div>
                        <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tighter flex items-center">
                            JobFlow AI
                            <div className="ml-3 px-2 py-0.5 bg-blue-100 text-blue-600 text-[8px] font-black rounded-full uppercase tracking-widest">
                                Automation Hub
                            </div>
                        </h2>
                        <p className="text-slate-400 font-bold uppercase tracking-[0.2em] text-[10px] mt-1">
                            GitHub-Scale Career Automation Engine
                        </p>
                    </div>
                </div>
                
                <nav className="flex items-center space-x-2 bg-slate-100/50 p-1.5 rounded-2xl border border-slate-200/50 backdrop-blur-md">
                    {(['dashboard', 'auto_apply', 'resume', 'scrapper'] as const).map(tab => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                                activeTab === tab 
                                ? 'bg-white text-blue-600 shadow-sm border border-slate-200' 
                                : 'text-slate-400 hover:text-slate-600'
                            }`}
                        >
                            {tab.replace('_', ' ')}
                        </button>
                    ))}
                </nav>
            </header>

            <AnimatePresence mode="wait">
                {activeTab === 'dashboard' && (
                    <motion.div 
                        key="dashboard"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="space-y-8"
                    >
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            {stats.map((stat, i) => (
                                <div key={i} className="bg-white border border-slate-100 rounded-[2.5rem] p-8 shadow-sm hover:shadow-xl transition-all group">
                                    <div className="flex items-center justify-between mb-4">
                                        <div className="p-3 bg-slate-50 rounded-2xl group-hover:scale-110 transition-transform">
                                            {stat.icon}
                                        </div>
                                        <ArrowUpRight size={16} className="text-slate-300 group-hover:text-blue-500 transition-colors" />
                                    </div>
                                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">{stat.label}</p>
                                    <p className="text-3xl font-black text-slate-900 tracking-tight">{stat.value}</p>
                                </div>
                            ))}
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                            <div className="lg:col-span-2 bg-white border border-slate-100 rounded-[3rem] p-10 shadow-sm">
                                <div className="flex items-center justify-between mb-10">
                                    <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight">Real-time Pipeline</h3>
                                    <div className="flex items-center space-x-2">
                                        <button className="p-3 bg-slate-50 text-slate-400 rounded-2xl hover:text-blue-600 transition-colors">
                                            <Search size={20} />
                                        </button>
                                        <button className="p-3 bg-slate-50 text-slate-400 rounded-2xl hover:text-blue-600 transition-colors">
                                            <Filter size={20} />
                                        </button>
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    {recentApplications.map((app) => (
                                        <div key={app.id} className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 bg-slate-50/50 rounded-3xl border border-transparent hover:border-blue-100 hover:bg-white hover:shadow-sm transition-all group">
                                            <div className="flex items-center space-x-4">
                                                <div className="w-12 h-12 bg-white border border-slate-100 rounded-2xl flex items-center justify-center font-black text-blue-600 text-lg">
                                                    {app.company[0]}
                                                </div>
                                                <div>
                                                    <h4 className="text-sm font-black text-slate-900 uppercase tracking-tight">{app.role}</h4>
                                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{app.company} • {app.date}</p>
                                                </div>
                                            </div>
                                            <div className="flex items-center space-x-6">
                                                <div className="text-right">
                                                    <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest mb-1">Match Score</p>
                                                    <div className="flex items-center space-x-2">
                                                        <div className="h-1.5 w-16 bg-slate-200 rounded-full overflow-hidden">
                                                            <div className="h-full bg-blue-500" style={{ width: `${app.score}%` }} />
                                                        </div>
                                                        <span className="text-[10px] font-black text-slate-900">{app.score}%</span>
                                                    </div>
                                                </div>
                                                <div className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest ${
                                                    app.status === 'Offer' ? 'bg-emerald-100 text-emerald-600' :
                                                    app.status === 'Interviewing' ? 'bg-amber-100 text-amber-600' :
                                                    app.status === 'Rejected' ? 'bg-rose-100 text-rose-600' :
                                                    'bg-blue-100 text-blue-600'
                                                }`}>
                                                    {app.status}
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="space-y-6">
                                <div className="bg-slate-900 rounded-[3rem] p-10 text-white relative overflow-hidden group">
                                    <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:rotate-12 transition-transform duration-700">
                                        <Bot size={120} />
                                    </div>
                                    <div className="relative z-10 space-y-6">
                                        <h3 className="text-2xl font-black uppercase tracking-tighter text-blue-400 leading-tight">AI Agent <br /> Status</h3>
                                        <div className="space-y-4">
                                            <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/10">
                                                <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Current Task</span>
                                                <span className="text-[10px] font-black uppercase tracking-widest text-emerald-400">Optimizing CV</span>
                                            </div>
                                            <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/10">
                                                <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Queue</span>
                                                <span className="text-[10px] font-black uppercase tracking-widest text-white">12 Applications</span>
                                            </div>
                                        </div>
                                        <button 
                                            onClick={() => setIsAutomationRunning(!isAutomationRunning)}
                                            className={`w-full py-5 rounded-[2rem] font-black uppercase tracking-[0.2em] text-xs transition-all shadow-lg flex items-center justify-center space-x-3 ${
                                                isAutomationRunning 
                                                ? 'bg-rose-600 hover:bg-rose-500 shadow-rose-900/20' 
                                                : 'bg-blue-600 hover:bg-blue-500 shadow-blue-900/20'
                                            }`}
                                        >
                                            {isAutomationRunning ? <XCircle size={18} /> : <Play size={18} />}
                                            <span>{isAutomationRunning ? 'Stop Engine' : 'Resume Engine'}</span>
                                        </button>
                                    </div>
                                </div>

                                <div className="bg-white border border-slate-100 rounded-[3rem] p-8 shadow-sm">
                                    <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-6 flex items-center space-x-2">
                                        <Zap size={14} className="text-amber-500" />
                                        <span>Quick Actions</span>
                                    </h4>
                                    <div className="space-y-3">
                                        {['Generate Cover Letter', 'Scan LinkedIn', 'Upload Resume V2', 'Export CSV Data'].map((action, i) => (
                                            <button key={i} className="w-full flex items-center justify-between p-4 bg-slate-50 rounded-2xl group hover:bg-blue-50 transition-all text-left">
                                                <span className="text-[10px] font-black uppercase tracking-widest text-slate-700">{action}</span>
                                                <ArrowUpRight size={14} className="text-slate-300 group-hover:text-blue-500 transition-colors" />
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}

                {activeTab === 'auto_apply' && (
                    <motion.div 
                        key="auto_apply"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="grid grid-cols-1 lg:grid-cols-2 gap-8"
                    >
                        <div className="bg-white border border-slate-100 rounded-[3rem] p-10 shadow-sm space-y-8">
                            <div className="flex items-center space-x-4">
                                <div className="p-3 bg-blue-50 text-blue-600 rounded-2xl">
                                    <Settings size={24} />
                                </div>
                                <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tighter">Automation Logic</h3>
                            </div>
                            
                            <div className="space-y-6">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Target Keywords</label>
                                    <div className="flex flex-wrap gap-2">
                                        {['React', 'TypeScript', 'Tailwind', 'AI Engineering', 'Node.js'].map(tag => (
                                            <span key={tag} className="px-3 py-1.5 bg-slate-100 text-slate-600 text-[10px] font-bold rounded-lg border border-slate-200">
                                                {tag}
                                            </span>
                                        ))}
                                        <button className="px-3 py-1.5 bg-blue-50 text-blue-600 text-[10px] font-bold rounded-lg border border-blue-100">
                                            + Add New
                                        </button>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Min Salary (Annual)</label>
                                        <input type="text" placeholder="$120,000" className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl text-xs font-bold outline-none focus:ring-2 focus:ring-blue-500 transition-all" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Location Type</label>
                                        <select className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl text-xs font-bold outline-none">
                                            <option>Remote Only</option>
                                            <option>Hybrid</option>
                                            <option>On-site</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="p-6 bg-blue-600 rounded-3xl text-white space-y-4">
                                    <div className="flex items-center justify-between">
                                        <h4 className="text-sm font-black uppercase tracking-tight">Auto-Apply Mode</h4>
                                        <div className="w-12 h-6 bg-white/20 rounded-full relative p-1 cursor-pointer">
                                            <div className="w-4 h-4 bg-white rounded-full absolute right-1 shadow-sm" />
                                        </div>
                                    </div>
                                    <p className="text-[10px] text-blue-100 font-medium leading-relaxed">
                                        When active, the agent will automatically submit applications for jobs with a match score above 90%.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-8">
                            <div className="bg-slate-900 rounded-[3rem] p-12 text-white relative overflow-hidden h-full">
                                <div className="absolute bottom-0 right-0 p-8 opacity-10">
                                    <Database size={120} />
                                </div>
                                <div className="relative z-10 space-y-8">
                                    <div className="space-y-4">
                                        <h3 className="text-3xl font-black uppercase tracking-tighter leading-none text-blue-400">Extraction <br /> Protocols</h3>
                                        <p className="text-slate-400 font-medium leading-relaxed max-w-sm">
                                            Utilizing GitHub-scale automation tools to bypass anti-scraping filters and capture deep job metadata.
                                        </p>
                                    </div>
                                    
                                    <div className="grid grid-cols-2 gap-6">
                                        {[
                                            { label: 'LinkedIn', status: 'Live', icon: <Layers size={18} /> },
                                            { label: 'Indeed', status: 'Live', icon: <Database size={18} /> },
                                            { label: 'Glassdoor', status: 'Updating', icon: <Layout size={18} /> },
                                            { label: 'Handshake', status: 'Standby', icon: <Shield size={18} /> }
                                        ].map((p, i) => (
                                            <div key={i} className="bg-white/5 border border-white/10 rounded-[2rem] p-6 space-y-3">
                                                <div className="text-blue-400">{p.icon}</div>
                                                <div>
                                                    <p className="text-[10px] font-black uppercase tracking-widest text-white">{p.label}</p>
                                                    <p className={`text-[8px] font-black uppercase tracking-widest ${p.status === 'Live' ? 'text-emerald-400' : 'text-slate-500'}`}>{p.status}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}

                {activeTab === 'resume' && (
                    <motion.div 
                        key="resume"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="grid grid-cols-1 lg:grid-cols-2 gap-8"
                    >
                        <div className="bg-white border border-slate-100 rounded-[3rem] p-12 shadow-sm space-y-10">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center space-x-4">
                                    <div className="p-3 bg-amber-50 text-amber-600 rounded-2xl">
                                        <Sparkles size={24} />
                                    </div>
                                    <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tighter">Career Profile</h3>
                                </div>
                                <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 bg-slate-50 px-3 py-1.5 rounded-full">V2.4 Final</span>
                            </div>

                            <div className="space-y-8">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Career Interest</label>
                                        <input 
                                            type="text" 
                                            value={careerInterest}
                                            onChange={(e) => setCareerInterest(e.target.value)}
                                            placeholder="e.g. AI Engineering" 
                                            className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl text-xs font-bold outline-none focus:ring-2 focus:ring-blue-500 transition-all" 
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Preferred Location</label>
                                        <input 
                                            type="text" 
                                            value={preferredLocation}
                                            onChange={(e) => setPreferredLocation(e.target.value)}
                                            placeholder="e.g. Remote, NYC" 
                                            className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl text-xs font-bold outline-none focus:ring-2 focus:ring-blue-500 transition-all" 
                                        />
                                    </div>
                                </div>

                                <div 
                                    onClick={() => setResumeFile(resumeFile ? null : 'resume_v2_final.pdf')}
                                    className={`p-10 border-2 border-dashed rounded-[3rem] flex flex-col items-center justify-center text-center space-y-4 group transition-all cursor-pointer ${
                                        resumeFile 
                                        ? 'border-emerald-200 bg-emerald-50/30' 
                                        : 'border-slate-100 bg-slate-50/50 hover:border-blue-500 hover:bg-white'
                                    }`}
                                >
                                    <div className={`w-16 h-16 rounded-2xl flex items-center justify-center transition-all shadow-sm ${
                                        resumeFile 
                                        ? 'bg-emerald-500 text-white' 
                                        : 'bg-white border border-slate-100 text-slate-300 group-hover:text-blue-500 group-hover:scale-110'
                                    }`}>
                                        {resumeFile ? <CheckCircle2 size={32} /> : <FileText size={32} />}
                                    </div>
                                    <div>
                                        <p className="text-sm font-black text-slate-900 uppercase tracking-tight">
                                            {resumeFile ? 'Resume Uploaded' : 'Upload Master Resume'}
                                        </p>
                                        <p className="text-[10px] font-medium text-slate-400 mt-1">
                                            {resumeFile ? resumeFile : 'PDF or DOCX supported (Max 5MB)'}
                                        </p>
                                    </div>
                                    {resumeFile && (
                                        <button className="text-[8px] font-black uppercase tracking-widest text-rose-500 hover:text-rose-600 underline">
                                            Remove and Replace
                                        </button>
                                    )}
                                </div>

                                <div className="space-y-4">
                                    <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400">AI Feedbacks</h4>
                                    <div className="space-y-3">
                                        {[
                                            { text: `Your experience aligns 92% with "${careerInterest}" roles.`, type: 'impact' },
                                            { text: `Location filter set to "${preferredLocation}". 42 jobs found.`, type: 'keyword' },
                                            { text: 'Formatting adjustment for ATS compatibility', type: 'format' }
                                        ].map((tip, i) => (
                                            <div key={i} className="flex items-start space-x-3 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                                                <div className="mt-1">
                                                    <Wand2 size={14} className="text-amber-500" />
                                                </div>
                                                <p className="text-[11px] font-medium text-slate-600">{tip.text}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-8">
                            <div className="bg-white border border-slate-100 rounded-[3rem] p-10 shadow-sm">
                                <div className="flex items-center space-x-3 mb-8">
                                    <Target size={20} className="text-blue-600" />
                                    <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight">Skill Gap Matrix</h3>
                                </div>
                                <div className="space-y-6">
                                    {[
                                        { skill: 'Cloud Architecture', level: 85, color: 'bg-blue-500' },
                                        { skill: 'Neural Networks', level: 72, color: 'bg-indigo-500' },
                                        { skill: 'Kubernetes', level: 90, color: 'bg-cyan-500' },
                                        { skill: 'Vector Databases', level: 64, color: 'bg-amber-500' }
                                    ].map((s, i) => (
                                        <div key={i} className="space-y-2">
                                            <div className="flex justify-between items-center text-[8px] font-black uppercase tracking-widest text-slate-500">
                                                <span>{s.skill}</span>
                                                <span>{s.level}%</span>
                                            </div>
                                            <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                                                <div className={`h-full ${s.color}`} style={{ width: `${s.level}%` }} />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="bg-blue-600 rounded-[3rem] p-10 text-white relative overflow-hidden group">
                                <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform">
                                    <BarChart3 size={100} />
                                </div>
                                <div className="relative z-10 space-y-4">
                                    <h4 className="text-2xl font-black uppercase tracking-tighter">ATS Simulation</h4>
                                    <p className="text-blue-100 text-sm font-medium leading-relaxed">
                                        We run your optimized resume through 48 different Applicant Tracking System models to ensure 100% readability.
                                    </p>
                                    <button className="pt-4 flex items-center space-x-3 text-[10px] font-black uppercase tracking-widest hover:translate-x-2 transition-transform">
                                        <span>Run Simulation</span>
                                        <ArrowUpRight size={14} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}

                {activeTab === 'scrapper' && (
                    <motion.div 
                        key="scrapper"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="space-y-8"
                    >
                        <div className="bg-white border border-slate-100 rounded-[3rem] p-10 shadow-sm">
                            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10">
                                <div className="flex items-center space-x-4">
                                    <div className="p-3 bg-indigo-50 text-indigo-600 rounded-2xl">
                                        <FileSearch size={24} />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight">Active Scrapers</h3>
                                        <p className="text-[10px] font-black text-emerald-500 uppercase tracking-widest mt-1">4 Parallel Engines Running</p>
                                    </div>
                                </div>
                                <div className="flex items-center space-x-3">
                                    <div className="px-5 py-3 bg-slate-50 border border-slate-100 rounded-2xl text-[10px] font-black uppercase tracking-widest text-slate-400">
                                        Global Search Active
                                    </div>
                                    <button className="px-8 py-3 bg-blue-600 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-blue-500 transition-all shadow-lg shadow-blue-100">
                                        Manual Crawl
                                    </button>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {[
                                    { title: 'Frontend Engineer', location: 'San Francisco', company: 'Linear', platform: 'LinkedIn', salary: '$160k - $220k' },
                                    { title: 'AI Research', location: 'Remote', company: 'Anthropic', platform: 'Twitter', salary: '$200k+' },
                                    { title: 'Staff Developer', location: 'New York', company: 'Stripe', platform: 'Direct', salary: '$240k+' },
                                    { title: 'Backend Lead', location: 'Austin', company: 'Tesla', platform: 'Indeed', salary: '$180k - $210k' },
                                    { title: 'Security Ops', location: 'Remote', company: 'Okta', platform: 'Glassdoor', salary: '$150k - $190k' },
                                    { title: 'DevOps Manager', location: 'London', company: 'Revolut', platform: 'LinkedIn', salary: '£120k+' }
                                ].map((job, i) => (
                                    <div key={i} className="p-6 bg-slate-50/50 rounded-3xl border border-slate-100 hover:border-indigo-100 hover:bg-white hover:shadow-xl transition-all group">
                                        <div className="flex justify-between items-start mb-4">
                                            <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center font-black text-indigo-600 border border-slate-100 group-hover:scale-110 transition-transform shadow-sm">
                                                {job.company[0]}
                                            </div>
                                            <span className="text-[8px] font-black uppercase tracking-widest text-slate-400 bg-white border border-slate-100 px-2 py-1 rounded-lg">
                                                {job.platform}
                                            </span>
                                        </div>
                                        <h4 className="text-sm font-black text-slate-900 uppercase tracking-tight mb-1">{job.title}</h4>
                                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4">{job.company} • {job.location}</p>
                                        <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                                            <span className="text-[10px] font-black text-indigo-600">{job.salary}</span>
                                            <button className="text-[10px] font-black text-slate-400 uppercase tracking-widest hover:text-blue-600 transition-colors flex items-center space-x-1">
                                                <span>Apply</span>
                                                <ArrowUpRight size={12} />
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <footer className="bg-white border border-slate-100 rounded-[2.5rem] px-10 py-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm">
                <div className="flex items-center space-x-8">
                    <div className="flex items-center space-x-3">
                        <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-900">Automation Uplink: Stable</span>
                    </div>
                    <div className="flex items-center space-x-3">
                        <Shield size={16} className="text-slate-300" />
                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">GDPR Compliance Verified</span>
                    </div>
                </div>
                <div className="flex items-center space-x-4">
                    <button className="flex items-center space-x-2 text-[10px] font-black uppercase tracking-widest text-blue-600 hover:translate-x-1 transition-transform group">
                        <span>API Documentation</span>
                        <ArrowUpRight size={14} />
                    </button>
                </div>
            </footer>
        </div>
    );
};

export default JobAutomationLab;
