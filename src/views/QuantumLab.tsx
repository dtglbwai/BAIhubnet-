import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
    Zap, Activity, 
    Share2, RefreshCcw,
    Binary, Layers,
    Atom, Orbit, Plus, Shield, Terminal
} from 'lucide-react';

const QuantumLab: React.FC = () => {
    const [selectedGate, setSelectedGate] = useState<string | null>(null);
    const [isSimulating, setIsSimulating] = useState(false);
    const [noiseLevel, setNoiseLevel] = useState(0.02);
    const [decoherenceRate, setDecoherenceRate] = useState(0.05);
    const [circuit, setCircuit] = useState<{ qubit: number, gate: string, id: string }[]>([]);
    const [gateCounter, setGateCounter] = useState(0);

    const gates = [
        { id: 'h', name: 'Hadamard', symbol: 'H', desc: 'Creates superposition state', color: 'bg-blue-500' },
        { id: 'x', name: 'Pauli-X', symbol: 'X', desc: 'Quantum bit flip (NOT gate)', color: 'bg-rose-500' },
        { id: 'y', name: 'Pauli-Y', symbol: 'Y', desc: 'Bit and phase flip', color: 'bg-pink-500' },
        { id: 'z', name: 'Pauli-Z', symbol: 'Z', desc: 'Quantum phase flip', color: 'bg-indigo-500' },
        { id: 'cx', name: 'CNOT', symbol: 'CX', desc: 'Controlled-NOT (Entanglement)', color: 'bg-emerald-500' },
        { id: 'ccx', name: 'Toffoli', symbol: 'CCX', desc: 'Controlled-Controlled-NOT', color: 'bg-cyan-500' },
        { id: 's', name: 'Phase', symbol: 'S', desc: 'π/2 phase rotation', color: 'bg-amber-500' },
        { id: 't', name: 'T Gate', symbol: 'T', desc: 'π/4 phase rotation', color: 'bg-purple-500' },
        { id: 'swap', name: 'SWAP', symbol: 'SW', desc: 'Swap two qubit states', color: 'bg-slate-700' },
    ];

    const addGateToCircuit = (qubitIndex: number) => {
        if (!selectedGate) return;
        const newGate = { 
            qubit: qubitIndex, 
            gate: selectedGate, 
            id: `gate-${gateCounter}`
        };
        setCircuit([...circuit, newGate]);
        setGateCounter(prev => prev + 1);
    };

    const clearCircuit = () => setCircuit([]);

    const runSimulation = () => {
        setIsSimulating(true);
        setTimeout(() => setIsSimulating(false), 2000);
    };

    return (
        <div className="space-y-8 pb-20">
            {/* Header Area */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                        <div className="w-10 h-10 bg-indigo-100 text-indigo-600 rounded-xl flex items-center justify-center shadow-inner">
                            <Atom size={24} className={isSimulating ? 'animate-spin' : ''} />
                        </div>
                        <h1 className="text-4xl font-black uppercase tracking-tighter text-slate-900">QUANTUM LAB</h1>
                    </div>
                    <p className="text-slate-500 font-medium max-w-xl">
                        Advanced sub-atomic computational simulator. Prototype quantum circuits, model superposition states, and analyze entanglement patterns in real-time.
                    </p>
                </div>
                
                <div className="flex items-center space-x-2">
                    <button 
                        onClick={clearCircuit}
                        className="px-4 py-2 bg-slate-100 hover:bg-rose-50 text-slate-600 hover:text-rose-600 rounded-xl text-xs font-bold uppercase tracking-widest transition-all flex items-center space-x-2"
                    >
                        <RefreshCcw size={14} />
                        <span>Clear Circuit</span>
                    </button>
                    <button className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-xl text-xs font-bold uppercase tracking-widest transition-all flex items-center space-x-2">
                        <Share2 size={14} />
                        <span>Share Circuit</span>
                    </button>
                    <button 
                        onClick={runSimulation}
                        disabled={isSimulating}
                        className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-black uppercase tracking-widest shadow-xl shadow-indigo-200 transition-all flex items-center space-x-2 disabled:opacity-50"
                    >
                        {isSimulating ? <RefreshCcw size={14} className="animate-spin" /> : <Zap size={14} />}
                        <span>{isSimulating ? 'Simulating...' : 'Run Simulation'}</span>
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left: Circuit Designer */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-200/50 overflow-hidden">
                        <div className="p-6 border-b border-slate-50 flex items-center justify-between bg-slate-50/50">
                                <div className="flex items-center space-x-3">
                                    <Layers size={18} className="text-indigo-600" />
                                    <span className="text-xs font-black uppercase tracking-widest text-slate-900">Circuit Canvas</span>
                                </div>
                                <div className="flex items-center space-x-4">
                                    <div className="flex items-center space-x-2">
                                        <div className="w-2 h-2 bg-emerald-500 rounded-full" />
                                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">Stability: {(1 - noiseLevel - decoherenceRate).toFixed(2)}</span>
                                    </div>
                                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">Qubits: 5 Active</span>
                                </div>
                            </div>
                            
                            <div className="p-8 min-h-[400px] relative bg-slate-50/20">
                                {/* Circuit Lines */}
                                <div className="space-y-12">
                                    {[0, 1, 2, 3, 4].map(qIdx => (
                                        <div 
                                            key={qIdx} 
                                            className="relative h-px bg-slate-200 w-full flex items-center group/line cursor-crosshair"
                                            onClick={() => addGateToCircuit(qIdx)}
                                        >
                                            <div className="absolute -left-4 text-[10px] font-black text-slate-400">q[{qIdx}]</div>
                                            
                                            {/* Hover highlight for adding gate */}
                                            <div className="absolute inset-y-[-20px] left-8 right-8 bg-indigo-50/0 group-hover/line:bg-indigo-50/50 transition-colors rounded-xl flex items-center justify-center opacity-0 group-hover/line:opacity-100">
                                                <Plus size={16} className="text-indigo-400" />
                                            </div>

                                            <div className="flex-1 flex items-center px-12 space-x-4">
                                                {circuit.filter(g => g.qubit === qIdx).map((g) => {
                                                    const gateInfo = gates.find(gate => gate.id === g.gate);
                                                    return (
                                                        <motion.div 
                                                            key={g.id}
                                                            initial={{ scale: 0, rotate: -10 }}
                                                            animate={{ scale: 1, rotate: 0 }}
                                                            className={`w-10 h-10 ${gateInfo?.color || 'bg-slate-500'} text-white rounded-lg flex items-center justify-center font-black text-sm shadow-lg cursor-pointer hover:scale-110 transition-transform relative z-20`}
                                                        >
                                                            {gateInfo?.symbol}
                                                        </motion.div>
                                                    );
                                                })}
                                                {isSimulating && (
                                                    <motion.div 
                                                        initial={{ x: 0 }}
                                                        animate={{ x: 800 }}
                                                        transition={{ duration: 1.5, ease: "linear" }}
                                                        className="absolute w-2 h-2 bg-indigo-400 rounded-full blur-sm z-30"
                                                    />
                                                )}
                                            </div>
                                        </div>
                                    ))}
                                </div>

                            {/* Simulation Overlay */}
                            {isSimulating && (
                                <motion.div 
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="absolute inset-0 bg-white/10 backdrop-blur-[1px] flex items-center justify-center z-10"
                                >
                                    <div className="flex flex-col items-center space-y-4">
                                        <div className="w-16 h-16 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin" />
                                        <span className="text-xs font-black uppercase tracking-widest text-indigo-600">Calculating Wavefunctions...</span>
                                    </div>
                                </motion.div>
                            )}
                        </div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        {gates.map(gate => (
                            <button 
                                key={gate.id}
                                onClick={() => setSelectedGate(gate.id)}
                                className={`p-4 rounded-3xl border transition-all text-left group ${
                                    selectedGate === gate.id 
                                    ? 'bg-white border-indigo-200 shadow-xl shadow-indigo-100 ring-2 ring-indigo-500/20' 
                                    : 'bg-slate-50/50 border-slate-100 hover:bg-white hover:border-slate-200'
                                }`}
                            >
                                <div className={`w-10 h-10 ${gate.color} text-white rounded-xl flex items-center justify-center font-black text-lg mb-3 shadow-lg group-hover:scale-110 transition-transform`}>
                                    {gate.symbol}
                                </div>
                                <h3 className="text-xs font-black uppercase tracking-widest text-slate-900">{gate.name}</h3>
                                <p className="text-[10px] text-slate-400 font-bold leading-tight mt-1">{gate.desc}</p>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Right: Bloch Sphere & Stats */}
                <div className="space-y-6">
                    {/* Noise Configuration */}
                    <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-200/50 p-8 space-y-6">
                        <div className="flex items-center space-x-2">
                            <Shield size={18} className="text-indigo-600" />
                            <span className="text-xs font-black uppercase tracking-widest text-slate-900">Noise Configuration</span>
                        </div>
                        
                        <div className="space-y-6">
                            <div className="space-y-3">
                                <div className="flex justify-between text-[10px] font-black text-slate-400 uppercase tracking-widest">
                                    <span>Gate Error Rate</span>
                                    <span>{(noiseLevel * 100).toFixed(1)}%</span>
                                </div>
                                <input 
                                    type="range" min="0" max="0.1" step="0.001" 
                                    value={noiseLevel} 
                                    onChange={(e) => setNoiseLevel(parseFloat(e.target.value))}
                                    className="w-full h-1.5 bg-slate-100 rounded-full appearance-none accent-indigo-600 cursor-pointer"
                                />
                            </div>

                            <div className="space-y-3">
                                <div className="flex justify-between text-[10px] font-black text-slate-400 uppercase tracking-widest">
                                    <span>Decoherence Rate (T1/T2)</span>
                                    <span>{(decoherenceRate * 100).toFixed(1)}%</span>
                                </div>
                                <input 
                                    type="range" min="0" max="0.2" step="0.001" 
                                    value={decoherenceRate} 
                                    onChange={(e) => setDecoherenceRate(parseFloat(e.target.value))}
                                    className="w-full h-1.5 bg-slate-100 rounded-full appearance-none accent-indigo-600 cursor-pointer"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Bloch Sphere Simulation */}
                    <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-200/50 p-8 flex flex-col items-center">
                        <div className="flex items-center space-x-2 self-start mb-8">
                            <Orbit size={18} className="text-indigo-600" />
                            <span className="text-xs font-black uppercase tracking-widest text-slate-900">Bloch Sphere</span>
                        </div>
                        
                        <div className="relative w-48 h-48 border border-slate-100 rounded-full flex items-center justify-center mb-8">
                            {/* Inner Circle / Sphere Representation */}
                            <div className="absolute inset-4 border border-slate-200 rounded-full border-dashed" />
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="w-px h-full bg-slate-100" />
                                <div className="h-px w-full bg-slate-100" />
                            </div>
                            
                            {/* State Vector */}
                            <motion.div 
                                animate={{ 
                                    rotateZ: isSimulating ? 360 : 45,
                                    rotateX: isSimulating ? 180 : 20 
                                }}
                                transition={{ duration: 2 }}
                                className="absolute w-32 h-[2px] bg-indigo-500 origin-center flex items-center justify-end"
                            >
                                <div className="w-3 h-3 bg-indigo-600 rounded-full shadow-lg shadow-indigo-200" />
                            </motion.div>

                            <div className="absolute -top-6 text-[10px] font-black text-slate-400">|0⟩</div>
                            <div className="absolute -bottom-6 text-[10px] font-black text-slate-400">|1⟩</div>
                        </div>

                        <div className="w-full space-y-4">
                            <div className="flex justify-between items-end">
                                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Coherence</span>
                                <span className="text-sm font-black text-slate-900 uppercase tracking-tighter">99.98%</span>
                            </div>
                            <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                                <div className="h-full bg-emerald-500 w-[99.98%]" />
                            </div>
                        </div>
                    </div>

                    {/* Probability View */}
                    <div className="bg-slate-900 rounded-[2.5rem] p-8 text-white space-y-6 shadow-2xl shadow-slate-300">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-2">
                                <Binary size={18} className="text-indigo-400" />
                                <span className="text-xs font-black uppercase tracking-widest">State Vectors</span>
                            </div>
                            <Activity size={18} className="text-white/20" />
                        </div>

                        <div className="space-y-4">
                            {[
                                { state: '|00⟩', prob: 45, color: 'bg-indigo-500' },
                                { state: '|01⟩', prob: 5, color: 'bg-slate-700' },
                                { state: '|10⟩', prob: 5, color: 'bg-slate-700' },
                                { state: '|11⟩', prob: 45, color: 'bg-emerald-500' },
                            ].map((s, idx) => (
                                <div key={idx} className="space-y-2">
                                    <div className="flex justify-between text-[10px] font-black uppercase tracking-widest">
                                        <span className="text-white/60">{s.state}</span>
                                        <span>{s.prob}%</span>
                                    </div>
                                    <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                                        <motion.div 
                                            initial={{ width: 0 }}
                                            animate={{ width: `${s.prob}%` }}
                                            className={`h-full ${s.color}`}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="pt-4 border-t border-white/10">
                            <p className="text-[10px] text-white/40 font-medium leading-relaxed italic">
                                "Bell state configuration detected. Max entanglement achieved across channels."
                            </p>
                        </div>
                    </div>

                    {/* Telemetry Feed */}
                    <div className="bg-slate-900 rounded-[2.5rem] p-8 border border-white/5 space-y-4 shadow-2xl">
                        <div className="flex items-center space-x-2">
                            <Terminal size={18} className="text-emerald-400" />
                            <span className="text-xs font-black uppercase tracking-widest text-white/60">Live Telemetry</span>
                        </div>
                        <div className="space-y-2 font-mono text-[9px] text-emerald-500/80 max-h-[120px] overflow-y-auto no-scrollbar">
                            <p className="flex justify-between"><span>[SYSTEM]</span> <span>QUBIT_ENGINE_READY</span></p>
                            <p className="flex justify-between"><span>[INFO]</span> <span>STABILITY_NOMINAL_98.4%</span></p>
                            {isSimulating && (
                                <>
                                    <p className="flex justify-between animate-pulse"><span>[EXEC]</span> <span>MAPPING_CIRCUIT_NODES</span></p>
                                    <p className="flex justify-between animate-pulse"><span>[EXEC]</span> <span>PROCESSING_WAVEFUNCTIONS</span></p>
                                    <p className="flex justify-between animate-pulse"><span>[WARN]</span> <span>NOISE_SPIKE_DETECTED</span></p>
                                </>
                            )}
                            {circuit.length > 0 && <p className="flex justify-between"><span>[CIRCUIT]</span> <span>{circuit.length}_GATES_STAGED</span></p>}
                            <p className="flex justify-between text-white/20"><span>[DEBUG]</span> <span>IDLE_WAITING_FOR_TRIGGER</span></p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default QuantumLab;
