import React from 'react';
import { Cpu, Database, Zap, Monitor, Network, HardDrive, Globe, Container, Terminal } from 'lucide-react';

const HardwareSpecs: React.FC = () => {
  const specs = [
    { title: 'Processor (CPU/SoC)', icon: <Cpu size={24} className="text-indigo-600"/>, items: ['Apple M4 / M4 Pro / M4 Max', 'Intel Core Ultra 7/9', 'AMD Ryzen AI 9'] },
    { title: 'Memory (Unified/RAM)', icon: <Database size={24} className="text-emerald-600"/>, items: ['16GB (Entry)', '64GB (Performance)', '128GB (Max)'] },
    { title: 'Storage (NVMe SSD)', icon: <HardDrive size={24} className="text-orange-600"/>, items: ['512GB Minimum', '2TB (Recommended)', '8TB+ (NAS/Enterprise)'] },
    { title: 'Compute (GPU/NPU)', icon: <Zap size={24} className="text-yellow-600"/>, items: ['Neural Engine (Apple)', 'RTX 4070/4090', 'Tensor Cores'] },
    { title: 'Networking', icon: <Network size={24} className="text-sky-600"/>, items: ['10Gb Ethernet', 'Wi-Fi 7', 'Thunderbolt 4/5'] },
    { title: 'Display', icon: <Monitor size={24} className="text-rose-600"/>, items: ['4K / 5K Resolution', 'HDR Support', 'High Refresh Rate'] },
  ];

  const compatibility = [
    { title: 'Cloud-Native Architecture', icon: <Container size={24} className="text-indigo-600"/>, desc: 'Hardware-agnostic deployment via containerization (Cloud Run).' },
    { title: 'Universal OS Support', icon: <Terminal size={24} className="text-emerald-600"/>, desc: 'Compatible with all modern OS (Windows, macOS, Linux, ChromeOS).' },
    { title: 'Global Device Access', icon: <Globe size={24} className="text-orange-600"/>, desc: 'Accessible via web browser from any device (Desktop, Laptop, Mobile, Tablet).' },
  ];

  return (
    <div className="p-8 space-y-8 bg-slate-50 min-h-screen">
      <header>
        <h1 className="text-4xl font-black text-slate-900 tracking-tighter">Hardware & Platform Compatibility</h1>
        <p className="text-slate-500 font-medium">Standardized baseline for AI workstations and universal platform accessibility.</p>
      </header>

      <section className="space-y-6">
        <h2 className="text-2xl font-bold tracking-tight">Universal Compatibility Architecture</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {compatibility.map(item => (
                <div key={item.title} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-3">
                    <div className="flex items-center gap-3">
                        {item.icon}
                        <h3 className="text-lg font-bold">{item.title}</h3>
                    </div>
                    <p className="text-sm text-slate-600">{item.desc}</p>
                </div>
            ))}
        </div>
      </section>

      <section className="space-y-6">
        <h2 className="text-2xl font-bold tracking-tight">AI Workstation Hardware Baseline</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {specs.map(spec => (
                <div key={spec.title} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4">
                    <div className="flex items-center gap-3">
                        {spec.icon}
                        <h3 className="text-xl font-bold">{spec.title}</h3>
                    </div>
                    <ul className="space-y-2">
                        {spec.items.map(item => (
                            <li key={item} className="text-sm text-slate-600 font-medium bg-slate-50 px-3 py-2 rounded-lg">{item}</li>
                        ))}
                    </ul>
                </div>
            ))}
        </div>
      </section>
    </div>
  );
};

export default HardwareSpecs;
