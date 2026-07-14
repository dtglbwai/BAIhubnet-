import React from 'react';
import { Network, GitBranch, ShieldCheck, Zap, Layers3 } from 'lucide-react';

const MCP_PATTERNS = [
    { title: '1. Basic Client-Server', description: 'Simple one-to-one communication.' },
    { title: '2. Multi-Server', description: 'Better modularity and separation of concerns.' },
    { title: '3. Aggregator (Gateway)', description: 'Simplifies client logic and centralizes policies.' },
    { title: '4. Chained Tools', description: 'Useful for complex multi-step workflows.' },
    { title: '5. Dynamic Discovery', description: 'Plug-and-play architecture.' },
    { title: '6. Scoped Context', description: 'Improved security and context-aware responses.' }
];

const McpImplementation: React.FC = () => {
    return (
        <div className="p-8 space-y-12 bg-slate-50 min-h-screen">
            <header className="space-y-2">
                <h1 className="text-3xl font-black text-slate-950 tracking-tighter">Model Context Protocol (MCP)</h1>
                <p className="text-slate-600 font-medium">Standardizing how AI models connect to tools, data, and enterprise systems.</p>
            </header>

            <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4">
                    <div className="flex items-center gap-3">
                        <Network className="text-blue-500" />
                        <h2 className="font-black text-slate-950 text-xl">What is MCP?</h2>
                    </div>
                    <p className="text-slate-600">An open protocol standardizing communication between AI models and external tools/data sources, enabling secure, reliable, and context-rich AI interactions across platforms.</p>
                </div>
                <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4">
                    <div className="flex items-center gap-3">
                        <Layers3 className="text-purple-500" />
                        <h2 className="font-black text-slate-950 text-xl">Architecture Overview</h2>
                    </div>
                    <p className="text-slate-600">Standardizes communication between MCP Hosts (Clients) and MCP Servers, facilitating interaction with backend systems (databases, APIs, file systems) through model providers.</p>
                </div>
            </section>

            <section className="space-y-6">
                <h2 className="text-2xl font-black text-slate-950">6 Implementation Patterns</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {MCP_PATTERNS.map((pattern, i) => (
                        <div key={i} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex flex-col gap-2">
                            <h3 className="font-black text-slate-950">{pattern.title}</h3>
                            <p className="text-sm text-slate-600">{pattern.description}</p>
                        </div>
                    ))}
                </div>
            </section>

            <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-3">
                    <ShieldCheck className="text-emerald-500" />
                    <h3 className="font-black text-slate-950">Core Advantages</h3>
                    <p className="text-sm text-slate-600">Standardized, secure, extensible, and interoperable.</p>
                </div>
                <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-3">
                    <Zap className="text-amber-500" />
                    <h3 className="font-black text-slate-950">Best Practices</h3>
                    <p className="text-sm text-slate-600">Enforce auth, implement error handling, and log for observability.</p>
                </div>
                <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-3">
                    <GitBranch className="text-rose-500" />
                    <h3 className="font-black text-slate-950">Common Use Cases</h3>
                    <p className="text-sm text-slate-600">AI IDEs, enterprise search, workflow automation, and multi-tenant SaaS.</p>
                </div>
            </section>
        </div>
    );
};

export default McpImplementation;
