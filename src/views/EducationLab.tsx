import React, { useState } from 'react';
import { BookOpen, Cpu, CheckCircle } from 'lucide-react';

const pythonRoadmap = [
    { step: 1, title: "Set Up Your Workspace", learn: ["Run Python code", "Import datasets", "Use notebook cells"], resource: "Google Colab", practice: "Calculate total and average sales." },
    { step: 2, title: "Learn Python Basics", learn: ["Variables", "Operators", "Data types", "Strings"], resource: "Kaggle Python / Python Official Tutorial", practice: "Calculate revenue, profit, and growth." },
    { step: 3, title: "Master Data Structures", learn: ["Lists", "Tuples", "Dictionaries", "Sets"], resource: "Python Data Structures Tutorial", practice: "Store product names, prices, and sales." },
    { step: 4, title: "Use Conditions and Loops", learn: ["if conditions", "for loops", "while loops", "List comprehensions"], resource: "Kaggle Python", practice: "Group customers by spending level." },
    { step: 5, title: "Write Reusable Functions", learn: ["Functions", "Error handling", "Return values", "Parameters"], resource: "freeCodeCamp Python Course", practice: "Create a profit margin function." },
    { step: 6, title: "Learn NumPy", learn: ["Arrays", "Calculations", "Filtering", "Aggregations"], resource: "NumPy Beginner Guide", practice: "Calculate averages, totals, and percentiles." },
    { step: 7, title: "Learn Pandas Basics", learn: ["DataFrames", "Sorting", "Filtering", "CSV & Excel imports"], resource: "Kaggle Pandas / 10 Minutes to Pandas", practice: "Explore a sales dataset." },
    { step: 8, title: "Clean Messy Data", learn: ["Missing values", "Duplicates", "Data types", "Text and date cleaning"], resource: "Pandas Tutorials", practice: "Clean a customer dataset." },
    { step: 9, title: "Transform & Combine Data", learn: ["groupby()", "Merging", "Pivot tables", "Calculated columns"], resource: "Pandas User Guide", practice: "Calculate sales by region and product." },
    { step: 10, title: "Perform Data Analysis", learn: ["Summary statistics", "Correlations", "Segment comparisons", "Trends", "Outliers"], resource: "Kaggle Data Analysis Courses", practice: "Answer five business questions." },
    { step: 11, title: "Visualize Your Findings", learn: ["Bar charts", "Line charts", "Histograms", "Scatter plots", "Heatmaps"], resource: "Matplotlib Tutorials / Kaggle Data Visualization", practice: "Create a sales performance report." },
    { step: 12, title: "Build Portfolio Projects", learn: ["Sales Performance Analysis", "Customer Behaviour Analysis", "Marketing Campaign Analysis"], resource: "Kaggle Datasets / GitHub Skills / Maven Analytics", practice: "Complete three projects including business problem, cleaning, analysis, charts, insights, and recommendations." }
];

const osContent = {
    def: "Operating System (OS) ek System Software hai jo Computer ke sabhi Hardware aur Software Resources ko Manage karta hai aur User tatha Computer ke beech Interface ka karya karta hai.",
    functions: [
        { title: "Process Management", desc: "Programs ko Run aur Manage karna." },
        { title: "Memory Management", desc: "Memory ka sahi upyog karna." },
        { title: "File Management", desc: "Files aur Folders banana, Mitana, Save karna aadi." },
        { title: "Device Management", desc: "Sabhi Input/Output Devices ko Control karna." },
        { title: "Security Management", desc: "Data aur System ko surakshit rakhna." },
        { title: "User Interface", desc: "User aur Computer ke beech aasan Interface pradan karna." },
        { title: "Resource Management", desc: "CPU, Memory, I/O Devices aadi Resources ka sahi upyog karna." }
    ],
    types: [
        { name: "Single User OS", eg: "Windows 10, Windows 11, MS-DOS" },
        { name: "Multi User OS", eg: "UNIX, Linux" },
        { name: "Multitasking OS", eg: "Windows, Linux, Mac OS" },
        { name: "Multiprocessing OS", eg: "UNIX, Linux, Windows Server" },
        { name: "Real Time OS", eg: "Embedded Systems, Robotics" },
        { name: "Distributed OS", eg: "Amoeba, LOCUS" }
    ],
    components: [
        { name: "Kernel", desc: "System ka core bhag, Hardware ko Control karta hai." },
        { name: "Shell", desc: "User Interface pradan karta hai (GUI ya CLI)." },
        { name: "File System", desc: "Files aur Directories ko Manage karta hai." },
        { name: "Device Drivers", desc: "Hardware Devices ko Control karne mein madad karta hai." },
        { name: "Utilities", desc: "System Utilities jaise Disk Cleanup, Backup, Antivirus aadi." }
    ]
};

const EducationLab: React.FC = () => {
    const [activeTab, setActiveTab] = useState<'python' | 'os'>('python');

    return (
        <div className="p-10 space-y-8 bg-slate-50 min-h-screen">
            <header className="flex items-center justify-between">
                <h1 className="text-4xl font-black uppercase tracking-tighter">Learning Hub</h1>
                <div className="flex bg-slate-200 p-1 rounded-xl">
                    <button onClick={() => setActiveTab('python')} className={`px-4 py-2 rounded-lg text-sm font-bold ${activeTab === 'python' ? 'bg-white shadow' : ''}`}>Python Roadmap</button>
                    <button onClick={() => setActiveTab('os')} className={`px-4 py-2 rounded-lg text-sm font-bold ${activeTab === 'os' ? 'bg-white shadow' : ''}`}>OS Fundamentals</button>
                </div>
            </header>
            
            {activeTab === 'python' && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {pythonRoadmap.map(step => (
                        <div key={step.step} className="p-6 bg-white rounded-3xl border border-slate-100 shadow-sm flex flex-col gap-2">
                            <h2 className="font-black text-indigo-600">{step.step}. {step.title}</h2>
                            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Learn: {step.learn.join(', ')}</p>
                            <p className="text-xs font-medium text-slate-600">Free Resource: {step.resource}</p>
                            <p className="text-xs font-medium text-slate-800 bg-slate-100 p-2 rounded-lg">Practice: {step.practice}</p>
                        </div>
                    ))}
                </div>
            )}
            
            {activeTab === 'os' && (
                <div className="space-y-6">
                    <div className="p-8 bg-white rounded-3xl border border-slate-100 shadow-sm space-y-6">
                        <h2 className="text-2xl font-black">Operating System (OS) Fundamentals</h2>
                        <p className="text-slate-600">{osContent.def}</p>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {osContent.functions.map(f => (
                                <div key={f.title} className="p-4 bg-slate-50 rounded-xl">
                                    <h3 className="font-bold text-indigo-700">{f.title}</h3>
                                    <p className="text-sm text-slate-600">{f.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="p-8 bg-white rounded-3xl border border-slate-100 shadow-sm space-y-4">
                            <h3 className="text-xl font-bold">Types of OS</h3>
                            {osContent.types.map(t => (
                                <div key={t.name} className="p-3 bg-indigo-50 rounded-lg">
                                    <h4 className="font-bold text-indigo-900">{t.name}</h4>
                                    <p className="text-sm text-indigo-700">Example: {t.eg}</p>
                                </div>
                            ))}
                        </div>
                        <div className="p-8 bg-white rounded-3xl border border-slate-100 shadow-sm space-y-4">
                            <h3 className="text-xl font-bold">Components</h3>
                            {osContent.components.map(c => (
                                <div key={c.name} className="p-3 bg-emerald-50 rounded-lg">
                                    <h4 className="font-bold text-emerald-900">{c.name}</h4>
                                    <p className="text-sm text-emerald-700">{c.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default EducationLab;
