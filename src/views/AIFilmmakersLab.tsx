import React from 'react';
import { Film, Zap, Camera, Bot } from 'lucide-react';

const AIFilmmakersLab: React.FC = () => (
    <div className="p-6 space-y-6">
        <h2 className="text-2xl font-bold">AI Filmmakers Lab</h2>
        <div className="grid grid-cols-2 gap-4">
            <div className="p-4 bg-white rounded-xl shadow-sm border border-slate-100 flex items-center gap-3">
                <Camera className="text-sky-500" />
                <span className="font-bold">AI Storyboarding</span>
            </div>
            <div className="p-4 bg-white rounded-xl shadow-sm border border-slate-100 flex items-center gap-3">
                <Bot className="text-purple-500" />
                <span className="font-bold">Generative Video Tools</span>
            </div>
        </div>
    </div>
);

export default AIFilmmakersLab;
