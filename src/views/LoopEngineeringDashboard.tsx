import React, { useState, useEffect } from 'react';
import { Bot, Cpu, Database, CheckCircle, Search, Link2 } from 'lucide-react';
import { collection, doc, setDoc, onSnapshot, query, orderBy } from 'firebase/firestore';
import { db } from '../lib/firebase';

const LoopEngineeringDashboard: React.FC = () => {
    const [stateMemory, setStateMemory] = useState<{ id: string; type: string; content: string }[]>([]);
    const [draft, setDraft] = useState('');

    useEffect(() => {
        const q = query(collection(db, 'loop_state'), orderBy('timestamp', 'desc'));
        const unsubscribe = onSnapshot(q, (snapshot) => {
            const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
            setStateMemory(data as { id: string; type: string; content: string }[]);
        });
        return unsubscribe;
    }, []);

    const runAgent = async (type: string, content: string) => {
        const docRef = doc(collection(db, 'loop_state'));
        await setDoc(docRef, {
            type,
            content: `${type}: ${content}`,
            timestamp: new Date(),
        });
    };

    return (
        <div className="p-8 space-y-8 bg-slate-50 min-h-screen">
            <header className="space-y-2">
                <h1 className="text-3xl font-black text-slate-950 tracking-tighter">Agentic AI Orchestrator</h1>
                <p className="text-slate-600 font-medium">From chatbots to autonomous agent loops.</p>
            </header>

            {/* Orchestrator Loop Visualization */}
            <section className="bg-indigo-950 p-6 rounded-3xl text-white shadow-lg flex justify-between items-center">
                <div className="flex flex-col items-center gap-2">
                    <Search size={24} className="text-indigo-300" />
                    <span className="font-bold">Find Work</span>
                </div>
                <div className="h-0.5 w-16 bg-indigo-700" />
                <div className="flex flex-col items-center gap-2">
                    <Cpu size={24} className="text-amber-300" />
                    <span className="font-bold">Act</span>
                </div>
                <div className="h-0.5 w-16 bg-indigo-700" />
                <div className="flex flex-col items-center gap-2">
                    <CheckCircle size={24} className="text-emerald-300" />
                    <span className="font-bold">Verify</span>
                </div>
            </section>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Agent Simulation */}
                <section className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4">
                    <h2 className="font-bold text-lg flex items-center gap-2"><Bot size={18} /> Multi-Agent Protocol</h2>
                    <textarea 
                        value={draft}
                        onChange={(e) => setDraft(e.target.value)}
                        placeholder="Define task..."
                        className="w-full h-24 p-4 rounded-xl border border-slate-200 outline-none"
                    />
                    <div className="grid grid-cols-3 gap-2">
                        <button onClick={() => runAgent('CODING', draft)} className="bg-sky-600 text-white font-bold py-2 px-2 rounded-lg text-sm">Coding Agent</button>
                        <button onClick={() => runAgent('RETRIEVAL', draft)} className="bg-amber-600 text-white font-bold py-2 px-2 rounded-lg text-sm">Retrieval Agent</button>
                        <button onClick={() => runAgent('CITATION', draft)} className="bg-purple-600 text-white font-bold py-2 px-2 rounded-lg text-sm">Citation Agent</button>
                    </div>
                </section>

                {/* State Memory */}
                <section className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4">
                    <h2 className="font-bold text-lg flex items-center gap-2"><Database size={18} /> Shared State Memory</h2>
                    <div className="space-y-2 max-h-64 overflow-y-auto">
                        {stateMemory.map(entry => (
                            <div key={entry.id} className="p-3 bg-slate-50 rounded-lg text-sm border border-slate-100 flex items-center gap-3">
                                {entry.type === 'CODING' && <Cpu size={16} className="text-sky-500"/>}
                                {entry.type === 'RETRIEVAL' && <Search size={16} className="text-amber-500"/>}
                                {entry.type === 'CITATION' && <Link2 size={16} className="text-purple-500"/>}
                                <span className="font-medium text-slate-900">{entry.content}</span>
                            </div>
                        ))}
                    </div>
                </section>
            </div>
        </div>
    );
};

export default LoopEngineeringDashboard;
