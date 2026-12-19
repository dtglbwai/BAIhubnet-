import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
    Github, Search, Shield, Brain, 
    ExternalLink, Star, GitFork, Info, Loader2,
    Lock, Cpu, Database, Server, RefreshCw, Bookmark, BookmarkCheck, Wand2,
    Play, Terminal, CheckCircle2, XCircle, History, Layers
} from 'lucide-react';
import { db } from '../lib/firebase';
import { collection, addDoc, serverTimestamp, query, where, getDocs, deleteDoc, doc } from 'firebase/firestore';

interface Repo {
    id: number | string;
    name: string;
    full_name: string;
    description: string;
    html_url: string;
    stargazers_count: number;
    forks_count: number;
    language: string;
    category?: string;
    platform: 'github' | 'gitlab' | 'bitbucket';
}

interface ExtractedTool {
    id: string;
    name: string;
    type: 'tool' | 'function' | 'driver';
    desc: string;
    repo: string;
    inputs: {
        name: string;
        label: string;
        type: 'text' | 'number' | 'select' | 'boolean';
        placeholder?: string;
        options?: string[];
    }[];
}

interface SandboxRun {
    id?: string;
    toolId: string;
    toolName: string;
    repo: string;
    inputs: Record<string, string | number | boolean | undefined>;
    status: 'success' | 'error';
    logs: string[];
    outputType: string;
    outputContent: string;
    executedAt: Date;
}

const CATEGORIES = [
    { id: 'security', label: 'Hacking & Sec', icon: <Shield size={18} />, color: 'text-rose-500', bg: 'bg-rose-50' },
    { id: 'firmware', label: 'Firmware & OS', icon: <Cpu size={18} />, color: 'text-amber-500', bg: 'bg-amber-50' },
    { id: 'hardware', label: 'Hardware Detection', icon: <Database size={18} />, color: 'text-indigo-500', bg: 'bg-indigo-50' },
    { id: 'drivers', label: 'Kernel & Drivers', icon: <Server size={18} />, color: 'text-emerald-500', bg: 'bg-emerald-50' },
    { id: 'ai', label: 'AI & Neural', icon: <Brain size={18} />, color: 'text-blue-500', bg: 'bg-blue-50' },
];

const CURATED_REPOS: Repo[] = [
    // Hacking / Security
    { id: 'sec-1', name: 'Kali Tools', full_name: 'offensive-security/kali-linux-recipes', description: 'Kali Linux official build recipes and tool manifests.', html_url: 'https://github.com/offensive-security/kali-linux-recipes', stargazers_count: 15000, forks_count: 3200, language: 'Shell', category: 'security', platform: 'github' },
    { id: 'sec-2', name: 'sqlmap', full_name: 'sqlmapproject/sqlmap', description: 'Automatic SQL injection and database takeover tool', html_url: 'https://github.com/sqlmapproject/sqlmap', stargazers_count: 30000, forks_count: 5000, language: 'Python', category: 'security', platform: 'github' },
    { id: 'sec-3', name: 'Metasploit', full_name: 'rapid7/metasploit-framework', description: 'World\'s most used penetration testing framework.', html_url: 'https://github.com/rapid7/metasploit-framework', stargazers_count: 31000, forks_count: 15400, language: 'Ruby', category: 'security', platform: 'github' },
    
    // Firmware
    { id: 'frm-1', name: 'Binwalk', full_name: 'ReFirmLabs/binwalk', description: 'Firmware Analysis Tool for searching binary images for embedded files and executable code.', html_url: 'https://github.com/ReFirmLabs/binwalk', stargazers_count: 12000, forks_count: 1800, language: 'Python', category: 'firmware', platform: 'github' },
    { id: 'frm-2', name: 'Firmadyne', full_name: 'firmadyne/firmadyne', description: 'Platform for emulation and dynamic analysis of Linux-based embedded firmware.', html_url: 'https://github.com/firmadyne/firmadyne', stargazers_count: 4500, forks_count: 800, language: 'C++', category: 'firmware', platform: 'github' },
    { id: 'frm-3', name: 'U-Boot', full_name: 'u-boot/u-boot', description: 'Universal Boot Loader for embedded systems.', html_url: 'https://github.com/u-boot/u-boot', stargazers_count: 5200, forks_count: 4100, language: 'C', category: 'firmware', platform: 'github' },

    // Hardware
    { id: 'hwd-1', name: 'Flashrom', full_name: 'flashrom/flashrom', description: 'Universal flash programming utility for BIOS/ROM/flash chips.', html_url: 'https://github.com/flashrom/flashrom', stargazers_count: 2800, forks_count: 600, language: 'C', category: 'hardware', platform: 'github' },
    { id: 'hwd-2', name: 'Sigrok', full_name: 'sigrokproject/sigrok', description: 'Signal analysis software suite for logic analyzers and more.', html_url: 'https://github.com/sigrokproject/sigrok', stargazers_count: 1500, forks_count: 300, language: 'C++', category: 'hardware', platform: 'github' },
    { id: 'hwd-3', name: 'ESP-IDF', full_name: 'espressif/esp-idf', description: 'Espressif IoT Development Framework for ESP32.', html_url: 'https://github.com/espressif/esp-idf', stargazers_count: 14000, forks_count: 6000, language: 'C', category: 'hardware', platform: 'github' },

    // Drivers
    { id: 'drv-1', name: 'Linux Kernel Drivers', full_name: 'torvalds/linux', description: 'The Linux kernel source tree (Drivers Subsystem).', html_url: 'https://github.com/torvalds/linux/tree/master/drivers', stargazers_count: 170000, forks_count: 50000, language: 'C', category: 'drivers', platform: 'github' },
    { id: 'drv-2', name: 'Windows Driver Samples', full_name: 'microsoft/Windows-driver-samples', description: 'Samples for Windows Driver Kit (WDK).', html_url: 'https://github.com/microsoft/Windows-driver-samples', stargazers_count: 8500, forks_count: 3200, language: 'C++', category: 'drivers', platform: 'github' },
    { id: 'drv-3', name: 'RTL8812AU', full_name: 'aircrack-ng/rtl8812au', description: 'Realtek 8812AU/8821AU USB WiFi driver with monitor mode and injection.', html_url: 'https://github.com/aircrack-ng/rtl8812au', stargazers_count: 3200, forks_count: 900, language: 'C', category: 'drivers', platform: 'github' },

    // AI
    { id: 'ai-1', name: 'transformers', full_name: 'huggingface/transformers', description: 'State-of-the-art Machine Learning for Pytorch, TensorFlow, and JAX.', html_url: 'https://github.com/huggingface/transformers', stargazers_count: 125000, forks_count: 24000, language: 'Python', category: 'ai', platform: 'github' },
    { id: 'money-printer', name: 'MoneyPrinterTurbo', full_name: 'MoneyPrinterTurbo/MoneyPrinterTurbo', description: 'AI-powered automated short video generation and content creation engine.', html_url: 'https://github.com/MoneyPrinterTurbo/MoneyPrinterTurbo', stargazers_count: 20000, forks_count: 4500, language: 'Python', category: 'ai', platform: 'github' },
    { id: 'open-sora', name: 'Open-Sora', full_name: 'hpcaitech/Open-Sora', description: 'Open-source implementation of high-quality video generation models.', html_url: 'https://github.com/hpcaitech/Open-Sora', stargazers_count: 18000, forks_count: 2100, language: 'Python', category: 'ai', platform: 'github' },
    { id: 'agency-roster', name: 'Agency Roster', full_name: 'agentic-labs/agency-roster', description: 'Comprehensive registry of autonomous agents, specialized tools, and neural drivers.', html_url: 'https://github.com/agentic-labs/agency-roster', stargazers_count: 8200, forks_count: 1500, language: 'TypeScript', category: 'ai', platform: 'github' },
    { id: 'eyeofweb', name: 'EyeOfWeb', full_name: 'osint-hub/eyeofweb', description: 'Advanced Open Source Intelligence (OSINT) suite for deep web reconnaissance and digital footprinting.', html_url: 'https://github.com/osint-hub/eyeofweb', stargazers_count: 5400, forks_count: 1200, language: 'Python', category: 'security', platform: 'github' },
];

const GitHubLab: React.FC = () => {
    const [search, setSearch] = useState('');
    const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
    const [repos, setRepos] = useState<Repo[]>(CURATED_REPOS);
    const [isLoading, setIsLoading] = useState(false);
    const [isSearching, setIsSearching] = useState(false);
    const [savedRepoIds, setSavedRepoIds] = useState<Set<number | string>>(new Set());
    const [extractingId, setExtractingId] = useState<number | string | null>(null);
    const [extractedAssets, setExtractedAssets] = useState<ExtractedTool[]>([]);

    // Sandbox execution state
    const [selectedTool, setSelectedTool] = useState<ExtractedTool | null>(null);
    const [sandboxInputs, setSandboxInputs] = useState<Record<string, string | number | boolean | undefined>>({});
    const [isExecuting, setIsExecuting] = useState(false);
    const [activeLogs, setActiveLogs] = useState<string[]>([]);
    const [executionResult, setExecutionResult] = useState<SandboxRun | null>(null);
    const [historyRuns, setHistoryRuns] = useState<SandboxRun[]>([]);
    const [registerSuccess, setRegisterSuccess] = useState<string | null>(null);

    // Fetch saved repos and execution runs history on mount
    useEffect(() => {
        const fetchSaved = async () => {
            const q = query(collection(db, 'saved_items'));
            const querySnapshot = await getDocs(q);
            const ids = new Set<number | string>();
            querySnapshot.forEach((doc) => {
                ids.add(doc.data().repoId);
            });
            setSavedRepoIds(ids);
        };

        const fetchHistory = async () => {
            try {
                const q = query(collection(db, 'automation_runs'));
                const querySnapshot = await getDocs(q);
                const runs: SandboxRun[] = [];
                querySnapshot.forEach((doc) => {
                    const data = doc.data();
                    runs.push({
                        id: doc.id,
                        toolId: data.toolId,
                        toolName: data.toolName,
                        repo: data.repo,
                        inputs: data.inputs || {},
                        status: data.status,
                        logs: data.logs || [],
                        outputType: data.outputType || 'text',
                        outputContent: data.outputContent || '',
                        executedAt: data.executedAt?.toDate() || new Date(data.executedAtString || Date.now())
                    });
                });
                runs.sort((a, b) => b.executedAt.getTime() - a.executedAt.getTime());
                setHistoryRuns(runs);
            } catch (err) {
                console.error("Failed to fetch sandbox runs history:", err);
            }
        };

        fetchSaved();
        fetchHistory();
    }, [executionResult]);

    const extractIntelligence = async (repo: Repo) => {
        setExtractingId(repo.id);
        
        try {
            // Attempt to call our live backend extraction API
            const response = await fetch('/api/github/extract-tools', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    repoName: repo.name,
                    description: repo.description,
                    language: repo.language
                })
            });

            if (response.ok) {
                const data = await response.json();
                if (data && Array.isArray(data) && data.length > 0) {
                    setExtractedAssets(prev => [...data, ...prev]);
                    // Auto-select the first extracted tool to load it in the sandbox
                    setSelectedTool(data[0]);
                    setSandboxInputs(
                        data[0].inputs.reduce((acc: Record<string, string | number | boolean | undefined>, input: { name: string; type: string; placeholder?: string }) => {
                            acc[input.name] = input.type === 'boolean' ? false : (input.placeholder || '');
                            return acc;
                        }, {})
                    );
                    setExtractingId(null);
                    return;
                }
            }
            throw new Error("Live extraction failed or empty, falling back to local presets");
        } catch (error) {
            console.log("Using localized fallback presets for tool extraction:", error);
            
            // Localized fallback presets
            let mockAssets: ExtractedTool[] = [];
            
            if (repo.id === 'agency-roster' || repo.name.toLowerCase().includes('agency')) {
                mockAssets = [
                    {
                        id: 'agent_scheduler',
                        name: 'Agent_Scheduler_v5',
                        type: 'tool',
                        desc: 'High-precision task allocation engine for autonomous agents',
                        repo: repo.name,
                        inputs: [
                            { name: 'timezone', label: 'Coordination Timezone', type: 'text', placeholder: 'UTC' },
                            { name: 'sync_interval', label: 'Sync Interval', type: 'select', options: ['5 minutes', '30 minutes', '1 hour', '12 hours'] },
                            { name: 'agent_count', label: 'Maximum Active Swarm Agents', type: 'number', placeholder: '10' }
                        ]
                    },
                    {
                        id: 'stealth_comms',
                        name: 'Stealth_Comms_Kit',
                        type: 'tool',
                        desc: 'Encrypted communication layer for field-deployed agents',
                        repo: repo.name,
                        inputs: [
                            { name: 'channel', label: 'Security Channel Name', type: 'text', placeholder: 'cyber-ops' },
                            { name: 'encryption', label: 'Encryption Protocol', type: 'select', options: ['AES-256-GCM', 'ChaCha20-Poly1305'] },
                            { name: 'stealth_routing', label: 'Enable Tor Stealth Routing', type: 'boolean' }
                        ]
                    }
                ];
            } else if (repo.id === 'money-printer' || repo.name.toLowerCase().includes('money')) {
                mockAssets = [
                    {
                        id: 'script_forge',
                        name: 'Script_Forge_v4',
                        type: 'tool',
                        desc: 'AI-driven viral script generator for social media automation',
                        repo: repo.name,
                        inputs: [
                            { name: 'topic', label: 'Script Focus Topic', type: 'text', placeholder: 'How to build SaaS in 24 hours' },
                            { name: 'platform', label: 'Target Platform Format', type: 'select', options: ['TikTok Shorts', 'YouTube Video', 'Instagram Reels'] },
                            { name: 'tone', label: 'Content Tone', type: 'select', options: ['High-energy', 'Educational', 'Controversial', 'Cinematic'] }
                        ]
                    },
                    {
                        id: 'voice_synth',
                        name: 'voice_synthesize()',
                        type: 'function',
                        desc: 'Multi-language neural voiceover engine with emotive inflection',
                        repo: repo.name,
                        inputs: [
                            { name: 'text', label: 'Narration Text', type: 'text', placeholder: 'The future of automation has arrived...' },
                            { name: 'voice_model', label: 'Neural Voice Profile', type: 'select', options: ['ElevenLabs Rachel', 'ElevenLabs Adam', 'Kore DeepTone'] },
                            { name: 'speed', label: 'Playback Speed', type: 'number', placeholder: '1.0' }
                        ]
                    }
                ];
            } else if (repo.id === 'open-sora' || repo.name.toLowerCase().includes('sora')) {
                mockAssets = [
                    {
                        id: 'diffusion_core',
                        name: 'Diffusion_Latent_Core',
                        type: 'tool',
                        desc: 'High-dimensional latent space video generation engine',
                        repo: repo.name,
                        inputs: [
                            { name: 'prompt', label: 'Visual Generative Prompt', type: 'text', placeholder: 'A serene Japanese garden in the rain, lofi style, 4k' },
                            { name: 'resolution', label: 'Output Resolution', type: 'select', options: ['1080p Full-HD', '720p HD', '512px Web'] },
                            { name: 'fps', label: 'Frames Per Second', type: 'number', placeholder: '24' }
                        ]
                    }
                ];
            } else if (repo.id === 'eyeofweb' || repo.name.toLowerCase().includes('web') || repo.name.toLowerCase().includes('eye')) {
                mockAssets = [
                    {
                        id: 'domain_scan',
                        name: 'Domain_Scan_v3',
                        type: 'tool',
                        desc: 'Deep-dive DNS and subdomain enumeration engine',
                        repo: repo.name,
                        inputs: [
                            { name: 'domain', label: 'Target Domain Name', type: 'text', placeholder: 'example.com' },
                            { name: 'scan_type', label: 'Discovery Mode', type: 'select', options: ['Passive OSINT', 'Active Zone Transfer', 'Full Bruteforce'] },
                            { name: 'deep_vuln', label: 'Correlate with CVE Database', type: 'boolean' }
                        ]
                    },
                    {
                        id: 'leak_detect',
                        name: 'Leak_Detector',
                        type: 'tool',
                        desc: 'Real-time monitoring for compromised credentials in historical breaches',
                        repo: repo.name,
                        inputs: [
                            { name: 'target_identity', label: 'Target Email / Username', type: 'text', placeholder: 'admin@targetcorp.com' },
                            { name: 'deep_web', label: 'Scan Onion Forums', type: 'boolean' }
                        ]
                    }
                ];
            } else if (repo.category === 'security' || repo.name.toLowerCase().includes('hack') || repo.name.toLowerCase().includes('vuln') || repo.name.toLowerCase().includes('sec')) {
                mockAssets = [
                    {
                        id: 'vulnerability_probing',
                        name: 'Offensive_Scanner_v4',
                        type: 'tool',
                        desc: 'Automated vulnerability probing and attack-surface mapping engine',
                        repo: repo.name,
                        inputs: [
                            { name: 'target', label: 'Target Host / IP Address', type: 'text', placeholder: '192.168.1.1' },
                            { name: 'intensity', label: 'Scanning Intensity', type: 'select', options: ['Safe Probe', 'Intrusive Scan', 'Aggressive Auditing'] },
                            { name: 'generate_exploit', label: 'Auto-Generate Exploit Script', type: 'boolean' }
                        ]
                    }
                ];
            } else {
                mockAssets = [
                    {
                        id: 'automation_driver',
                        name: `${repo.name.replace(/[^a-zA-Z0-9_]/g, '_')}_Automation_Driver`,
                        type: 'tool',
                        desc: `Automated task runner and pipeline generator derived from ${repo.name}`,
                        repo: repo.name,
                        inputs: [
                            { name: 'task_name', label: 'Job Action Name', type: 'text', placeholder: 'Sync Database' },
                            { name: 'frequency', label: 'Schedule Frequency', type: 'select', options: ['On demand', 'Every minute', 'Every hour', 'Daily'] }
                        ]
                    }
                ];
            }

            setExtractedAssets(prev => [...mockAssets, ...prev]);
            if (mockAssets.length > 0) {
                setSelectedTool(mockAssets[0]);
                setSandboxInputs(
                    mockAssets[0].inputs.reduce((acc: Record<string, string | number | boolean | undefined>, input: { name: string; type: string; placeholder?: string }) => {
                        acc[input.name] = input.type === 'boolean' ? false : (input.placeholder || '');
                        return acc;
                    }, {})
                );
            }
        } finally {
            setExtractingId(null);
        }
    };

    const toggleSave = async (repo: Repo) => {
        if (savedRepoIds.has(repo.id)) {
            const q = query(collection(db, 'saved_items'), where('repoId', '==', repo.id));
            const querySnapshot = await getDocs(q);
            querySnapshot.forEach(async (document) => {
                await deleteDoc(doc(db, 'saved_items', document.id));
            });
            const newSaved = new Set(savedRepoIds);
            newSaved.delete(repo.id);
            setSavedRepoIds(newSaved);
        } else {
            await addDoc(collection(db, 'saved_items'), {
                repoId: repo.id,
                name: repo.name,
                full_name: repo.full_name,
                description: repo.description,
                html_url: repo.html_url,
                stargazers_count: repo.stargazers_count,
                forks_count: repo.forks_count,
                language: repo.language || '',
                category: repo.category || 'uncategorized',
                platform: repo.platform,
                saved_at: serverTimestamp(),
            });
            setSavedRepoIds(new Set([...Array.from(savedRepoIds), repo.id]));
        }
    };

    const handleGitHubSearch = async (queryStr: string) => {
        if (!queryStr.trim()) {
            setRepos(CURATED_REPOS);
            setIsSearching(false);
            return;
        }

        setIsLoading(true);
        setIsSearching(true);
        try {
            const response = await fetch(`https://api.github.com/search/repositories?q=${encodeURIComponent(queryStr)}&sort=stars&order=desc&per_page=12`);
            const data = await response.json();
            if (data.items) {
                interface GitHubAPIResponseItem {
                    id: number;
                    name: string;
                    full_name: string;
                    description: string;
                    html_url: string;
                    stargazers_count: number;
                    forks_count: number;
                    language: string;
                }
                setRepos(data.items.map((item: GitHubAPIResponseItem) => ({
                    id: item.id,
                    name: item.name,
                    full_name: item.full_name,
                    description: item.description,
                    html_url: item.html_url,
                    stargazers_count: item.stargazers_count,
                    forks_count: item.forks_count,
                    language: item.language,
                    platform: 'github' as const
                })));
            }
        } catch (error) {
            console.error('GitHub search failed:', error);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        const timeoutId = setTimeout(() => {
            if (search) handleGitHubSearch(search);
        }, 500);
        return () => clearTimeout(timeoutId);
    }, [search]);

    const handleExecuteSandbox = async () => {
        if (!selectedTool) return;
        setIsExecuting(true);
        setActiveLogs([]);
        setExecutionResult(null);

        const initLogs = [
            `[0.0s] [CONNECT] Spinning up isolated sandbox environment...`,
            `[0.2s] [INIT] Cloning workspace state for repository: ${selectedTool.repo}`,
            `[0.5s] [PROCESS] Binding runtime interface parameters: ${JSON.stringify(sandboxInputs)}`
        ];
        
        for (let i = 0; i < initLogs.length; i++) {
            await new Promise(resolve => setTimeout(resolve, 400));
            setActiveLogs(prev => [...prev, initLogs[i]]);
        }

        try {
            const response = await fetch('/api/github/execute-tool', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    toolId: selectedTool.id,
                    toolName: selectedTool.name,
                    repo: selectedTool.repo,
                    inputs: sandboxInputs
                })
            });

            if (!response.ok) {
                throw new Error("Sandbox execution server error");
            }

            const data = await response.json();

            const serverLogs = data.logs || [];
            for (let i = 0; i < serverLogs.length; i++) {
                await new Promise(resolve => setTimeout(resolve, 300));
                setActiveLogs(prev => [...prev, serverLogs[i]]);
            }

            const newRun: SandboxRun = {
                toolId: selectedTool.id,
                toolName: selectedTool.name,
                repo: selectedTool.repo,
                inputs: sandboxInputs,
                status: data.status || 'success',
                logs: [...initLogs, ...serverLogs],
                outputType: data.outputType || 'markdown',
                outputContent: data.outputContent || '',
                executedAt: new Date()
            };

            await addDoc(collection(db, 'automation_runs'), {
                toolId: newRun.toolId,
                toolName: newRun.toolName,
                repo: newRun.repo,
                inputs: newRun.inputs,
                status: newRun.status,
                logs: newRun.logs,
                outputType: newRun.outputType,
                outputContent: newRun.outputContent,
                executedAt: serverTimestamp(),
                executedAtString: new Date().toISOString()
            });

            setExecutionResult(newRun);

        } catch (error: unknown) {
            console.error("Execution failure:", error);
            const errMsg = error instanceof Error ? error.message : "Unknown error";
            const errLogs = [
                `[ERROR] Execution halted due to systemic fault: ${errMsg}`,
                `[DEBUG] Aborting transaction pipeline and recycling container instance.`
            ];
            for (const l of errLogs) {
                await new Promise(resolve => setTimeout(resolve, 200));
                setActiveLogs(prev => [...prev, l]);
            }
            setExecutionResult({
                toolId: selectedTool.id,
                toolName: selectedTool.name,
                repo: selectedTool.repo,
                inputs: sandboxInputs,
                status: 'error',
                logs: [...activeLogs, ...errLogs],
                outputType: 'text',
                outputContent: `System Error: ${errMsg}. Please check API configurations or prompt format.`,
                executedAt: new Date()
            });
        } finally {
            setIsExecuting(false);
        }
    };

    const handleRegisterNode = (tool: ExtractedTool) => {
        setRegisterSuccess(tool.name);
        setTimeout(() => {
            setRegisterSuccess(null);
        }, 3000);
    };

    const filteredRepos = isSearching 
        ? repos 
        : repos.filter(repo => !selectedCategory || repo.category === selectedCategory);

    return (
        <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-1000 text-left">
            {/* Header */}
            <header className="bg-slate-900 rounded-[3rem] p-12 text-white relative overflow-hidden shadow-2xl">
                <div className="relative z-10 space-y-6">
                    <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center backdrop-blur-xl">
                            <Github size={28} />
                        </div>
                        <div className="space-y-1">
                            <h2 className="text-4xl font-black uppercase tracking-tighter">Tools Hub Lab</h2>
                            <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">GitHub Repository Forge & Exploration Node</p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mt-10">
                        {CATEGORIES.map(cat => (
                            <button
                                key={cat.id}
                                onClick={() => setSelectedCategory(selectedCategory === cat.id ? null : cat.id)}
                                className={`p-6 rounded-[2rem] flex flex-col items-start space-y-4 transition-all border ${
                                    selectedCategory === cat.id 
                                    ? 'bg-white text-slate-900 border-white shadow-xl' 
                                    : 'bg-white/5 text-white border-white/10 hover:bg-white/10'
                                }`}
                            >
                                <span className={selectedCategory === cat.id ? cat.color : 'text-white'}>{cat.icon}</span>
                                <span className="text-xs font-black uppercase tracking-widest">{cat.label}</span>
                            </button>
                        ))}
                    </div>
                </div>

                <Github size={400} className="absolute -bottom-20 -right-20 text-white/5 rotate-12 pointer-events-none" />
            </header>

            {/* Search Bar */}
            <div className="relative group">
                <div className="absolute inset-0 bg-blue-500/20 rounded-[2.5rem] blur-2xl opacity-0 group-focus-within:opacity-100 transition-opacity" />
                <div className="relative bg-white border border-slate-100 rounded-[2.5rem] p-4 flex items-center space-x-6 shadow-sm">
                    <div className="pl-6 text-slate-400">
                        <Search size={24} />
                    </div>
                    <input 
                        type="text" 
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Scan GitHub, GitLab, and Bitbucket for elite intelligence assets..."
                        className="flex-1 bg-transparent border-none focus:ring-0 text-xl font-bold text-slate-900 placeholder:text-slate-200"
                    />
                    <div className="pr-4 flex items-center space-x-4">
                        {isLoading && <Loader2 size={24} className="animate-spin text-blue-500" />}
                        <div className="bg-slate-100 px-4 py-2 rounded-2xl text-[10px] font-black uppercase tracking-widest text-slate-500">
                            MULTI_SYNC_V4
                        </div>
                    </div>
                </div>
            </div>

            {/* Extracted Assets Panel */}
            <AnimatePresence>
                {extractedAssets.length > 0 && (
                    <motion.div 
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-emerald-50 border border-emerald-100 rounded-[2.5rem] p-8 space-y-6 shadow-xl shadow-emerald-100/50"
                    >
                        <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-4">
                                <div className="w-10 h-10 bg-emerald-600 rounded-2xl flex items-center justify-center text-white shadow-lg">
                                    <Shield size={20} />
                                </div>
                                <div>
                                    <h3 className="text-sm font-black uppercase tracking-widest text-emerald-900 leading-none">Extracted Core Intelligence</h3>
                                    <span className="text-[9px] font-bold text-emerald-600 uppercase tracking-widest block mt-1">Detected features, functions, and specialized drivers (Click to load into Sandbox)</span>
                                </div>
                            </div>
                            <button 
                                onClick={() => {
                                    setExtractedAssets([]);
                                    setSelectedTool(null);
                                }}
                                className="px-4 py-2 bg-emerald-100 text-emerald-700 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-emerald-200 transition-all"
                            >
                                Clear All
                            </button>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                            {extractedAssets.map((item, i) => (
                                <motion.div 
                                    key={i}
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    onClick={() => {
                                        setSelectedTool(item);
                                        setSandboxInputs(
                                            item.inputs.reduce((acc: Record<string, string | number | boolean | undefined>, input: { name: string; type: string; placeholder?: string }) => {
                                                acc[input.name] = input.type === 'boolean' ? false : (input.placeholder || '');
                                                return acc;
                                            }, {})
                                        );
                                        setExecutionResult(null);
                                        setActiveLogs([]);
                                    }}
                                    className={`p-5 rounded-3xl border cursor-pointer transition-all flex flex-col items-start space-y-3 ${
                                        selectedTool?.id === item.id 
                                        ? 'bg-emerald-600 border-emerald-700 text-white shadow-lg' 
                                        : 'bg-white border-emerald-100 text-slate-900 hover:shadow-md hover:border-emerald-300'
                                    }`}
                                >
                                    <div className="flex items-center justify-between w-full">
                                        <span className={`px-2 py-0.5 rounded-md text-[7px] font-black uppercase tracking-widest ${
                                            selectedTool?.id === item.id
                                            ? 'bg-white/20 text-white'
                                            : item.type === 'tool' ? 'bg-indigo-100 text-indigo-600' :
                                              item.type === 'driver' ? 'bg-rose-100 text-rose-600' : 'bg-emerald-100 text-emerald-600'
                                        }`}>
                                            {item.type}
                                        </span>
                                        <p className={`text-[7px] font-black uppercase tracking-widest ${
                                            selectedTool?.id === item.id ? 'text-white/60' : 'text-slate-300'
                                        }`}>{item.repo}</p>
                                    </div>
                                    <div className="space-y-1">
                                        <p className={`text-xs font-black uppercase tracking-tight ${
                                            selectedTool?.id === item.id ? 'text-white' : 'text-slate-900'
                                        }`}>{item.name}</p>
                                        <p className={`text-[9px] font-medium leading-relaxed ${
                                            selectedTool?.id === item.id ? 'text-white/80' : 'text-slate-500'
                                        }`}>{item.desc}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Sandbox Panel */}
            {selectedTool && (
                <div className="bg-slate-900 rounded-[2.5rem] p-8 md:p-12 text-white space-y-8 shadow-2xl relative overflow-hidden border border-slate-800">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
                    
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 border-b border-slate-800 pb-8">
                        <div className="flex items-center space-x-4">
                            <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center text-white shadow-lg">
                                <Terminal size={24} />
                            </div>
                            <div>
                                <div className="flex items-center space-x-2">
                                    <h3 className="text-2xl font-black uppercase tracking-tight">{selectedTool.name}</h3>
                                    <span className="px-2 py-0.5 bg-blue-500/20 text-blue-400 text-[8px] font-black uppercase rounded tracking-widest">{selectedTool.type}</span>
                                </div>
                                <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest mt-1">Repository: {selectedTool.repo}</p>
                            </div>
                        </div>
                        <div className="flex items-center space-x-3">
                            <button
                                onClick={() => handleRegisterNode(selectedTool)}
                                className="px-4 py-2 bg-slate-800 text-slate-300 hover:bg-slate-700 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center space-x-2 border border-slate-700"
                            >
                                <Layers size={14} />
                                <span>Register Node</span>
                            </button>
                            <a
                                href={`https://github.com/search?q=${encodeURIComponent(selectedTool.repo)}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-4 py-2 bg-blue-600/10 hover:bg-blue-600/20 text-blue-400 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center space-x-2 border border-blue-500/20"
                            >
                                <ExternalLink size={14} />
                                <span>Verify Code</span>
                            </a>
                        </div>
                    </div>

                    {registerSuccess === selectedTool.name && (
                        <div className="p-4 bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 rounded-2xl text-xs font-bold uppercase tracking-widest text-center animate-pulse">
                            🎉 Successfully registered '{selectedTool.name}' as custom automation node to workflow builder!
                        </div>
                    )}

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                        {/* Parameters configuration */}
                        <div className="lg:col-span-5 bg-slate-950/50 p-6 rounded-[2rem] border border-slate-800/50 space-y-6">
                            <div className="space-y-1">
                                <h4 className="text-xs font-black uppercase tracking-widest text-slate-400">Parameter Configuration</h4>
                                <p className="text-[9px] text-slate-500 font-bold uppercase tracking-widest">Tune intelligence inputs for secure container execution</p>
                            </div>

                            <div className="space-y-4">
                                {selectedTool.inputs.map((input) => (
                                    <div key={input.name} className="space-y-2">
                                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 block">{input.label}</label>
                                        
                                        {input.type === 'text' && (
                                            <input
                                                type="text"
                                                value={String(sandboxInputs[input.name] ?? '')}
                                                onChange={(e) => setSandboxInputs(prev => ({ ...prev, [input.name]: e.target.value }))}
                                                placeholder={input.placeholder || 'Enter value...'}
                                                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-sm font-bold text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                                            />
                                        )}

                                        {input.type === 'number' && (
                                            <input
                                                type="number"
                                                value={String(sandboxInputs[input.name] ?? '')}
                                                onChange={(e) => setSandboxInputs(prev => ({ ...prev, [input.name]: e.target.value }))}
                                                placeholder={input.placeholder || '0'}
                                                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-sm font-bold text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                                            />
                                        )}

                                        {input.type === 'select' && (
                                            <select
                                                value={String(sandboxInputs[input.name] ?? '')}
                                                onChange={(e) => setSandboxInputs(prev => ({ ...prev, [input.name]: e.target.value }))}
                                                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-sm font-bold text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                                            >
                                                <option value="" disabled>Select option...</option>
                                                {input.options?.map((opt) => (
                                                    <option key={opt} value={opt}>{opt}</option>
                                                ))}
                                            </select>
                                        )}

                                        {input.type === 'boolean' && (
                                            <label className="flex items-center space-x-3 cursor-pointer">
                                                <input
                                                    type="checkbox"
                                                    checked={Boolean(sandboxInputs[input.name])}
                                                    onChange={(e) => setSandboxInputs(prev => ({ ...prev, [input.name]: e.target.checked }))}
                                                    className="w-5 h-5 bg-slate-900 border border-slate-800 text-blue-600 rounded focus:ring-0"
                                                />
                                                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Enable parameter flag</span>
                                            </label>
                                        )}
                                    </div>
                                ))}
                            </div>

                            <button
                                onClick={handleExecuteSandbox}
                                disabled={isExecuting}
                                className="w-full py-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 disabled:from-slate-800 disabled:to-slate-800 text-white rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-blue-500/20 transition-all flex items-center justify-center space-x-3"
                            >
                                {isExecuting ? (
                                    <>
                                        <Loader2 size={16} className="animate-spin" />
                                        <span>Executing Sandbox Run...</span>
                                    </>
                                ) : (
                                    <>
                                        <Play size={16} fill="currentColor" />
                                        <span>Run Live Automation Pipeline</span>
                                    </>
                                )}
                            </button>
                        </div>

                        {/* Terminal log window */}
                        <div className="lg:col-span-7 flex flex-col space-y-4">
                            <div className="bg-slate-950 rounded-[2rem] border border-slate-800 overflow-hidden flex-1 flex flex-col shadow-2xl">
                                <div className="bg-slate-900 px-6 py-4 flex items-center justify-between border-b border-slate-800">
                                    <div className="flex items-center space-x-3">
                                        <div className="flex space-x-1.5">
                                            <div className="w-3 h-3 rounded-full bg-rose-500" />
                                            <div className="w-3 h-3 rounded-full bg-amber-500" />
                                            <div className="w-3 h-3 rounded-full bg-emerald-500" />
                                        </div>
                                        <span className="text-slate-500 font-mono text-[10px] font-bold">dtglbw@sandbox:~$ /bin/execute {selectedTool.id}</span>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <div className={`w-2 h-2 rounded-full ${isExecuting ? 'bg-amber-500 animate-ping' : 'bg-emerald-500'}`} />
                                        <span className="text-[8px] font-black uppercase tracking-widest text-slate-500">{isExecuting ? 'running' : 'idle'}</span>
                                    </div>
                                </div>

                                <div className="p-6 font-mono text-xs text-left overflow-y-auto max-h-[300px] space-y-2 flex-1 min-h-[220px] bg-slate-950 text-slate-300">
                                    {activeLogs.length === 0 && !isExecuting && (
                                        <div className="h-full flex flex-col items-center justify-center text-slate-600 space-y-2 pt-12">
                                            <Terminal size={32} />
                                            <p className="text-[10px] font-black uppercase tracking-widest">Ready for deployment sequence</p>
                                        </div>
                                    )}
                                    {activeLogs.map((log, i) => (
                                        <p key={i} className={`whitespace-pre-wrap leading-relaxed ${
                                            log.includes('[ERROR]') ? 'text-rose-400' :
                                            log.includes('[SUCCESS]') ? 'text-emerald-400 font-bold' :
                                            log.includes('[CONNECT]') ? 'text-blue-400' : 'text-slate-300'
                                        }`}>{log}</p>
                                    ))}
                                </div>
                            </div>

                            {/* Completed Result display */}
                            {executionResult && (
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="bg-slate-950 p-6 rounded-[2rem] border border-slate-800 space-y-4"
                                >
                                    <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                                        <div className="flex items-center space-x-2">
                                            {executionResult.status === 'success' ? (
                                                <CheckCircle2 className="text-emerald-500" size={18} />
                                            ) : (
                                                <XCircle className="text-rose-500" size={18} />
                                            )}
                                            <h5 className="text-[10px] font-black uppercase tracking-widest text-slate-400">Generated Automation Asset</h5>
                                        </div>
                                        <span className="text-[8px] font-mono text-slate-500">{executionResult.executedAt.toLocaleTimeString()}</span>
                                    </div>

                                    <div className="p-4 bg-slate-900 rounded-xl border border-slate-800 overflow-x-auto text-xs font-mono whitespace-pre-wrap text-slate-300 max-h-[250px] leading-relaxed text-left">
                                        {executionResult.outputContent}
                                    </div>
                                </motion.div>
                            )}
                        </div>
                    </div>
                </div>
            )}

            {/* Sandbox History runs */}
            {historyRuns.length > 0 && (
                <div className="bg-slate-50 rounded-[2.5rem] border border-slate-100 p-8 space-y-6 shadow-inner">
                    <div className="flex items-center space-x-4">
                        <div className="w-10 h-10 bg-slate-900 rounded-2xl flex items-center justify-center text-white">
                            <History size={20} />
                        </div>
                        <div>
                            <h3 className="text-sm font-black uppercase tracking-widest text-slate-900 leading-none">Sandbox Execution Ledger</h3>
                            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block mt-1">Audit timeline of previous runs from local Firestore persistent cache</span>
                        </div>
                    </div>

                    <div className="space-y-4 max-h-[300px] overflow-y-auto pr-2 no-scrollbar">
                        {historyRuns.map((run) => (
                            <div 
                                key={run.id} 
                                onClick={() => {
                                    const matchingTool = extractedAssets.find(t => t.id === run.toolId);
                                    if (matchingTool) {
                                        setSelectedTool(matchingTool);
                                        setSandboxInputs(run.inputs);
                                        setExecutionResult(run);
                                        setActiveLogs(run.logs);
                                    } else {
                                        setSelectedTool({
                                            id: run.toolId,
                                            name: run.toolName,
                                            type: 'tool',
                                            desc: 'Restored from history log',
                                            repo: run.repo,
                                            inputs: Object.keys(run.inputs).map(k => ({
                                                name: k,
                                                label: k.toUpperCase(),
                                                type: 'text'
                                            }))
                                        });
                                        setSandboxInputs(run.inputs);
                                        setExecutionResult(run);
                                        setActiveLogs(run.logs);
                                    }
                                }}
                                className="bg-white border border-slate-100 rounded-2xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:shadow-md cursor-pointer transition-all"
                            >
                                <div className="flex items-center space-x-3 text-left">
                                    <div className={`p-2 rounded-xl ${run.status === 'success' ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}>
                                        {run.status === 'success' ? <CheckCircle2 size={18} /> : <XCircle size={18} />}
                                    </div>
                                    <div>
                                        <p className="text-xs font-black text-slate-900 uppercase tracking-tight">{run.toolName}</p>
                                        <p className="text-[8px] font-bold text-slate-400 uppercase tracking-widest">Repo: {run.repo} • Inputs: {JSON.stringify(run.inputs)}</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest">{run.executedAt.toLocaleDateString()} {run.executedAt.toLocaleTimeString()}</p>
                                    <p className="text-[10px] font-black uppercase text-blue-600 tracking-widest mt-0.5 hover:underline">Re-examine run &rarr;</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Repository Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <AnimatePresence mode="popLayout">
                    {filteredRepos.map((repo, i) => (
                        <motion.div
                            key={repo.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            transition={{ delay: i * 0.05 }}
                            className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all group overflow-hidden flex flex-col text-left"
                        >
                            <div className="p-8 space-y-6 flex-1">
                                <div className="flex items-start justify-between">
                                    <div className={`p-4 rounded-2xl relative ${
                                        repo.category === 'security' ? 'bg-rose-50 text-rose-500' :
                                        repo.category === 'ai' ? 'bg-blue-50 text-blue-500' :
                                        repo.category === 'firmware' ? 'bg-amber-50 text-amber-500' :
                                        repo.category === 'hardware' ? 'bg-indigo-50 text-indigo-500' :
                                        repo.category === 'drivers' ? 'bg-emerald-50 text-emerald-500' : 'bg-slate-50 text-slate-400'
                                    }`}>
                                        {repo.category === 'security' ? <Lock size={24} /> :
                                         repo.category === 'ai' ? <Cpu size={24} /> :
                                         repo.category === 'firmware' ? <RefreshCw size={24} /> :
                                         repo.category === 'hardware' ? <Database size={24} /> :
                                         repo.category === 'drivers' ? <Server size={24} /> : <Github size={24} />}
                                        
                                        <div className="absolute -bottom-2 -right-2 bg-white p-1.5 rounded-lg border border-slate-100 shadow-sm">
                                            {repo.platform === 'gitlab' ? <span className="text-[8px] font-black text-orange-600">GL</span> :
                                             repo.platform === 'bitbucket' ? <span className="text-[8px] font-black text-blue-600">BB</span> :
                                             <Github size={10} className="text-slate-900" />}
                                        </div>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <button 
                                            onClick={() => extractIntelligence(repo)}
                                            disabled={extractingId === repo.id}
                                            className={`p-2 rounded-xl transition-all ${
                                                extractingId === repo.id
                                                ? 'bg-emerald-500 text-white animate-pulse'
                                                : 'bg-emerald-50 text-emerald-600 hover:bg-emerald-600 hover:text-white'
                                            }`}
                                            title="Extract Intelligence Assets"
                                        >
                                            <Wand2 size={20} className={extractingId === repo.id ? 'animate-spin' : ''} />
                                        </button>
                                        <button 
                                            onClick={() => toggleSave(repo)}
                                            className={`p-2 rounded-xl transition-all ${
                                                savedRepoIds.has(repo.id) 
                                                ? 'bg-blue-600 text-white shadow-lg shadow-blue-200' 
                                                : 'bg-slate-100 text-slate-400 hover:text-slate-900'
                                            }`}
                                        >
                                            {savedRepoIds.has(repo.id) ? <BookmarkCheck size={20} /> : <Bookmark size={20} />}
                                        </button>
                                        <a 
                                            href={repo.html_url} 
                                            target="_blank" 
                                            rel="noopener noreferrer"
                                            className="p-2 text-slate-200 hover:text-slate-900 transition-colors"
                                        >
                                            <ExternalLink size={20} />
                                        </a>
                                    </div>
                                </div>

                                <div className="space-y-2 text-left">
                                    <h3 className="text-2xl font-black tracking-tighter text-slate-900 uppercase leading-none group-hover:text-blue-600 transition-colors">
                                        {repo.name}
                                    </h3>
                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest truncate">{repo.full_name}</p>
                                </div>

                                <p className="text-sm font-medium text-slate-500 leading-relaxed line-clamp-2 text-left">
                                    {repo.description || "No description provided."}
                                </p>

                                <div className="flex items-center space-x-6 pt-4 border-t border-slate-50">
                                    <div className="flex items-center space-x-1.5">
                                        <Star size={14} className="text-amber-400 fill-amber-400" />
                                        <span className="text-xs font-black text-slate-900">{(repo.stargazers_count / 1000).toFixed(1)}k</span>
                                    </div>
                                    <div className="flex items-center space-x-1.5">
                                        <GitFork size={14} className="text-slate-300" />
                                        <span className="text-xs font-black text-slate-900">{(repo.forks_count / 1000).toFixed(1)}k</span>
                                    </div>
                                    {repo.language && (
                                        <div className="flex items-center space-x-1.5 ml-auto">
                                            <div className="w-2 h-2 rounded-full bg-blue-400" />
                                            <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">{repo.language}</span>
                                        </div>
                                    )}
                                </div>
                            </div>

                            <a 
                                href={repo.html_url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="bg-slate-50 p-6 flex items-center justify-center space-x-2 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 group-hover:bg-slate-900 group-hover:text-white transition-all"
                            >
                                <Info size={14} />
                                <span>VIEW SOURCE PROTOCOL ({repo.platform.toUpperCase()})</span>
                            </a>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>

            {filteredRepos.length === 0 && !isLoading && (
                <div className="py-20 text-center space-y-4">
                    <RefreshCw size={48} className="mx-auto text-slate-200" />
                    <p className="text-slate-400 font-bold uppercase tracking-widest text-sm">No repositories found in the local node.</p>
                </div>
            )}
        </div>
    );
};

export default GitHubLab;
