import React, { useState, useEffect } from 'react';
import { 
    Settings, Shield, Cpu, Zap, 
    Key, Database, Network, Globe,
    Activity, HardDrive, RefreshCcw, LogOut,
    Lock
} from 'lucide-react';
import { auth, googleProvider } from '../lib/firebase';
import { signInWithPopup, signOut, onAuthStateChanged, User as FirebaseUser } from 'firebase/auth';

const UserSettings: React.FC = () => {
    const [user, setUser] = useState<FirebaseUser | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (u) => {
            setUser(u);
            setLoading(false);
        });
        return () => unsubscribe();
    }, []);

    const handleLogin = async () => {
        try {
            await signInWithPopup(auth, googleProvider);
        } catch (err) {
            console.error('Auth error:', err);
        }
    };

    const handleLogout = async () => {
        try {
            await signOut(auth);
        } catch (err) {
            console.error('Logout error:', err);
        }
    };

    return (
        <div className="max-w-4xl mx-auto space-y-12 pb-20">
            <header className="flex items-center space-x-6">
                <div className="w-20 h-20 bg-slate-900 rounded-[2rem] flex items-center justify-center text-white shadow-2xl">
                    <Settings size={32} />
                </div>
                <div>
                    <h2 className="text-4xl font-black text-slate-900 uppercase tracking-tighter">System Nodes</h2>
                    <p className="text-slate-400 font-bold uppercase tracking-[0.2em] text-[10px]">Global Control Interface</p>
                </div>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Security Node / Auth */}
                <div className="bg-white rounded-[3rem] p-10 border border-slate-100 shadow-sm space-y-8">
                    <div className="flex items-center space-x-4">
                        <div className="p-4 bg-emerald-50 text-emerald-500 rounded-2xl">
                            <Shield size={24} />
                        </div>
                        <h3 className="text-xl font-black uppercase tracking-tighter">Identity Core</h3>
                    </div>
                    
                    <div className="space-y-4">
                        {loading ? (
                            <div className="flex justify-center p-8">
                                <RefreshCcw className="animate-spin text-slate-200" size={32} />
                            </div>
                        ) : user ? (
                            <div className="space-y-4">
                                <div className="flex items-center p-6 bg-slate-50 rounded-3xl border border-slate-100 space-x-4">
                                    <img src={user.photoURL || ''} alt="" className="w-12 h-12 rounded-2xl border-2 border-white shadow-lg" />
                                    <div className="flex-1">
                                        <p className="text-[10px] font-black text-emerald-500 uppercase tracking-widest">Authenticated</p>
                                        <p className="text-base font-black text-slate-900">{user.displayName}</p>
                                        <p className="text-[10px] font-bold text-slate-400 uppercase">{user.email}</p>
                                    </div>
                                    <div className="w-3 h-3 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_10px_rgba(16,185,129,0.5)]" />
                                </div>
                                <button 
                                    onClick={handleLogout}
                                    className="w-full py-4 bg-rose-50 text-rose-500 hover:bg-rose-100 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center justify-center space-x-2 border border-rose-100"
                                >
                                    <LogOut size={14} />
                                    <span>Terminate Session</span>
                                </button>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                <div className="p-10 bg-slate-50 rounded-3xl border border-dashed border-slate-200 flex flex-col items-center justify-center text-center space-y-4">
                                    <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-slate-300 shadow-sm">
                                        <Lock size={32} />
                                    </div>
                                    <div className="space-y-1">
                                        <h4 className="text-sm font-black text-slate-900 uppercase">Access Restricted</h4>
                                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Connect your neural identity</p>
                                    </div>
                                </div>
                                <button 
                                    onClick={handleLogin}
                                    className="w-full py-5 bg-slate-900 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center justify-center space-x-3 shadow-xl shadow-slate-200 hover:scale-[1.02] active:scale-95"
                                >
                                    <Globe size={16} className="text-blue-400" />
                                    <span>Sign in with Google Hub</span>
                                </button>
                            </div>
                        )}
                    </div>
                </div>

                {/* API Node */}
                <div className="bg-slate-900 text-white rounded-[3rem] p-10 shadow-2xl space-y-8">
                    <div className="flex items-center space-x-4">
                        <div className="p-4 bg-white/10 text-rose-400 rounded-2xl">
                            <Key size={24} />
                        </div>
                        <h3 className="text-xl font-black uppercase tracking-tighter">Interface Keys</h3>
                    </div>
                    <div className="space-y-4">
                        {[
                            { name: 'Rork_Nexus_Sync', val: '••••••••••••11B2' },
                            { name: 'TimesFM_Temporal_Key', val: '••••••••••••66H1' },
                            { name: 'Steve_Motion_API', val: '••••••••••••88C5' },
                            { name: 'Comic_Factory_v2', val: '••••••••••••77D4' },
                            { name: 'Kling_Vision_v4', val: '••••••••••••42A1' },
                            { name: 'Gamma_Semantic_API', val: '••••••••••••99F1' }
                        ].map(key => (
                            <div key={key.name} className="flex justify-between items-center p-4 bg-white/5 border border-white/5 rounded-2xl">
                                <div>
                                    <p className="text-[8px] font-black text-white/40 uppercase tracking-widest">{key.name}</p>
                                    <p className="text-xs font-mono text-white/80 uppercase">{key.val}</p>
                                </div>
                                <Zap size={14} className="text-rose-400" />
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Hardware Stats */}
            <div className="bg-white rounded-[3.5rem] p-12 border border-slate-100 shadow-sm space-y-10">
                <div className="flex justify-between items-center">
                    <div className="flex items-center space-x-4">
                        <Cpu size={24} className="text-indigo-600" />
                        <h3 className="text-2xl font-black uppercase tracking-tighter">Hardware Allocation</h3>
                    </div>
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Auto-Scale: Enabled</span>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                    {[
                        { icon: <Database size={18} />, label: 'Storage', val: '1.4 PB', cap: '92%' },
                        { icon: <Network size={18} />, label: 'Bandwidth', val: '12 GB/s', cap: '34%' },
                        { icon: <Activity size={18} />, label: 'Neural Load', val: '820 TFLOPS', cap: '68%' },
                        { icon: <HardDrive size={18} />, label: 'GPU Cache', val: '128 GB', cap: '12%' }
                    ].map(st => (
                        <div key={st.label} className="space-y-3">
                            <div className="flex items-center space-x-2 text-slate-400">
                                {st.icon}
                                <span className="text-[8px] font-black uppercase tracking-widest">{st.label}</span>
                            </div>
                            <p className="text-2xl font-black text-slate-900">{st.val}</p>
                            <div className="h-1.5 bg-slate-50 rounded-full overflow-hidden">
                                <div className="h-full bg-slate-900" style={{ width: st.cap }} />
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Session Management */}
            <div className="flex justify-between items-center p-8 bg-slate-50 rounded-[2.5rem] border border-slate-100 italic">
                <div className="flex items-center space-x-4">
                   <Globe size={20} className="text-slate-400" />
                   <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Manifested from Node_Alpha_Central_7</p>
                </div>
                <button className="flex items-center space-x-2 bg-white px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest text-rose-500 border border-slate-100 hover:bg-rose-50 hover:border-rose-100 transition-all">
                    <LogOut size={16} />
                    <span>Terminate Session</span>
                </button>
            </div>
        </div>
    );
};

export default UserSettings;
