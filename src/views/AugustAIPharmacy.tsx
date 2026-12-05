import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
    Stethoscope, Pill, MessageSquare, 
    Calendar, Shield, Activity, 
    ArrowUpRight, Plus, 
    FileText, 
    Heart, Thermometer, Brain, 
    Clock, CheckCircle2,
    AlertCircle, Microscope
} from 'lucide-react';
import { RefreshCcw, Target } from 'lucide-react';

const AugustAIPharmacy: React.FC = () => {
    const [activeTab, setActiveTab] = useState<'consult' | 'pharmacy' | 'records' | 'settings'>('consult');
    const [chatInput, setChatInput] = useState('');
    const [chatHistory, setChatHistory] = useState([
        { role: 'assistant', content: "Hello! I'm August, your AI Health Assistant. How can I help you today?" }
    ]);

    const handleSendMessage = () => {
        if (!chatInput.trim()) return;
        const newHistory = [...chatHistory, { role: 'user', content: chatInput }];
        setChatHistory(newHistory);
        setChatInput('');
        
        // Simulate AI response
        setTimeout(() => {
            setChatHistory(prev => [...prev, { 
                role: 'assistant', 
                content: "I've analyzed your symptoms. It sounds like you might be experiencing seasonal allergies. However, I recommend consulting a professional if symptoms persist. Would you like me to check for over-the-counter options or record this in your health log?" 
            }]);
        }, 1000);
    };

    const medications = [
        { id: 1, name: 'Lisinopril', dosage: '10mg', frequency: 'Once daily', time: '08:00 AM', status: 'Taken' },
        { id: 2, name: 'Metformin', dosage: '500mg', frequency: 'Twice daily', time: '07:00 PM', status: 'Pending' },
        { id: 3, name: 'Vitamin D3', dosage: '2000 IU', frequency: 'Once daily', time: '09:00 AM', status: 'Taken' },
    ];

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-rose-500 rounded-2xl flex items-center justify-center text-white shadow-xl -rotate-3">
                        <Heart size={28} fill="currentColor" />
                    </div>
                    <div>
                        <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tighter flex items-center">
                            August AI
                            <div className="ml-3 px-2 py-0.5 bg-rose-100 text-rose-600 text-[8px] font-black rounded-full uppercase tracking-widest">
                                Health Pharmacy
                            </div>
                        </h2>
                        <p className="text-slate-400 font-bold uppercase tracking-[0.2em] text-[10px] mt-1">
                            Your Personal AI Medical Companion
                        </p>
                    </div>
                </div>
                
                <nav className="flex items-center space-x-1 bg-slate-100/50 p-1 rounded-2xl border border-slate-200/50 backdrop-blur-md">
                    {(['consult', 'pharmacy', 'records', 'settings'] as const).map(tab => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`px-5 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all ${
                                activeTab === tab 
                                ? 'bg-white text-slate-900 shadow-sm border border-slate-200' 
                                : 'text-slate-400 hover:text-slate-600'
                            }`}
                        >
                            {tab}
                        </button>
                    ))}
                </nav>
            </header>

            <AnimatePresence mode="wait">
                {activeTab === 'consult' && (
                    <motion.div 
                        key="consult"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="grid grid-cols-1 lg:grid-cols-3 gap-8"
                    >
                        <div className="lg:col-span-2 bg-white border border-slate-100 rounded-[3rem] p-10 shadow-sm flex flex-col h-[600px]">
                            <div className="flex items-center justify-between mb-8">
                                <div className="space-y-1">
                                    <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight">AI Health Consultation</h3>
                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Powered by August Medical Engine</p>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <div className="px-3 py-1.5 bg-emerald-50 text-emerald-600 rounded-full text-[8px] font-black uppercase tracking-widest flex items-center">
                                        <Shield size={10} className="mr-1" /> Secure & Private
                                    </div>
                                </div>
                            </div>

                            <div className="flex-grow overflow-y-auto space-y-4 px-2 custom-scrollbar">
                                {chatHistory.map((msg, i) => (
                                    <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                                        <div className={`max-w-[80%] p-4 rounded-2xl text-xs font-medium leading-relaxed ${
                                            msg.role === 'user' 
                                            ? 'bg-rose-500 text-white rounded-tr-none' 
                                            : 'bg-slate-50 text-slate-600 rounded-tl-none border border-slate-100'
                                        }`}>
                                            {msg.content}
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-6 flex items-center space-x-4">
                                <div className="relative flex-grow">
                                    <input 
                                        type="text" 
                                        value={chatInput}
                                        onChange={(e) => setChatInput(e.target.value)}
                                        onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                                        placeholder="Describe your symptoms or ask a medical question..." 
                                        className="w-full pl-6 pr-12 py-4 bg-slate-50 border border-slate-100 rounded-2xl text-[10px] font-bold outline-none focus:ring-2 focus:ring-rose-500"
                                    />
                                    <button 
                                        onClick={handleSendMessage}
                                        className="absolute right-3 top-1/2 -translate-y-1/2 p-2 bg-rose-500 text-white rounded-xl hover:bg-rose-600 transition-colors"
                                    >
                                        <MessageSquare size={16} />
                                    </button>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-6">
                            <div className="bg-slate-900 rounded-[3rem] p-8 text-white relative overflow-hidden group">
                                <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:rotate-12 transition-transform duration-700">
                                    <Brain size={120} />
                                </div>
                                <div className="relative z-10 space-y-6">
                                    <h3 className="text-2xl font-black uppercase tracking-tighter text-rose-400">Vital <br /> Insights</h3>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                                            <div className="flex items-center space-x-2 mb-1">
                                                <Activity size={12} className="text-emerald-400" />
                                                <span className="text-[8px] font-black uppercase tracking-widest text-slate-400">Heart Rate</span>
                                            </div>
                                            <p className="text-xl font-black">72 <span className="text-[10px] text-slate-500">bpm</span></p>
                                        </div>
                                        <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                                            <div className="flex items-center space-x-2 mb-1">
                                                <Thermometer size={12} className="text-amber-400" />
                                                <span className="text-[8px] font-black uppercase tracking-widest text-slate-400">Temp</span>
                                            </div>
                                            <p className="text-xl font-black">98.6 <span className="text-[10px] text-slate-500">°F</span></p>
                                        </div>
                                    </div>
                                    <button className="w-full py-4 bg-white/10 hover:bg-white/20 rounded-2xl font-black uppercase tracking-widest text-[9px] transition-all border border-white/10">
                                        Sync Wearables
                                    </button>
                                </div>
                            </div>

                            <div className="bg-white border border-slate-100 rounded-[2.5rem] p-8 shadow-sm">
                                <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-6 flex items-center space-x-2">
                                    <AlertCircle size={14} className="text-rose-500" />
                                    <span>Immediate Actions</span>
                                </h4>
                                <div className="space-y-4">
                                    {[
                                        { label: 'Hydration level is low', action: 'Drink 500ml water' },
                                        { label: 'Medication pending', action: 'Take Metformin' }
                                    ].map((item, i) => (
                                        <div key={i} className="flex items-start justify-between p-4 bg-rose-50/50 rounded-2xl border border-rose-100/50">
                                            <div>
                                                <p className="text-[10px] font-black text-slate-900 uppercase tracking-tight">{item.label}</p>
                                                <p className="text-[8px] font-bold text-rose-600 uppercase tracking-widest mt-0.5">{item.action}</p>
                                            </div>
                                            <CheckCircle2 size={16} className="text-rose-500 cursor-pointer" />
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}

                {activeTab === 'pharmacy' && (
                    <motion.div 
                        key="pharmacy"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="space-y-8"
                    >
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            {[
                                { label: 'Active Rxs', value: '04', icon: <FileText className="text-blue-500" /> },
                                { label: 'Refills Ready', value: '02', icon: <RefreshCcw className="text-emerald-500" /> },
                                { label: 'Med Accuracy', value: '98%', icon: <Target className="text-rose-500" /> },
                                { label: 'Next Dose', value: '12m', icon: <Clock className="text-amber-500" /> },
                            ].map((stat, i) => (
                                <div key={i} className="bg-white border border-slate-100 rounded-[2.5rem] p-8 shadow-sm hover:shadow-xl transition-all group">
                                    <div className="p-3 bg-slate-50 rounded-2xl group-hover:scale-110 transition-transform w-fit mb-4">
                                        {stat.icon}
                                    </div>
                                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">{stat.label}</p>
                                    <p className="text-3xl font-black text-slate-900 tracking-tight">{stat.value}</p>
                                </div>
                            ))}
                        </div>

                        <div className="bg-white border border-slate-100 rounded-[3rem] p-10 shadow-sm">
                            <div className="flex justify-between items-center mb-10">
                                <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight">Medication Schedule</h3>
                                <button className="px-6 py-3 bg-slate-900 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest flex items-center space-x-2">
                                    <Plus size={14} /> <span>Add Medication</span>
                                </button>
                            </div>
                            <div className="overflow-x-auto">
                                <table className="w-full">
                                    <thead>
                                        <tr className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 text-left border-b border-slate-50">
                                            <th className="pb-6 px-4">Medication</th>
                                            <th className="pb-6 px-4">Dosage</th>
                                            <th className="pb-6 px-4">Frequency</th>
                                            <th className="pb-6 px-4">Next Time</th>
                                            <th className="pb-6 px-4">Status</th>
                                            <th className="pb-6 px-4 text-right">Action</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-50">
                                        {medications.map((med) => (
                                            <tr key={med.id} className="group hover:bg-slate-50/50 transition-colors">
                                                <td className="py-6 px-4">
                                                    <div className="flex items-center space-x-3">
                                                        <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center">
                                                            <Pill size={18} className="text-rose-500" />
                                                        </div>
                                                        <span className="text-sm font-black text-slate-900">{med.name}</span>
                                                    </div>
                                                </td>
                                                <td className="py-6 px-4 text-sm font-bold text-slate-600">{med.dosage}</td>
                                                <td className="py-6 px-4 text-[10px] font-black uppercase tracking-widest text-slate-400">{med.frequency}</td>
                                                <td className="py-6 px-4 text-sm font-bold text-slate-900">{med.time}</td>
                                                <td className="py-6 px-4">
                                                    <span className={`px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest ${
                                                        med.status === 'Taken' ? 'bg-emerald-100 text-emerald-600' : 'bg-amber-100 text-amber-600'
                                                    }`}>
                                                        {med.status}
                                                    </span>
                                                </td>
                                                <td className="py-6 px-4 text-right">
                                                    <button className="p-2 text-slate-300 hover:text-slate-900 transition-colors">
                                                        <ArrowUpRight size={18} />
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </motion.div>
                )}

                {activeTab === 'records' && (
                    <motion.div 
                        key="records"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="grid grid-cols-1 lg:grid-cols-2 gap-8"
                    >
                        <div className="bg-white border border-slate-100 rounded-[3rem] p-10 shadow-sm space-y-8">
                            <div className="flex items-center justify-between">
                                <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight">Medical History</h3>
                                <button className="p-3 bg-slate-50 text-slate-400 rounded-xl hover:text-rose-500 transition-colors">
                                    <Plus size={20} />
                                </button>
                            </div>
                            <div className="space-y-4">
                                {[
                                    { date: 'Oct 12, 2023', type: 'Lab Result', title: 'Blood Panel (Annual)', icon: <Microscope size={18} /> },
                                    { date: 'Sep 05, 2023', type: 'Consultation', title: 'General Check-up', icon: <Stethoscope size={18} /> },
                                    { date: 'Aug 20, 2023', type: 'Prescription', title: 'Lisinopril Renewal', icon: <FileText size={18} /> }
                                ].map((record, i) => (
                                    <div key={i} className="flex items-center justify-between p-6 bg-slate-50/50 rounded-3xl border border-slate-100 hover:bg-white hover:shadow-lg transition-all cursor-pointer group">
                                        <div className="flex items-center space-x-4">
                                            <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-slate-400 group-hover:text-rose-500 shadow-sm transition-colors">
                                                {record.icon}
                                            </div>
                                            <div>
                                                <p className="text-[8px] font-black uppercase tracking-[0.2em] text-slate-400 mb-0.5">{record.type} • {record.date}</p>
                                                <h4 className="text-sm font-black text-slate-900 uppercase tracking-tight">{record.title}</h4>
                                            </div>
                                        </div>
                                        <ArrowUpRight size={16} className="text-slate-300 group-hover:text-slate-900" />
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="space-y-8">
                            <div className="bg-rose-500 rounded-[3rem] p-10 text-white relative overflow-hidden group">
                                <div className="absolute bottom-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform">
                                    <Shield size={100} />
                                </div>
                                <div className="relative z-10 space-y-4">
                                    <h4 className="text-2xl font-black uppercase tracking-tighter">HIPAA Compliant</h4>
                                    <p className="text-rose-100 text-sm font-medium leading-relaxed">
                                        Your health data is encrypted end-to-end. August AI follows strict privacy protocols to ensure your information stays between you and your healthcare providers.
                                    </p>
                                    <div className="flex items-center space-x-4 pt-4">
                                        <div className="flex -space-x-2">
                                            {[1, 2, 3].map(i => (
                                                <div key={i} className="w-8 h-8 rounded-full border-2 border-rose-500 bg-rose-400 flex items-center justify-center text-[8px] font-bold">
                                                    AI
                                                </div>
                                            ))}
                                        </div>
                                        <span className="text-[10px] font-black uppercase tracking-widest">Verified by August Security</span>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-white border border-slate-100 rounded-[3rem] p-10 shadow-sm">
                                <h4 className="text-sm font-black text-slate-900 uppercase tracking-tight mb-6">Upcoming Appointments</h4>
                                <div className="space-y-4">
                                    <div className="flex items-center justify-between p-4 bg-blue-50 rounded-2xl border border-blue-100">
                                        <div className="flex items-center space-x-4">
                                            <Calendar size={18} className="text-blue-500" />
                                            <div>
                                                <p className="text-xs font-black text-slate-900">Dr. Sarah Miller</p>
                                                <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Oct 24, 10:30 AM</p>
                                            </div>
                                        </div>
                                        <button className="px-4 py-2 bg-white text-blue-600 rounded-xl text-[8px] font-black uppercase tracking-widest border border-blue-100">
                                            Join Call
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <footer className="bg-white border border-slate-100 rounded-[2.5rem] px-10 py-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm text-slate-400">
                <div className="flex items-center space-x-8">
                    <div className="flex items-center space-x-3">
                        <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-900">August Medical Core: Online</span>
                    </div>
                    <div className="flex items-center space-x-3 text-[10px] font-black uppercase tracking-widest">
                        <Shield size={14} className="text-slate-300" />
                        <span>Encrypted Health Record</span>
                    </div>
                </div>
                <div className="flex items-center space-x-6">
                    <button className="flex items-center space-x-2 text-[10px] font-black uppercase tracking-widest text-rose-600 hover:translate-x-1 transition-transform group">
                        <span>Emergency Protocols</span>
                        <ArrowUpRight size={14} />
                    </button>
                    <button className="flex items-center space-x-2 text-[10px] font-black uppercase tracking-widest text-slate-500 hover:text-slate-900 transition-colors">
                        <span>Contact Support</span>
                        <MessageSquare size={14} />
                    </button>
                </div>
            </footer>
        </div>
    );
};

export default AugustAIPharmacy;
