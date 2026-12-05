import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
    Cpu, Zap, 
    Activity, RefreshCcw, 
    Download, Upload, Shield, 
    ChevronRight, Terminal, 
    Layers, Microchip, Binary, 
    Database, Radio, Wifi
} from 'lucide-react';
import { Settings } from 'lucide-react';

interface HardwareProfile {
    id: string;
    name: string;
    architecture: string;
    currentFirmware: string;
    status: 'online' | 'offline' | 'updating';
    lastSync: string;
}

const HardwareFirmwareLab: React.FC = () => {
    const [activeSection, setActiveSection] = useState<'inventory' | 'firmware' | 'deployment' | 'sim_stack' | 'logs'>('inventory');
    const [selectedDevice, setSelectedDevice] = useState<string | null>(null);

    const devices: HardwareProfile[] = [
        { id: '1', name: 'ESP32-WROOM-32', architecture: 'Xtensa Dual-Core', currentFirmware: 'v2.4.1-stable', status: 'online', lastSync: '2m ago' },
        { id: '2', name: 'Arduino Nano RP2040', architecture: 'ARM Cortex-M0+', currentFirmware: 'v1.0.5-legacy', status: 'online', lastSync: '15m ago' },
        { id: '3', name: 'Raspberry Pi 5', architecture: 'ARMv8-A (64-bit)', currentFirmware: 'v6.1.0-pi', status: 'online', lastSync: '1m ago' },
        { id: '4', name: 'Multi-SIM Reader v2', architecture: 'ISO-7816 SmartCard', currentFirmware: 'v1.1.2-pcsc', status: 'online', lastSync: 'Now' },
        { id: '5', name: 'Raspberry Pi Pico W', architecture: 'RP2040 Dual ARM', currentFirmware: 'v1.2.1-iot', status: 'offline', lastSync: '2h ago' },
    ];

    const firmwareReleases = [
        { version: 'v2.4.2-rc', branch: 'main', type: 'Release Candidate', date: '2023-10-26' },
        { version: 'v2.4.1-stable', branch: 'stable', type: 'Production', date: '2023-10-15' },
        { version: 'v2.5.0-alpha', branch: 'develop', type: 'Experimental', date: '2023-10-20' },
    ];

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-amber-500 rounded-2xl flex items-center justify-center text-white shadow-xl -rotate-3">
                        <Microchip size={28} />
                    </div>
                    <div>
                        <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tighter flex items-center">
                            Hardware
                            <div className="ml-3 px-2 py-0.5 bg-amber-100 text-amber-600 text-[8px] font-black rounded-full uppercase tracking-widest">
                                Firmware Lab
                            </div>
                        </h2>
                        <p className="text-slate-400 font-bold uppercase tracking-[0.2em] text-[10px] mt-1">
                            Multi-Hardware Architecture & OS Deployment
                        </p>
                    </div>
                </div>
                
                <nav className="flex items-center space-x-1 bg-slate-100/50 p-1 rounded-2xl border border-slate-200/50 backdrop-blur-md overflow-x-auto">
                    {(['inventory', 'firmware', 'deployment', 'sim_stack', 'logs'] as const).map(tab => (
                        <button
                            key={tab}
                            onClick={() => setActiveSection(tab)}
                            className={`px-5 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all whitespace-nowrap ${
                                activeSection === tab 
                                ? 'bg-white text-slate-900 shadow-sm border border-slate-200' 
                                : 'text-slate-400 hover:text-slate-600'
                            }`}
                        >
                            {tab.replace('_', ' ')}
                        </button>
                    ))}
                </nav>
            </header>

            <AnimatePresence mode="wait">
                {activeSection === 'inventory' && (
                    <motion.div 
                        key="inventory"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="grid grid-cols-1 lg:grid-cols-3 gap-8"
                    >
                        <div className="lg:col-span-2 space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {devices.map((device) => (
                                    <div 
                                        key={device.id}
                                        onClick={() => setSelectedDevice(device.id)}
                                        className={`bg-white border p-8 rounded-[2.5rem] transition-all cursor-pointer group relative overflow-hidden ${
                                            selectedDevice === device.id ? 'border-amber-500 shadow-xl ring-1 ring-amber-500' : 'border-slate-100 hover:shadow-lg'
                                        }`}
                                    >
                                        <div className="flex justify-between items-start mb-6">
                                            <div className="p-3 bg-slate-50 rounded-2xl group-hover:scale-110 transition-transform">
                                                <Cpu className={device.status === 'online' ? 'text-amber-500' : 'text-slate-400'} />
                                            </div>
                                            <div className="flex items-center space-x-2">
                                                <div className={`w-2 h-2 rounded-full ${
                                                    device.status === 'online' ? 'bg-emerald-500' : 
                                                    device.status === 'updating' ? 'bg-amber-500 animate-pulse' : 'bg-slate-300'
                                                }`} />
                                                <span className="text-[8px] font-black uppercase tracking-widest text-slate-400">{device.status}</span>
                                            </div>
                                        </div>
                                        
                                        <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight mb-1">{device.name}</h3>
                                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4">{device.architecture}</p>
                                        
                                        <div className="flex items-center justify-between pt-4 border-t border-slate-50">
                                            <div className="flex items-center space-x-2">
                                                <Binary size={12} className="text-slate-400" />
                                                <span className="text-[9px] font-black text-slate-600 uppercase">{device.currentFirmware}</span>
                                            </div>
                                            <span className="text-[8px] font-bold text-slate-400 uppercase tracking-widest">{device.lastSync}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="bg-slate-900 rounded-[3rem] p-10 text-white relative overflow-hidden">
                                <div className="absolute top-0 right-0 p-10 opacity-5">
                                    <Layers size={200} />
                                </div>
                                <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-8">
                                    <div className="space-y-4">
                                        <h3 className="text-2xl font-black uppercase tracking-tighter">Hardware <br /> Abstraction Layer</h3>
                                        <p className="text-slate-400 text-sm font-medium leading-relaxed max-w-md">
                                            Standardized API for multi-vendor hardware integration. Write once, deploy to ESP32, STM32, and ARM seamlessly.
                                        </p>
                                        <div className="flex items-center space-x-4">
                                            <div className="flex -space-x-2">
                                                {[1, 2, 3].map(i => (
                                                    <div key={i} className="w-8 h-8 rounded-full border-2 border-slate-900 bg-amber-500 flex items-center justify-center text-[8px] font-bold">MCU</div>
                                                ))}
                                            </div>
                                            <span className="text-[10px] font-black uppercase tracking-widest text-amber-500">12 Architectures Supported</span>
                                        </div>
                                    </div>
                                    <button className="px-8 py-4 bg-white text-slate-900 rounded-2xl font-black uppercase tracking-widest text-[10px] hover:bg-amber-500 hover:text-white transition-all whitespace-nowrap shadow-xl shadow-white/5">
                                        View HAL Docs
                                    </button>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-8">
                            <div className="bg-white border border-slate-100 rounded-[3rem] p-8 shadow-sm">
                                <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-6 flex items-center space-x-2">
                                    <Activity size={14} className="text-amber-500" />
                                    <span>Real-time Telemetry</span>
                                </h4>
                                <div className="space-y-6">
                                    {[
                                        { label: 'CPU Load', value: '14%', icon: <Zap className="text-blue-500" /> },
                                        { label: 'Heap Usage', value: '42KB', icon: <Database className="text-emerald-500" /> },
                                        { label: 'RF Signal', value: '-64dBm', icon: <Wifi className="text-amber-500" /> },
                                    ].map((stat, i) => (
                                        <div key={i} className="space-y-2">
                                            <div className="flex justify-between items-center text-[9px] font-black uppercase tracking-widest">
                                                <div className="flex items-center space-x-2">
                                                    {stat.icon}
                                                    <span className="text-slate-500">{stat.label}</span>
                                                </div>
                                                <span className="text-slate-900">{stat.value}</span>
                                            </div>
                                            <div className="h-1 bg-slate-50 rounded-full overflow-hidden">
                                                <div className="h-full bg-slate-200 w-1/3" />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="bg-amber-500 rounded-[2.5rem] p-8 text-white">
                                <h4 className="text-[10px] font-black uppercase tracking-widest text-amber-100 mb-4">Quick Deploy</h4>
                                <div className="space-y-4">
                                    <div className="bg-white/10 p-4 rounded-2xl border border-white/10">
                                        <p className="text-[10px] font-black uppercase tracking-tight">Active Branch</p>
                                        <p className="text-xl font-black">main/stable</p>
                                    </div>
                                    <button className="w-full py-4 bg-white text-amber-600 rounded-2xl font-black uppercase tracking-widest text-[9px] shadow-lg">
                                        Push Firmware Update
                                    </button>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}

                {activeSection === 'sim_stack' && (
                    <motion.div 
                        key="sim_stack"
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="grid grid-cols-1 lg:grid-cols-3 gap-8"
                    >
                        <div className="lg:col-span-2 space-y-6">
                            <div className="bg-white border border-slate-100 rounded-[3rem] p-10 shadow-sm">
                                <div className="flex justify-between items-center mb-10">
                                    <div className="space-y-1">
                                        <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tight">SIM Driver Configuration</h3>
                                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">ISO-7816 & PCSC Driver Management</p>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                                        <span className="text-[8px] font-black uppercase tracking-widest text-slate-400">PCSC Daemon Active</span>
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    {[
                                        { id: 'S1', type: 'USIM', status: 'Active', icc: '890141032111...' },
                                        { id: 'S2', type: 'ISIM', status: 'Ready', icc: '894450012920...' },
                                        { id: 'S3', type: 'Empty', status: 'Waiting', icc: '---' },
                                        { id: 'S4', type: 'SIM', status: 'Error', icc: 'Unknown' },
                                    ].map((slot) => (
                                        <div key={slot.id} className="flex items-center justify-between p-6 bg-slate-50 rounded-3xl border border-slate-100 group hover:bg-white hover:shadow-lg transition-all">
                                            <div className="flex items-center space-x-4">
                                                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-black text-xs ${
                                                    slot.status === 'Active' ? 'bg-emerald-500 text-white' : 
                                                    slot.status === 'Error' ? 'bg-rose-500 text-white' : 'bg-slate-200 text-slate-500'
                                                }`}>
                                                    {slot.id}
                                                </div>
                                                <div>
                                                    <h5 className="text-sm font-black text-slate-900 uppercase tracking-tight">Slot {slot.id}: {slot.type}</h5>
                                                    <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest font-mono">ICCID: {slot.icc}</p>
                                                </div>
                                            </div>
                                            <div className="flex items-center space-x-3">
                                                <span className={`text-[8px] font-black uppercase tracking-widest ${
                                                    slot.status === 'Active' ? 'text-emerald-500' : 
                                                    slot.status === 'Error' ? 'text-rose-500' : 'text-slate-400'
                                                }`}>{slot.status}</span>
                                                <button className="p-2 text-slate-300 hover:text-slate-900 transition-colors">
                                                    <Settings size={16} />
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="space-y-8">
                            <div className="bg-slate-900 rounded-[3rem] p-10 text-white space-y-6 relative overflow-hidden">
                                <div className="absolute top-0 right-0 p-8 opacity-10">
                                    <Radio size={100} />
                                </div>
                                <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-amber-500">GSM/LTE Stack</h4>
                                <div className="space-y-4 relative z-10">
                                    <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest">
                                        <span className="text-slate-400">APN Status</span>
                                        <span className="text-emerald-400">Connected</span>
                                    </div>
                                    <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest">
                                        <span className="text-slate-400">Signal (RSRP)</span>
                                        <span className="text-white">-92 dBm</span>
                                    </div>
                                    <div className="pt-4">
                                        <button className="w-full py-4 bg-white text-slate-900 rounded-2xl font-black uppercase tracking-widest text-[9px]">
                                            Restart Radio Module
                                        </button>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-amber-500 rounded-[2.5rem] p-8 text-white">
                                <h4 className="text-[10px] font-black uppercase tracking-widest text-amber-100 mb-4">Driver Manifest</h4>
                                <ul className="space-y-2 mb-6">
                                    {['libpcsclite1', 'pcscd', 'ccid-driver'].map(lib => (
                                        <li key={lib} className="flex items-center space-x-2 text-[9px] font-black uppercase tracking-widest">
                                            <Shield size={10} className="text-amber-200" />
                                            <span>{lib} (Installed)</span>
                                        </li>
                                    ))}
                                </ul>
                                <button className="w-full py-4 bg-white text-amber-600 rounded-2xl font-black uppercase tracking-widest text-[9px] shadow-lg">
                                    Update Drivers
                                </button>
                            </div>
                        </div>
                    </motion.div>
                )}

                {activeSection === 'firmware' && (
                    <motion.div 
                        key="firmware"
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="bg-white border border-slate-100 rounded-[3rem] p-10 shadow-sm"
                    >
                        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
                            <div className="space-y-1">
                                <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tight">Firmware Repository</h3>
                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Version Control & OTA Management</p>
                            </div>
                            <div className="flex items-center space-x-4">
                                <button className="px-6 py-3 bg-slate-50 text-slate-600 border border-slate-100 rounded-2xl text-[10px] font-black uppercase tracking-widest flex items-center space-x-2">
                                    <Download size={14} /> <span>Fetch Binaries</span>
                                </button>
                                <button className="px-6 py-3 bg-slate-900 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest flex items-center space-x-2">
                                    <Upload size={14} /> <span>Upload New</span>
                                </button>
                            </div>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead>
                                    <tr className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 text-left border-b border-slate-50">
                                        <th className="pb-6 px-4">Release Version</th>
                                        <th className="pb-6 px-4">Git Branch</th>
                                        <th className="pb-6 px-4">Release Type</th>
                                        <th className="pb-6 px-4">Deployment Date</th>
                                        <th className="pb-6 px-4 text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-50">
                                    {firmwareReleases.map((release, i) => (
                                        <tr key={i} className="group hover:bg-slate-50/50 transition-colors">
                                            <td className="py-6 px-4">
                                                <div className="flex items-center space-x-3">
                                                    <div className="w-8 h-8 bg-amber-50 rounded-xl flex items-center justify-center text-amber-500">
                                                        <Binary size={16} />
                                                    </div>
                                                    <span className="text-sm font-black text-slate-900 uppercase">{release.version}</span>
                                                </div>
                                            </td>
                                            <td className="py-6 px-4 text-sm font-bold text-slate-500 font-mono">/{release.branch}</td>
                                            <td className="py-6 px-4">
                                                <span className={`px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest ${
                                                    release.type === 'Production' ? 'bg-emerald-100 text-emerald-600' : 
                                                    release.type === 'Release Candidate' ? 'bg-blue-100 text-blue-600' : 'bg-amber-100 text-amber-600'
                                                }`}>
                                                    {release.type}
                                                </span>
                                            </td>
                                            <td className="py-6 px-4 text-sm font-bold text-slate-600">{release.date}</td>
                                            <td className="py-6 px-4 text-right">
                                                <div className="flex justify-end space-x-2">
                                                    <button className="p-2 text-slate-300 hover:text-amber-500 transition-colors">
                                                        <RefreshCcw size={16} />
                                                    </button>
                                                    <button className="p-2 text-slate-300 hover:text-slate-900 transition-colors">
                                                        <ChevronRight size={16} />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <footer className="bg-white border border-slate-100 rounded-[2.5rem] px-10 py-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm text-slate-400">
                <div className="flex items-center space-x-8">
                    <div className="flex items-center space-x-3">
                        <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-900">OTA Server: Operational</span>
                    </div>
                    <div className="flex items-center space-x-3 text-[10px] font-black uppercase tracking-widest">
                        <Shield size={14} className="text-slate-300" />
                        <span>Encrypted Firmware Signing</span>
                    </div>
                </div>
                <div className="flex items-center space-x-6">
                    <div className="flex items-center space-x-3 text-[10px] font-black uppercase tracking-widest">
                        <Radio size={14} className="text-slate-300" />
                        <span>Mesh Network: Active</span>
                    </div>
                    <button className="flex items-center space-x-2 text-[10px] font-black uppercase tracking-widest text-slate-500 hover:text-slate-900 transition-colors">
                        <span>Terminal Access</span>
                        <Terminal size={14} />
                    </button>
                </div>
            </footer>
        </div>
    );
};

export default HardwareFirmwareLab;
