import { Layers, Smartphone, Wifi, Cpu, Video, Bot, Sparkles, Flag, Fish, Workflow, Zap, Fingerprint, Users, User, Link2, Globe, Wrench, History, Youtube, Layout, ShieldAlert, Shield, Terminal, Atom, Code2, TrendingUp, Briefcase, Scissors, Table, Brain, Microchip, Cloud, Rocket, GraduationCap, Network, FileText } from 'lucide-react';

export const allSegments = [
    {
        title: 'Core Intelligence & Agents',
        id: 'intelligence',
        description: 'Foundational LLMs, Large Reasoners & Autonomous Agent Consoles',
        items: [
            { id: 'master_console', label: 'Master Console', icon: Layers, color: 'bg-indigo-600', desc: 'Centralized Control' },
            { id: 'httpsms_gateway_lab', label: 'SMS Gateway', icon: Smartphone, color: 'bg-emerald-600', desc: 'httpSMS API' },
            { id: 'wifi_sensing_lab', label: 'WiFi Sensing', icon: Wifi, color: 'bg-sky-600', desc: 'Signal Tracking' },
            { id: 'glm5_engine', label: 'GLM-5 Engine', icon: Cpu, color: 'bg-purple-600', desc: 'Neural Fabric' },
            { id: 'hardware_specs', label: 'Hardware Specs', icon: Cpu, color: 'bg-slate-600', desc: 'IT Infrastructure' },
            { id: 'youtube_automation_lab', label: 'YT Auto Lab', icon: Video, color: 'bg-red-600', desc: '4-Step AI Strategy' },
            { id: 'google_agentic_ai', label: 'Vertex AI Agent', icon: Bot, color: 'bg-blue-600', desc: 'Enterprise Agents' },
            { id: 'ai_resource_hub', label: 'AI Resource Hub', icon: Cpu, color: 'bg-indigo-600', desc: 'AI Models & Workstation' },
            { id: 'chatgpt_lab', label: 'ChatGPT Lab', icon: Bot, color: 'bg-emerald-600', desc: 'Reasoning Core' },
            { id: 'claude_hub', label: 'Claude 43', icon: Sparkles, color: 'bg-orange-600', desc: 'Frontier AI models' },
            { id: 'india_ai_lab', label: 'Bharat AI Lab', icon: Flag, color: 'bg-orange-500', desc: 'National AI Core' },
            { id: 'sakana_ai', label: 'Sakana AI', icon: Fish, color: 'bg-teal-600', desc: 'Nature Inspired AI' },
            { id: 'deepseek_hub', label: 'DeepSeek Hub', icon: Sparkles, color: 'bg-cyan-600', desc: 'Deep Reasoning' },
            { id: 'gemini_hub', label: 'Gemini Hub', icon: Sparkles, color: 'bg-indigo-600', desc: 'Multimodal Hub' },
            { id: 'agentic_dashboard', label: 'Agentic Ops', icon: Workflow, color: 'bg-pink-600', desc: 'Orchestration Core' },
            { id: 'vertex_agent_console', label: 'Vertex Console', icon: Bot, color: 'bg-amber-600', desc: 'Agent Console' },
            { id: 'poe_hub', label: 'Poe Hub', icon: Cpu, color: 'bg-purple-600', desc: 'Multi-bot aggregator' },
            { id: 'kimi', label: 'Kimi Console', icon: Cpu, color: 'bg-blue-500', desc: 'Context Scaling Core' },
            { id: 'glm', label: 'GLM Console', icon: Brain, color: 'bg-violet-600', desc: 'Bilingual LLM' },
            { id: 'neural', label: 'Neural Studio', icon: Brain, color: 'bg-purple-700', desc: 'Synaptic Processing' },
        ]
    },
    {
        title: 'Global AI Force & Productivity',
        id: 'productivity',
        description: 'Core Utility Engines, Lead Generation & Workflow Optimizations',
        items: [
            { id: 'token_reducer', label: 'Token Reducer', icon: Zap, color: 'bg-amber-500', desc: 'Context Optimizer' },
            { id: 'uid_generator', label: 'UID Generator', icon: Fingerprint, color: 'bg-indigo-500', desc: 'Secure ID Generator' },
            { id: 'parker_leadgen', label: 'LeadGen Lab', icon: Users, color: 'bg-blue-600', desc: 'Outreach Core' },
            { id: 'anupam_techie', label: 'Anupam Techie', icon: User, color: 'bg-orange-600', desc: 'Strategy Console' },
            { id: 'torlink', label: 'TorLink Hub', icon: Link2, color: 'bg-indigo-600', desc: 'Secure Networking' },
            { id: 'force_hub', label: 'AI Force Hub', icon: Zap, color: 'bg-amber-500', desc: 'Central Command' },
            { id: 'global_ai', label: 'AI Explorer', icon: Globe, color: 'bg-indigo-600', desc: 'Global Mesh' },
            { id: 'global_tool_hub', label: 'Global Tool Hub', icon: Wrench, color: 'bg-slate-700', desc: 'Tools Directory' },
            { id: 'productivity_lab', label: 'Productivity Lab', icon: Cpu, color: 'bg-violet-600', desc: 'Workflow Tools' },
            { id: 'marketing_lab', label: 'Marketing Lab', icon: Users, color: 'bg-pink-600', desc: 'Ad Optimization' },
            { id: 'code_tools_hub', label: 'Code Tools Hub', icon: Code2, color: 'bg-indigo-700', desc: 'Developer Utils' },
            { id: 'claude_ship', label: 'Claude Ship', icon: Rocket, color: 'bg-indigo-600', desc: 'Gated code releases' },
            { id: 'ai_engineering_roadmap', label: 'AI Roadmap', icon: GraduationCap, color: 'bg-violet-600', desc: '18-step learning path' },
            { id: 'fps_statement_generator', label: 'FPS Statement', icon: FileText, color: 'bg-teal-600', desc: 'Transactions & totals' },
            { id: 'system_design_roadmap', label: 'System Design', icon: Network, color: 'bg-sky-600', desc: '21-step system design path' },
            { id: 'assistive_ai_lab', label: 'Assistive AI Lab', icon: Users, color: 'bg-emerald-600', desc: 'Human-AI Pair' },
            { id: 'last30days', label: 'Last 30 Days', icon: History, color: 'bg-indigo-600', desc: 'Grounded Research' },
            { id: 'vidrush', label: 'Vidrush AI', icon: Video, color: 'bg-violet-600', desc: 'Video Gen' },
            { id: 'lamaxai', label: 'LamaxAI Lab', icon: Youtube, color: 'bg-red-600', desc: 'Channel Hub' },
            { id: 'aimastery', label: 'AImastery Lab', icon: Youtube, color: 'bg-red-600', desc: 'AI Channel Hub' },
        ]
    },
    {
        title: 'Engineering & Code Labs',
        id: 'engineering',
        description: 'Silicon Architectures, Firmware, Networks & Low-level Systems',
        items: [
            { id: 'architecture_lab', label: 'Architecture Lab', icon: Layout, color: 'bg-indigo-600', desc: 'System Blueprints' },
            { id: 'shadow_broker_vault', label: 'Shadow Vault', icon: ShieldAlert, color: 'bg-rose-600', desc: 'Encrypted Records' },
            { id: 'idroid_guide', label: 'iDroid Guide', icon: Smartphone, color: 'bg-slate-700', desc: 'Unofficial compatibility check' },
            { id: 'antigravity_lab', label: 'Antigravity Agent', icon: Bot, color: 'bg-violet-600', desc: 'Google Antigravity SDK' },
            { id: 'hermes_lab', label: 'Hermes Agent', icon: Terminal, color: 'bg-slate-800', desc: 'Nous Research setup' },
            { id: 'hardware_firmware_lab', label: 'Hardware Lab', icon: Microchip, color: 'bg-amber-500', desc: 'Firmware & I/O' },
            { id: 'cyber_security_lab', label: 'Security Lab', icon: Shield, color: 'bg-red-600', desc: 'Ethical Hacking' },
            { id: 'electronics_lab', label: 'Electronics Lab', icon: Cpu, color: 'bg-amber-600', desc: 'Circuit Design' },
            { id: 'computer_science_lab', label: 'CS Lab', icon: Code2, color: 'bg-indigo-600', desc: 'Algorithms Hub' },
            { id: 'terminal_console', label: 'Terminal Console', icon: Terminal, color: 'bg-slate-950', desc: 'Direct Shell' },
            { id: 'quantum', label: 'Quantum Lab', icon: Atom, color: 'bg-blue-600', desc: 'Sub-atomic Compute' },
            { id: 'syntax', label: 'Syntax IDE', icon: Code2, color: 'bg-teal-700', desc: 'In-browser Coding' },
            { id: 'lab', label: 'GitHub Lab', icon: Code2, color: 'bg-slate-900', desc: 'Git Integration' },
            { id: 'architect', label: 'Prompt Architect', icon: Layout, color: 'bg-purple-600', desc: 'Advanced Prompts' },
            { id: 'ops', label: 'Realtime Ops', icon: Workflow, color: 'bg-emerald-600', desc: 'Systems Monitor' },
            { id: 'broadcom_ai', label: 'Broadcom AI Lab', icon: Cpu, color: 'bg-red-600', desc: 'Silicon Compute' },
            { id: 'bharat_cloud_ai_grid', label: 'BharatCloud AI Grid', icon: Cloud, color: 'bg-blue-600', desc: 'National Neural Grid' },
            { id: 'networking_hub', label: 'Networking Hub', icon: Globe, color: 'bg-indigo-600', desc: 'IP & Router Ops' },
            { id: 'analytics_console', label: 'Analytics Console', icon: TrendingUp, color: 'bg-teal-600', desc: 'Data Analytics' },
        ]
    },
    {
        title: 'Fintech & Enterprise',
        id: 'enterprise',
        description: 'Financial Engineering, Portfolio Trackers & High-Performance Business Platforms',
        items: [
            { id: 'truefintrade', label: 'TrueFinTrade', icon: TrendingUp, color: 'bg-emerald-600', desc: 'Algorithmic Trading' },
            { id: 'job_automation_lab', label: 'JobFlow AI', icon: Briefcase, color: 'bg-blue-600', desc: 'Automation Pipelines' },
            { id: 'solset_crm', label: 'Solset CRM', icon: Users, color: 'bg-blue-600', desc: 'Client Management' },
            { id: 'niyitech', label: 'Niyitech Lab', icon: Brain, color: 'bg-indigo-600', desc: 'AI Concepts & Trends' },
            { id: 'visionary_cuts', label: 'Visionary Cuts', icon: Scissors, color: 'bg-slate-900', desc: 'Grooming & Style' },
            { id: 'claude_agentic_os', label: 'Claude Agentic OS', icon: Bot, color: 'bg-emerald-600', desc: 'Agentic Shell' },
            { id: 'softr', label: 'Softr Studio', icon: Table, color: 'bg-indigo-600', desc: 'App Builder' },
            { id: 'ai_automation_lab', label: 'AI Automation Lab', icon: Workflow, color: 'bg-indigo-600', desc: 'Workflow Automation' },
            { id: 'zoho_lab', label: 'Zoho Hub', icon: Briefcase, color: 'bg-red-600', desc: 'Business CRM suite' },
            { id: 'n8n_lab', label: 'n8n Automation', icon: Workflow, color: 'bg-orange-600', desc: 'Node Graph Workflows' },
        ]
    }
];

// Consolidation: these labs duplicate or stub another lab. They are hidden from the
// sidebar only. Their views and routes stay in App.tsx, so direct links keep working.
export const SIDEBAR_HIDDEN_IDS = new Set<string>([
    'vertex_agent_console', // folded into Vertex AI Agent (google_agentic_ai)
    'lamaxai',              // folded into AImastery Lab
    'bharat_cloud_ai_grid', // folded into Bharat AI Lab (india_ai_lab)
    'hardware_specs',       // folded into Hardware Lab (hardware_firmware_lab)
    'glm5_engine',          // 9-line stub, folded into GLM Console (glm)
]);

// What the sidebar renders. Same shape as before, minus the hidden entries.
export const segments = allSegments.map(segment => ({
    ...segment,
    items: segment.items.filter(item => !SIDEBAR_HIDDEN_IDS.has(item.id)),
}));
