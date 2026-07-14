import React from 'react';
import { BookOpen, RefreshCw, Server, FileText, Users, GitBranch, Terminal, Layers3, Lightbulb } from 'lucide-react';

const SKILLS_SECTIONS = [
    { title: '1. What are Skills?', desc: 'Reusable instruction modules (e.g., .claude/skills/).', icon: <BookOpen className="text-blue-500" /> },
    { title: '2. Core Agent Loop', desc: 'Perceive -> Reason -> Act -> Observe -> Repeat.', icon: <RefreshCw className="text-purple-500" /> },
    { title: '3. MCP Servers', desc: 'Ability (connects to external world/tools).', icon: <Server className="text-amber-500" /> },
    { title: '4. Filesystem / Knowledge', desc: 'Project context (CLAUDE.md).', icon: <FileText className="text-emerald-500" /> },
    { title: '5. Subagents', desc: 'Delegation (independent workers).', icon: <Users className="text-rose-500" /> },
    { title: '6. Hooks', desc: 'Automation (pre-tool, post-tool, etc.).', icon: <GitBranch className="text-indigo-500" /> },
    { title: '7. When to Use What?', desc: 'Reference guide for components.', icon: <Terminal className="text-cyan-500" /> },
    { title: '8. How They Stack Together', desc: 'The Agent Extension Stack.', icon: <Layers3 className="text-pink-500" /> },
    { title: '9. Real-World Example', desc: 'Integration flow example.', icon: <Lightbulb className="text-yellow-500" /> },
];

const AgentSkillsLab: React.FC = () => {
    return (
        <div className="p-8 space-y-8 bg-slate-50 min-h-screen">
            <header className="space-y-2">
                <h1 className="text-3xl font-black text-slate-950 tracking-tighter">Understanding Agent Skills</h1>
                <p className="text-slate-600 font-medium">The complete agentic architecture breakdown.</p>
            </header>

            <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {SKILLS_SECTIONS.map((section, i) => (
                    <div key={i} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex flex-col gap-4">
                        <div className="p-3 bg-slate-100 rounded-2xl w-fit">
                            {section.icon}
                        </div>
                        <div>
                            <h3 className="font-black text-slate-950 text-lg">{section.title}</h3>
                            <p className="text-sm text-slate-600 mt-1">{section.desc}</p>
                        </div>
                    </div>
                ))}
            </section>
        </div>
    );
};

export default AgentSkillsLab;
