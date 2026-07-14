import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
    Cpu, Network, Activity, Shield, Server, 
    Sparkles, CheckCircle2, 
    RefreshCw, Sliders, Database, Lock, Radio
} from 'lucide-react';

interface ASICConfig {
    nodeSize: string;
    hbmStacks: number;
    serdesLanes: number;
    coPackagedOptics: boolean;
    pcieGen: string;
    targetPowerW: number;
}

const BroadcomAILab: React.FC = () => {
    const [activeTab, setActiveTab] = useState<'fabric' | 'asic' | 'vmware' | 'aiops'>('fabric');
    const [simulating, setSimulating] = useState(false);
    const [clusterSize, setClusterSize] = useState<number>(32768);
    const [networkType, setNetworkType] = useState<'jericho3' | 'infiniband'>('jericho3');
    const [jctReduction, setJctReduction] = useState<number>(10.4);
    const [simLogs, setSimLogs] = useState<string[]>([]);

    const [asicConfig, setAsicConfig] = useState<ASICConfig>({
        nodeSize: '3nm Custom XPU',
        hbmStacks: 8,
        serdesLanes: 112,
        coPackagedOptics: true,
        pcieGen: 'Gen 6.0 (PEX8900)',
        targetPowerW: 700
    });

    const [deployedWorkload, setDeployedWorkload] = useState<string | null>(null);

    const runClusterSimulation = () => {
        setSimulating(true);
        setSimLogs([
            `⚡ [BROADCOM JERICHO3-AI] Initializing AI Fabric for ${clusterSize.toLocaleString()} high-power GPUs...`,
            `🔗 [OPTICAL INTERCONNECT] Verifying Sian PAM4 DSP & Tomahawk 5 51.2 Tbps spine switching layer...`,
            `📡 [LOAD BALANCING] Applying perfect dynamic load balancing & zero-impact congestion management...`,
            `🚀 [FABRIC BENCHMARK] Executing distributed All-Reduce LLM training iteration...`
        ]);

        setTimeout(() => {
            if (networkType === 'jericho3') {
                setSimLogs(prev => [
                    ...prev,
                    `📊 [RESULTS] Zero packet dropping detected across 1,024 optical leaf switches.`,
                    `🏆 [SPEEDUP] Job Completion Time (JCT) reduced by 10.4% vs InfiniBand!`,
                    `🌱 [POWER SAVINGS] Co-Packaged Optics saved 3.5 kW per rack.`
                ]);
                setJctReduction(10.4);
            } else {
                setSimLogs(prev => [
                    ...prev,
                    `⚠️ [CONGESTION] Tail latency spiking on InfiniBand rail 4 due to hash collisions.`,
                    `📊 [RESULTS] 1.2% re-transmission rate observed during bursty All-Reduce phase.`,
                    `⏱️ [SPEEDUP] Standard baseline Job Completion Time (0% relative speedup).`
                ]);
                setJctReduction(0);
            }
            setSimulating(false);
        }, 1500);
    };

    const broadcomPillars = [
        {
            title: 'AI Networking & Interconnects',
            subtitle: 'Tomahawk 5 & Jericho3-AI Switches',
            desc: 'Industry-leading 51.2 Tbps Ethernet switches and AI cluster fabrics connecting 32,000+ GPUs with zero congestion and maximum tail-latency reduction.',
            icon: <Network className="text-red-600" size={24} />,
            badge: '51.2 Tbps Fabric'
        },
        {
            title: 'Custom AI ASICs (XPUs)',
            subtitle: 'Hyperscaler Co-Design',
            desc: '3nm & 2nm custom AI hardware accelerators built with integrated HBM3e/HBM4 memory stacks, 112G/224G SerDes, and Co-Packaged Optics (CPO).',
            icon: <Cpu className="text-blue-600" size={24} />,
            badge: '3nm XPU Silicon'
        },
        {
            title: 'VMware Private AI Foundation',
            subtitle: 'Enterprise Cloud Orchestration',
            desc: 'Joint architecture with NVIDIA allowing enterprises to run private LLMs, vector search, and secure fine-tuning on VMware Cloud Foundation (VCF).',
            icon: <Server className="text-emerald-600" size={24} />,
            badge: 'VMware + NVIDIA'
        },
        {
            title: 'Symantec AI Security & AIOps',
            subtitle: 'Mainframe & Cloud Observability',
            desc: 'Autonomous enterprise diagnostic monitoring (CA AIOps / Watchtower) and generative AI data loss prevention across hybrid IT environments.',
            icon: <Shield className="text-purple-600" size={24} />,
            badge: 'Autonomous Ops'
        }
    ];

    return (
        <div className="space-y-10 animate-in fade-in duration-700 max-w-7xl mx-auto pb-24">
            
            {/* Header Banner */}
            <div className="bg-gradient-to-r from-red-900 via-slate-900 to-slate-950 rounded-[3rem] p-8 sm:p-12 text-white relative overflow-hidden shadow-2xl border border-red-500/20">
                <div className="relative z-10 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8">
                    <div className="space-y-4 max-w-3xl">
                        <div className="flex items-center space-x-3">
                            <span className="px-3.5 py-1 bg-red-600 text-white font-black text-[10px] uppercase tracking-[0.2em] rounded-full shadow-lg">
                                Broadcom AI Core
                            </span>
                            <span className="text-red-300 font-mono text-xs flex items-center gap-1.5">
                                <Radio size={14} className="animate-pulse text-red-400" />
                                Semiconductor & Enterprise Software Hub
                            </span>
                        </div>
                        <h1 className="text-4xl sm:text-6xl font-black tracking-tight uppercase leading-none">
                            Broadcom AI <br /> Technology System
                        </h1>
                        <p className="text-slate-300 text-sm sm:text-base font-medium leading-relaxed">
                            Connecting, accelerating, and securing the world's largest AI infrastructure. From 51.2T Ethernet Jericho3-AI fabrics and custom hyperscaler XPUs to VMware Private AI Foundation.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4 shrink-0 w-full lg:w-auto">
                        <div className="bg-white/10 backdrop-blur-md p-5 rounded-3xl border border-white/15 text-center">
                            <div className="text-3xl font-black text-red-400">51.2T</div>
                            <div className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mt-1">Switch Bandwidth</div>
                        </div>
                        <div className="bg-white/10 backdrop-blur-md p-5 rounded-3xl border border-white/15 text-center">
                            <div className="text-3xl font-black text-white">32,768</div>
                            <div className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mt-1">GPU Fabric Scale</div>
                        </div>
                    </div>
                </div>

                <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-red-600/10 rounded-full blur-3xl pointer-events-none" />
            </div>

            {/* Navigation Tabs */}
            <div className="flex flex-wrap items-center gap-3 bg-white p-2 rounded-3xl border border-slate-200 shadow-sm">
                {[
                    { id: 'fabric', label: 'Jericho3-AI Fabric Simulator', icon: <Network size={16} /> },
                    { id: 'asic', label: 'Custom 3nm XPU Configurator', icon: <Cpu size={16} /> },
                    { id: 'vmware', label: 'VMware Private AI Engine', icon: <Server size={16} /> },
                    { id: 'aiops', label: 'Symantec & CA AIOps Core', icon: <Activity size={16} /> }
                ].map((tab) => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id as 'fabric' | 'asic' | 'vmware' | 'aiops')}
                        className={`flex items-center space-x-2.5 px-6 py-3 rounded-2xl text-xs font-black uppercase tracking-wider transition-all flex-1 sm:flex-initial justify-center ${
                            activeTab === tab.id
                            ? 'bg-red-600 text-white shadow-lg shadow-red-600/30 scale-[1.02]'
                            : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
                        }`}
                    >
                        {tab.icon}
                        <span>{tab.label}</span>
                    </button>
                ))}
            </div>

            {/* TAB 1: JERICHO3-AI FABRIC SIMULATOR */}
            {activeTab === 'fabric' && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-in fade-in duration-500">
                    <div className="lg:col-span-5 space-y-6">
                        <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-6">
                            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                                <div>
                                    <h3 className="text-xl font-black uppercase tracking-tight text-slate-900">Cluster Fabric Setup</h3>
                                    <p className="text-xs text-slate-500 mt-0.5">High-radix AI cluster interconnect configuration</p>
                                </div>
                                <span className="px-3 py-1 bg-red-100 text-red-700 font-bold text-[10px] uppercase rounded-full">
                                    Tomahawk 5 Core
                                </span>
                            </div>

                            <div className="space-y-5">
                                <div>
                                    <label className="text-xs font-black uppercase tracking-wider text-slate-700 block mb-2">
                                        Cluster Scale (GPU Count): {clusterSize.toLocaleString()} XPUs
                                    </label>
                                    <input 
                                        type="range"
                                        min="8192"
                                        max="65536"
                                        step="8192"
                                        value={clusterSize}
                                        onChange={(e) => setClusterSize(parseInt(e.target.value))}
                                        className="w-full accent-red-600 cursor-pointer"
                                    />
                                    <div className="flex justify-between text-[10px] font-bold text-slate-400 mt-1">
                                        <span>8,192 GPUs</span>
                                        <span>32,768 GPUs</span>
                                        <span>65,536 GPUs</span>
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-xs font-black uppercase tracking-wider text-slate-700 block">
                                        Interconnect Architecture
                                    </label>
                                    <div className="grid grid-cols-2 gap-3">
                                        <button
                                            onClick={() => setNetworkType('jericho3')}
                                            className={`p-4 rounded-2xl border text-left transition-all ${
                                                networkType === 'jericho3'
                                                ? 'border-red-600 bg-red-50/50 shadow-sm ring-2 ring-red-600/20'
                                                : 'border-slate-200 bg-white hover:bg-slate-50'
                                            }`}
                                        >
                                            <div className="font-black text-xs uppercase text-slate-900">Jericho3-AI Ethernet</div>
                                            <div className="text-[10px] text-slate-500 mt-1">Perfect load balance, zero drops</div>
                                        </button>
                                        <button
                                            onClick={() => setNetworkType('infiniband')}
                                            className={`p-4 rounded-2xl border text-left transition-all ${
                                                networkType === 'infiniband'
                                                ? 'border-slate-800 bg-slate-900 text-white shadow-sm'
                                                : 'border-slate-200 bg-white hover:bg-slate-50'
                                            }`}
                                        >
                                            <div className="font-black text-xs uppercase">Legacy InfiniBand</div>
                                            <div className="text-[10px] text-slate-400 mt-1">Susceptible to hash collisions</div>
                                        </button>
                                    </div>
                                </div>

                                <button
                                    onClick={runClusterSimulation}
                                    disabled={simulating}
                                    className="w-full py-4 bg-red-600 hover:bg-red-700 disabled:opacity-50 text-white font-black text-xs uppercase tracking-widest rounded-2xl shadow-xl shadow-red-600/25 flex items-center justify-center space-x-2 transition-all"
                                >
                                    <RefreshCw size={16} className={simulating ? 'animate-spin' : ''} />
                                    <span>{simulating ? 'Simulating All-Reduce Traffic...' : 'Run Fabric Benchmark'}</span>
                                </button>
                            </div>
                        </div>

                        {/* Architectural Highlights */}
                        <div className="bg-slate-900 rounded-3xl p-6 text-white space-y-4">
                            <h4 className="text-xs font-black uppercase tracking-widest text-red-400">Why Broadcom Ethernet Leads AI</h4>
                            <div className="space-y-3 text-xs text-slate-300">
                                <div className="flex items-start gap-2.5">
                                    <CheckCircle2 size={16} className="text-red-500 shrink-0 mt-0.5" />
                                    <span><strong>Scheduled Traffic:</strong> Jericho3-AI assigns exact credit windows to prevent leaf buffer overflow.</span>
                                </div>
                                <div className="flex items-start gap-2.5">
                                    <CheckCircle2 size={16} className="text-red-500 shrink-0 mt-0.5" />
                                    <span><strong>Co-Packaged Optics (CPO):</strong> Bailin DSP integrates silicon photonics directly onto switch package, slashing latency.</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Simulation Output Terminal */}
                    <div className="lg:col-span-7 space-y-6">
                        <div className="bg-slate-950 rounded-3xl p-8 text-white border border-slate-800 shadow-2xl flex flex-col justify-between min-h-[460px]">
                            <div className="space-y-6">
                                <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                                    <div className="flex items-center space-x-3">
                                        <div className="w-3 h-3 rounded-full bg-red-500 animate-ping" />
                                        <span className="font-mono text-xs uppercase tracking-widest text-slate-400">Tomahawk 5 Telemetry Console</span>
                                    </div>
                                    <span className="text-xs font-mono text-emerald-400">32.4 Tbps Throughput</span>
                                </div>

                                {/* Simulation Metrics Strip */}
                                <div className="grid grid-cols-3 gap-4">
                                    <div className="bg-slate-900 p-4 rounded-2xl border border-slate-800">
                                        <div className="text-[10px] uppercase font-bold text-slate-400">JCT Reduction</div>
                                        <div className="text-2xl font-black text-red-400 mt-1">+{jctReduction}%</div>
                                    </div>
                                    <div className="bg-slate-900 p-4 rounded-2xl border border-slate-800">
                                        <div className="text-[10px] uppercase font-bold text-slate-400">Packet Loss</div>
                                        <div className="text-2xl font-black text-emerald-400 mt-1">0.00%</div>
                                    </div>
                                    <div className="bg-slate-900 p-4 rounded-2xl border border-slate-800">
                                        <div className="text-[10px] uppercase font-bold text-slate-400">Link Radix</div>
                                        <div className="text-2xl font-black text-blue-400 mt-1">512 Ports</div>
                                    </div>
                                </div>

                                {/* Terminal Output */}
                                <div className="bg-slate-900/60 p-5 rounded-2xl border border-slate-800/80 font-mono text-xs space-y-3 text-slate-300 min-h-[200px]">
                                    {simLogs.length === 0 && (
                                        <div className="text-slate-600 italic py-12 text-center">
                                            Click "Run Fabric Benchmark" to evaluate Broadcom AI cluster switching efficiency.
                                        </div>
                                    )}
                                    {simLogs.map((log, i) => (
                                        <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}>
                                            {log}
                                        </motion.div>
                                    ))}
                                </div>
                            </div>

                            <div className="pt-4 border-t border-slate-900 flex justify-between text-[10px] font-mono text-slate-500">
                                <span>Spine Protocol: RoCEv2 Optimized</span>
                                <span>Broadcom Silicon: StrataXGS Series</span>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* TAB 2: CUSTOM 3nm XPU ASIC CONFIGURATOR */}
            {activeTab === 'asic' && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-in fade-in duration-500">
                    <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-6">
                        <div className="border-b border-slate-100 pb-4">
                            <h3 className="text-xl font-black uppercase tracking-tight text-slate-900">Custom Hyperscaler XPU Co-Design</h3>
                            <p className="text-xs text-slate-500 mt-0.5">Configure consumer ASIC silicon parameters for generative AI</p>
                        </div>

                        <div className="space-y-6">
                            <div>
                                <label className="text-xs font-black uppercase tracking-wider text-slate-700 block mb-2">Process Node & Architecture</label>
                                <div className="grid grid-cols-2 gap-3">
                                    {['3nm Custom XPU', '2nm Gate-All-Around (GAA)'].map(node => (
                                        <button
                                            key={node}
                                            onClick={() => setAsicConfig(p => ({ ...p, nodeSize: node }))}
                                            className={`p-3.5 rounded-xl border text-xs font-black transition-all ${
                                                asicConfig.nodeSize === node ? 'bg-blue-600 text-white border-blue-600 shadow-md' : 'bg-slate-50 text-slate-700 hover:bg-slate-100 border-slate-200'
                                            }`}
                                        >
                                            {node}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <label className="text-xs font-black uppercase tracking-wider text-slate-700 block mb-2">
                                    On-Package High Bandwidth Memory: {asicConfig.hbmStacks}x HBM3e Stacks ({asicConfig.hbmStacks * 24}GB)
                                </label>
                                <div className="flex gap-2">
                                    {[4, 6, 8, 12].map(stacks => (
                                        <button
                                            key={stacks}
                                            onClick={() => setAsicConfig(p => ({ ...p, hbmStacks: stacks }))}
                                            className={`flex-1 py-3 rounded-xl border text-xs font-bold transition-all ${
                                                asicConfig.hbmStacks === stacks ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-600 hover:bg-slate-50 border-slate-200'
                                            }`}
                                        >
                                            {stacks}x Stacks
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-200">
                                <div>
                                    <div className="text-xs font-black uppercase text-slate-900">Co-Packaged Optics (CPO)</div>
                                    <div className="text-[10px] text-slate-500">Integrate 64x 112G optical engines directly on ASIC substrate</div>
                                </div>
                                <input 
                                    type="checkbox"
                                    checked={asicConfig.coPackagedOptics}
                                    onChange={(e) => setAsicConfig(p => ({ ...p, coPackagedOptics: e.target.checked }))}
                                    className="w-5 h-5 accent-blue-600 rounded cursor-pointer"
                                />
                            </div>
                        </div>
                    </div>

                    {/* ASIC Visual Blueprint */}
                    <div className="bg-slate-950 rounded-3xl p-8 text-white border border-slate-800 shadow-2xl flex flex-col justify-between">
                        <div className="space-y-6">
                            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                                <span className="font-mono text-xs uppercase text-blue-400 flex items-center gap-2">
                                    <Cpu size={16} /> Silicon Package Layout Die
                                </span>
                                <span className="text-[10px] bg-blue-500/20 text-blue-300 px-2.5 py-1 rounded font-mono">
                                    {asicConfig.targetPowerW}W TDP Target
                                </span>
                            </div>

                            {/* Simulated Chip Schematic */}
                            <div className="p-8 bg-slate-900 rounded-3xl border border-slate-800 flex flex-col items-center justify-center space-y-4 relative overflow-hidden min-h-[280px]">
                                <div className="w-48 h-48 bg-gradient-to-br from-blue-600 to-indigo-900 rounded-2xl border-4 border-amber-400/40 shadow-2xl flex flex-col items-center justify-center text-center p-4 relative z-10">
                                    <Sparkles className="text-amber-300 mb-2 animate-pulse" />
                                    <span className="font-black text-sm uppercase tracking-tighter">{asicConfig.nodeSize}</span>
                                    <span className="text-[10px] font-mono text-blue-200 mt-1">Matrix Tensor Array</span>
                                </div>

                                {/* Surrounding HBM Pills */}
                                <div className="absolute top-4 left-4 right-4 flex justify-between px-8 text-[9px] font-mono text-slate-400">
                                    <span>HBM3e Stack L1-L4</span>
                                    <span>HBM3e Stack R1-R4</span>
                                </div>
                                {asicConfig.coPackagedOptics && (
                                    <div className="absolute bottom-3 bg-emerald-500/20 text-emerald-300 px-4 py-1 rounded-full text-[10px] font-mono border border-emerald-500/30 animate-bounce">
                                        ⚡ Co-Packaged Optical Photonic I/O Active
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className="pt-6 border-t border-slate-900 grid grid-cols-2 gap-4 text-center">
                            <div>
                                <div className="text-[10px] uppercase text-slate-500">PCIe Interconnect</div>
                                <div className="text-xs font-bold text-white mt-0.5">{asicConfig.pcieGen}</div>
                            </div>
                            <div>
                                <div className="text-[10px] uppercase text-slate-500">SerDes Lanes</div>
                                <div className="text-xs font-bold text-white mt-0.5">{asicConfig.serdesLanes}x 112G PAM4</div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* TAB 3: VMWARE PRIVATE AI FOUNDATION */}
            {activeTab === 'vmware' && (
                <div className="space-y-8 animate-in fade-in duration-500">
                    <div className="bg-gradient-to-br from-emerald-900 to-slate-900 rounded-3xl p-8 text-white border border-emerald-500/20 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                        <div className="space-y-2 max-w-2xl">
                            <span className="px-3 py-1 bg-emerald-500 text-slate-950 font-black text-[10px] uppercase tracking-widest rounded-md">
                                VMware + NVIDIA Joint Stack
                            </span>
                            <h3 className="text-3xl font-black tracking-tight">VMware Private AI Foundation</h3>
                            <p className="text-emerald-100/80 text-sm">
                                Run generative AI workloads adjacent to enterprise data with uncompromising privacy, compliance, and cloud-native Kubernetes orchestration.
                            </p>
                        </div>
                        <div className="shrink-0">
                            <button
                                onClick={() => setDeployedWorkload('Enterprise RAG & NeMo Guardrails Pipeline v2.4')}
                                className="px-8 py-4 bg-white text-emerald-950 hover:bg-emerald-50 rounded-2xl font-black text-xs uppercase tracking-wider transition-all shadow-xl"
                            >
                                Deploy Private RAG Workload
                            </button>
                        </div>
                    </div>

                    {deployedWorkload && (
                        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="p-6 bg-emerald-50 border border-emerald-200 rounded-2xl flex items-center justify-between text-emerald-900">
                            <div className="flex items-center space-x-3">
                                <CheckCircle2 className="text-emerald-600" size={24} />
                                <div>
                                    <div className="font-black text-sm uppercase">Workload Active on VMware VCF</div>
                                    <div className="text-xs">{deployedWorkload} is indexed across 16 vGPUs with vSAN AI storage acceleration.</div>
                                </div>
                            </div>
                            <span className="px-3 py-1 bg-emerald-200 text-emerald-800 text-[10px] font-black rounded-full uppercase">Running</span>
                        </motion.div>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {[
                            { title: 'Vector Database Automation', desc: 'Auto-provision pgvector and Milvus clusters with deep VMware vSphere storage policy isolation.', icon: <Database /> },
                            { title: 'Data Privacy & Sovereignty', desc: 'Ensure proprietary intellectual property never leaves private cloud infrastructure or leaks to public LLMs.', icon: <Lock /> },
                            { title: 'GPU Capacity Pooling', desc: 'Dynamically share physical NVIDIA H100/B200 GPUs across virtual machines using vGPU time-slicing.', icon: <Sliders /> }
                        ].map((feat, i) => (
                            <div key={i} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
                                <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl w-fit">{feat.icon}</div>
                                <h4 className="font-black text-base uppercase text-slate-900">{feat.title}</h4>
                                <p className="text-xs text-slate-600 leading-relaxed">{feat.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* TAB 4: SYMANTEC & CA AIOps */}
            {activeTab === 'aiops' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-in fade-in duration-500">
                    <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
                        <div className="flex items-center space-x-3 text-purple-600 font-bold text-xs uppercase tracking-widest">
                            <Activity size={18} />
                            <span>CA AIOps & Watchtower Core</span>
                        </div>
                        <h3 className="text-2xl font-black uppercase text-slate-900">Mainframe & Cloud Observability</h3>
                        <p className="text-sm text-slate-600 leading-relaxed">
                            Broadcom AIOps ingests millions of mainframe z/OS telemetry records and hybrid cloud logs, using machine learning to predict topology outages hours before user impact.
                        </p>
                        <div className="p-4 bg-purple-50 rounded-2xl border border-purple-100 text-xs text-purple-900 font-medium space-y-2">
                            <div className="font-black uppercase text-[10px] text-purple-600">Active Anomaly Scan</div>
                            <div>⚡ z/OS CICS transaction latency normal (4ms avg)</div>
                            <div>⚡ Network topology root-cause engine standing by</div>
                        </div>
                    </div>

                    <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
                        <div className="flex items-center space-x-3 text-red-600 font-bold text-xs uppercase tracking-widest">
                            <Shield size={18} />
                            <span>Symantec AI Security Core</span>
                        </div>
                        <h3 className="text-2xl font-black uppercase text-slate-900">Generative AI Data Protection</h3>
                        <p className="text-sm text-slate-600 leading-relaxed">
                            Symantec Data Loss Prevention (DLP) inspects employee prompts sent to public AI models, automatically redacting source code, PII, and trade secrets in real time.
                        </p>
                        <div className="p-4 bg-red-50 rounded-2xl border border-red-100 text-xs text-red-900 font-medium space-y-2">
                            <div className="font-black uppercase text-[10px] text-red-600">DLP Guardrail Policy</div>
                            <div>🛡️ Source code prompt injection blocked (42 incidents today)</div>
                            <div>🛡️ Zero-Trust AI endpoint agent enforcement active</div>
                        </div>
                    </div>
                </div>
            )}

            {/* Bottom Pillar Summary Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-6">
                {broadcomPillars.map((p, idx) => (
                    <div key={idx} className="bg-slate-900 text-white p-6 rounded-3xl border border-slate-800 space-y-4 hover:border-red-500/50 transition-all flex flex-col justify-between">
                        <div className="space-y-3">
                            <div className="flex items-center justify-between">
                                <div className="p-2.5 bg-white/10 rounded-xl">{p.icon}</div>
                                <span className="text-[9px] font-mono bg-red-600/20 text-red-300 px-2 py-0.5 rounded border border-red-500/30">
                                    {p.badge}
                                </span>
                            </div>
                            <h4 className="font-black text-sm uppercase tracking-tight">{p.title}</h4>
                            <div className="text-[10px] text-slate-400 font-bold uppercase">{p.subtitle}</div>
                            <p className="text-xs text-slate-300 leading-relaxed">{p.desc}</p>
                        </div>
                    </div>
                ))}
            </div>

        </div>
    );
};

export default BroadcomAILab;
