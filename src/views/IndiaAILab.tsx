import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
    ExternalLink, Search, Filter, 
    Flag, ArrowRight, 
    Calendar, Building2, Globe2, 
    Cpu, Brain, Zap, Sparkles,
    ShieldCheck, GraduationCap, Landmark
} from 'lucide-react';

interface AIProject {
    id: string;
    year: string;
    name: string;
    organization: string;
    type: 'Government' | 'Private' | 'Academic';
    description: string;
    tags: string[];
    url: string;
    impact: string;
}

const IndiaAILab: React.FC = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedType, setSelectedType] = useState('All');

    const types = ['All', 'Government', 'Private', 'Academic'];

    const projects: AIProject[] = [
        {
            id: '0',
            year: '1810',
            name: 'Linguistic Algorithms',
            organization: 'Nagesha Bhatta Tradition',
            type: 'Academic',
            description: 'The structural logic of Sanskrit grammar provides an algorithmic foundation for knowledge representation. NASA scientist Rick Briggs highlighted this in 1985, showing these ancient structures are mathematically equivalent to modern AI logic.',
            tags: ['Sanskrit', 'NLP', 'History', 'Logic'],
            url: 'https://en.wikipedia.org/wiki/Nagesha_Bhatta',
            impact: 'Heritage AI'
        },
        {
            id: '1',
            year: '2018',
            name: 'National Strategy for AI',
            organization: 'NITI Aayog',
            type: 'Government',
            description: 'The foundational document "AI for All" outlining India\'s roadmap for AI adoption across key sectors.',
            tags: ['Policy', 'Strategy', 'NITI Aayog'],
            url: 'https://www.niti.gov.in/national-strategy-artificial-intelligence',
            impact: 'Strategic Foundation'
        },
        {
            id: '2',
            year: '2020',
            name: 'IndiaAI Portal',
            organization: 'MeitY & NASSCOM',
            type: 'Government',
            description: 'The national AI portal acting as a central hub for all AI-related developments in India.',
            tags: ['Portal', 'Information', 'Ecosystem'],
            url: 'https://indiaai.gov.in/',
            impact: 'Ecosystem Hub'
        },
        {
            id: '3',
            year: '2021',
            name: 'US-India AI Initiative',
            organization: 'IUSSTF',
            type: 'Government',
            description: 'A bilateral initiative focused on AI cooperation between India and the United States.',
            tags: ['Diplomacy', 'Research', 'Collaboration'],
            url: 'https://iusstf.org/us-india-artificial-intelligence-initiative',
            impact: 'Global Partnership'
        },
        {
            id: '4',
            year: '2022',
            name: 'Bhashini',
            organization: 'Digital India / MeitY',
            type: 'Government',
            description: 'AI-led language translation platform to break language barriers in India using speech-to-text and translation.',
            tags: ['NLP', 'Translation', 'Multilingual'],
            url: 'https://www.bhashini.gov.in/',
            impact: 'Language Inclusion'
        },
        {
            id: '5',
            year: '2023',
            name: 'AIRAWAT',
            organization: 'C-DAC',
            type: 'Government',
            description: 'India\'s fastest AI supercomputer, ranked among the top 100 in the world (TOP500 list).',
            tags: ['Supercomputing', 'Infrastructure', 'C-DAC'],
            url: 'https://www.cdac.in/',
            impact: 'Compute Power'
        },
        {
            id: '6',
            year: '2023',
            name: 'Krutrim LLM',
            organization: 'Krutrim (Ola)',
            type: 'Private',
            description: 'India\'s first AI unicorn and Large Language Model optimized for Indian languages and culture.',
            tags: ['LLM', 'GenAI', 'Unicorn'],
            url: 'https://www.olakrutrim.com/',
            impact: 'Commercial Breakthrough'
        },
        {
            id: '7',
            year: '2023',
            name: 'Project Indus',
            organization: 'Tech Mahindra',
            type: 'Private',
            description: 'An open-source LLM project aimed at supporting diverse Indian languages and dialects.',
            tags: ['Open Source', 'Languages', 'Enterprise'],
            url: 'https://www.techmahindra.com/',
            impact: 'Dialect Support'
        },
        {
            id: '8',
            year: '2023',
            name: 'OpenHathi',
            organization: 'Sarvam AI',
            type: 'Private',
            description: 'A Hindi-first LLM built on top of Llama-2 architecture, optimized for Indian context.',
            tags: ['GenAI', 'Hindi', 'Sarvam'],
            url: 'https://www.sarvam.ai/',
            impact: 'Cultural Context'
        },
        {
            id: '9',
            year: '2024',
            name: 'IndiaAI Mission',
            organization: 'Union Cabinet',
            type: 'Government',
            description: 'Rs 10,372 crore mission to bolster India\'s AI ecosystem, including compute capacity and innovation labs.',
            tags: ['Funding', 'Mission', 'National'],
            url: 'https://pib.gov.in/',
            impact: 'National Investment'
        },
        {
            id: '10',
            year: '2024',
            name: 'Hanooman',
            organization: 'SML (BharatGPT)',
            type: 'Private',
            description: 'A suite of multi-lingual LLMs developed by Seetha Mahalaxmi Healthcare and IIT Bombay.',
            tags: ['LLM', 'Healthcare', 'Research'],
            url: 'https://www.hanooman.ai/',
            impact: 'Academic-Industry Link'
        }
    ];

    const sortedProjects = [...projects].sort((a, b) => parseInt(a.year) - parseInt(b.year));

    const filteredProjects = sortedProjects.filter(proj => {
        const matchesType = selectedType === 'All' || proj.type === selectedType;
        const matchesSearch = proj.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                             proj.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                             proj.organization.toLowerCase().includes(searchQuery.toLowerCase()) ||
                             proj.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
        return matchesType && matchesSearch;
    });

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-orange-600 rounded-2xl flex items-center justify-center text-white shadow-xl">
                        <Flag size={28} />
                    </div>
                    <div>
                        <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tighter flex items-center">
                            Bharat AI Lab
                            <div className="ml-3 px-2 py-0.5 bg-orange-100 text-orange-600 text-[8px] font-black rounded-full uppercase tracking-widest">
                                National Hub
                            </div>
                        </h2>
                        <p className="text-slate-400 font-bold uppercase tracking-[0.2em] text-[10px] mt-1">
                            Chronological Evolution of Indian Artificial Intelligence
                        </p>
                    </div>
                </div>
                
                <div className="flex items-center space-x-3">
                    <div className="relative">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                        <input 
                            type="text"
                            placeholder="Search Bharat AI..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="bg-white border border-slate-100 rounded-full py-2 pl-12 pr-6 text-sm font-bold text-slate-900 focus:outline-none focus:ring-4 focus:ring-orange-50 transition-all w-64 shadow-sm"
                        />
                    </div>
                    <button className="p-2.5 bg-white border border-slate-100 rounded-xl text-slate-400 hover:text-slate-900 transition-all shadow-sm">
                        <Filter size={18} />
                    </button>
                </div>
            </header>

            <div className="flex items-center space-x-2 overflow-x-auto no-scrollbar pb-2">
                {types.map(t => (
                    <button
                        key={t}
                        onClick={() => setSelectedType(t)}
                        className={`px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap ${
                            selectedType === t 
                            ? 'bg-orange-600 text-white shadow-lg' 
                            : 'bg-white text-slate-400 hover:bg-slate-50 border border-slate-100'
                        }`}
                    >
                        {t}
                    </button>
                ))}
            </div>

            <div className="relative">
                {/* Timeline Line */}
                <div className="absolute left-8 top-0 bottom-0 w-px bg-slate-100 hidden md:block" />

                <div className="space-y-12">
                    <AnimatePresence mode="popLayout">
                        {filteredProjects.map((proj, idx) => (
                            <motion.div
                                layout
                                key={proj.id}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                transition={{ delay: idx * 0.05 }}
                                className="relative md:pl-20"
                            >
                                {/* Year Marker */}
                                <div className="absolute left-0 top-0 w-16 h-16 bg-white border border-slate-100 rounded-2xl hidden md:flex flex-col items-center justify-center shadow-sm z-10">
                                    <span className="text-[10px] font-black text-orange-600 uppercase tracking-widest">Year</span>
                                    <span className="text-sm font-black text-slate-900">{proj.year}</span>
                                </div>

                                <div className="bg-white border border-slate-100 rounded-[2.5rem] p-8 hover:shadow-2xl hover:shadow-orange-200/30 transition-all group overflow-hidden">
                                    <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 mb-8">
                                        <div className="flex items-center space-x-4">
                                            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-white shadow-lg ${
                                                proj.type === 'Government' ? 'bg-orange-600' :
                                                proj.type === 'Private' ? 'bg-blue-600' :
                                                'bg-emerald-600'
                                            }`}>
                                                {proj.type === 'Government' ? <Landmark size={24} /> : 
                                                 proj.type === 'Private' ? <Building2 size={24} /> : 
                                                 <GraduationCap size={24} />}
                                            </div>
                                            <div>
                                                <h3 className="text-xl font-black uppercase tracking-tighter text-slate-900 flex items-center">
                                                    {proj.name}
                                                    <ExternalLink size={14} className="ml-2 text-slate-300 opacity-0 group-hover:opacity-100 transition-opacity" />
                                                </h3>
                                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{proj.organization}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center space-x-3">
                                            <div className="flex flex-col items-end">
                                                <span className="text-[8px] font-black uppercase tracking-widest text-slate-400">Primary Impact</span>
                                                <span className="text-[10px] font-black text-orange-600 uppercase tracking-widest">{proj.impact}</span>
                                            </div>
                                            <div className="w-10 h-10 bg-slate-50 rounded-full flex items-center justify-center text-slate-900 border border-slate-100">
                                                <Zap size={18} />
                                            </div>
                                        </div>
                                    </div>

                                    <p className="text-sm font-medium text-slate-600 leading-relaxed mb-8 max-w-3xl">
                                        {proj.description}
                                    </p>

                                    <div className="flex flex-wrap gap-2 mb-8">
                                        {proj.tags.map(tag => (
                                            <span key={tag} className="px-4 py-1.5 bg-slate-50 text-slate-500 text-[9px] font-black uppercase tracking-widest rounded-xl border border-slate-100">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>

                                    <div className="flex items-center justify-between pt-6 border-t border-slate-50">
                                        <div className="flex items-center space-x-6">
                                            <div className="flex items-center space-x-2">
                                                <Calendar size={14} className="text-slate-400" />
                                                <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">{proj.year}</span>
                                            </div>
                                            <div className="flex items-center space-x-2">
                                                <Globe2 size={14} className="text-slate-400" />
                                                <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Bharat Context</span>
                                            </div>
                                        </div>
                                        <a 
                                            href={proj.url} 
                                            target="_blank" 
                                            rel="noopener noreferrer"
                                            className="flex items-center space-x-2 text-[10px] font-black uppercase tracking-widest text-slate-900 hover:text-orange-600 transition-colors"
                                        >
                                            <span>Learn More</span>
                                            <ArrowRight size={14} />
                                        </a>
                                    </div>

                                    {/* Decorative BG Icon */}
                                    <div className="absolute -bottom-10 -right-10 opacity-[0.02] group-hover:opacity-[0.05] transition-opacity pointer-events-none">
                                        <Flag size={240} />
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
            </div>

            {filteredProjects.length === 0 && (
                <div className="py-32 text-center">
                    <p className="text-slate-400 font-bold uppercase tracking-widest text-sm">No developments found in this filter.</p>
                </div>
            )}

            {/* National Vision Panel */}
            <div className="bg-slate-900 rounded-[3rem] p-12 text-white relative overflow-hidden mt-12">
                <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <div>
                        <Sparkles className="text-orange-500 mb-6" size={32} />
                        <h3 className="text-3xl font-black uppercase tracking-tighter leading-tight">
                            Digital Sovereignty <br /> & AI for All
                        </h3>
                        <p className="text-slate-400 font-medium text-sm mt-4 leading-relaxed max-w-md">
                            India's AI journey is defined by a unique focus on social inclusion, linguistic diversity, and massive compute independence. From rural empowerment through Bhashini to global compute benchmarks with AIRAWAT, the Bharat AI ecosystem is scaling to lead the global South.
                        </p>
                        <div className="mt-10 flex items-center space-x-8">
                            <div className="flex flex-col">
                                <span className="text-2xl font-black">Rs 10k Cr+</span>
                                <span className="text-[8px] font-black uppercase tracking-widest text-slate-500">National AI Mission</span>
                            </div>
                            <div className="w-px h-8 bg-slate-800" />
                            <div className="flex flex-col">
                                <span className="text-2xl font-black">22+</span>
                                <span className="text-[8px] font-black uppercase tracking-widest text-slate-500">Official Languages</span>
                            </div>
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        {[
                            { label: 'Compute Capacity', icon: <Cpu /> },
                            { label: 'Foundation Models', icon: <Brain /> },
                            { label: 'Ethical Alginment', icon: <ShieldCheck /> },
                            { label: 'Strategic Policy', icon: <Landmark /> }
                        ].map((feat, i) => (
                            <div key={i} className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 flex flex-col items-center justify-center space-y-3">
                                <div className="text-orange-500">{feat.icon}</div>
                                <span className="text-[9px] font-black uppercase tracking-widest text-white/60 text-center">{feat.label}</span>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="absolute top-0 right-0 w-full h-full opacity-10 pointer-events-none" 
                    style={{ backgroundImage: 'radial-gradient(circle at 100% 0%, #ea580c 0%, transparent 50%)' }} 
                />
            </div>
        </div>
    );
};

export default IndiaAILab;
