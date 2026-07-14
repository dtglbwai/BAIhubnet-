import React, { useState, useMemo } from 'react';
import { 
    BrainCircuit, Target, Database, GitBranch, Rocket, 
    FileSpreadsheet, Fish, Video, Film, ShieldCheck, 
    Terminal, LayoutGrid, Sparkles, Box, Router, Cpu
} from 'lucide-react';
import PromptEngineeringToolkitView from './PromptEngineeringToolkitView';
import ContextEngineeringHub from './ContextEngineeringHub';
import LoopEngineeringDashboard from './LoopEngineeringDashboard';
import ClaudeFuture2040 from './ClaudeFuture2040';
import ExcelwithakHub from './ExcelwithakHub';
import SakanaAILab from './SakanaAILab';
import VideopreneurHub from './VideopreneurHub';
import AIFilmmakersLab from './AIFilmmakersLab';
import MasterPromptCompiler from './MasterPromptCompiler';
import AISecurityAuditor from './AISecurityAuditor';
import VibecoderLab from './VibecoderLab';
import SecretCodesLab from './SecretCodesLab';
import OmniRouteLab from './OmniRouteLab';
import AdminConsole from './AdminConsole';
import LocalDevLab from './LocalDevLab';
import { useAuth } from '../context/AuthContext';

const BAIhubnetConsole: React.FC = () => {
    const { profile } = useAuth();
    
    const modules = useMemo(() => [
        { id: 'admin', label: 'Admin Console', icon: <ShieldCheck />, component: <AdminConsole /> },
        { id: 'vibecoder', label: 'Vibecoder Lab', icon: <Sparkles />, component: <VibecoderLab /> },
        { id: 'omniroute', label: 'OmniRoute', icon: <Router />, component: <OmniRouteLab /> },
        { id: 'localdev', label: 'Local AI Lab', icon: <Cpu />, component: <LocalDevLab /> },
        { id: 'secret', label: 'Secret Codes', icon: <Box />, component: <SecretCodesLab /> },
        { id: 'compiler', label: 'Prompt Compiler', icon: <Terminal />, component: <MasterPromptCompiler /> },
        { id: 'auditor', label: 'Security Auditor', icon: <ShieldCheck />, component: <AISecurityAuditor /> },
        { id: 'prompt', label: 'Prompt Toolkit', icon: <Target />, component: <PromptEngineeringToolkitView /> },
        { id: 'context', label: 'Context Eng.', icon: <Database />, component: <ContextEngineeringHub /> },
        { id: 'loop', label: 'Loop Eng.', icon: <GitBranch />, component: <LoopEngineeringDashboard /> },
        { id: 'claude', label: 'Claude 2040', icon: <Rocket />, component: <ClaudeFuture2040 /> },
        { id: 'excel', label: 'Excelwithak', icon: <FileSpreadsheet />, component: <ExcelwithakHub /> },
        { id: 'sakana', label: 'Sakana AI', icon: <Fish />, component: <SakanaAILab /> },
        { id: 'videopreneur', label: 'Videopreneur', icon: <Video />, component: <VideopreneurHub /> },
        { id: 'filmmakers', label: 'AI Filmmakers', icon: <Film />, component: <AIFilmmakersLab /> },
    ], []);

    const accessibleModules = useMemo(() => {
        if (profile?.role === 'admin') return modules;
        return modules.filter(m => profile?.subscribedModules.includes(m.id));
    }, [modules, profile]);

    const [activeView, setActiveView] = useState(accessibleModules[0]?.id || '');

    return (
        <div className="flex h-screen bg-slate-50">
            <aside className="w-72 bg-slate-950 p-6 text-white flex flex-col shadow-2xl">
                <h1 className="text-2xl font-black mb-8 flex items-center gap-3 text-indigo-400"><BrainCircuit size={28} /> BAIhubnet</h1>
                <nav className="space-y-1 flex-1 overflow-y-auto">
                    {accessibleModules.map(mod => (
                        <button 
                            key={mod.id}
                            onClick={() => setActiveView(mod.id)}
                            className={`w-full p-4 rounded-xl flex items-center gap-3 font-bold text-sm transition-colors ${activeView === mod.id ? 'bg-indigo-600 shadow-lg' : 'hover:bg-slate-800'}`}
                        >
                            {mod.icon}
                            {mod.label}
                        </button>
                    ))}
                </nav>
            </aside>
            <main className="flex-1 p-10 overflow-y-auto">
                <div className="max-w-5xl mx-auto">
                    {accessibleModules.find(m => m.id === activeView)?.component || <div>No modules accessible. Please contact support.</div>}
                </div>
            </main>
        </div>
    );
};

export default BAIhubnetConsole;
