import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
    Zap, Play, Plus, Search, 
    Database, Globe, Mail, 
    Cpu, Code, Filter, 
    CheckCircle2, Clock, Terminal, 
    ArrowRight, MoreHorizontal, Copy, 
    Slack, Github, Disc, Layout, Box, 
    GitBranch, Workflow, Activity
} from 'lucide-react';

interface Node {
    id: string;
    name: string;
    type: 'trigger' | 'action' | 'core';
    icon: React.ReactNode;
    color: string;
    category: string;
}

type TabType = 'canvas' | 'library' | 'history';

const AutomationHub: React.FC = () => {
    const [selectedTab, setSelectedTab] = useState<TabType>('canvas');
    const [searchQuery, setSearchQuery] = useState('');

    const nodes: Node[] = [
        // Triggers
        { id: 'webhook', name: 'Webhook', type: 'trigger', icon: <Globe size={18} />, color: 'bg-emerald-500', category: 'Trigger' },
        { id: 'cron', name: 'Schedule', type: 'trigger', icon: <Clock size={18} />, color: 'bg-emerald-600', category: 'Trigger' },
        { id: 'gmail-trigger', name: 'Gmail Event', type: 'trigger', icon: <Mail size={18} />, color: 'bg-red-500', category: 'Trigger' },
        
        // Core
        { id: 'code', name: 'JavaScript', type: 'core', icon: <Code size={18} />, color: 'bg-amber-500', category: 'Logic' },
        { id: 'filter', name: 'Filter', type: 'core', icon: <Filter size={18} />, color: 'bg-amber-600', category: 'Logic' },
        { id: 'merge', name: 'Merge', type: 'core', icon: <GitBranch size={18} />, color: 'bg-orange-500', category: 'Logic' },
        { id: 'http', name: 'HTTP Request', type: 'core', icon: <Terminal size={18} />, color: 'bg-slate-700', category: 'Utility' },
        
        // Integrations
        { id: 'slack', name: 'Slack', type: 'action', icon: <Slack size={18} />, color: 'bg-purple-500', category: 'Communication' },
        { id: 'discord', name: 'Discord', type: 'action', icon: <Disc size={18} />, color: 'bg-indigo-500', category: 'Communication' },
        { id: 'github', name: 'GitHub', type: 'action', icon: <Github size={18} />, color: 'bg-slate-900', category: 'Dev' },
        { id: 'openai', name: 'OpenAI', type: 'action', icon: <Cpu size={18} />, color: 'bg-green-600', category: 'AI' },
        { id: 'ai-agent', name: 'AI Agent', type: 'action', icon: <Cpu size={18} />, color: 'bg-orange-600', category: 'AI' },
        { id: 'supabase', name: 'Supabase', type: 'action', icon: <Database size={18} />, color: 'bg-emerald-600', category: 'Data' },
    ];

    const workflowSteps = [
        { id: '1', name: 'Webhook Received', type: 'trigger', icon: <Globe size={16} />, status: 'success' },
        { id: '2', name: 'Parse JSON', type: 'core', icon: <Code size={16} />, status: 'success' },
        { id: '3', name: 'Conditional Filter', type: 'core', icon: <Filter size={16} />, status: 'success' },
        { id: '4', name: 'Send Slack Notification', type: 'action', icon: <Slack size={16} />, status: 'idle' },
    ];

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* Header */}
            <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div>
                    <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-orange-600 rounded-xl flex items-center justify-center text-white shadow-lg">
                            <Workflow size={24} />
                        </div>
                        <div>
                            <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tighter">BAI Automation Hub</h2>
                            <p className="text-slate-400 font-bold uppercase tracking-[0.2em] text-[10px] mt-0.5">Workflow Engine Powered by n8n Standards</p>
                        </div>
                    </div>
                </div>
                <div className="flex items-center space-x-3">
                    <button className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-black uppercase tracking-widest transition-all flex items-center">
                        <Plus size={16} className="mr-2" />
                        New Workflow
                    </button>
                    <button className="px-5 py-2.5 bg-orange-600 hover:bg-orange-700 text-white rounded-xl text-xs font-black uppercase tracking-widest shadow-lg shadow-orange-200 transition-all flex items-center">
                        <Play size={16} className="mr-2 fill-current" />
                        Execute
                    </button>
                </div>
            </header>

            {/* Navigation Tabs */}
            <div className="flex items-center space-x-8 border-b border-slate-100">
                {[
                    { id: 'canvas', label: 'Designer', icon: <Layout size={16} /> },
                    { id: 'library', label: 'Node Library', icon: <Box size={16} /> },
                    { id: 'history', label: 'Executions', icon: <Activity size={16} /> }
                ].map(tab => (
                    <button
                        key={tab.id}
                        onClick={() => setSelectedTab(tab.id as TabType)}
                        className={`pb-4 text-[10px] font-black uppercase tracking-[0.2em] flex items-center transition-all relative ${
                            selectedTab === tab.id ? 'text-orange-600' : 'text-slate-400 hover:text-slate-600'
                        }`}
                    >
                        <span className="mr-2">{tab.icon}</span>
                        {tab.label}
                        {selectedTab === tab.id && (
                            <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-orange-600" />
                        )}
                    </button>
                ))}
            </div>

            {/* Content Area */}
            <div className="min-h-[600px]">
                <AnimatePresence mode="wait">
                    {selectedTab === 'canvas' && (
                        <motion.div
                            key="canvas"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="bg-slate-50 rounded-[2.5rem] border-2 border-dashed border-slate-200 p-12 relative overflow-hidden flex flex-col items-center justify-center space-y-8"
                        >
                            {/* Workflow Chain Simulation */}
                            <div className="flex items-center space-x-6 z-10">
                                {workflowSteps.map((step, idx) => (
                                    <React.Fragment key={step.id}>
                                        <div className="group relative">
                                            <div className={`w-32 h-32 bg-white rounded-3xl border-2 ${step.status === 'success' ? 'border-orange-200' : 'border-slate-100'} shadow-sm flex flex-col items-center justify-center space-y-3 hover:shadow-xl hover:border-orange-400 transition-all cursor-pointer relative`}>
                                                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${step.status === 'success' ? 'bg-orange-50 text-orange-600' : 'bg-slate-50 text-slate-400'}`}>
                                                    {step.icon}
                                                </div>
                                                <span className="text-[9px] font-black uppercase tracking-tight text-center px-4 leading-tight">{step.name}</span>
                                                
                                                {step.status === 'success' && (
                                                    <div className="absolute -top-2 -right-2 w-6 h-6 bg-emerald-500 text-white rounded-full flex items-center justify-center shadow-md">
                                                        <CheckCircle2 size={12} />
                                                    </div>
                                                )}
                                            </div>
                                            
                                            {/* Tooltip-like node info */}
                                            <div className="absolute top-full mt-4 left-1/2 -translate-x-1/2 bg-slate-900 text-white p-3 rounded-xl opacity-0 group-hover:opacity-100 transition-all pointer-events-none whitespace-nowrap z-20">
                                                <p className="text-[8px] font-black uppercase tracking-widest">Last Execution: 2ms</p>
                                            </div>
                                        </div>
                                        {idx < workflowSteps.length - 1 && (
                                            <ArrowRight className="text-slate-300 animate-pulse" size={24} />
                                        )}
                                    </React.Fragment>
                                ))}
                                <button className="w-16 h-16 rounded-full border-2 border-dashed border-slate-300 flex items-center justify-center text-slate-400 hover:text-orange-600 hover:border-orange-400 transition-all bg-white/50">
                                    <Plus size={24} />
                                </button>
                            </div>

                            {/* Canvas Background Grid */}
                            <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
                                style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '32px 32px' }} 
                            />
                        </motion.div>
                    )}

                    {selectedTab === 'library' && (
                        <motion.div
                            key="library"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="space-y-8"
                        >
                            <div className="flex justify-between items-center">
                                <h3 className="text-xl font-black uppercase tracking-tighter text-slate-800">Node Library</h3>
                                <div className="relative">
                                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                                    <input 
                                        type="text"
                                        placeholder="Search nodes..."
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                        className="bg-white border border-slate-100 rounded-full py-2 pl-12 pr-6 text-sm font-bold focus:outline-none focus:ring-4 focus:ring-orange-50 transition-all w-64 shadow-sm"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                                {nodes.filter(n => n.name.toLowerCase().includes(searchQuery.toLowerCase())).map(node => (
                                    <div key={node.id} className="bg-white border border-slate-100 p-6 rounded-[2rem] hover:shadow-xl hover:border-orange-100 transition-all group cursor-pointer text-center space-y-4">
                                        <div className={`w-12 h-12 ${node.color} text-white rounded-2xl flex items-center justify-center mx-auto group-hover:scale-110 transition-transform shadow-lg`}>
                                            {node.icon}
                                        </div>
                                        <div>
                                            <p className="text-[10px] font-black uppercase tracking-widest text-slate-900">{node.name}</p>
                                            <p className="text-[8px] font-bold text-slate-400 uppercase tracking-tighter mt-1">{node.category}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    )}

                    {selectedTab === 'history' && (
                        <motion.div
                            key="history"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="bg-white border border-slate-100 rounded-[2.5rem] overflow-hidden shadow-sm"
                        >
                            <table className="w-full text-left">
                                <thead className="bg-slate-50 border-b border-slate-100">
                                    <tr>
                                        <th className="px-8 py-4 text-[9px] font-black uppercase tracking-widest text-slate-400">Status</th>
                                        <th className="px-8 py-4 text-[9px] font-black uppercase tracking-widest text-slate-400">Workflow</th>
                                        <th className="px-8 py-4 text-[9px] font-black uppercase tracking-widest text-slate-400">Duration</th>
                                        <th className="px-8 py-4 text-[9px] font-black uppercase tracking-widest text-slate-400">Time</th>
                                        <th className="px-8 py-4 text-[9px] font-black uppercase tracking-widest text-slate-400 text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-50">
                                    {[1, 2, 3, 4, 5].map(i => (
                                        <tr key={i} className="hover:bg-slate-50/50 transition-colors">
                                            <td className="px-8 py-5">
                                                <div className="flex items-center space-x-2">
                                                    <div className={`w-2 h-2 rounded-full ${i % 3 === 0 ? 'bg-red-500' : 'bg-emerald-500'}`} />
                                                    <span className="text-[10px] font-black uppercase tracking-tighter text-slate-900">
                                                        {i % 3 === 0 ? 'Failed' : 'Success'}
                                                    </span>
                                                </div>
                                            </td>
                                            <td className="px-8 py-5">
                                                <span className="text-xs font-bold text-slate-700">Lead Generation Pipeline v{6-i}</span>
                                            </td>
                                            <td className="px-8 py-5 text-xs text-slate-400 font-mono">1.2s</td>
                                            <td className="px-8 py-5 text-xs text-slate-400 font-mono">{i}h ago</td>
                                            <td className="px-8 py-5">
                                                <div className="flex items-center justify-end space-x-3">
                                                    <button className="p-2 text-slate-400 hover:text-orange-600 transition-colors"><Copy size={14} /></button>
                                                    <button className="p-2 text-slate-400 hover:text-slate-900 transition-colors"><MoreHorizontal size={14} /></button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* Sidebar Context Panel */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-slate-900 rounded-[2rem] p-8 text-white relative overflow-hidden">
                    <Zap className="text-orange-500 mb-6" size={24} />
                    <h4 className="text-lg font-black uppercase tracking-tighter">Automate Everything</h4>
                    <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest mt-2 leading-relaxed">
                        Connect over 400+ apps and services using standard n8n protocol nodes.
                    </p>
                    <div className="mt-8 flex -space-x-2">
                        {[Slack, Github, Disc, Database].map((Icon, i) => (
                            <div key={i} className="w-8 h-8 rounded-full bg-slate-800 border-2 border-slate-900 flex items-center justify-center">
                                <Icon size={14} className="text-slate-400" />
                            </div>
                        ))}
                    </div>
                </div>
                
                <div className="bg-white border border-slate-100 rounded-[2rem] p-8 space-y-6">
                    <div className="flex items-center justify-between">
                        <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-900">Recent Activity</h4>
                        <Activity size={14} className="text-orange-500" />
                    </div>
                    <div className="space-y-4">
                        {[
                            { label: 'Webhook', time: '2m ago', color: 'bg-emerald-50' },
                            { label: 'Email Sent', time: '15m ago', color: 'bg-blue-50' },
                            { label: 'Slack Alert', time: '1h ago', color: 'bg-purple-50' }
                        ].map((item, i) => (
                            <div key={i} className="flex items-center justify-between p-3 rounded-2xl bg-slate-50">
                                <div className="flex items-center space-x-3">
                                    <div className={`w-2 h-2 rounded-full ${item.color.replace('50', '500')}`} />
                                    <span className="text-[9px] font-black uppercase tracking-tighter text-slate-700">{item.label}</span>
                                </div>
                                <span className="text-[8px] font-bold text-slate-400">{item.time}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="bg-white border border-slate-100 rounded-[2rem] p-8 flex flex-col justify-between">
                    <div className="space-y-2">
                        <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-900">System Health</h4>
                        <div className="flex items-center space-x-2">
                            <span className="text-3xl font-black text-slate-900">99.9%</span>
                            <span className="text-emerald-500 text-[9px] font-black uppercase tracking-widest">Stable</span>
                        </div>
                    </div>
                    <div className="h-12 w-full flex items-end space-x-1">
                        {[40, 60, 30, 80, 50, 90, 70, 40, 60, 80].map((h, i) => (
                            <motion.div 
                                key={i}
                                initial={{ height: 0 }}
                                animate={{ height: `${h}%` }}
                                className="flex-1 bg-slate-100 rounded-t-sm"
                            />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AutomationHub;
