import React from 'react';
import { PromptEngineerToolkit } from '../components/PromptEngineerToolkit';

const PromptEngineeringToolkitView: React.FC = () => {
    return (
        <div className="p-8 bg-slate-50 min-h-screen">
            <header className="mb-8">
                <h1 className="text-3xl font-black text-slate-950 tracking-tighter">Prompt Engineering Toolkit</h1>
                <p className="text-slate-600 font-medium">Master one interaction at a time.</p>
            </header>
            <PromptEngineerToolkit />
        </div>
    );
};

export default PromptEngineeringToolkitView;
