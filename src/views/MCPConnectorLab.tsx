import React, { useState } from 'react';
import { Plus, Link, Trash2, Server } from 'lucide-react';
import { motion } from 'motion/react';

interface Connector {
    id: string;
    name: string;
    url: string;
}

const MCPConnectorLab: React.FC = () => {
    const [connectors, setConnectors] = useState<Connector[]>([
        { id: '1', name: 'Higgsfield', url: 'https://mcp.higgsfield.ai/mcp' }
    ]);
    const [name, setName] = useState('');
    const [url, setUrl] = useState('');

    const addConnector = () => {
        if (!name || !url) return;
        setConnectors([...connectors, { id: Date.now().toString(), name, url }]);
        setName('');
        setUrl('');
    };

    const removeConnector = (id: string) => {
        setConnectors(connectors.filter(c => c.id !== id));
    };

    return (
        <div className="p-10 bg-slate-50 min-h-screen space-y-8">
            <header className="space-y-2">
                <h1 className="text-4xl font-black uppercase tracking-tighter">MCP Connector Lab</h1>
                <p className="text-slate-600">Connect custom tools and data sources via Model Context Protocol.</p>
            </header>

            <div className="grid lg:grid-cols-3 gap-8">
                <div className="lg:col-span-1 space-y-6">
                    <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 space-y-4">
                        <h3 className="font-bold text-lg">Add Custom Connector</h3>
                        <input
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Connector Name"
                            className="w-full p-4 rounded-xl border border-slate-200"
                        />
                        <input
                            value={url}
                            onChange={(e) => setUrl(e.target.value)}
                            placeholder="https://..."
                            className="w-full p-4 rounded-xl border border-slate-200"
                        />
                        <button
                            onClick={addConnector}
                            className="w-full bg-indigo-600 text-white p-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-indigo-700"
                        >
                            <Plus size={18} /> Add Connector
                        </button>
                    </div>
                </div>

                <div className="lg:col-span-2 space-y-4">
                    {connectors.map(c => (
                        <motion.div 
                            key={c.id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex items-center justify-between"
                        >
                            <div className="flex items-center gap-4">
                                <div className="p-3 bg-indigo-100 text-indigo-600 rounded-2xl">
                                    <Server size={20} />
                                </div>
                                <div>
                                    <h4 className="font-bold">{c.name}</h4>
                                    <p className="text-sm text-slate-500">{c.url}</p>
                                </div>
                            </div>
                            <button onClick={() => removeConnector(c.id)} className="text-slate-400 hover:text-red-500">
                                <Trash2 size={18} />
                            </button>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default MCPConnectorLab;
