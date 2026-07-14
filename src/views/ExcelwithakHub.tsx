import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
    FileSpreadsheet, Calculator, BarChart3, Clock, 
    Zap, BookOpen, Layers
} from 'lucide-react';

const ExcelwithakHub: React.FC = () => {
    const [tools] = useState([
        { id: 1, title: 'Advanced Formulas Guide', status: 'Ready' },
        { id: 2, title: 'Data Automation Scripts', status: 'In Progress' },
        { id: 3, title: 'Pivot Table Masterclass', status: 'Completed' },
    ]);

    return (
        <div className="flex-1 bg-emerald-50 p-8 text-emerald-950 font-sans overflow-y-auto">
            <header className="mb-10">
                <h1 className="text-4xl font-black mb-2 flex items-center gap-3">
                    <FileSpreadsheet className="text-emerald-600" /> Excelwithak Hub
                </h1>
                <p className="text-emerald-800 text-lg">Master spreadsheets, automate data, and boost productivity.</p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                {[
                    { label: 'Formulas Mastered', value: '250+', icon: <Calculator /> },
                    { label: 'Automation Scripts', value: '45', icon: <Zap /> },
                    { label: 'Dashboard Views', value: '30', icon: <BarChart3 /> },
                    { label: 'Saved Hours', value: '1.2k', icon: <Clock /> },
                ].map((stat, i) => (
                    <motion.div key={i} whileHover={{ y: -5 }} className="bg-white p-6 rounded-3xl border border-emerald-100 shadow-sm">
                        <div className="text-emerald-600 mb-4">{stat.icon}</div>
                        <h4 className="text-emerald-500 text-sm font-bold uppercase">{stat.label}</h4>
                        <p className="text-3xl font-black mt-1">{stat.value}</p>
                    </motion.div>
                ))}
            </div>

            <section>
                <h2 className="text-2xl font-black mb-6 text-emerald-950">Spreadsheet Tools & Tutorials</h2>
                <div className="grid grid-cols-1 gap-4">
                    {tools.map(tool => (
                        <div key={tool.id} className="bg-white p-6 rounded-3xl border border-emerald-100 shadow-sm flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className="text-emerald-600 bg-emerald-100 p-3 rounded-2xl">
                                    <BookOpen />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold">{tool.title}</h3>
                                    <span className="text-sm text-emerald-700">Status: {tool.status}</span>
                                </div>
                            </div>
                            <button className="bg-emerald-600 text-white px-4 py-2 rounded-full text-xs font-bold flex items-center gap-2 hover:bg-emerald-700 transition">
                                <Layers size={14} /> View
                            </button>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default ExcelwithakHub;
