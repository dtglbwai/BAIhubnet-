import React from 'react';
import { Bot, Zap, Search, Brain, Code, Database, BookOpen, Layers, ShieldCheck, Cpu } from 'lucide-react';
import { motion } from 'motion/react';

const aiTools = [
    { name: 'ChatGPT', desc: 'Brainstorming, writing, analysis, research, coding.', icon: <Bot /> },
    { name: 'Claude', desc: 'Long documents, reasoning, writing, coding.', icon: <Brain /> },
    { name: 'Gemini', desc: 'Working across text, images, search, Google ecosystem.', icon: <Zap /> },
    { name: 'Perplexity', desc: 'AI-powered search with cited sources.', icon: <Search /> },
    { name: 'NotebookLM', desc: 'Turning trusted documents into insights.', icon: <BookOpen /> },
    { name: 'Cursor', desc: 'Context-aware AI code editing.', icon: <Code /> },
    { name: 'GitHub Copilot', desc: 'AI code generation inside IDEs.', icon: <Code /> },
    { name: 'LangChain', desc: 'Connecting LLMs with tools, APIs, data.', icon: <Layers /> },
    { name: 'LlamaIndex', desc: 'Grounding AI in private data.', icon: <Database /> },
    { name: 'LangGraph', desc: 'Building stateful AI agents.', icon: <Cpu /> },
    { name: 'CrewAI', desc: 'Coordinating specialized AI agents.', icon: <Bot /> },
    { name: 'n8n', desc: 'Visual AI workflow automation.', icon: <Zap /> },
    { name: 'Zapier AI', desc: 'Automating tasks across apps.', icon: <Zap /> },
    { name: 'Weaviate', desc: 'Scalable vector search.', icon: <Database /> },
    { name: 'Pinecone', desc: 'Vector search for RAG.', icon: <Database /> },
    { name: 'Hugging Face', desc: 'Open model discovery and deployment.', icon: <Layers /> },
    { name: 'DeepEval', desc: 'Testing AI outputs for quality.', icon: <ShieldCheck /> },
    { name: 'vLLM', desc: 'High-throughput model serving.', icon: <Cpu /> },
    { name: 'ServiceNow Now Assist', desc: 'Enterprise AI workflows.', icon: <Bot /> },
    { name: 'Microsoft Copilot', desc: 'Automation in MS apps.', icon: <Zap /> },
];

const AIToolsHub: React.FC = () => {
    return (
        <div className="p-10 bg-slate-50 min-h-screen space-y-8">
            <header className="space-y-2">
                <h1 className="text-4xl font-black uppercase tracking-tighter">AI Tools Hub</h1>
                <p className="text-slate-600">20 tools powering modern AI workflows.</p>
            </header>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {aiTools.map((tool, i) => (
                    <motion.div 
                        key={i}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 space-y-4 hover:shadow-md transition-shadow"
                    >
                        <div className="p-3 bg-indigo-50 text-indigo-600 rounded-2xl w-fit">
                            {tool.icon}
                        </div>
                        <div>
                            <h4 className="font-black text-lg">{tool.name}</h4>
                            <p className="text-sm text-slate-500">{tool.desc}</p>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default AIToolsHub;
