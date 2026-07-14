import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
    Layout, BookOpen, Trello, Users, 
    Plus, Search, Filter, MoreHorizontal,
    Clock, AlertCircle, MessageSquare,
    ChevronRight, Calendar, Star, Settings,
    FileText, Hash, Share2,
    ArrowUpRight, Target
} from 'lucide-react';

type ProjectMode = 'jira' | 'confluence' | 'trello';

const ProjectCentral: React.FC = () => {
    const [mode, setMode] = useState<ProjectMode>('jira');

    const jiraColumns = [
        { id: 'todo', title: 'To Do', count: 3, color: 'bg-slate-100 text-slate-500' },
        { id: 'inprogress', title: 'In Progress', count: 2, color: 'bg-blue-50 text-blue-600' },
        { id: 'review', title: 'Review', count: 1, color: 'bg-amber-50 text-amber-600' },
        { id: 'done', title: 'Done', count: 5, color: 'bg-emerald-50 text-emerald-600' },
    ];

    const tasks = [
        { id: 'HUB-102', title: 'Implement OAuth2 Flow', priority: 'High', type: 'Task', status: 'inprogress' },
        { id: 'HUB-105', title: 'Neural Engine Optimization', priority: 'Highest', type: 'Bug', status: 'todo' },
        { id: 'HUB-108', title: 'UI Component Library', priority: 'Medium', type: 'Story', status: 'review' },
    ];

    const confluencePages = [
        { id: 1, title: 'Project Roadmap 2026', author: 'Alex', date: '2h ago', icon: <Target size={14} /> },
        { id: 2, title: 'API Documentation v2', author: 'Sarah', date: '5h ago', icon: <FileText size={14} /> },
        { id: 3, title: 'Architecture Overview', author: 'Mike', date: 'Yesterday', icon: <Hash size={14} /> },
    ];

    return (
        <div className="flex flex-col h-full space-y-8 pb-20">
            {/* Atlassian Style Header */}
            <div className="flex items-center justify-between">
                <div className="flex items-center space-x-6">
                    <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-200">
                            <Layout size={24} className="text-white" />
                        </div>
                        <div className="flex flex-col text-left">
                            <h1 className="text-2xl font-black uppercase tracking-tighter text-slate-900 leading-none">PROJECT CENTRAL</h1>
                            <div className="flex items-center space-x-2 mt-1">
                                <span className="text-[10px] font-black text-blue-600 uppercase tracking-widest">Enterprise Suite</span>
                                <div className="w-1 h-1 bg-slate-200 rounded-full" />
                                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">HubNet-Alpha</span>
                            </div>
                        </div>
                    </div>

                    <div className="h-10 w-px bg-slate-100 mx-2" />

                    <div className="flex bg-slate-50 p-1 rounded-2xl border border-slate-100">
                        {[
                            { id: 'jira', icon: <Layout size={14} />, label: 'Jira' },
                            { id: 'confluence', icon: <BookOpen size={14} />, label: 'Confluence' },
                            { id: 'trello', icon: <Trello size={14} />, label: 'Trello' }
                        ].map(m => (
                            <button
                                key={m.id}
                                onClick={() => setMode(m.id as ProjectMode)}
                                className={`px-4 py-2 rounded-xl flex items-center space-x-2 transition-all ${
                                    mode === m.id 
                                    ? 'bg-white text-blue-600 shadow-md shadow-slate-200 border border-slate-100' 
                                    : 'text-slate-400 hover:text-slate-600'
                                }`}
                            >
                                {m.icon}
                                <span className="text-[10px] font-black uppercase tracking-widest">{m.label}</span>
                            </button>
                        ))}
                    </div>
                </div>

                <div className="flex items-center space-x-3">
                    <div className="flex -space-x-2 mr-4">
                        {[1, 2, 3, 4].map(i => (
                            <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-slate-100 flex items-center justify-center shadow-sm">
                                <Users size={14} className="text-slate-400" />
                            </div>
                        ))}
                    </div>
                    <button className="p-3 bg-white border border-slate-100 rounded-2xl text-slate-400 hover:text-slate-900 hover:shadow-lg transition-all">
                        <Share2 size={18} />
                    </button>
                    <button className="px-6 py-3 bg-blue-600 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-xl shadow-blue-100 hover:scale-105 transition-all flex items-center space-x-2">
                        <Plus size={16} />
                        <span>Create Item</span>
                    </button>
                </div>
            </div>

            {/* Content Area */}
            <div className="flex-1 flex space-x-8 overflow-hidden">
                {/* Left Sidebar: Navigation Tree */}
                <div className="w-64 bg-white border border-slate-100 rounded-[2.5rem] p-6 flex flex-col space-y-8 shadow-sm">
                    <div className="space-y-4">
                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 px-2 text-left block">Navigation</span>
                        <div className="space-y-1">
                            {[
                                { icon: <Star size={14} />, label: 'Starred' },
                                { icon: <Clock size={14} />, label: 'Recent' },
                                { icon: <Users size={14} />, label: 'Teams' },
                                { icon: <Calendar size={14} />, label: 'Timeline' },
                            ].map((item, i) => (
                                <button key={i} className="w-full flex items-center space-x-3 p-3 rounded-2xl hover:bg-slate-50 text-slate-500 hover:text-slate-900 transition-all text-left">
                                    {item.icon}
                                    <span className="text-[11px] font-bold">{item.label}</span>
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="space-y-4">
                        <div className="flex items-center justify-between px-2">
                            <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 text-left">My Boards</span>
                            <Plus size={14} className="text-slate-300" />
                        </div>
                        <div className="space-y-2">
                            {['Development', 'Product Design', 'Marketing'].map(board => (
                                <div key={board} className="flex items-center justify-between p-3 rounded-2xl hover:bg-slate-50 transition-all cursor-pointer group">
                                    <div className="flex items-center space-x-3">
                                        <div className="w-2 h-2 rounded-full bg-blue-400" />
                                        <span className="text-[11px] font-bold text-slate-600">{board}</span>
                                    </div>
                                    <ChevronRight size={12} className="text-slate-300 opacity-0 group-hover:opacity-100 transition-all" />
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="mt-auto p-4 bg-blue-50 rounded-3xl border border-blue-100">
                        <div className="flex items-center space-x-2 mb-2 text-blue-600">
                            <AlertCircle size={14} />
                            <span className="text-[9px] font-black uppercase tracking-widest">System Alert</span>
                        </div>
                        <p className="text-[10px] font-bold text-blue-800 leading-relaxed">3 issues in SPRINT-4 require immediate review.</p>
                    </div>
                </div>

                {/* Main View Area */}
                <div className="flex-1 flex flex-col space-y-6 overflow-hidden">
                    {/* Secondary Header / Filters */}
                    <div className="bg-white px-8 py-4 rounded-[2rem] border border-slate-100 shadow-sm flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                            <div className="relative">
                                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-300" />
                                <input 
                                    type="text" 
                                    placeholder="Search issues..."
                                    className="pl-10 pr-4 py-2 bg-slate-50 border border-slate-100 rounded-xl text-xs font-bold focus:ring-2 focus:ring-blue-500/20 transition-all w-64"
                                />
                            </div>
                            <button className="flex items-center space-x-2 px-4 py-2 bg-slate-50 text-slate-500 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-slate-100 transition-all">
                                <Filter size={14} />
                                <span>Filters</span>
                            </button>
                        </div>
                        <div className="flex items-center space-x-4">
                            <div className="text-right">
                                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Current Sprint</p>
                                <p className="text-[11px] font-black text-slate-900">SPRINT-ALPHA-04</p>
                            </div>
                            <button className="p-2 text-slate-400 hover:text-slate-900"><Settings size={18} /></button>
                        </div>
                    </div>

                    {/* Dynamic Mode Content */}
                    <div className="flex-1 overflow-hidden">
                        <AnimatePresence mode="wait">
                            {mode === 'jira' && (
                                <motion.div 
                                    key="jira"
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -20 }}
                                    className="h-full grid grid-cols-4 gap-6 overflow-x-auto no-scrollbar pb-6"
                                >
                                    {jiraColumns.map(col => (
                                        <div key={col.id} className="flex flex-col space-y-4 min-w-[280px]">
                                            <div className="flex items-center justify-between px-4 py-2">
                                                <div className="flex items-center space-x-3">
                                                    <span className={`text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-lg ${col.color}`}>
                                                        {col.title}
                                                    </span>
                                                    <span className="text-[10px] font-black text-slate-300">{col.count}</span>
                                                </div>
                                                <button className="p-1 text-slate-300 hover:text-slate-600 transition-colors"><MoreHorizontal size={14} /></button>
                                            </div>

                                            <div className="flex-1 space-y-4 overflow-y-auto no-scrollbar">
                                                {tasks.filter(t => t.status === col.id).concat(tasks[0]).map((task, i) => (
                                                    <div key={i} className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-slate-100 transition-all cursor-pointer group border-l-4 border-l-blue-500">
                                                        <div className="flex items-center justify-between mb-3">
                                                            <span className="text-[9px] font-black text-slate-300 uppercase tracking-widest">{task.id}</span>
                                                            <div className="flex items-center space-x-1">
                                                                <div className="w-1.5 h-1.5 bg-blue-500 rounded-full" />
                                                                <span className="text-[8px] font-black text-blue-500 uppercase">{task.type}</span>
                                                            </div>
                                                        </div>
                                                        <p className="text-xs font-bold text-slate-700 mb-4 line-clamp-2 text-left leading-relaxed">{task.title}</p>
                                                        <div className="flex items-center justify-between">
                                                            <div className="flex -space-x-2">
                                                                <div className="w-6 h-6 rounded-full border border-white bg-slate-100 flex items-center justify-center text-[8px] font-black">JS</div>
                                                            </div>
                                                            <div className="flex items-center space-x-3 text-slate-300">
                                                                <div className="flex items-center space-x-1">
                                                                    <MessageSquare size={10} />
                                                                    <span className="text-[9px] font-bold">2</span>
                                                                </div>
                                                                <AlertCircle size={10} className={task.priority === 'High' ? 'text-rose-500' : 'text-amber-500'} />
                                                            </div>
                                                        </div>
                                                    </div>
                                                ))}
                                                <button className="w-full py-4 border-2 border-dashed border-slate-100 rounded-3xl text-slate-300 hover:text-blue-500 hover:border-blue-200 transition-all flex items-center justify-center space-x-2">
                                                    <Plus size={14} />
                                                    <span className="text-[10px] font-black uppercase tracking-widest">Add Task</span>
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </motion.div>
                            )}

                            {mode === 'confluence' && (
                                <motion.div 
                                    key="confluence"
                                    initial={{ opacity: 0, scale: 0.98 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="h-full bg-white rounded-[2.5rem] border border-slate-100 shadow-sm flex flex-col overflow-hidden"
                                >
                                    <div className="flex h-full">
                                        <div className="w-72 border-r border-slate-50 p-8 space-y-8">
                                            <div className="space-y-4">
                                                <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 text-left block">Knowledge Base</span>
                                                <div className="space-y-2">
                                                    {['Product Specs', 'User Guides', 'Release Notes', 'Tech Architecture'].map(cat => (
                                                        <button key={cat} className="w-full flex items-center justify-between p-3 rounded-2xl hover:bg-slate-50 transition-all group text-left">
                                                            <span className="text-[11px] font-bold text-slate-600">{cat}</span>
                                                            <ChevronRight size={12} className="text-slate-300" />
                                                        </button>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                        <div className="flex-1 p-12 overflow-y-auto no-scrollbar text-left">
                                            <div className="max-w-3xl mx-auto space-y-12">
                                                <div className="space-y-4">
                                                    <div className="flex items-center space-x-4 mb-2">
                                                        <div className="px-3 py-1 bg-emerald-50 text-emerald-600 rounded-lg text-[9px] font-black uppercase tracking-widest">Updated</div>
                                                        <span className="text-[10px] font-bold text-slate-300 uppercase tracking-widest">Created by Sarah • Oct 24, 2026</span>
                                                    </div>
                                                    <h2 className="text-4xl font-black text-slate-900 tracking-tight">System Architecture Overview</h2>
                                                    <p className="text-slate-500 font-medium text-lg leading-relaxed">This document outlines the core neural-sync architecture for HubNet-Alpha, focusing on low-latency data replication and AI grounding mechanisms.</p>
                                                </div>

                                                <div className="grid grid-cols-2 gap-6">
                                                    <div className="p-6 bg-slate-50 rounded-[2rem] border border-slate-100">
                                                        <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-4">Quick Links</h4>
                                                        <div className="space-y-3">
                                                            {confluencePages.map(page => (
                                                                <div key={page.id} className="flex items-center space-x-3 text-blue-600 hover:underline cursor-pointer">
                                                                    {page.icon}
                                                                    <span className="text-[11px] font-bold">{page.title}</span>
                                                                </div>
                                                            ))}
                                                        </div>
                                                    </div>
                                                    <div className="p-6 bg-blue-600 rounded-[2rem] text-white flex flex-col justify-between">
                                                        <div>
                                                            <h4 className="text-[10px] font-black uppercase tracking-widest text-white/40 mb-2">Editor Mode</h4>
                                                            <p className="text-xs font-bold leading-relaxed">Collaborate in real-time with 4 other team members.</p>
                                                        </div>
                                                        <button className="w-full py-3 bg-white text-blue-600 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all hover:scale-105">
                                                            Enter Live Edit
                                                        </button>
                                                    </div>
                                                </div>

                                                <div className="space-y-6 pt-8 border-t border-slate-100">
                                                    <h3 className="text-xl font-black text-slate-900 uppercase tracking-tighter">Recent Discussions</h3>
                                                    <div className="space-y-4">
                                                        {[1, 2].map(i => (
                                                            <div key={i} className="flex space-x-4 p-6 bg-slate-50/50 rounded-3xl border border-slate-100">
                                                                <div className="w-10 h-10 rounded-2xl bg-indigo-100 flex items-center justify-center shrink-0">
                                                                    <MessageSquare size={18} className="text-indigo-600" />
                                                                </div>
                                                                <div className="space-y-1">
                                                                    <p className="text-xs font-bold text-slate-700">"We should consider scaling the database horizontally by next quarter."</p>
                                                                    <p className="text-[9px] font-black text-slate-400 uppercase">Alex • 15m ago</p>
                                                                </div>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            )}

                            {mode === 'trello' && (
                                <motion.div 
                                    key="trello"
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    className="h-full flex space-x-8 overflow-x-auto no-scrollbar pb-6"
                                >
                                    {['Backlog', 'In Dev', 'Testing', 'Deployed'].map((list, i) => (
                                        <div key={list} className="w-80 bg-slate-50/50 rounded-[2.5rem] border border-slate-100 p-6 flex flex-col space-y-6 h-fit shrink-0">
                                            <div className="flex items-center justify-between">
                                                <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400">{list}</h4>
                                                <button className="p-1 text-slate-300 hover:text-slate-600 transition-colors"><MoreHorizontal size={14} /></button>
                                            </div>
                                            <div className="space-y-4">
                                                {[1, 2, 3].slice(0, 4 - i).map(card => (
                                                    <div key={card} className="bg-white p-4 rounded-3xl shadow-sm border border-slate-100 hover:rotate-1 hover:scale-[1.02] transition-all cursor-pointer group">
                                                        <div className="h-32 bg-slate-100 rounded-2xl mb-4 overflow-hidden relative">
                                                            <div className="absolute inset-0 bg-gradient-to-tr from-slate-200 to-transparent" />
                                                            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                                                <ArrowUpRight size={24} className="text-slate-400" />
                                                            </div>
                                                        </div>
                                                        <h5 className="text-xs font-bold text-slate-700 mb-2">Visual Asset Pack #{card}</h5>
                                                        <div className="flex items-center space-x-2">
                                                            <div className="px-2 py-0.5 bg-blue-50 text-blue-600 rounded-md text-[8px] font-black uppercase">Asset</div>
                                                            <div className="flex items-center space-x-1 text-slate-300">
                                                                <Clock size={10} />
                                                                <span className="text-[8px] font-bold">2d</span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                ))}
                                                <button className="w-full py-4 border-2 border-dashed border-slate-100 rounded-3xl text-slate-300 hover:text-blue-500 hover:border-blue-200 transition-all flex items-center justify-center space-x-2">
                                                    <Plus size={14} />
                                                    <span className="text-[10px] font-black uppercase tracking-widest">Add Card</span>
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProjectCentral;
