import React, { useState } from 'react';
import { Sparkles, Brain, Bot, Zap } from 'lucide-react';

const VibecoderLab: React.FC = () => {
    const [goal, setGoal] = useState('');
    const [plan, setPlan] = useState<string[]>([]);

    const generateWorkflow = () => {
        setPlan([
            '1. Analyze User Goal: ' + goal,
            '2. Decompose into atomic vibecoding steps',
            '3. Map steps to available tools',
            '4. Execute and iterate',
            '5. Deploy MVP'
        ]);
    };

    return (
        <div className="p-8 bg-white rounded-3xl border border-slate-100 shadow-sm space-y-6">
            <header className="flex items-center gap-4">
                <div className="p-4 bg-amber-100 rounded-2xl"><Sparkles className="text-amber-600" /></div>
                <div>
                    <h2 className="text-3xl font-black tracking-tighter">Vibecoder Lab</h2>
                    <p className="text-slate-500">Fast-track your build with agentic workflows.</p>
                </div>
            </header>

            <textarea 
                value={goal}
                onChange={(e) => setGoal(e.target.value)}
                placeholder="What are you building this weekend?"
                className="w-full h-32 p-4 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-amber-500"
            />
            
            <button 
                onClick={generateWorkflow}
                className="bg-amber-600 text-white font-bold py-3 px-6 rounded-xl hover:bg-amber-700 flex items-center gap-2"
            >
                <Zap size={18} /> Generate Agentic Workflow
            </button>

            {plan.length > 0 && (
                <div className="space-y-4">
                    <h4 className="font-bold text-sm text-slate-500 flex items-center gap-2"><Bot size={16}/> Generated Plan</h4>
                    <div className="bg-slate-950 p-6 rounded-xl text-amber-400 font-mono text-sm space-y-2">
                        {plan.map((step, i) => <p key={i}>{step}</p>)}
                    </div>
                </div>
            )}
        </div>
    );
};

export default VibecoderLab;
