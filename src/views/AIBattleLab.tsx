import React from 'react';
import { Target, Search, Code, Palette, Clock, Check } from 'lucide-react';

const AIBattleLab: React.FC = () => {
    const data = [
        {
            category: 'Core Strengths',
            icon: <Target className="text-slate-400" />,
            chatgpt: 'Versatile all-rounder, Fast multimodal workflows',
            claude: 'Deep reasoning, Natural long-form writing',
            gemini: 'Google-native assistant, Strong multimodal understanding'
        },
        {
            category: 'Research & Files',
            icon: <Search className="text-slate-400" />,
            chatgpt: 'Cited web research, Data analysis & charts',
            claude: 'Document synthesis, Structured reports',
            gemini: 'Search + Deep Research, Gmail, Drive & NotebookLM'
        },
        {
            category: 'Coding & Building',
            icon: <Code className="text-slate-400" />,
            chatgpt: 'Rapid prototyping, Codex + app tools',
            claude: 'Complex codebases, Claude Code + Artifacts',
            gemini: 'Coding + agent workflows, Canvas prototypes'
        },
        {
            category: 'Creative Work',
            icon: <Palette className="text-slate-400" />,
            chatgpt: 'Images and social content, Flexible brainstorming',
            claude: 'Polished writing, Interactive Artifacts',
            gemini: 'Image, video and music, Visual content creation'
        },
        {
            category: 'Productivity',
            icon: <Clock className="text-slate-400" />,
            chatgpt: 'Projects, memory, GPTs, Broad app ecosystem',
            claude: 'Projects, Skills, Cowork, Focused knowledge work',
            gemini: 'Google Workspace, Gmail, Docs and Calendar'
        }
    ];

    return (
        <div className="p-10 bg-slate-50 min-h-screen space-y-8">
            <header className="text-center space-y-2">
                <h1 className="text-4xl font-black uppercase tracking-tighter">ChatGPT vs. Claude vs. Gemini</h1>
                <p className="text-slate-600">Choose the right AI for the right job.</p>
            </header>

            <div className="overflow-x-auto bg-white rounded-3xl shadow-sm border border-slate-100">
                <table className="w-full text-sm">
                    <thead>
                        <tr className="border-b border-slate-100">
                            <th className="p-6 text-left">Category</th>
                            <th className="p-6 text-emerald-700">ChatGPT</th>
                            <th className="p-6 text-orange-700">Claude</th>
                            <th className="p-6 text-blue-700">Gemini</th>
                        </tr>
                    </thead>
                    <tbody>
                        {data.map((row, i) => (
                            <tr key={i} className="border-b border-slate-100 last:border-0 hover:bg-slate-50">
                                <td className="p-6 font-bold flex items-center gap-3">
                                    {row.icon} {row.category}
                                </td>
                                <td className="p-6 text-slate-700">{row.chatgpt}</td>
                                <td className="p-6 text-slate-700">{row.claude}</td>
                                <td className="p-6 text-slate-700">{row.gemini}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="p-6 bg-emerald-50 rounded-3xl border border-emerald-100 text-center space-y-2">
                    <h3 className="font-bold text-emerald-900">ChatGPT</h3>
                    <p className="text-emerald-800 text-sm">Choose for versatility + tools</p>
                </div>
                <div className="p-6 bg-orange-50 rounded-3xl border border-orange-100 text-center space-y-2">
                    <h3 className="font-bold text-orange-900">Claude</h3>
                    <p className="text-orange-800 text-sm">Choose for depth + writing</p>
                </div>
                <div className="p-6 bg-blue-50 rounded-3xl border border-blue-100 text-center space-y-2">
                    <h3 className="font-bold text-blue-900">Gemini</h3>
                    <p className="text-blue-800 text-sm">Choose for Google workflows</p>
                </div>
            </div>
        </div>
    );
};

export default AIBattleLab;
