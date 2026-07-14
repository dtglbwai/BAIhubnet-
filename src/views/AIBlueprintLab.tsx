import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
    Search, Filter, 
    Brain, ArrowRight, 
    Zap, Sparkles, BookOpen, 
    Target, Shield, Network, Terminal,
    Activity, Layers, MessageSquare
} from 'lucide-react';

interface Concept {
    id: string;
    name: string;
    description: string;
    tags: string[];
    category: 'Theory' | 'Narrative' | 'Pattern' | 'Tactic' | 'Tool';
    impact: 'High' | 'Critical' | 'Evolutionary';
}

const AIBlueprintLab: React.FC = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');

    const categories = ['All', 'Theory', 'Narrative', 'Pattern', 'Tactic', 'Tool'];

    const concepts: Concept[] = [
        {
            id: '1',
            name: 'Scaling Laws',
            description: 'The empirical observation that model performance improves predictably with increases in compute, data size, and parameter count.',
            tags: ['Compute', 'Efficiency', 'Research'],
            category: 'Theory',
            impact: 'Critical'
        },
        {
            id: '2',
            name: 'The Singularity',
            description: 'A hypothetical future point where technological growth becomes uncontrollable and irreversible, resulting in unfathomable changes to human civilization.',
            tags: ['Future', 'Transhumanism', 'AGI'],
            category: 'Narrative',
            impact: 'Evolutionary'
        },
        {
            id: '3',
            name: 'Retrieval-Augmented Generation (RAG)',
            description: 'A pattern that combines LLMs with external knowledge retrieval to provide grounded, factual, and up-to-date responses.',
            tags: ['Architecture', 'Factuality', 'Database'],
            category: 'Pattern',
            impact: 'High'
        },
        {
            id: '4',
            name: 'Chain of Thought (CoT)',
            description: 'A prompting tactic that encourages the model to generate intermediate reasoning steps before arriving at a final answer.',
            tags: ['Prompting', 'Reasoning', 'Logic'],
            category: 'Tactic',
            impact: 'High'
        },
        {
            id: '5',
            name: 'Constitutional AI',
            description: 'A method for training AI systems to follow a set of human-defined principles (a "constitution") to ensure safety and alignment.',
            tags: ['Safety', 'Alignment', 'Ethics'],
            category: 'Theory',
            impact: 'Critical'
        },
        {
            id: '6',
            name: 'Mixture of Experts (MoE)',
            description: 'An architectural pattern where only a subset of the model\'s parameters are activated for each input, increasing efficiency.',
            tags: ['Architecture', 'Efficiency', 'Scaling'],
            category: 'Pattern',
            impact: 'High'
        },
        {
            id: '7',
            name: 'Vector Databases',
            description: 'Specialized tools for storing and querying high-dimensional embeddings, essential for long-term AI memory.',
            tags: ['Infrastructure', 'Storage', 'Retrieval'],
            category: 'Tool',
            impact: 'High'
        },
        {
            id: '8',
            name: 'Effective Accelerationism (e/acc)',
            description: 'A philosophical narrative advocating for the rapid development and deployment of AI to drive human progress and prevent stagnation.',
            tags: ['Philosophy', 'Economics', 'Acceleration'],
            category: 'Narrative',
            impact: 'Evolutionary'
        },
        {
            id: '9',
            name: 'Reinforcement Learning from Human Feedback (RLHF)',
            description: 'A technique to align models with human preferences by using reward signals derived from human rankings of outputs.',
            tags: ['Training', 'Alignment', 'Preference'],
            category: 'Pattern',
            impact: 'Critical'
        },
        {
            id: '10',
            name: 'Few-shot Learning',
            description: 'The ability of a model to perform a new task after being shown only a few examples in the prompt.',
            tags: ['Prompting', 'Context', 'Efficiency'],
            category: 'Tactic',
            impact: 'High'
        }
    ];

    const filteredConcepts = concepts.filter(concept => {
        const matchesCategory = selectedCategory === 'All' || concept.category === selectedCategory;
        const matchesSearch = concept.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                             concept.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                             concept.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
        return matchesCategory && matchesSearch;
    });

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-slate-900 rounded-2xl flex items-center justify-center text-white shadow-xl">
                        <Brain size={28} />
                    </div>
                    <div>
                        <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tighter flex items-center">
                            AI Intelligence Lab
                            <div className="ml-3 px-2 py-0.5 bg-slate-100 text-slate-900 text-[8px] font-black rounded-full uppercase tracking-widest">
                                Blueprint Core
                            </div>
                        </h2>
                        <p className="text-slate-400 font-bold uppercase tracking-[0.2em] text-[10px] mt-1">
                            Theories, Narratives, Patterns, and Tactics of Machine Intelligence
                        </p>
                    </div>
                </div>
                
                <div className="flex items-center space-x-3">
                    <div className="relative">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                        <input 
                            type="text"
                            placeholder="Search AI concepts..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="bg-white border border-slate-100 rounded-full py-2 pl-12 pr-6 text-sm font-bold text-slate-900 focus:outline-none focus:ring-4 focus:ring-slate-50 transition-all w-64 shadow-sm"
                        />
                    </div>
                    <button className="p-2.5 bg-white border border-slate-100 rounded-xl text-slate-400 hover:text-slate-900 transition-all shadow-sm">
                        <Filter size={18} />
                    </button>
                </div>
            </header>

            <div className="flex items-center space-x-2 overflow-x-auto no-scrollbar pb-2">
                {categories.map(cat => (
                    <button
                        key={cat}
                        onClick={() => setSelectedCategory(cat)}
                        className={`px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap ${
                            selectedCategory === cat 
                            ? 'bg-slate-900 text-white shadow-lg' 
                            : 'bg-white text-slate-400 hover:bg-slate-50 border border-slate-100'
                        }`}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <AnimatePresence mode="popLayout">
                    {filteredConcepts.map((concept, idx) => (
                        <motion.div
                            layout
                            key={concept.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            transition={{ delay: idx * 0.05 }}
                            className="bg-white border border-slate-100 rounded-[2.5rem] p-8 hover:shadow-2xl hover:shadow-slate-200/50 transition-all group relative overflow-hidden"
                        >
                            <div className="flex justify-between items-start mb-6">
                                <div className="flex items-center space-x-3">
                                    <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-slate-900 border border-slate-100">
                                        {concept.category === 'Theory' ? <BookOpen size={20} /> : 
                                         concept.category === 'Narrative' ? <MessageSquare size={20} /> :
                                         concept.category === 'Pattern' ? <Layers size={20} /> :
                                         concept.category === 'Tactic' ? <Target size={20} /> :
                                         <Terminal size={20} />}
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-black uppercase tracking-tighter text-slate-900">
                                            {concept.name}
                                        </h3>
                                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{concept.category}</p>
                                    </div>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <span className={`px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-widest ${
                                        concept.impact === 'Evolutionary' ? 'bg-purple-100 text-purple-600' :
                                        concept.impact === 'Critical' ? 'bg-red-100 text-red-600' :
                                        'bg-blue-100 text-blue-600'
                                    }`}>
                                        {concept.impact}
                                    </span>
                                </div>
                            </div>

                            <p className="text-sm font-medium text-slate-600 leading-relaxed mb-8">
                                {concept.description}
                            </p>

                            <div className="flex flex-wrap gap-2 mb-8">
                                {concept.tags.map(tag => (
                                    <span key={tag} className="px-3 py-1 bg-slate-50 text-slate-500 text-[8px] font-black uppercase tracking-widest rounded-lg border border-slate-100">
                                        {tag}
                                    </span>
                                ))}
                            </div>

                            <div className="flex items-center justify-between pt-6 border-t border-slate-50">
                                <div className="flex items-center space-x-2">
                                    <div className="w-2 h-2 rounded-full bg-slate-900" />
                                    <span className="text-[9px] font-black uppercase tracking-widest text-slate-400">Intelligence Node</span>
                                </div>
                                <button className="flex items-center space-x-2 text-[10px] font-black uppercase tracking-widest text-slate-900 hover:text-slate-600 transition-colors">
                                    <span>Detailed Analysis</span>
                                    <ArrowRight size={14} />
                                </button>
                            </div>

                            {/* Decorative Icon */}
                            <div className="absolute -bottom-8 -right-8 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity pointer-events-none">
                                <Sparkles size={120} />
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>

            {/* Bottom Insight Panel */}
            <div className="bg-slate-900 rounded-[3rem] p-12 text-white relative overflow-hidden">
                <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <div>
                        <Network className="text-slate-400 mb-6" size={32} />
                        <h3 className="text-3xl font-black uppercase tracking-tighter leading-tight">
                            Mapping the Infinite <br /> Latent Space
                        </h3>
                        <p className="text-slate-400 font-medium text-sm mt-4 leading-relaxed max-w-md">
                            The AI Blueprint Lab is a living repository of the core concepts driving the artificial intelligence revolution. We dissect the theories that govern scaling, the narratives that shape our future, and the patterns that enable complex machine reasoning.
                        </p>
                        <div className="mt-10 flex items-center space-x-6">
                            <div className="flex flex-col">
                                <span className="text-2xl font-black">4 Categories</span>
                                <span className="text-[8px] font-black uppercase tracking-widest text-slate-500">of Intelligence</span>
                            </div>
                            <div className="w-px h-8 bg-slate-800" />
                            <div className="flex flex-col">
                                <span className="text-2xl font-black">Infinite</span>
                                <span className="text-[8px] font-black uppercase tracking-widest text-slate-500">Growth Potential</span>
                            </div>
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        {[
                            { label: 'Neural Logic', icon: <Activity /> },
                            { label: 'Safety Protocols', icon: <Shield /> },
                            { label: 'Scaling Paths', icon: <Zap /> },
                            { label: 'Recursive Growth', icon: <Sparkles /> }
                        ].map((feat, i) => (
                            <div key={i} className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 flex flex-col items-center justify-center space-y-3">
                                <div className="text-slate-400">{feat.icon}</div>
                                <span className="text-[9px] font-black uppercase tracking-widest text-white/60">{feat.label}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AIBlueprintLab;
