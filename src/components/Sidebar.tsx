import React from 'react';
import { View } from '../types';
import { segments } from '../data/modules';
import { Home, Activity, Settings, User } from 'lucide-react';

interface SidebarProps {
    currentView: View;
    setView: (view: View) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, setView }) => {
    return (
        <div className="w-64 h-screen bg-slate-900 text-white p-4 overflow-y-auto flex flex-col">
            <div className="flex items-center gap-2 mb-6 cursor-pointer" onClick={() => setView('primary_dashboard')}>
                <div className="w-8 h-8 bg-amber-500 rounded-lg flex items-center justify-center font-bold text-slate-900">B</div>
                <h1 className="text-xl font-bold">BAIhubnet</h1>
            </div>

            <div className="flex-1 overflow-y-auto no-scrollbar">
                <div className="mb-6">
                    <button 
                        onClick={() => setView('primary_dashboard')}
                        className={`flex items-center gap-3 w-full p-2 rounded ${currentView === 'primary_dashboard' ? 'bg-slate-800' : 'hover:bg-slate-800'}`}
                    >
                        <Home size={18} />
                        <span className="text-sm">Dashboard</span>
                    </button>
                </div>
                
                {segments.map(segment => (
                    <div key={segment.id} className="mb-4">
                        <h2 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 px-2">{segment.title}</h2>
                        {segment.items.map(item => (
                            <button
                                key={item.id}
                                onClick={() => setView(item.id as View)}
                                className={`flex items-center gap-3 w-full p-2 rounded ${currentView === item.id ? 'bg-slate-800' : 'hover:bg-slate-800'}`}
                            >
                                <item.icon size={16} />
                                <span className="text-sm truncate">{item.label}</span>
                            </button>
                        ))}
                    </div>
                ))}
            </div>

            <div className="border-t border-slate-800 pt-4 mt-4 space-y-2">
                <button className="flex items-center gap-3 w-full p-2 rounded hover:bg-slate-800 text-slate-400">
                    <Activity size={18} />
                    <span className="text-sm">Activity</span>
                </button>
                <button className="flex items-center gap-3 w-full p-2 rounded hover:bg-slate-800 text-slate-400">
                    <Settings size={18} />
                    <span className="text-sm">Settings</span>
                </button>
                <button className="flex items-center gap-3 w-full p-2 rounded hover:bg-slate-800 text-slate-400">
                    <User size={18} />
                    <span className="text-sm">Profile</span>
                </button>
            </div>
        </div>
    );
};

export default Sidebar;
