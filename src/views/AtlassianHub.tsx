import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
    BookOpen, 
    FileText,
     MessageSquare,
    Trello, Layers, Target, Activity, Search,
    Filter, ArrowRight, MoreVertical
} from 'lucide-react';

const AtlassianHub: React.FC = () => {
    const [activeTab, setActiveTab] = useState<'jira' | 'confluence' | 'trello'>('jira');

    const jiraIssues = [
        { id: 'BAI-42', title: 'Implement Neural Mesh Synchronization', status: 'In Progress', priority: 'High', assignee: 'Sarah' },
        { id: 'BAI-10', title: 'Optimize Temporal Drift Correction', status: 'To Do', priority: 'Medium', assignee: 'Marcus' },
        { id: 'BAI-88', title: 'Verify Logic Consistency Parity', status: 'Done', priority: 'Critical', assignee: 'Elena' },
    ];

    const confluencePages = [
        { title: 'System Architecture v2.7', author: 'Admin', updated: '2h ago' },
        { title: 'Neural Lab Protocols', author: 'Sarah', updated: '5h ago' },
        { title: 'Project Central Manifest', author: 'Marcus', updated: '1d ago' },
    ];

    return (
        <div className="space-y-8 pb-20">
            {/* Atlassian Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div className="space-y-2">
                    <div className="flex items-center space-x-3">
                        <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-700 rounded-3xl flex items-center justify-center shadow-2xl shadow-blue-200">
                            <Layers size={30} className="text-white" />
                        </div>
                        <div className="flex flex-col">
                            <h1 className="text-3xl font-black uppercase tracking-tighter text-slate-900 leading-none">ATLASSIAN HUB</h1>
                            <span className="text-[10px] font-black text-blue-600 uppercase tracking-[0.3em] mt-1 ml-1">Enterprise Productivity Suite</span>
                        </div>
                    </div>
                    <p className="text-slate-500 font-medium max-w-xl text-sm">
                        Unified project management, documentation, and agile workspace. Integrated Jira, Confluence, and Trello nodes.
                    </p>
                </div>
                
                <div className="flex items-center space-x-4">
                    <button className="px-6 py-4 bg-white border border-slate-100 text-slate-900 rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-sm hover:shadow-xl transition-all">
                        Invite Team
                    </button>
                    <button className="px-6 py-4 bg-blue-600 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-xl shadow-blue-100 hover:scale-105 transition-all">
                        Create New
                    </button>
                </div>
            </div>

            {/* Tab Navigation */}
            <div className="flex items-center space-x-2 bg-slate-100/50 p-1.5 rounded-3xl w-fit">
                {[
                    { id: 'jira', label: 'Jira Software', icon: <Target size={14} /> },
                    { id: 'confluence', label: 'Confluence', icon: <BookOpen size={14} /> },
                    { id: 'trello', label: 'Trello Board', icon: <Trello size={14} /> },
                ].map((tab) => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id as 'jira' | 'confluence' | 'trello')}
                        className={`flex items-center space-x-2 px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${
                            activeTab === tab.id 
                            ? 'bg-white text-blue-600 shadow-lg' 
                            : 'text-slate-400 hover:text-slate-600'
                        }`}
                    >
                        {tab.icon}
                        <span>{tab.label}</span>
                    </button>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Main Content Area */}
                <div className="lg:col-span-8 space-y-6">
                    {activeTab === 'jira' && (
                        <div className="bg-white rounded-[3.5rem] border border-slate-100 shadow-2xl overflow-hidden flex flex-col min-h-[500px]">
                            <div className="p-8 border-b border-slate-50 flex items-center justify-between bg-slate-50/30">
                                <h3 className="text-xs font-black uppercase tracking-widest text-slate-900">Active Sprint: BAI_HUB_V1</h3>
                                <div className="flex items-center space-x-2">
                                    <button className="p-2 text-slate-400 hover:text-slate-900 transition-colors"><Search size={18} /></button>
                                    <button className="p-2 text-slate-400 hover:text-slate-900 transition-colors"><Filter size={18} /></button>
                                </div>
                            </div>
                            <div className="p-8 overflow-y-auto no-scrollbar space-y-4">
                                {jiraIssues.map((issue, i) => (
                                    <motion.div 
                                        key={issue.id}
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: i * 0.1 }}
                                        className="p-6 bg-white border border-slate-100 rounded-3xl hover:border-blue-200 hover:shadow-xl transition-all cursor-pointer group flex items-center justify-between"
                                    >
                                        <div className="flex items-center space-x-6">
                                            <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center font-black text-slate-400 text-xs">
                                                {issue.id}
                                            </div>
                                            <div className="space-y-1">
                                                <h4 className="font-black text-slate-900 text-sm">{issue.title}</h4>
                                                <div className="flex items-center space-x-4">
                                                    <span className={`px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest ${
                                                        issue.status === 'Done' ? 'bg-emerald-50 text-emerald-600' : 
                                                        issue.status === 'In Progress' ? 'bg-blue-50 text-blue-600' : 'bg-slate-100 text-slate-500'
                                                    }`}>
                                                        {issue.status}
                                                    </span>
                                                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Assignee: {issue.assignee}</span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="flex items-center space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <button className="p-2 text-slate-400 hover:text-slate-900"><MessageSquare size={16} /></button>
                                            <button className="p-2 text-slate-400 hover:text-slate-900"><MoreVertical size={16} /></button>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    )}

                    {activeTab === 'confluence' && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {confluencePages.map((page, i) => (
                                <motion.div 
                                    key={i}
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: i * 0.1 }}
                                    className="bg-white p-8 rounded-[3rem] border border-slate-100 shadow-lg hover:shadow-2xl transition-all group cursor-pointer"
                                >
                                    <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-8 shadow-inner">
                                        <FileText size={24} />
                                    </div>
                                    <h4 className="text-lg font-black text-slate-900 uppercase tracking-tighter mb-2 group-hover:text-blue-600 transition-colors">{page.title}</h4>
                                    <div className="flex items-center justify-between text-[10px] font-black text-slate-400 uppercase tracking-widest">
                                        <span>By {page.author}</span>
                                        <span>{page.updated}</span>
                                    </div>
                                    <div className="mt-8 flex items-center text-[8px] font-black uppercase tracking-[0.2em] text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <span>View Document</span>
                                        <ArrowRight size={10} className="ml-2" />
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    )}

                    {activeTab === 'trello' && (
                        <div className="flex space-x-6 overflow-x-auto no-scrollbar pb-6">
                            {['Backlog', 'Design', 'QA'].map((col, i) => (
                                <div key={i} className="min-w-[300px] bg-slate-100/50 rounded-[3rem] p-6 space-y-6">
                                    <div className="flex items-center justify-between px-4">
                                        <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-900">{col}</h4>
                                        <span className="text-[10px] font-black text-slate-400">3</span>
                                    </div>
                                    <div className="space-y-4">
                                        {[1, 2, 3].map(j => (
                                            <div key={j} className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 hover:shadow-xl transition-all cursor-grab active:cursor-grabbing">
                                                <p className="text-xs font-bold text-slate-600 mb-4 uppercase tracking-tight">Neural Module Task #{j}</p>
                                                <div className="flex items-center -space-x-2">
                                                    {[1, 2].map(k => (
                                                        <div key={k} className="w-6 h-6 rounded-full bg-slate-200 border-2 border-white shadow-sm" />
                                                    ))}
                                                </div>
                                            </div>
                                        ))}
                                        <button className="w-full py-4 bg-white/50 border border-dashed border-slate-300 rounded-3xl text-[10px] font-black uppercase tracking-widest text-slate-400 hover:bg-white hover:text-slate-600 transition-all">
                                            + Add Card
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Info Sidebar */}
                <div className="lg:col-span-4 space-y-8">
                    {/* Activity Feed */}
                    <div className="bg-slate-900 rounded-[3.5rem] p-10 text-white space-y-8 shadow-2xl">
                        <div className="flex items-center justify-between">
                            <h3 className="text-xs font-black uppercase tracking-widest">Team Activity</h3>
                            <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
                        </div>
                        <div className="space-y-6">
                            {[
                                { user: 'Sarah', action: 'moved', target: 'BAI-42', time: '10m ago' },
                                { user: 'Marcus', action: 'commented on', target: 'Arch Doc', time: '45m ago' },
                                { user: 'Elena', action: 'completed', target: 'BAI-88', time: '2h ago' }
                            ].map((item, i) => (
                                <div key={i} className="flex items-start space-x-4">
                                    <div className="w-8 h-8 rounded-full bg-white/10 shrink-0" />
                                    <div className="space-y-1">
                                        <p className="text-[10px] font-bold text-slate-300 leading-tight uppercase">
                                            <span className="text-white font-black">{item.user}</span> {item.action} <span className="text-blue-400 font-black">{item.target}</span>
                                        </p>
                                        <span className="text-[8px] font-black text-slate-500 uppercase tracking-widest">{item.time}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <button className="w-full py-4 bg-white/5 hover:bg-white/10 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all border border-white/10">
                            View Full Feed
                        </button>
                    </div>

                    {/* Stats */}
                    <div className="bg-white rounded-[3.5rem] p-10 border border-slate-100 shadow-xl space-y-8">
                        <div className="flex flex-col">
                            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Operational Health</span>
                            <h3 className="text-lg font-black uppercase tracking-tighter text-slate-900">WORKSPACE ANALYTICS</h3>
                        </div>
                        <div className="space-y-4">
                            {[
                                { label: 'Velocity', val: '24 pts', trend: '+12%' },
                                { label: 'Sprint Health', val: '92%', trend: '+4%' },
                                { label: 'Doc Coverage', val: '88%', trend: 'Stable' }
                            ].map((stat, i) => (
                                <div key={i} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl">
                                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{stat.label}</span>
                                    <div className="flex items-center space-x-3">
                                        <span className="text-xs font-black text-slate-900">{stat.val}</span>
                                        <span className="text-[8px] font-black text-blue-600 uppercase">{stat.trend}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <button className="w-full py-4 bg-blue-50 text-blue-600 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center justify-center space-x-2 border border-blue-100">
                             <Activity size={14} />
                             <span>Team Metrics</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AtlassianHub;
