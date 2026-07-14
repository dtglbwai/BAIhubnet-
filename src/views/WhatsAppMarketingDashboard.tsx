import React from 'react';
import { 
    LayoutDashboard, 
    Inbox, 
    Users, 
    Megaphone, 
    Settings, 
    Image, 
    HelpCircle, 
    MessageSquare, 
    Bot, 
    Zap, 
    GitBranch, 
    BarChart3
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const data = [
    { name: 'Apr', sent: 4000, received: 2400 },
    { name: 'May', sent: 6000, received: 4000 },
    { name: 'Jun', sent: 5000, received: 3000 },
    { name: 'Jul', sent: 5000, received: 4000 },
    { name: 'Aug', sent: 4500, received: 3000 },
    { name: 'Sep', sent: 6000, received: 5000 },
];

const WhatsAppMarketingDashboard: React.FC = () => {
    return (
        <div className="flex min-h-screen bg-slate-50">
            {/* Mock Sidebar */}
            <nav className="w-64 bg-slate-900 text-slate-300 p-6 space-y-8">
                <h2 className="text-white font-black text-xl">WA SIMPLE</h2>
                <div className="space-y-4">
                    {[
                        { icon: <LayoutDashboard />, label: 'Dashboard' },
                        { icon: <Inbox />, label: 'Inbox' },
                        { icon: <Users />, label: 'Contacts' },
                        { icon: <Megaphone />, label: 'Campaigns' },
                        { icon: <Settings />, label: 'Integrations' },
                        { icon: <Image />, label: 'Gallery' },
                        { icon: <HelpCircle />, label: 'FAQ Bot' },
                        { icon: <MessageSquare />, label: 'Chatbot' },
                        { icon: <Bot />, label: 'AI assistant' },
                        { icon: <Zap />, label: 'Flows' },
                        { icon: <GitBranch />, label: 'Connections' },
                    ].map((item, i) => (
                        <div key={i} className={`flex items-center gap-3 p-2 rounded-lg cursor-pointer ${i === 0 ? 'bg-blue-600 text-white' : 'hover:bg-slate-800'}`}>
                            {item.icon}
                            <span className="font-medium">{item.label}</span>
                        </div>
                    ))}
                </div>
            </nav>

            <main className="flex-1 p-8 space-y-8">
                <header className="space-y-1">
                    <h1 className="text-3xl font-black text-slate-950 tracking-tighter">DASHBOARD</h1>
                </header>

                <section className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    {[
                        { label: 'Total Messages Sent', val: '52,672' },
                        { label: 'Total Messages Received', val: '18,475' },
                        { label: 'Total Contacts', val: '12,614' },
                        { label: 'Total Agents', val: '3' },
                    ].map((stat, i) => (
                        <div key={i} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
                            <h3 className="text-sm font-bold text-slate-500">{stat.label}</h3>
                            <p className="text-3xl font-black text-slate-950 mt-2">{stat.val}</p>
                        </div>
                    ))}
                </section>

                <section className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
                    <h3 className="text-xl font-black text-slate-950 mb-6 flex items-center gap-2">
                        <BarChart3 /> Leads Analytics
                    </h3>
                    <div className="grid grid-cols-3 gap-6">
                        {[
                            { label: 'Total Leads', val: '12,525', color: 'text-blue-500' },
                            { label: 'Pending Leads', val: '11,156', color: 'text-amber-500' },
                            { label: 'Assigned Leads', val: '1,369', color: 'text-emerald-500' },
                        ].map((stat, i) => (
                            <div key={i} className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
                                <h4 className="text-sm font-bold text-slate-500">{stat.label}</h4>
                                <p className={`text-3xl font-black mt-2 ${stat.color}`}>{stat.val}</p>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
                    <h3 className="text-xl font-black text-slate-950 mb-6">Sent and Received Messages</h3>
                    <div className="h-80">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={data}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                <XAxis dataKey="name" />
                                <YAxis />
                                <Tooltip />
                                <Legend />
                                <Bar dataKey="sent" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                                <Bar dataKey="received" fill="#1e293b" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </section>
            </main>
        </div>
    );
};

export default WhatsAppMarketingDashboard;
