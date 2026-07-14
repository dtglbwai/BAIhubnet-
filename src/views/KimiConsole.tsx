import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
    Send, Paperclip, Search, Globe, 
    Trash2, Cpu, 
    FileText, PanelLeftClose, 
    PanelLeftOpen, Sparkles, Clock, ShieldCheck,
    Languages, Code, BookOpen, 
    BarChart3, Settings2,
    Plus, X, Link as LinkIcon, Image as ImageIcon,
    Mic, MousePointer2, ExternalLink
} from 'lucide-react';
import Markdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';

interface Message {
    id: string;
    role: 'user' | 'assistant';
    content: string;
    timestamp: number;
    isLoading?: boolean;
    sources?: { title: string; url: string }[];
}

interface KimiPlus {
    id: string;
    name: string;
    icon: React.ReactNode;
    desc: string;
    color: string;
}

const INITIAL_TIMESTAMP = 1719154800000;

const KimiConsole: React.FC = () => {
    const [messages, setMessages] = useState<Message[]>([
        {
            id: '1',
            role: 'assistant',
            content: "Hello, I am Kimi. I am powered by Moonshot AI's long-context neural engine. I can process up to 2 million tokens of information. How can I help you synthesize knowledge today?",
            timestamp: INITIAL_TIMESTAMP
        }
    ]);
    const [input, setInput] = useState('');
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);
    const [isSearching, setIsSearching] = useState(false);
    const [contextFiles, setContextFiles] = useState<{ name: string; size: string; type: string }[]>([]);
    const [selectedAgent, setSelectedAgent] = useState<string>('general');
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const kimiPlusAgents: KimiPlus[] = [
        { id: 'general', name: 'Kimi General', icon: <Sparkles size={14} />, desc: 'Versatile assistant for any task', color: 'bg-indigo-600' },
        { id: 'code', name: 'Code Expert', icon: <Code size={14} />, desc: 'Advanced debugging and architecture', color: 'bg-slate-900' },
        { id: 'reader', name: 'Doc Reader', icon: <BookOpen size={14} />, desc: 'Large scale document synthesis', color: 'bg-emerald-600' },
        { id: 'translator', name: 'Linguist', icon: <Languages size={14} />, desc: 'High-fidelity cross-lingual transfer', color: 'bg-blue-600' },
        { id: 'analyst', name: 'Data Analyst', icon: <BarChart3 size={14} />, desc: 'Complex data and trend extraction', color: 'bg-amber-600' }
    ];

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(scrollToBottom, [messages]);

    const handleSend = async () => {
        if (!input.trim() && contextFiles.length === 0) return;

        const userMsg: Message = {
            id: Date.now().toString(),
            role: 'user',
            content: input,
            timestamp: Date.now()
        };

        setMessages(prev => [...prev, userMsg]);
        setInput('');
        
        const assistantId = (Date.now() + 1).toString();
        const assistantMsg: Message = {
            id: assistantId,
            role: 'assistant',
            content: '',
            timestamp: Date.now(),
            isLoading: true
        };
        setMessages(prev => [...prev, assistantMsg]);

        try {
            // Simulation of Kimi's thinking and search
            const response = await fetch('/api/kimi/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ 
                    message: input,
                    context: contextFiles.map(f => f.name).join(', '),
                    agent: selectedAgent,
                    search: isSearching
                })
            });

            const data = await response.json();
            
            setMessages(prev => prev.map(m => 
                m.id === assistantId 
                ? { 
                    ...m, 
                    content: data.text, 
                    isLoading: false,
                    sources: isSearching ? [
                        { title: 'Moonshot AI Official Documentation', url: 'https://moonshot.ai' },
                        { title: 'Kimi Web Service Analysis', url: 'https://kimi.ai' }
                    ] : undefined
                } 
                : m
            ));
        } catch (error) {
            console.error('Chat error:', error);
            setMessages(prev => prev.map(m => 
                m.id === assistantId 
                ? { ...m, content: 'Error: Failed to connect to Kimi Neural Network.', isLoading: false } 
                : m
            ));
        }
    };

    const handleFileUpload = () => {
        const types = ['PDF', 'XLSX', 'DOCX', 'TXT'];
        const type = types[Math.floor(Math.random() * types.length)];
        const fakeFile = { 
            name: `moonshot_context_${Math.floor(Math.random()*1000)}.${type.toLowerCase()}`, 
            size: `${(Math.random() * 5).toFixed(1)}MB`,
            type: type
        };
        setContextFiles(prev => [...prev, fakeFile]);
    };

    return (
        <div className="flex h-[calc(100vh-12rem)] bg-white overflow-hidden rounded-[3rem] border border-slate-200 shadow-2xl animate-in fade-in zoom-in duration-700">
            {/* Sidebar: Agents & Tools */}
            <AnimatePresence>
                {isSidebarOpen && (
                    <motion.aside 
                        initial={{ width: 0, opacity: 0 }}
                        animate={{ width: 320, opacity: 1 }}
                        exit={{ width: 0, opacity: 0 }}
                        className="bg-slate-50 border-r border-slate-200 flex flex-col shrink-0"
                    >
                        <div className="p-6 border-b border-slate-200 flex items-center justify-between bg-white">
                            <div className="flex items-center space-x-2">
                                <div className="w-6 h-6 bg-indigo-600 rounded-lg flex items-center justify-center text-white shadow-lg">
                                    <Sparkles size={12} />
                                </div>
                                <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-900">Kimi+ Explorer</h3>
                            </div>
                            <button onClick={() => setMessages([{ id: 'reset', role: 'assistant', content: 'Neural context cleared. Ready for new input.', timestamp: Date.now() }])} className="p-2 hover:bg-slate-100 rounded-xl transition-colors text-slate-400 hover:text-rose-500">
                                <Trash2 size={14} />
                            </button>
                        </div>

                        <div className="flex-1 overflow-y-auto p-4 space-y-6">
                            {/* Specialized Agents */}
                            <div className="space-y-2">
                                <p className="px-2 text-[9px] font-black text-slate-400 uppercase tracking-widest mb-3">Specialized Agents</p>
                                {kimiPlusAgents.map(agent => (
                                    <button 
                                        key={agent.id}
                                        onClick={() => setSelectedAgent(agent.id)}
                                        className={`w-full p-4 rounded-2xl flex items-center space-x-3 transition-all border group ${
                                            selectedAgent === agent.id 
                                            ? 'bg-white border-slate-200 shadow-md ring-1 ring-slate-100' 
                                            : 'border-transparent hover:bg-white hover:border-slate-100'
                                        }`}
                                    >
                                        <div className={`w-8 h-8 ${agent.color} text-white rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}>
                                            {agent.icon}
                                        </div>
                                        <div className="flex flex-col items-start">
                                            <span className="text-[10px] font-black text-slate-900 uppercase tracking-tight">{agent.name}</span>
                                            <span className="text-[8px] text-slate-400 font-medium">{agent.desc}</span>
                                        </div>
                                    </button>
                                ))}
                            </div>

                            {/* Recent Contexts */}
                            <div className="space-y-2">
                                <p className="px-2 text-[9px] font-black text-slate-400 uppercase tracking-widest mb-3">Neural History</p>
                                <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm cursor-pointer hover:shadow-md transition-all">
                                    <div className="text-[10px] font-bold text-slate-900 mb-1 truncate">Large Context Document Synthesis</div>
                                    <div className="flex items-center justify-between text-[8px] font-black text-slate-400 uppercase tracking-widest">
                                        <span className="flex items-center"><Clock size={8} className="mr-1" /> 12:45</span>
                                        <span className="text-emerald-500">Active</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Status Bar */}
                        <div className="p-6 border-t border-slate-200 bg-white space-y-4">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center space-x-2 text-indigo-600">
                                    <ShieldCheck size={14} />
                                    <span className="text-[10px] font-black uppercase tracking-widest">Context Engine</span>
                                </div>
                                <span className="text-[9px] font-bold text-slate-400">98.2% Stable</span>
                            </div>
                            <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                                <div className="h-full bg-indigo-500 w-[75%] rounded-full" />
                            </div>
                            <p className="text-[8px] text-slate-400 font-medium leading-relaxed italic">
                                Moonshot-V1 architecture. Optimized for multi-document synthesis and long-form reasoning.
                            </p>
                        </div>
                    </motion.aside>
                )}
            </AnimatePresence>

            {/* Main Interface */}
            <main className="flex-1 flex flex-col bg-white relative">
                {/* Global Header */}
                <header className="h-16 border-b border-slate-100 px-6 flex items-center justify-between shrink-0">
                    <div className="flex items-center space-x-4">
                        <button 
                            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                            className="p-2 hover:bg-slate-50 rounded-xl transition-colors text-slate-400 hover:text-slate-900"
                        >
                            {isSidebarOpen ? <PanelLeftClose size={20} /> : <PanelLeftOpen size={20} />}
                        </button>
                        <div className="h-4 w-px bg-slate-200" />
                        <div className="flex items-center space-x-2">
                            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Current Node:</span>
                            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-indigo-600">
                                {kimiPlusAgents.find(a => a.id === selectedAgent)?.name}
                            </span>
                        </div>
                    </div>
                    
                    <div className="flex items-center space-x-3">
                        <button 
                            onClick={() => setIsSearching(!isSearching)}
                            className={`flex items-center space-x-2 px-5 py-2 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${
                                isSearching 
                                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-100' 
                                : 'bg-slate-50 text-slate-400 hover:bg-slate-100 border border-slate-100'
                            }`}
                        >
                            <Globe size={14} className={isSearching ? 'animate-spin-slow' : ''} />
                            <span>Web Search</span>
                        </button>
                        <button className="p-2 bg-slate-50 text-slate-400 hover:text-slate-900 rounded-xl transition-all hover:bg-slate-100 border border-slate-100">
                            <Settings2 size={16} />
                        </button>
                    </div>
                </header>

                {/* Messages Viewport */}
                <div className="flex-1 overflow-y-auto px-12 py-10 space-y-12">
                    {messages.map((msg) => (
                        <motion.div 
                            key={msg.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                        >
                            <div className={`max-w-[85%] flex ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'} items-start space-x-4`}>
                                <div className={`w-10 h-10 rounded-2xl shrink-0 flex items-center justify-center shadow-lg ${
                                    msg.role === 'user' 
                                    ? 'bg-slate-900 text-white order-2 ml-4' 
                                    : 'bg-indigo-600 text-white order-1 mr-4'
                                }`}>
                                    {msg.role === 'user' ? <MousePointer2 size={18} /> : <Sparkles size={18} />}
                                </div>
                                
                                <div className="space-y-4">
                                    <div className={`p-8 rounded-[2.5rem] shadow-sm relative group ${
                                        msg.role === 'user' 
                                        ? 'bg-slate-900 text-white' 
                                        : 'bg-slate-50 text-slate-900 border border-slate-100'
                                    }`}>
                                        {msg.isLoading ? (
                                            <div className="flex items-center space-x-4 py-2">
                                                <div className="w-2.5 h-2.5 bg-indigo-500 rounded-full animate-bounce [animation-delay:-0.3s]" />
                                                <div className="w-2.5 h-2.5 bg-indigo-500 rounded-full animate-bounce [animation-delay:-0.15s]" />
                                                <div className="w-2.5 h-2.5 bg-indigo-500 rounded-full animate-bounce" />
                                                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 ml-4 animate-pulse">Moonshot Synthesis Active...</span>
                                            </div>
                                        ) : (
                                            <div className="prose prose-slate max-w-none prose-sm font-medium leading-loose prose-code:bg-slate-900 prose-code:text-white prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-pre:bg-transparent">
                                                <Markdown 
                                                    remarkPlugins={[remarkGfm]}
                                                    components={{
                                                        code(props: { children?: React.ReactNode; className?: string; [key: string]: unknown }) {
                                                            const { children, className, ...rest } = props;
                                                            const match = /language-(\w+)/.exec(className || '');
                                                            return match ? (
                                                                <div className="rounded-2xl overflow-hidden my-6 shadow-2xl border border-white/10">
                                                                    <div className="bg-slate-800 px-4 py-2 flex items-center justify-between">
                                                                        <span className="text-[8px] font-black uppercase tracking-widest text-slate-400">{match[1]}</span>
                                                                        <Code size={12} className="text-slate-400" />
                                                                    </div>
                                                                    <SyntaxHighlighter
                                                                        style={vscDarkPlus}
                                                                        language={match[1]}
                                                                        PreTag="div"
                                                                        customStyle={{ margin: 0, padding: '1.5rem', fontSize: '12px' }}
                                                                        {...rest}
                                                                    >
                                                                        {String(children).replace(/\n$/, '')}
                                                                    </SyntaxHighlighter>
                                                                </div>
                                                            ) : (
                                                                <code className={`${className} bg-slate-100 px-1 py-0.5 rounded text-indigo-600 font-bold`} {...rest}>
                                                                    {children}
                                                                </code>
                                                            );
                                                        }
                                                    }}
                                                >
                                                    {msg.content}
                                                </Markdown>
                                            </div>
                                        )}
                                    </div>

                                    {/* Sources / Citations */}
                                    {msg.sources && msg.sources.length > 0 && (
                                        <div className="flex flex-wrap gap-2 animate-in slide-in-from-bottom-4">
                                            {msg.sources.map((source, i) => (
                                                <a 
                                                    key={i}
                                                    href={source.url}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="flex items-center space-x-2 bg-white border border-slate-200 px-3 py-1.5 rounded-full text-[9px] font-bold text-slate-500 hover:text-indigo-600 hover:border-indigo-200 hover:shadow-sm transition-all"
                                                >
                                                    <LinkIcon size={10} />
                                                    <span>{source.title}</span>
                                                    <ExternalLink size={8} />
                                                </a>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                    <div ref={messagesEndRef} />
                </div>

                {/* Intelligent Input Hub */}
                <div className="p-10 bg-white border-t border-slate-100">
                    <div className="max-w-4xl mx-auto space-y-6">
                        {/* Context Cloud */}
                        <AnimatePresence>
                            {contextFiles.length > 0 && (
                                <motion.div 
                                    initial={{ height: 0, opacity: 0, scale: 0.95 }}
                                    animate={{ height: 'auto', opacity: 1, scale: 1 }}
                                    exit={{ height: 0, opacity: 0, scale: 0.95 }}
                                    className="flex flex-wrap gap-2 pb-2"
                                >
                                    {contextFiles.map((f, i) => (
                                        <div key={i} className="group flex items-center space-x-3 bg-slate-50 border border-slate-200 pl-4 pr-2 py-2 rounded-2xl hover:border-indigo-200 hover:bg-indigo-50 transition-all">
                                            <div className="w-6 h-6 bg-white rounded-lg flex items-center justify-center text-slate-400 group-hover:text-indigo-600 shadow-sm">
                                                <FileText size={12} />
                                            </div>
                                            <div className="flex flex-col">
                                                <span className="text-[9px] font-black text-slate-900 uppercase tracking-tight">{f.name}</span>
                                                <span className="text-[8px] text-slate-400 font-bold uppercase">{f.type} • {f.size}</span>
                                            </div>
                                            <button 
                                                onClick={() => setContextFiles(prev => prev.filter((_, idx) => idx !== i))}
                                                className="p-1.5 text-slate-300 hover:text-rose-500 hover:bg-white rounded-lg transition-all"
                                            >
                                                <X size={14} />
                                            </button>
                                        </div>
                                    ))}
                                    <button 
                                        onClick={handleFileUpload}
                                        className="flex items-center space-x-2 bg-indigo-50 text-indigo-600 px-4 py-2 rounded-2xl border border-indigo-100 hover:bg-indigo-100 transition-all"
                                    >
                                        <Plus size={14} />
                                        <span className="text-[9px] font-black uppercase tracking-widest">Add Node</span>
                                    </button>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        {/* Input Core */}
                        <div className="relative">
                            <textarea 
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(); } }}
                                placeholder={`Instruct ${kimiPlusAgents.find(a => a.id === selectedAgent)?.name}...`}
                                className="w-full bg-slate-50 border border-slate-200 rounded-[3rem] p-8 pr-48 min-h-[100px] max-h-[400px] text-base font-medium focus:ring-[12px] focus:ring-slate-50 focus:border-indigo-200 transition-all outline-none resize-none shadow-sm placeholder:text-slate-400"
                            />
                            
                            <div className="absolute right-6 bottom-6 flex items-center space-x-3">
                                <div className="flex items-center bg-white rounded-2xl border border-slate-200 p-1.5 shadow-sm">
                                    <button 
                                        onClick={handleFileUpload}
                                        className="p-3 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all"
                                        title="Knowledge Base Synthesis"
                                    >
                                        <Paperclip size={20} />
                                    </button>
                                    <button 
                                        className="p-3 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all"
                                        title="Neural Vision Input"
                                    >
                                        <ImageIcon size={20} />
                                    </button>
                                    <button 
                                        className="p-3 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all"
                                        title="Voice Command Sync"
                                    >
                                        <Mic size={20} />
                                    </button>
                                </div>
                                <button 
                                    onClick={handleSend}
                                    disabled={!input.trim() && contextFiles.length === 0}
                                    className="p-4 bg-indigo-600 text-white rounded-[2rem] shadow-xl shadow-indigo-100 hover:scale-110 hover:rotate-3 transition-all disabled:opacity-50 disabled:scale-100 disabled:rotate-0"
                                >
                                    <Send size={24} />
                                </button>
                            </div>
                        </div>

                        {/* Quick Insights */}
                        <div className="flex items-center justify-center space-x-8">
                            <div className="flex items-center space-x-2 text-[9px] font-black uppercase tracking-[0.2em] text-slate-300">
                                <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
                                <span>2M Token Context Window Enabled</span>
                            </div>
                            <div className="w-1.5 h-1.5 bg-slate-100 rounded-full" />
                            <div className="flex items-center space-x-2 text-[9px] font-black uppercase tracking-[0.2em] text-slate-300">
                                <Search size={12} />
                                <span>Real-time Neural Search Ready</span>
                            </div>
                            <div className="w-1.5 h-1.5 bg-slate-100 rounded-full" />
                            <div className="flex items-center space-x-2 text-[9px] font-black uppercase tracking-[0.2em] text-slate-300">
                                <Cpu size={12} />
                                <span>Multi-Modal Synthesis Active</span>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default KimiConsole;
