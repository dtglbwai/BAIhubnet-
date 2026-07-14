import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
    AlertTriangle, TrendingUp, Truck, 
    ShoppingCart, Bell, FileText, 
    ExternalLink, Bot, Play, Sparkles, 
    RefreshCw, Layers, ArrowRight,
    Building2, Package, History
} from 'lucide-react';

interface SKU {
    id: string;
    name: string;
    category: string;
    stock: number;
    reorderPoint: number;
    warehouse: string;
    supplier: string;
    dailyVelocity: number;
    status: 'Optimal' | 'Low Stock' | 'Critical';
}

const StockPilotLab: React.FC = () => {
    const [activeTab, setActiveTab] = useState<'overview' | 'simulation'>('overview');
    const [runningCapability, setRunningCapability] = useState<string | null>(null);
    const [executionLogs, setExecutionLogs] = useState<string[]>([]);
    const [selectedSKU, setSelectedSKU] = useState<string>('SKU-104');

    const capabilities = [
        {
            id: 'monitor',
            title: 'Monitor and flag',
            desc: 'Watch stock levels, surface SKUs below reorder point.',
            icon: <AlertTriangle className="text-amber-600" size={20} />,
            actionLabel: 'Scan 250 SKUs'
        },
        {
            id: 'forecast',
            title: 'Forecast demand',
            desc: 'Especially around promos and seasonality.',
            icon: <TrendingUp className="text-indigo-600" size={20} />,
            actionLabel: 'Run 90-Day Forecast'
        },
        {
            id: 'suppliers',
            title: 'Choose suppliers',
            desc: 'Price vs lead-time vs reliability.',
            icon: <Truck className="text-emerald-600" size={20} />,
            actionLabel: 'Evaluate 12 Suppliers'
        },
        {
            id: 'orders',
            title: 'Place orders',
            desc: 'Create POs, update ERP records.',
            icon: <ShoppingCart className="text-blue-600" size={20} />,
            actionLabel: 'Generate Draft PO'
        },
        {
            id: 'notify',
            title: 'Notify ops',
            desc: 'Slack alerts, supplier emails.',
            icon: <Bell className="text-rose-600" size={20} />,
            actionLabel: 'Dispatch Ops Alerts'
        },
        {
            id: 'report',
            title: 'Report weekly',
            desc: 'Generate the ops summary.',
            icon: <FileText className="text-purple-600" size={20} />,
            actionLabel: 'Compile Ops Summary'
        }
    ];

    const sampleSKUs: SKU[] = [
        { id: 'SKU-104', name: 'Alpine Summit Tent 4P', category: 'Shelter', stock: 14, reorderPoint: 35, warehouse: 'Denver Hub (WH-2)', supplier: 'Nordic Gear Supply', dailyVelocity: 3.2, status: 'Critical' },
        { id: 'SKU-089', name: 'Glacier Down Sleeping Bag -15C', category: 'Sleep', stock: 22, reorderPoint: 25, warehouse: 'Seattle Hub (WH-1)', supplier: 'Apex Outdoor Ltd', dailyVelocity: 1.8, status: 'Low Stock' },
        { id: 'SKU-212', name: 'Ultralight Titanium Camp Stove', category: 'Kitchen', stock: 142, reorderPoint: 40, warehouse: 'Chicago Hub (WH-3)', supplier: 'Precision Trail Craft', dailyVelocity: 4.5, status: 'Optimal' },
        { id: 'SKU-015', name: 'Carbon Trekking Poles (Pair)', category: 'Hardware', stock: 18, reorderPoint: 30, warehouse: 'Denver Hub (WH-2)', supplier: 'Nordic Gear Supply', dailyVelocity: 2.1, status: 'Low Stock' }
    ];

    const triggerCapability = (id: string, _title?: string) => {
        void _title;
        setRunningCapability(id);
        setActiveTab('simulation');
        setExecutionLogs([]);

        const steps: Record<string, string[]> = {
            monitor: [
                '🔍 [AGENT CORE] Connecting to ERP Inventory Database (250 SKUs active)...',
                '📦 [WAREHOUSE SCAN] Polling WH-1 Seattle, WH-2 Denver, WH-3 Chicago...',
                '⚠️ [FLAG DETECTED] SKU-104 (Alpine Summit Tent 4P) stock is 14 units (Reorder Point: 35).',
                '⚠️ [FLAG DETECTED] SKU-089 (Glacier Down Bag) stock is 22 units (Reorder Point: 25).',
                '✅ [MONITOR COMPLETE] Surfaced 18 SKUs requiring immediate attention.'
            ],
            forecast: [
                '📊 [DEMAND ENGINE] Ingesting 90 days of historical sales velocity...',
                '🌦️ [SEASONALITY WEIGHT] Applying Q3 Summer Outdoor Camping multiplier (+28%)...',
                '🎯 [PROMO ADJUST] Upcoming July 4th Flash Sale projected to spike SKU-104 demand by +45%.',
                '📈 [PROJECTION] Recommended buffer stock for SKU-104: 65 units for next 30 days.'
            ],
            suppliers: [
                '🤝 [SUPPLIER MATRIX] Analyzing 12 active vendor contracts...',
                '⏱️ [LEAD TIME CHECK] Nordic Gear Supply: 4 days lead time ($142/unit) | 98.4% reliability.',
                '🚚 [ALTERNATIVE CHECK] Pacific Alpine Works: 8 days lead time ($134/unit) | 91.2% reliability.',
                '🏆 [SELECTION] Chosen Vendor: Nordic Gear Supply (Optimal lead-time vs reliability balance).'
            ],
            orders: [
                '📝 [PO GENERATOR] Formatting Purchase Order #PO-9942 for Nordic Gear Supply...',
                '🔢 [QUANTITY CALC] Ordering 60 units of SKU-104 (Total Value: $8,520.00)...',
                '💾 [ERP UPDATE] Syncing draft PO structure with NetSuite ERP API...',
                '✅ [ORDER DRAFTED] Awaiting final 1-click human manager confirmation.'
            ],
            notify: [
                '💬 [SLACK BOT] Posting alert to #ops-logistics channel...',
                '📧 [EMAIL ENGINE] Sending RFQ confirmation to vendor account manager @ Nordic Gear...',
                '📱 [PUSH NOTIFICATION] Alert sent to Warehouse Manager (Denver Hub WH-2).',
                '✅ [COMMUNICATIONS COMPLETE] All stakeholders notified successfully.'
            ],
            report: [
                '📑 [REPORT GENERATOR] Aggregating weekly warehouse throughput metrics...',
                '📌 [SUMMARY] Total inventory valuation: $1,420,500 | Stockout Risk Index: Low (3.2%).',
                '📄 [EXPORT READY] Stock_Pilot_Weekly_Ops_Report_W26.pdf compiled and archived.'
            ]
        };

        const currentSteps = steps[id] || ['Executing agent action...'];

        currentSteps.forEach((step, index) => {
            setTimeout(() => {
                setExecutionLogs(prev => [...prev, step]);
                if (index === currentSteps.length - 1) {
                    setRunningCapability(null);
                }
            }, (index + 1) * 600);
        });
    };

    return (
        <div className="space-y-12 animate-in fade-in duration-700 max-w-7xl mx-auto pb-20">
            
            {/* Top Reference Bar */}
            <div className="bg-slate-900 rounded-3xl p-6 text-white flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border border-slate-800 shadow-xl">
                <div className="flex items-center space-x-3.5">
                    <div className="p-2.5 bg-indigo-500/20 text-indigo-400 rounded-xl border border-indigo-500/30">
                        <Bot size={22} />
                    </div>
                    <div>
                        <div className="flex items-center space-x-2">
                            <span className="text-[10px] font-black uppercase tracking-widest text-indigo-400">Claude AI Agent Lab</span>
                            <span className="px-2 py-0.5 bg-emerald-500/20 text-emerald-300 text-[9px] font-black rounded uppercase tracking-widest">Live Agentic UI</span>
                        </div>
                        <p className="text-xs font-medium text-slate-300 mt-0.5">
                            Reconstructed from AI360SNAP Facebook Page Claude Agent Building Demonstration
                        </p>
                    </div>
                </div>
                <a 
                    href="https://www.facebook.com/share/v/1G3NbJFmq1/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center space-x-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 rounded-xl text-xs font-bold transition-all shadow-lg shadow-indigo-600/30 whitespace-nowrap"
                >
                    <Play size={14} className="fill-white" />
                    <span>Watch Facebook Video</span>
                    <ExternalLink size={14} className="opacity-70" />
                </a>
            </div>

            {/* Main Reconstructed Interface Hero Header */}
            <div className="space-y-4 pt-4 px-2">
                <h1 className="text-5xl sm:text-6xl font-serif text-slate-900 tracking-tight font-normal">
                    Meet Stock Pilot!
                </h1>
                
                <p className="text-lg sm:text-xl text-slate-500 font-sans max-w-3xl leading-relaxed font-normal">
                    Inventory management agent for a mid-size outdoor-gear retailer. <br className="hidden sm:inline" />
                    Operating with <span className="font-semibold text-slate-800">250 SKUs</span>, <span className="font-semibold text-slate-800">3 warehouses</span>, <span className="font-semibold text-slate-800">12 suppliers</span>, & <span className="font-semibold text-slate-800">90 days of sales history</span>
                </p>
            </div>

            {/* Mode Switcher Tabs */}
            <div className="flex items-center space-x-2 border-b border-slate-200 pb-4">
                <button
                    onClick={() => setActiveTab('overview')}
                    className={`px-6 py-2.5 rounded-2xl text-xs font-bold transition-all flex items-center space-x-2 ${
                        activeTab === 'overview'
                        ? 'bg-slate-900 text-white shadow-md'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                >
                    <Layers size={16} />
                    <span>Capabilities Grid (Original UI)</span>
                </button>
                <button
                    onClick={() => setActiveTab('simulation')}
                    className={`px-6 py-2.5 rounded-2xl text-xs font-bold transition-all flex items-center space-x-2 ${
                        activeTab === 'simulation'
                        ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                        : 'bg-indigo-50 text-indigo-700 hover:bg-indigo-100'
                    }`}
                >
                    <Sparkles size={16} />
                    <span>Interactive Agent Simulator</span>
                    {runningCapability && <RefreshCw size={14} className="animate-spin" />}
                </button>
            </div>

            {/* TAB 1: EXACT SCREENSHOT RECONSTRUCTION */}
            {activeTab === 'overview' && (
                <div className="space-y-8 animate-in fade-in duration-500">
                    <h2 className="text-2xl font-serif text-slate-900 font-medium tracking-tight">
                        Capabilities
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {capabilities.map((cap) => (
                            <div
                                key={cap.id}
                                className="bg-[#fdfdf7] border border-[#f2f2e6] rounded-2xl p-8 transition-all hover:shadow-xl hover:border-amber-200/60 flex flex-col justify-between min-h-[220px] relative group"
                            >
                                <div className="space-y-3">
                                    <h3 className="text-xl font-serif font-semibold text-slate-900 tracking-tight flex items-center justify-between">
                                        <span>{cap.title}</span>
                                        <span className="opacity-0 group-hover:opacity-100 transition-opacity">
                                            {cap.icon}
                                        </span>
                                    </h3>
                                    <p className="text-sm text-slate-600 font-sans leading-relaxed">
                                        {cap.desc}
                                    </p>
                                </div>

                                <div className="pt-6 mt-4 border-t border-[#f0f0e0]/80 flex items-center justify-between">
                                    <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-400">Agent Action</span>
                                    <button
                                        onClick={() => triggerCapability(cap.id, cap.title)}
                                        className="flex items-center space-x-1.5 text-xs font-bold text-slate-900 group-hover:text-amber-700 transition-colors"
                                    >
                                        <span>{cap.actionLabel}</span>
                                        <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Infrastructure Summary Strip */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6">
                        <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm flex items-center space-x-4">
                            <div className="p-3 bg-amber-50 text-amber-600 rounded-xl"><Package size={20} /></div>
                            <div>
                                <div className="text-2xl font-black text-slate-900">250</div>
                                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Active SKUs</div>
                            </div>
                        </div>
                        <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm flex items-center space-x-4">
                            <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl"><Building2 size={20} /></div>
                            <div>
                                <div className="text-2xl font-black text-slate-900">3</div>
                                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Warehouses</div>
                            </div>
                        </div>
                        <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm flex items-center space-x-4">
                            <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl"><Truck size={20} /></div>
                            <div>
                                <div className="text-2xl font-black text-slate-900">12</div>
                                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Suppliers</div>
                            </div>
                        </div>
                        <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm flex items-center space-x-4">
                            <div className="p-3 bg-blue-50 text-blue-600 rounded-xl"><History size={20} /></div>
                            <div>
                                <div className="text-2xl font-black text-slate-900">90d</div>
                                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Sales Velocity</div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* TAB 2: INTERACTIVE AGENT SIMULATION & LOGS */}
            {activeTab === 'simulation' && (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-in fade-in duration-500">
                    
                    {/* Left: Inventory Flag Table */}
                    <div className="lg:col-span-2 space-y-6">
                        <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-6">
                            <div className="flex justify-between items-center">
                                <div>
                                    <h3 className="text-lg font-bold text-slate-900">Retailer SKU Monitoring Pool</h3>
                                    <p className="text-xs text-slate-500">Real-time status calculated against 90-day sales history velocity</p>
                                </div>
                                <button 
                                    onClick={() => triggerCapability('monitor', 'Monitor and flag')}
                                    className="px-4 py-2 bg-slate-900 text-white hover:bg-slate-800 rounded-xl text-xs font-bold transition-all flex items-center space-x-1.5"
                                >
                                    <RefreshCw size={12} className={runningCapability === 'monitor' ? 'animate-spin' : ''} />
                                    <span>Re-Scan Inventory</span>
                                </button>
                            </div>

                            <div className="overflow-x-auto">
                                <table className="w-full text-left border-collapse">
                                    <thead>
                                        <tr className="border-b border-slate-100 text-[11px] font-black uppercase tracking-wider text-slate-400">
                                            <th className="pb-3 px-3">SKU ID</th>
                                            <th className="pb-3 px-3">Product Name</th>
                                            <th className="pb-3 px-3">Stock / Reorder</th>
                                            <th className="pb-3 px-3">Warehouse Hub</th>
                                            <th className="pb-3 px-3">Status</th>
                                            <th className="pb-3 px-3">Action</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-100 text-xs">
                                        {sampleSKUs.map(sku => (
                                            <tr key={sku.id} className={`hover:bg-slate-50 transition-colors ${selectedSKU === sku.id ? 'bg-indigo-50/50 font-medium' : ''}`}>
                                                <td className="py-3.5 px-3 font-mono font-bold text-slate-600">{sku.id}</td>
                                                <td className="py-3.5 px-3 font-semibold text-slate-900">{sku.name}</td>
                                                <td className="py-3.5 px-3 font-mono">
                                                    <span className={sku.stock <= sku.reorderPoint ? 'text-rose-600 font-bold' : 'text-slate-800'}>
                                                        {sku.stock}
                                                    </span>
                                                    <span className="text-slate-400"> / {sku.reorderPoint}</span>
                                                </td>
                                                <td className="py-3.5 px-3 text-slate-500">{sku.warehouse}</td>
                                                <td className="py-3.5 px-3">
                                                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                                                        sku.status === 'Critical' ? 'bg-rose-100 text-rose-700 animate-pulse' :
                                                        sku.status === 'Low Stock' ? 'bg-amber-100 text-amber-700' :
                                                        'bg-emerald-100 text-emerald-700'
                                                    }`}>
                                                        {sku.status}
                                                    </span>
                                                </td>
                                                <td className="py-3.5 px-3">
                                                    <button
                                                        onClick={() => {
                                                            setSelectedSKU(sku.id);
                                                            triggerCapability('orders', 'Place orders');
                                                        }}
                                                        className="px-3 py-1 bg-indigo-50 hover:bg-indigo-100 text-indigo-600 rounded-lg font-bold text-[11px] transition-colors"
                                                    >
                                                        Auto-Order
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        {/* Capability Quick Triggers */}
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                            {capabilities.map(cap => (
                                <button
                                    key={cap.id}
                                    onClick={() => triggerCapability(cap.id, cap.title)}
                                    disabled={runningCapability !== null}
                                    className="bg-white border border-slate-200 hover:border-indigo-400 p-4 rounded-2xl text-left transition-all hover:shadow-md disabled:opacity-50 group flex items-start space-x-3"
                                >
                                    <div className="mt-0.5">{cap.icon}</div>
                                    <div>
                                        <div className="text-xs font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">{cap.title}</div>
                                        <div className="text-[10px] text-slate-400 mt-0.5">{cap.actionLabel}</div>
                                    </div>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Right: Real-time Execution Terminal */}
                    <div className="space-y-6">
                        <div className="bg-slate-950 rounded-3xl p-6 text-emerald-400 font-mono text-xs border border-slate-800 shadow-2xl h-[480px] flex flex-col justify-between">
                            <div>
                                <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4 text-[10px] font-sans font-bold uppercase tracking-widest text-slate-400">
                                    <div className="flex items-center space-x-2">
                                        <div className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                                        <span>Claude Agent Execution Logs</span>
                                    </div>
                                    {runningCapability ? (
                                        <span className="text-amber-400 animate-pulse">Running Task...</span>
                                    ) : (
                                        <span>Idle State</span>
                                    )}
                                </div>

                                <div className="space-y-3 overflow-y-auto max-h-[360px] pr-2">
                                    {executionLogs.length === 0 && (
                                        <div className="text-slate-600 italic font-sans text-center py-24">
                                            Click any capability button to run a simulated autonomous inventory agent loop.
                                        </div>
                                    )}
                                    {executionLogs.map((log, index) => (
                                        <motion.div
                                            key={index}
                                            initial={{ opacity: 0, x: -10 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            className="leading-relaxed"
                                        >
                                            {log}
                                        </motion.div>
                                    ))}
                                </div>
                            </div>

                            <div className="pt-4 border-t border-slate-900 flex items-center justify-between text-[10px] font-sans text-slate-500">
                                <span>Agent Core: Claude 3.5 Sonnet API</span>
                                <span>Latency: 142ms</span>
                            </div>
                        </div>
                    </div>

                </div>
            )}

            {/* Bottom Credit Banner */}
            <div className="bg-gradient-to-r from-amber-500/10 via-indigo-500/10 to-emerald-500/10 border border-slate-200/80 rounded-3xl p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
                <div className="space-y-1 text-center sm:text-left">
                    <h3 className="text-base font-bold text-slate-900">Want to build autonomous AI agents like Stock Pilot?</h3>
                    <p className="text-xs text-slate-600">
                        Check out AI360SNAP's full tutorial series on building custom Claude inventory & logistics agents.
                    </p>
                </div>
                <a
                    href="https://www.facebook.com/share/v/1G3NbJFmq1/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-3 bg-slate-900 hover:bg-slate-800 text-white rounded-2xl text-xs font-bold transition-all shadow-md flex items-center space-x-2 shrink-0"
                >
                    <span>View AI360SNAP Page</span>
                    <ExternalLink size={14} />
                </a>
            </div>

        </div>
    );
};

export default StockPilotLab;
