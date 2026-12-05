import React, { useState } from 'react';
import { 
    Bot, Zap, Brain, Cpu, Code2, Sparkles, 
    FileText, Calendar, Package, TrendingUp, Users, DollarSign, Briefcase, ShieldCheck, Terminal, Palette
} from 'lucide-react';
import { MessageSquare } from 'lucide-react';

// Consolidated Components
const FeatureCard: React.FC<{ name: string, description: string, color: string, endpoint?: string, payload?: Record<string, unknown> }> = ({ name, description, color, endpoint, payload }) => {
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState<string | null>(null);

    const activate = async () => {
        if (!endpoint) {
            alert(`Feature ${name} is a placeholder.`);
            return;
        }
        setLoading(true);
        try {
            const response = await fetch(endpoint, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload || { prompt: name })
            });
            const data = await response.json();
            setResult(JSON.stringify(data, null, 2));
        } catch {
            alert('Failed to activate feature');
        } finally {
            setLoading(false);
        }
    };
    return (
        <div onClick={activate} className={`bg-slate-800 p-6 rounded-2xl border border-white/5 hover:border-${color}-500/50 transition cursor-pointer`}>
            <h4 className={`text-md font-bold text-${color}-200`}>{name}</h4>
            <p className="text-sm text-slate-400 mt-2">{description}</p>
            {loading && <p className="text-xs text-white mt-2">Loading...</p>}
            {result && <pre className="text-xs text-slate-500 mt-2 overflow-auto h-20 bg-slate-950 p-2">{result}</pre>}
        </div>
    );
};

const AIDivaSection: React.FC = () => {
    const [script, setScript] = useState('');
    return (
        <div className="bg-slate-900 rounded-3xl p-8 border border-white/10 shadow-2xl space-y-8">
            <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-pink-500/20 rounded-2xl flex items-center justify-center text-pink-400">
                    <Sparkles size={32} />
                </div>
                <div>
                    <h2 className="text-3xl font-black text-white uppercase tracking-tighter">AIDiva Lab</h2>
                    <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">AI Content & Workflow Optimization</p>
                </div>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-slate-800 p-6 rounded-2xl border border-white/5 space-y-4">
                    <h3 className="text-xl font-bold text-white flex items-center gap-2"><FileText /> Content Scripting</h3>
                    <textarea 
                        value={script}
                        onChange={(e) => setScript(e.target.value)}
                        placeholder="Paste or generate your content script..."
                        className="w-full h-48 bg-slate-950 text-white p-4 rounded-xl border border-slate-700 outline-none"
                    />
                    <button className="bg-pink-600 hover:bg-pink-500 text-white px-6 py-3 rounded-xl font-bold transition">
                        Analyze Script
                    </button>
                </div>
                <div className="bg-slate-800 p-6 rounded-2xl border border-white/5 space-y-4">
                    <h3 className="text-xl font-bold text-white flex items-center gap-2"><Calendar /> Content Scheduler</h3>
                    <div className="bg-slate-950 p-4 rounded-xl border border-slate-700 text-slate-400 text-sm">
                        Upcoming automation tasks will be displayed here.
                    </div>
                </div>
            </div>
        </div>
    );
};

const ERPNextSection: React.FC = () => {
    const modules = [
        { name: 'Accounting', icon: DollarSign, color: 'text-emerald-500' },
        { name: 'Inventory', icon: Package, color: 'text-blue-500' },
        { name: 'HR & Payroll', icon: Users, color: 'text-orange-500' },
    ];
    return (
        <div className="bg-slate-900 rounded-3xl p-8 border border-white/10 shadow-2xl space-y-8">
            <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-blue-500/20 rounded-2xl flex items-center justify-center text-blue-400">
                    <Package size={32} />
                </div>
                <div>
                    <h2 className="text-3xl font-black text-white uppercase tracking-tighter">ERPNext AI Hub</h2>
                    <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">Enterprise AI-Driven Planning</p>
                </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {modules.map(module => (
                    <div key={module.name} className="bg-slate-800 p-6 rounded-2xl border border-white/5 hover:border-blue-500/50 transition cursor-pointer">
                        <div className={`mb-4 ${module.color}`}>
                            <module.icon size={32} />
                        </div>
                        <h3 className="text-lg font-bold text-white">{module.name}</h3>
                    </div>
                ))}
            </div>
        </div>
    );
};

const AIBurnerSection: React.FC = () => {
    const features = [
        { name: 'AI Trend Analyzer', description: 'Real-time analysis of trending content topics.' },
        { name: 'Automated Scripting', description: 'Generate engaging video scripts using AI.' },
        { name: 'Content Optimizer', description: 'AI-driven suggestions for thumbnail and title optimization.' },
    ];
    return (
        <div className="bg-slate-900 rounded-3xl p-8 border border-white/10 shadow-2xl space-y-8">
            <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-red-500/20 rounded-2xl flex items-center justify-center text-red-400">
                    <Zap size={32} />
                </div>
                <div>
                    <h2 className="text-3xl font-black text-white uppercase tracking-tighter">AIBurner AI Hub</h2>
                    <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">Content Optimization & Growth</p>
                </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {features.map(feat => (
                    <div key={feat.name} className="bg-slate-800 p-6 rounded-2xl border border-white/5 hover:border-red-500/50 transition cursor-pointer">
                        <h4 className="text-md font-bold text-red-200">{feat.name}</h4>
                        <p className="text-sm text-slate-400 mt-2">{feat.description}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

const CodeWithNishantSection: React.FC = () => {
    const tools = [
        { name: 'AI Code Explainer', description: 'Get plain-English explanations for complex code blocks.' },
        { name: 'Refactor Suggestor', description: 'Get AI-driven refactoring recommendations for better performance/readability.' },
        { name: 'Unit Test Generator', description: 'Automatically generate unit tests for your code snippets.' },
    ];
    return (
        <div className="bg-slate-900 rounded-3xl p-8 border border-white/10 shadow-2xl space-y-8">
            <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-emerald-500/20 rounded-2xl flex items-center justify-center text-emerald-400">
                    <Code2 size={32} />
                </div>
                <div>
                    <h2 className="text-3xl font-black text-white uppercase tracking-tighter">CodeWithNishant AI</h2>
                    <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">AI-Powered Development & Testing</p>
                </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {tools.map(tool => (
                    <div key={tool.name} className="bg-slate-800 p-6 rounded-2xl border border-white/5 hover:border-emerald-500/50 transition cursor-pointer">
                        <h4 className="text-md font-bold text-emerald-200">{tool.name}</h4>
                        <p className="text-sm text-slate-400 mt-2">{tool.description}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

const AIFacebookSection: React.FC = () => {
    const features = [
        { name: 'Smart Post Scheduling', description: 'AI-suggested optimal posting times.' },
        { name: 'Engagement Analyzer', description: 'Real-time analysis of user interactions.' },
        { name: 'Automated Response', description: 'AI-powered chatbot for instant customer replies.' },
    ];
    return (
        <div className="bg-slate-900 rounded-3xl p-8 border border-white/10 shadow-2xl space-y-8">
            <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-blue-600/20 rounded-2xl flex items-center justify-center text-blue-400">
                    <Zap size={32} />
                </div>
                <div>
                    <h2 className="text-3xl font-black text-white uppercase tracking-tighter">AIFacebook Hub</h2>
                    <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">Facebook Page Optimization</p>
                </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {features.map(feat => (
                    <div key={feat.name} className="bg-slate-800 p-6 rounded-2xl border border-white/5 hover:border-blue-500/50 transition cursor-pointer">
                        <h4 className="text-md font-bold text-blue-200">{feat.name}</h4>
                        <p className="text-sm text-slate-400 mt-2">{feat.description}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

const AntsySection: React.FC = () => {
    const features = [
        { name: 'AI Design Assist', description: 'Intelligent design suggestions for your creative projects.' },
        { name: 'Asset Generation', description: 'Automated creation of design assets.' },
        { name: 'Layout Optimization', description: 'AI-powered layout improvement for better UX.' },
    ];
    return (
        <div className="bg-slate-900 rounded-3xl p-8 border border-white/10 shadow-2xl space-y-8">
            <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-indigo-500/20 rounded-2xl flex items-center justify-center text-indigo-400">
                    <Palette size={32} />
                </div>
                <div>
                    <h2 className="text-3xl font-black text-white uppercase tracking-tighter">Antsy AI Hub</h2>
                    <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">Creative Design & Layout AI</p>
                </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {features.map(feat => (
                    <div key={feat.name} className="bg-slate-800 p-6 rounded-2xl border border-white/5 hover:border-indigo-500/50 transition cursor-pointer">
                        <h4 className="text-md font-bold text-indigo-200">{feat.name}</h4>
                        <p className="text-sm text-slate-400 mt-2">{feat.description}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

const CloudXBerrySection: React.FC = () => {
    const features = [
        { name: 'AI Smart Auth', description: 'Advanced AI-based biometric authentication.' },
        { name: 'Fraud Detection', description: 'Real-time monitoring and threat prevention.' },
        { name: 'Secure Access', description: 'Context-aware security protocols.' },
    ];
    return (
        <div className="bg-slate-900 rounded-3xl p-8 border border-white/10 shadow-2xl space-y-8">
            <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-purple-600/20 rounded-2xl flex items-center justify-center text-purple-400">
                    <ShieldCheck size={32} />
                </div>
                <div>
                    <h2 className="text-3xl font-black text-white uppercase tracking-tighter">CloudXBerry AI</h2>
                    <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">Intelligent Security & Auth</p>
                </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {features.map(feat => (
                    <FeatureCard key={feat.name} {...feat} color="purple" endpoint="/api/vertex/execute" payload={{ prompt: feat.name, strategyId: 'cyber' }} />
                ))}
            </div>
        </div>
    );
};

const SaqibShahSection: React.FC = () => {
    const features = [
        { name: 'AI Automation Workflow', description: 'Streamline tasks with intelligent automation.' },
        { name: 'Productivity Insights', description: 'AI-driven analysis for peak performance.' },
        { name: 'Creative Content AI', description: 'Advanced AI tools for creative content generation.' },
    ];
    return (
        <div className="bg-slate-900 rounded-3xl p-8 border border-white/10 shadow-2xl space-y-8">
            <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-emerald-600/20 rounded-2xl flex items-center justify-center text-emerald-400">
                    <TrendingUp size={32} />
                </div>
                <div>
                    <h2 className="text-3xl font-black text-white uppercase tracking-tighter">Saqib Shah AI Hub</h2>
                    <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">AI Productivity & Innovation</p>
                </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {features.map(feat => (
                    <FeatureCard key={feat.name} {...feat} color="emerald" endpoint="/api/vertex/execute" payload={{ prompt: feat.name, strategyId: 'outskill' }} />
                ))}
            </div>
        </div>
    );
};

const QuantumComputingSection: React.FC = () => {
    const features = [
        { name: 'Qubit Simulator', description: 'Simulate quantum circuits and gates.' },
        { name: 'Circuit Composer', description: 'Drag-and-drop quantum circuit construction.' },
        { name: 'Error Mitigation', description: 'AI tools to analyze and reduce quantum noise.' },
    ];
    return (
        <div className="bg-slate-900 rounded-3xl p-8 border border-white/10 shadow-2xl space-y-8">
            <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-cyan-600/20 rounded-2xl flex items-center justify-center text-cyan-400">
                    <Cpu size={32} />
                </div>
                <div>
                    <h2 className="text-3xl font-black text-white uppercase tracking-tighter">Quantum Computing AI</h2>
                    <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">Simulate & Construct Quantum Circuits</p>
                </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {features.map(feat => (
                    <FeatureCard key={feat.name} {...feat} color="cyan" endpoint="/api/vertex/execute" payload={{ prompt: feat.name, strategyId: 'compiler' }} />
                ))}
            </div>
        </div>
    );
};

const MITAISection: React.FC = () => {
    const features = [
        { name: 'Deep Learning Labs', description: 'Curated research and education lab examples.' },
        { name: 'Robotics Research Tools', description: 'Advanced frameworks for robotic systems.' },
        { name: 'High-Performance Julia', description: 'Tools for numerical and scientific computing.' },
    ];
    return (
        <div className="bg-slate-900 rounded-3xl p-8 border border-white/10 shadow-2xl space-y-8">
            <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-rose-600/20 rounded-2xl flex items-center justify-center text-rose-400">
                    <Brain size={32} />
                </div>
                <div>
                    <h2 className="text-3xl font-black text-white uppercase tracking-tighter">MIT AI Labs</h2>
                    <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">Research & Open Source Tools</p>
                </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {features.map(feat => (
                    <div key={feat.name} className="bg-slate-800 p-6 rounded-2xl border border-white/5 hover:border-rose-500/50 transition cursor-pointer">
                        <h4 className="text-md font-bold text-rose-200">{feat.name}</h4>
                        <p className="text-sm text-slate-400 mt-2">{feat.description}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

const LawrazeSection: React.FC = () => {
    const features = [
        { name: 'Legal Document Analysis', description: 'AI-powered review of legal documents and contracts.' },
        { name: 'AI Compliance Tracker', description: 'Automated monitoring of regulatory compliance.' },
        { name: 'Case Management AI', description: 'Intelligent automation for legal case workflows.' },
    ];
    return (
        <div className="bg-slate-900 rounded-3xl p-8 border border-white/10 shadow-2xl space-y-8">
            <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-blue-600/20 rounded-2xl flex items-center justify-center text-blue-400">
                    <Briefcase size={32} />
                </div>
                <div>
                    <h2 className="text-3xl font-black text-white uppercase tracking-tighter">Lawraze AI</h2>
                    <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">Legal Tech & Compliance AI</p>
                </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {features.map(feat => (
                    <div key={feat.name} className="bg-slate-800 p-6 rounded-2xl border border-white/5 hover:border-blue-500/50 transition cursor-pointer">
                        <h4 className="text-md font-bold text-blue-200">{feat.name}</h4>
                        <p className="text-sm text-slate-400 mt-2">{feat.description}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

const RohitBeriaSection: React.FC = () => {
    const features = [
        { name: 'AI Trading Assistant', description: 'AI-driven analysis for trading strategies.' },
        { name: 'Market Sentiment Analyzer', description: 'Analyze social media sentiment for market trends.' },
        { name: 'Financial Forecasting AI', description: 'Predictive modeling for financial markets.' },
    ];
    return (
        <div className="bg-slate-900 rounded-3xl p-8 border border-white/10 shadow-2xl space-y-8">
            <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-yellow-600/20 rounded-2xl flex items-center justify-center text-yellow-400">
                    <TrendingUp size={32} />
                </div>
                <div>
                    <h2 className="text-3xl font-black text-white uppercase tracking-tighter">Rohit Beria AI</h2>
                    <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">Financial AI & Analytics</p>
                </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {features.map(feat => (
                    <FeatureCard key={feat.name} {...feat} color="yellow" endpoint="/api/vertex/execute" payload={{ prompt: feat.name, strategyId: 'finance' }} />
                ))}
            </div>
        </div>
    );
};

const MetaAISection: React.FC = () => {
    const features = [
        { name: 'Imagine AI', description: 'Advanced text-to-image generation.' },
        { name: 'Llama Integration', description: 'Chat with latest Meta Llama models.' },
        { name: 'Creative Assistant', description: 'AI tools for enhancing social media posts.' },
    ];
    return (
        <div className="bg-slate-900 rounded-3xl p-8 border border-white/10 shadow-2xl space-y-8">
            <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-blue-600/20 rounded-2xl flex items-center justify-center text-blue-400">
                    <MessageSquare size={32} />
                </div>
                <div>
                    <h2 className="text-3xl font-black text-white uppercase tracking-tighter">Meta AI</h2>
                    <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">Chat, Imagine & Create</p>
                </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {features.map(feat => (
                    <FeatureCard key={feat.name} {...feat} color="blue" endpoint="/api/vertex/execute" payload={{ prompt: feat.name, strategyId: 'meta' }} />
                ))}
            </div>
        </div>
    );
};

const FinanceToolkitSection: React.FC = () => {
    const features = [
        { name: 'AI Portfolio Analyzer', description: 'Analyze your portfolio risk and performance with AI.' },
        { name: 'Automated Budgeting', description: 'AI-driven expense tracking and budgeting tools.' },
        { name: 'Financial Insights', description: 'Personalized financial insights and suggestions.' },
    ];
    return (
        <div className="bg-slate-900 rounded-3xl p-8 border border-white/10 shadow-2xl space-y-8">
            <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-emerald-600/20 rounded-2xl flex items-center justify-center text-emerald-400">
                    <DollarSign size={32} />
                </div>
                <div>
                    <h2 className="text-3xl font-black text-white uppercase tracking-tighter">Finance Toolkit</h2>
                    <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">AI-Powered Personal Finance</p>
                </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {features.map(feat => (
                    <FeatureCard key={feat.name} {...feat} color="emerald" endpoint="/api/vertex/execute" payload={{ prompt: feat.name, strategyId: 'finance' }} />
                ))}
            </div>
        </div>
    );
};

const YashBharadwajSection: React.FC = () => {
    const features = [
        { name: 'Clean Code Patterns', description: 'AI-assisted analysis to enforce clean code and SOLID principles.' },
        { name: 'Dev Productivity Tool', description: 'AI tools to speed up your coding workflow.' },
        { name: 'System Design AI', description: 'AI-powered suggestions for scalable system architecture.' },
    ];
    return (
        <div className="bg-slate-900 rounded-3xl p-8 border border-white/10 shadow-2xl space-y-8">
            <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-orange-600/20 rounded-2xl flex items-center justify-center text-orange-400">
                    <Terminal size={32} />
                </div>
                <div>
                    <h2 className="text-3xl font-black text-white uppercase tracking-tighter">Yash Bharadwaj Tips</h2>
                    <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">Coding & Dev Productivity</p>
                </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {features.map(feat => (
                    <FeatureCard key={feat.name} {...feat} color="orange" endpoint="/api/vertex/execute" payload={{ prompt: feat.name, strategyId: 'dev' }} />
                ))}
            </div>
        </div>
    );
};

const AIHub: React.FC = () => {
    const [selectedCategory, setSelectedCategory] = useState('GitHub Repos');

    const categories = ['GitHub Repos', 'AIDiva', 'ERPNext', 'AIBurner', 'CodeWithNishant', 'AIFacebook', 'Antsy', 'CloudXBerry', 'Saqib Shah', 'Quantum Computing', 'MIT AI', 'Lawraze', 'Rohit Beria', 'Meta AI', 'Finance Toolkit', 'Yash Bharadwaj'];

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* ... */}
            {/* Added LawrazeSection in the rendering switch below */}
            <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center text-white shadow-xl">
                        <Bot size={28} />
                    </div>
                    <div>
                        <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tighter">
                            AI Hub Repo
                        </h2>
                        <p className="text-slate-400 font-bold uppercase tracking-[0.2em] text-[10px] mt-1">
                            Consolidated AI Tools & Repositories
                        </p>
                    </div>
                </div>
            </header>

            <div className="flex items-center space-x-2 overflow-x-auto no-scrollbar pb-2">
                {categories.map(cat => (
                    <button
                        key={cat}
                        onClick={() => setSelectedCategory(cat)}
                        className={`px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap ${
                            selectedCategory === cat 
                            ? 'bg-indigo-600 text-white shadow-lg' 
                            : 'bg-white text-slate-400 hover:bg-slate-50 border border-slate-100'
                        }`}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            {selectedCategory === 'AIDiva' && <AIDivaSection />}
            {selectedCategory === 'ERPNext' && <ERPNextSection />}
            {selectedCategory === 'AIBurner' && <AIBurnerSection />}
            {selectedCategory === 'CodeWithNishant' && <CodeWithNishantSection />}
            {selectedCategory === 'AIFacebook' && <AIFacebookSection />}
            {selectedCategory === 'Antsy' && <AntsySection />}
            {selectedCategory === 'CloudXBerry' && <CloudXBerrySection />}
            {selectedCategory === 'Saqib Shah' && <SaqibShahSection />}
            {selectedCategory === 'Quantum Computing' && <QuantumComputingSection />}
            {selectedCategory === 'MIT AI' && <MITAISection />}
            {selectedCategory === 'Lawraze' && <LawrazeSection />}
            {selectedCategory === 'Rohit Beria' && <RohitBeriaSection />}
            {selectedCategory === 'Meta AI' && <MetaAISection />}
            {selectedCategory === 'Finance Toolkit' && <FinanceToolkitSection />}
            {selectedCategory === 'Yash Bharadwaj' && <YashBharadwajSection />}
            {selectedCategory === 'GitHub Repos' && (
                <div className="text-center py-20 text-slate-400">GitHub Repos Content (Original AIHub content)</div>
            )}
        </div>
    );
};

export default AIHub;
