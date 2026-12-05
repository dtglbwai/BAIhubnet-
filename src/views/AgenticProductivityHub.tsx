import React, { useState, useEffect } from 'react';
import { Brain, Mic, MessageSquare, Wand2 } from 'lucide-react';
import { motion } from 'motion/react';
import { AIStack } from '../components/AIStack';
import { NotebookLMCenter } from '../components/NotebookLMCenter';
import { ZeroTouchAgent } from '../components/ZeroTouchAgent';
import { PromptEngineerToolkit } from '../components/PromptEngineerToolkit';
import { MiniMindTrainingDashboard } from '../components/MiniMindTrainingDashboard';
import { KarpathyNeuralLab } from '../components/KarpathyNeuralLab';
import { useAuth } from '../context/AuthContext';

export const AgenticProductivityHub = () => {
    const [transcript, setTranscript] = useState([
        { id: 1, speaker: 'AI Host', text: 'Welcome to the studio! Who are we interviewing today?' },
        { id: 2, speaker: 'Guest', text: 'Hi, I am excited to be here and talk about AI automation!' },
    ]);
    const [isRecording, setIsRecording] = useState(false);
    const { user } = useAuth();
    const userId = user?.uid ?? null;

    useEffect(() => {
        if (!userId) return;
        fetch('/api/memory/get', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ userId })
        })
        .then(res => res.json())
        .catch(err => console.error('Memory load failed:', err));
    }, [userId]);

    const generateQuestion = async () => {
        const text = 'That sounds fascinating! Could you tell us more about the specific workflows you are automating?';
        setTranscript(prev => [...prev, { id: prev.length + 1, speaker: 'AI Host', text }]);
        
        if (!userId) return;
        await fetch('/api/memory/save', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ userId, content: text, type: 'transcript' })
        });
    };

    return (
        <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="min-h-screen bg-slate-50 p-6 md:p-8"
        >
            <div className="max-w-6xl mx-auto space-y-10">
                <header className="flex items-center justify-between pb-8 border-b border-slate-200">
                    <div className="flex items-center space-x-4">
                        <div className="p-3 bg-emerald-100 rounded-xl">
                            <Brain className="text-emerald-700" size={28} />
                        </div>
                        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Podcast Interviewer Studio</h1>
                    </div>
                    <button 
                        onClick={() => setIsRecording(!isRecording)}
                        className={`flex items-center px-6 py-2.5 rounded-full font-medium transition ${isRecording ? 'bg-red-500 text-white hover:bg-red-600' : 'bg-slate-900 text-white hover:bg-slate-800'}`}
                    >
                        <Mic size={18} className="mr-2" />
                        {isRecording ? 'Stop Interview' : 'Start Interview'}
                    </button>
                </header>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Transcript View */}
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2, duration: 0.5 }}
                        className="lg:col-span-2 bg-white p-8 rounded-2xl shadow-sm border border-slate-100"
                    >
                        <h2 className="flex items-center text-xl font-bold mb-6 text-slate-900">
                            <MessageSquare className="mr-3 text-emerald-600" size={24} />
                            Live Transcript
                        </h2>
                        <div className="space-y-6 h-96 overflow-y-auto pr-2">
                            {transcript.map(msg => (
                                <div key={msg.id} className={`p-5 rounded-xl border ${msg.speaker === 'AI Host' ? 'bg-emerald-50 border-emerald-100 ml-6' : 'bg-slate-50 border-slate-100 mr-6'}`}>
                                    <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">{msg.speaker}</p>
                                    <p className="text-sm text-slate-800 mt-2 leading-relaxed">{msg.text}</p>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Agent Tools */}
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3, duration: 0.5 }}
                        className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 space-y-6"
                    >
                        <h2 className="flex items-center text-xl font-bold mb-6 text-slate-900">
                            <Wand2 className="mr-3 text-emerald-600" size={24} />
                            AI Interview Agent
                        </h2>
                        <button 
                            onClick={generateQuestion}
                            className="w-full flex items-center justify-center bg-emerald-600 text-white p-4 rounded-xl hover:bg-emerald-700 transition font-semibold"
                        >
                            <Brain size={18} className="mr-2" />
                            Generate Follow-up
                        </button>
                        
                        <div className="p-5 bg-slate-50 rounded-xl border border-slate-100">
                            <h3 className="text-sm font-semibold text-slate-900 mb-2">Guest Context</h3>
                            <p className="text-sm text-slate-600 leading-relaxed">AI Automation Expert, focusing on workflow optimization.</p>
                        </div>
                    </motion.div>
                </div>
                
                <AIStack />
                <NotebookLMCenter />
                <ZeroTouchAgent />
                <PromptEngineerToolkit />
                <MiniMindTrainingDashboard />
                <KarpathyNeuralLab />
            </div>
        </motion.div>
    );
};

export default AgenticProductivityHub;
