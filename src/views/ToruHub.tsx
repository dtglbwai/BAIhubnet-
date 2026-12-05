import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
    MessageSquare, Calendar, CheckSquare, Mic, 
    Settings, Bell, Plus, 
    Clock, Smartphone, Globe, Shield,
    User, Zap, 
    Square, 
    Calendar as CalendarIcon, 
    CheckCircle2
} from 'lucide-react';
import { MoreVertical, Hash } from 'lucide-react';

interface ChatMessage {
    id: string;
    role: 'user' | 'toru';
    text: string;
    timestamp: Date;
}

interface ToruTask {
    id: string;
    title: string;
    status: 'pending' | 'completed' | 'in-progress';
    dueDate: string;
    priority: 'low' | 'medium' | 'high';
}

interface ToruEvent {
    id: string;
    title: string;
    time: string;
    location?: string;
    attendees: string[];
}

const ToruHub: React.FC = () => {
    const [activeTab, setActiveTab] = useState<'chat' | 'calendar' | 'tasks' | 'settings'>('chat');
    const [messages, setMessages] = useState<ChatMessage[]>([
        { 
            id: '1', 
            role: 'toru', 
            text: "Hey! I'm Toru, your AI personal assistant. How can I help you today?", 
            timestamp: new Date("2026-07-01T08:00:00Z") 
        }
    ]);
    const [inputText, setInputText] = useState('');
    const [isRecording, setIsRecording] = useState(false);
    const chatEndRef = useRef<HTMLDivElement>(null);

    const [tasks] = useState<ToruTask[]>([
        { id: '1', title: 'Review marketing proposal', status: 'pending', dueDate: 'Today, 5:00 PM', priority: 'high' },
        { id: '2', title: 'Schedule sync with Design team', status: 'in-progress', dueDate: 'Tomorrow, 10:00 AM', priority: 'medium' },
        { id: '3', title: 'Send follow-up to Client X', status: 'completed', dueDate: 'Yesterday', priority: 'low' }
    ]);

    const [events] = useState<ToruEvent[]>([
        { id: 'e1', title: 'Strategy Briefing', time: '11:00 AM - 12:00 PM', location: 'Zoom', attendees: ['Alice', 'Bob', 'Me'] },
        { id: 'e2', title: 'Product Launch Planning', time: '2:30 PM - 3:30 PM', attendees: ['Sarah', 'John', 'Me'] }
    ]);

    const scrollToBottom = () => {
        chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSendMessage = () => {
        if (!inputText.trim()) return;

        const newUserMsg: ChatMessage = {
            id: Date.now().toString(),
            role: 'user',
            text: inputText,
            timestamp: new Date()
        };

        setMessages(prev => [...prev, newUserMsg]);
        setInputText('');

        // Simulate Toru response
        setTimeout(() => {
            const toruResponse: ChatMessage = {
                id: (Date.now() + 1).toString(),
                role: 'toru',
                text: "Got it. I've noted that down and will update your schedule accordingly.",
                timestamp: new Date()
            };
            setMessages(prev => [...prev, toruResponse]);
        }, 1000);
    };

    const toggleRecording = () => {
        setIsRecording(!isRecording);
        if (!isRecording) {
            // Simulate start recording
        } else {
            // Simulate end recording and auto-message
            setTimeout(() => {
                const voiceMsg: ChatMessage = {
                    id: Date.now().toString(),
                    role: 'user',
                    text: "[Voice Note: 0:12s] Summarize the meeting points...",
                    timestamp: new Date()
                };
                setMessages(prev => [...prev, voiceMsg]);
                
                setTimeout(() => {
                    const toruResponse: ChatMessage = {
                        id: (Date.now() + 1).toString(),
                        role: 'toru',
                        text: "Summary of your voice note: You requested a sync for the Q3 roadmap and asked to notify the engineering leads.",
                        timestamp: new Date()
                    };
                    setMessages(prev => [...prev, toruResponse]);
                }, 800);
            }, 500);
        }
    };

    return (
        <div className="flex h-[calc(100vh-120px)] bg-[#F8F9FA] rounded-3xl overflow-hidden border border-slate-200 shadow-2xl font-sans text-slate-900">
            {/* Navigation Rail */}
            <aside className="w-20 bg-white border-r border-slate-200 flex flex-col items-center py-8 space-y-8">
                <div className="w-12 h-12 bg-white border border-indigo-100 rounded-2xl flex items-center justify-center text-indigo-500 shadow-xl shadow-indigo-200/50 mb-4 group hover:scale-110 transition-transform">
                    <Zap size={24} fill="currentColor" className="text-indigo-500" />
                </div>

                <nav className="flex flex-col space-y-6 flex-1">
                    <NavIcon active={activeTab === 'chat'} onClick={() => setActiveTab('chat')} icon={<MessageSquare size={22} />} label="Chat" />
                    <NavIcon active={activeTab === 'calendar'} onClick={() => setActiveTab('calendar')} icon={<Calendar size={22} />} label="Calendar" />
                    <NavIcon active={activeTab === 'tasks'} onClick={() => setActiveTab('tasks')} icon={<CheckSquare size={22} />} label="Tasks" />
                </nav>

                <div className="mt-auto space-y-6 pb-4">
                    <NavIcon active={activeTab === 'settings'} onClick={() => setActiveTab('settings')} icon={<Settings size={22} />} label="Settings" />
                    <div className="w-12 h-12 rounded-2xl bg-white border border-slate-100 flex items-center justify-center cursor-pointer hover:bg-slate-50 hover:shadow-md transition-all shadow-sm">
                        <User size={20} className="text-slate-600" />
                    </div>
                </div>
            </aside>

            {/* Main Content Area */}
            <main className="flex-1 flex flex-col min-w-0 bg-white">
                <header className="h-20 border-b border-slate-100 px-8 flex items-center justify-between">
                    <div>
                        <h1 className="text-xl font-black tracking-tight text-slate-900">
                            {activeTab === 'chat' && 'Assistant Console'}
                            {activeTab === 'calendar' && 'Personal Schedule'}
                            {activeTab === 'tasks' && 'Action Items'}
                            {activeTab === 'settings' && 'Integration Control'}
                        </h1>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Toru Intelligent Mesh v2.4</p>
                    </div>

                    <div className="flex items-center space-x-4">
                        <div className="flex -space-x-2">
                            {[1, 2, 3].map(i => (
                                <div key={i} className="w-8 h-8 rounded-full bg-slate-100 border-2 border-white flex items-center justify-center shadow-sm">
                                    <Smartphone size={14} className="text-slate-400" />
                                </div>
                            ))}
                        </div>
                        <button className="p-2 text-slate-400 hover:text-slate-900 transition-colors relative">
                            <Bell size={20} />
                            <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full border-2 border-white" />
                        </button>
                    </div>
                </header>

                <div className="flex-1 overflow-hidden relative">
                    <AnimatePresence mode="wait">
                        {activeTab === 'chat' && (
                            <motion.div 
                                key="chat"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="h-full flex flex-col"
                            >
                                <div className="flex-1 overflow-y-auto p-8 space-y-6 no-scrollbar">
                                    {messages.map((msg) => (
                                        <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                                            <div className={`max-w-[80%] rounded-2xl p-4 shadow-sm ${
                                                msg.role === 'user' 
                                                    ? 'bg-indigo-600 text-white rounded-tr-none' 
                                                    : 'bg-slate-50 text-slate-900 border border-slate-100 rounded-tl-none'
                                            }`}>
                                                <p className="text-sm leading-relaxed">{msg.text}</p>
                                                <p className={`text-[10px] mt-2 font-medium ${msg.role === 'user' ? 'text-indigo-200' : 'text-slate-400'}`}>
                                                    {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                                </p>
                                            </div>
                                        </div>
                                    ))}
                                    <div ref={chatEndRef} />
                                </div>

                                <div className="p-8 pt-0">
                                    <div className="bg-white border border-slate-200 rounded-3xl p-2 shadow-xl shadow-slate-200/50 flex items-center space-x-2">
                                        <button 
                                            onClick={toggleRecording}
                                            className={`p-3 rounded-2xl transition-all ${isRecording ? 'bg-rose-500 text-white animate-pulse' : 'bg-slate-100 text-slate-400 hover:text-slate-900'}`}
                                        >
                                            {isRecording ? <Square size={20} fill="currentColor" /> : <Mic size={20} />}
                                        </button>
                                        <input 
                                            type="text"
                                            value={inputText}
                                            onChange={(e) => setInputText(e.target.value)}
                                            onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                                            placeholder="Ask Toru to schedule, remind, or summarize..."
                                            className="flex-1 bg-transparent border-none focus:ring-0 text-sm py-3 px-2 text-slate-900 placeholder:text-slate-400"
                                        />
                                        <button 
                                            onClick={handleSendMessage}
                                            className="p-3 bg-indigo-600 text-white rounded-2xl shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition-colors"
                                        >
                                            <Plus size={20} />
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        )}

                        {activeTab === 'calendar' && (
                            <motion.div 
                                key="calendar"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="h-full p-8 space-y-8 overflow-y-auto no-scrollbar"
                            >
                                <div className="grid grid-cols-7 gap-4">
                                    {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => (
                                        <div key={day} className="text-center">
                                            <p className="text-[10px] font-black uppercase text-slate-400 mb-2">{day}</p>
                                            <div className={`h-12 rounded-xl flex items-center justify-center font-bold text-sm ${day === 'Wed' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200' : 'bg-slate-50 text-slate-900'}`}>
                                                {day === 'Mon' && '01'}
                                                {day === 'Tue' && '02'}
                                                {day === 'Wed' && '03'}
                                                {day === 'Thu' && '04'}
                                                {day === 'Fri' && '05'}
                                                {day === 'Sat' && '06'}
                                                {day === 'Sun' && '07'}
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <div className="space-y-4">
                                    <h3 className="text-xs font-black uppercase tracking-widest text-slate-500 mb-4">Today's Schedule</h3>
                                    {events.map(event => (
                                        <div key={event.id} className="p-6 bg-white border border-slate-100 rounded-3xl flex items-center justify-between group hover:border-indigo-200 transition-all shadow-sm">
                                            <div className="flex items-center space-x-6">
                                                <div className="w-1.5 h-12 bg-indigo-500 rounded-full" />
                                                <div>
                                                    <h4 className="text-base font-bold text-slate-900">{event.title}</h4>
                                                    <div className="flex items-center space-x-4 mt-1">
                                                        <span className="flex items-center text-[11px] text-slate-400 font-medium">
                                                            <Clock size={12} className="mr-1.5" />
                                                            {event.time}
                                                        </span>
                                                        {event.location && (
                                                            <span className="flex items-center text-[11px] text-slate-400 font-medium">
                                                                <Globe size={12} className="mr-1.5" />
                                                                {event.location}
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="flex -space-x-2">
                                                {event.attendees.map((a, i) => (
                                                    <div key={i} className="w-8 h-8 rounded-full bg-slate-200 border-2 border-white flex items-center justify-center text-[10px] font-bold text-slate-600">
                                                        {a.charAt(0)}
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>
                        )}

                        {activeTab === 'tasks' && (
                            <motion.div 
                                key="tasks"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="h-full p-8 space-y-6 overflow-y-auto no-scrollbar"
                            >
                                <div className="flex items-center justify-between mb-8">
                                    <div className="flex space-x-2">
                                        <button className="px-4 py-2 bg-indigo-600 text-white rounded-xl text-[11px] font-bold shadow-lg shadow-indigo-200">Active</button>
                                        <button className="px-4 py-2 bg-slate-100 text-slate-500 rounded-xl text-[11px] font-bold hover:bg-slate-200 transition-colors">Completed</button>
                                    </div>
                                    <button className="p-2 bg-slate-900 text-white rounded-xl shadow-lg hover:scale-105 transition-transform">
                                        <Plus size={20} />
                                    </button>
                                </div>

                                <div className="space-y-4">
                                    {tasks.map(task => (
                                        <div key={task.id} className="p-5 bg-white border border-slate-100 rounded-3xl flex items-center justify-between group shadow-sm">
                                            <div className="flex items-center space-x-4">
                                                <div className={`w-10 h-10 rounded-2xl flex items-center justify-center ${
                                                    task.status === 'completed' ? 'bg-emerald-100 text-emerald-600' : 
                                                    task.status === 'in-progress' ? 'bg-indigo-100 text-indigo-600' : 'bg-slate-100 text-slate-400'
                                                }`}>
                                                    {task.status === 'completed' ? <CheckCircle2 size={20} /> : <Clock size={20} />}
                                                </div>
                                                <div>
                                                    <h4 className={`text-sm font-bold ${task.status === 'completed' ? 'text-slate-400 line-through' : 'text-slate-900'}`}>
                                                        {task.title}
                                                    </h4>
                                                    <div className="flex items-center space-x-3 mt-1">
                                                        <span className="text-[10px] font-bold text-slate-400">{task.dueDate}</span>
                                                        <span className={`px-2 py-0.5 rounded-full text-[8px] font-black uppercase tracking-widest ${
                                                            task.priority === 'high' ? 'bg-rose-100 text-rose-600' : 
                                                            task.priority === 'medium' ? 'bg-amber-100 text-amber-600' : 'bg-slate-100 text-slate-500'
                                                        }`}>
                                                            {task.priority}
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>
                                            <button className="p-2 text-slate-300 hover:text-slate-900 opacity-0 group-hover:opacity-100 transition-all">
                                                <MoreVertical size={18} />
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>
                        )}

                        {activeTab === 'settings' && (
                            <motion.div 
                                key="settings"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="h-full p-8 space-y-8 overflow-y-auto no-scrollbar"
                            >
                                <section className="space-y-4">
                                    <h3 className="text-xs font-black uppercase tracking-widest text-slate-500">Connected Services</h3>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <IntegrationCard icon={<Globe size={20} />} name="WhatsApp" status="Connected" color="text-emerald-500" />
                                        <IntegrationCard icon={<CalendarIcon size={20} />} name="Google Calendar" status="Active" color="text-blue-500" />
                                        <IntegrationCard icon={<Hash size={20} />} name="Slack" status="Idle" color="text-slate-400" />
                                        <IntegrationCard icon={<Shield size={20} />} name="Gmail" status="Syncing" color="text-amber-500" />
                                    </div>
                                </section>

                                <section className="space-y-4">
                                    <h3 className="text-xs font-black uppercase tracking-widest text-slate-500">Assistant Preferences</h3>
                                    <div className="bg-white border border-slate-100 rounded-3xl divide-y divide-slate-50 shadow-sm overflow-hidden">
                                        <ToggleRow label="Voice Note Auto-Summarize" active={true} />
                                        <ToggleRow label="WhatsApp Follow-up Reminders" active={true} />
                                        <ToggleRow label="Smart Meeting Scheduling" active={false} />
                                        <ToggleRow label="Public API Access" active={false} />
                                    </div>
                                </section>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </main>

            {/* Context Sidebar */}
            <aside className="w-80 bg-slate-50 border-l border-slate-200 flex flex-col p-8 space-y-8">
                <section>
                    <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-6 italic">Assistant Status</h3>
                    <div className="p-5 bg-white border border-slate-100 rounded-3xl shadow-sm space-y-4">
                        <div className="flex items-center justify-between">
                            <span className="text-[11px] font-bold text-slate-500">Response Speed</span>
                            <span className="text-[11px] font-black text-indigo-600">84ms</span>
                        </div>
                        <div className="flex items-center justify-between">
                            <span className="text-[11px] font-bold text-slate-500">Confidence Level</span>
                            <span className="text-[11px] font-black text-emerald-600">98.2%</span>
                        </div>
                        <div className="h-1 bg-slate-100 rounded-full overflow-hidden">
                            <motion.div 
                                initial={{ width: 0 }}
                                animate={{ width: '85%' }}
                                className="h-full bg-indigo-500"
                            />
                        </div>
                    </div>
                </section>

                <section className="flex-1 overflow-hidden flex flex-col">
                    <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-6 italic">Recent Summaries</h3>
                    <div className="flex-1 overflow-y-auto no-scrollbar space-y-3">
                        <div className="p-4 bg-white border border-slate-100 rounded-2xl shadow-sm hover:border-indigo-200 transition-colors cursor-pointer group">
                            <div className="flex items-center justify-between mb-2">
                                <span className="text-[10px] font-black text-indigo-600 uppercase tracking-widest">Voice Note</span>
                                <span className="text-[9px] font-bold text-slate-400">14m ago</span>
                            </div>
                            <p className="text-[11px] font-bold text-slate-700 leading-snug group-hover:text-indigo-900 transition-colors">Discussed the upcoming launch timeline and resource allocation...</p>
                        </div>
                        <div className="p-4 bg-white border border-slate-100 rounded-2xl shadow-sm hover:border-indigo-200 transition-colors cursor-pointer group">
                            <div className="flex items-center justify-between mb-2">
                                <span className="text-[10px] font-black text-emerald-600 uppercase tracking-widest">WhatsApp Chat</span>
                                <span className="text-[9px] font-bold text-slate-400">1h ago</span>
                            </div>
                            <p className="text-[11px] font-bold text-slate-700 leading-snug group-hover:text-indigo-900 transition-colors">Conversation with Sarah about the Figma prototypes...</p>
                        </div>
                        <div className="p-4 bg-white border border-slate-100 rounded-2xl shadow-sm hover:border-indigo-200 transition-colors cursor-pointer group">
                            <div className="flex items-center justify-between mb-2">
                                <span className="text-[10px] font-black text-amber-600 uppercase tracking-widest">Email Thread</span>
                                <span className="text-[9px] font-bold text-slate-400">3h ago</span>
                            </div>
                            <p className="text-[11px] font-bold text-slate-700 leading-snug group-hover:text-indigo-900 transition-colors">Legal team confirmed the NDA signatures are complete.</p>
                        </div>
                    </div>
                </section>

                <div className="pt-4 border-t border-slate-200">
                    <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-indigo-100 rounded-xl flex items-center justify-center text-indigo-600">
                            <Shield size={20} />
                        </div>
                        <div>
                            <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Mesh Encrypted</p>
                            <p className="text-[11px] font-bold text-slate-900">Uplink Secure</p>
                        </div>
                    </div>
                </div>
            </aside>
        </div>
    );
};

const NavIcon: React.FC<{ active: boolean; onClick: () => void; icon: React.ReactNode; label: string }> = ({ active, onClick, icon, label }) => (
    <button 
        onClick={onClick}
        className={`group relative p-3.5 rounded-2xl transition-all duration-300 border ${
            active 
            ? 'bg-white text-indigo-500 shadow-lg shadow-indigo-100 border-indigo-100 ring-4 ring-indigo-500/5' 
            : 'bg-white text-slate-400 hover:text-slate-900 border-slate-50 shadow-sm hover:shadow-md hover:border-slate-200'
        }`}
    >
        <div className={`transition-transform duration-300 ${active ? 'scale-110' : 'group-hover:scale-110'}`}>
            {icon}
        </div>
        <span className="absolute left-full ml-4 px-3 py-1.5 bg-slate-900 text-white text-[10px] font-bold rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50 shadow-xl">
            {label}
            <div className="absolute left-[-4px] top-1/2 -translate-y-1/2 w-2 h-2 bg-slate-900 rotate-45" />
        </span>
    </button>
);

const IntegrationCard: React.FC<{ icon: React.ReactNode; name: string; status: string; color: string }> = ({ icon, name, status, color }) => (
    <div className="p-5 bg-white border border-slate-100 rounded-3xl flex items-center space-x-4 shadow-sm hover:border-indigo-100 transition-colors">
        <div className={`w-10 h-10 rounded-2xl bg-slate-50 flex items-center justify-center ${color}`}>
            {icon}
        </div>
        <div>
            <h4 className="text-xs font-bold text-slate-900">{name}</h4>
            <p className={`text-[10px] font-black uppercase tracking-widest ${color}`}>{status}</p>
        </div>
    </div>
);

const ToggleRow: React.FC<{ label: string; active: boolean }> = ({ label, active: initialActive }) => {
    const [active, setActive] = useState(initialActive);
    return (
        <div className="p-4 flex items-center justify-between hover:bg-slate-50 transition-colors cursor-pointer" onClick={() => setActive(!active)}>
            <span className="text-[11px] font-bold text-slate-700">{label}</span>
            <div className={`w-10 h-5 rounded-full transition-colors relative ${active ? 'bg-indigo-600' : 'bg-slate-200'}`}>
                <motion.div 
                    animate={{ x: active ? 22 : 2 }}
                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                    className="absolute top-1 w-3 h-3 bg-white rounded-full shadow-sm"
                />
            </div>
        </div>
    );
};

export default ToruHub;
