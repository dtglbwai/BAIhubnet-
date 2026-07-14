import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
    Zap, Search, Globe, 
    Play, Workflow, Send, 
    History, Trash2, 
    CheckCircle2, Loader2, Network,
    Terminal, ArrowRight, Save,
    Shield, Sparkles, Youtube, 
    Mail, Briefcase, Rocket, User,
    LogIn, LogOut, Settings,
    Layers, Cpu as CpuIcon, Database,
    Smartphone, Plus,
    ExternalLink, Code,
    ShieldAlert, SearchCode, Lock,
    Binary, Cpu, FileCode, Brackets,
    ShieldCheck, Eye, Activity,
    Monitor, Mic, Bot, Share2, Boxes,
    Film, Move, Waves, Dna,
    Paperclip, File, Image as ImageIcon, FileText, X,
    RefreshCw, FileJson, Code2,
    Target, LayoutList, Layers3, Fingerprint
} from 'lucide-react';
import { BrowserPreview } from '../components/BrowserPreview';
import { auth, googleProvider } from '../lib/firebase';
import { signInWithPopup, signOut, onAuthStateChanged, User as FirebaseUser } from 'firebase/auth';
import { 
    saveAutomationSession, 
    getAutomationHistory, 
    AutomationSession,
    getAgentStrategies,
    AgentStrategy
} from '../lib/automation-service';

interface WorkflowNode {
    id: string;
    label: string;
    status: 'idle' | 'processing' | 'completed' | 'error';
    icon: React.ReactNode;
}

const DEFAULT_STRATEGIES: AgentStrategy[] = [
    {
        id: 'yt-architect',
        name: 'YouTube Content Engine',
        description: 'Multi-stage script generator with hook analysis and SEO optimization.',
        promptTemplate: 'Act as a viral YouTube strategist. Step 1: Research {topic} trends. Step 2: Create a high-retention script with pattern interrupts. Step 3: Generate 5 high-CTR titles and thumbnail descriptions.',
        icon: 'Youtube',
        category: 'Content'
    },
    {
        id: 'cold-sniper',
        name: 'AI Lead Sniper',
        description: 'Researches prospects on LinkedIn and crafts personalized outreach.',
        promptTemplate: 'Research lead info for: {topic}. Analyze their recent posts and company news. Write a 3-sentence personalized email solving a specific pain point with a low-friction CTA.',
        icon: 'Mail',
        category: 'Sales'
    },
    {
        id: 'niche-researcher',
        name: 'Deep Market Agent',
        description: 'Comprehensive market analysis identifying gaps and blue oceans.',
        promptTemplate: 'Deep dive into the {topic} market. Identify top 3 competitors, their weaknesses, and 3 untapped market gaps for a new product launch.',
        icon: 'Search',
        category: 'Strategy'
    },
    {
        id: 'task-multiplier',
        name: 'n8n Logic Architect',
        description: 'Turns natural language ideas into structured automation blueprints.',
        promptTemplate: 'Map out an automation for: {topic}. Define the Trigger (e.g., Typeform), Logic Gates (If/Else), and Actions (Slack/Google Sheets). Format as a step-by-step technical plan.',
        icon: 'Zap',
        category: 'Automation'
    },
    {
        id: 'repo-scout',
        name: 'GitHub Repo Intelligence',
        description: 'Extract and categorize public repositories for specific niches (e.g., Legal AI).',
        promptTemplate: 'Search GitHub for public repositories related to "{topic}". Extract: Repo Name, Description, Star Count, and Primary Language. Categorize them into "Production Ready", "Research", and "Tooling".',
        icon: 'Code',
        category: 'OSINT'
    },
    {
        id: 'brand-agent',
        name: 'Brand Persona Agent',
        description: 'Define a complete brand identity and voice for a new niche.',
        promptTemplate: 'Create a brand persona for a company in {topic}. Define: Target Audience, Brand Voice (e.g., Bold & Technical), and 5 Core Pillars of content.',
        icon: 'Briefcase',
        category: 'Branding'
    },
    {
        id: 'niyi-standard',
        name: 'The AI Standard',
        description: 'NiyiTech’s proprietary strategy for 1% neural outputs.',
        promptTemplate: 'Apply the Standard Strategy to {topic}. Step 1: Context Injection. Step 2: Role Assignment. Step 3: Few-Shot Examples. Step 4: Output Constraint.',
        icon: 'Sparkles',
        category: 'NiyiTech'
    },
    {
        id: 'event-scout',
        name: 'Aiera Event Scout',
        description: 'Monitor financial events, earnings calls, and sentiment shifts.',
        promptTemplate: 'Monitor {topic} for recent earnings calls and press releases. Summarize key takeaways, bull/bear cases, and market sentiment shifts.',
        icon: 'Search',
        category: 'Intelligence'
    },
    {
        id: 'sentiment-alpha',
        name: 'Alpha Sentiment',
        description: 'Extract alpha by analyzing news and social sentiment trends.',
        promptTemplate: 'Analyze social and news sentiment for {topic}. Calculate a "Conviction Score" and identify 3 potential catalysts for price movement.',
        icon: 'Globe',
        category: 'Intelligence'
    },
    {
        id: 'viral-multiplier',
        name: 'Content Multiplier',
        description: 'Turn one insight into a multi-platform content ecosystem.',
        promptTemplate: 'Topic: {topic}. Generate: 1 Viral Hook, 3 Thread Ideas, and 1 Deep-Dive Newsletter Outline.',
        icon: 'Rocket',
        category: 'NiyiTech'
    },
    {
        id: 'chain-of-density',
        name: 'Chain of Density',
        description: 'Iterative summarization trick for maximum info density.',
        promptTemplate: 'Summarize {topic} in 5 steps. Each step must be more dense, replacing weak words with high-value entities while maintaining length.',
        icon: 'Layers',
        category: 'Standard'
    },
    {
        id: 'few-shot-architect',
        name: 'Few-Shot Blueprint',
        description: 'Prime the AI with high-quality examples for perfect outputs.',
        promptTemplate: 'Task: Create a {topic} blueprint. Example 1: [Input] -> [Output]. Example 2: [Input] -> [Output]. Now do it for: {topic}.',
        icon: 'Zap',
        category: 'Standard'
    },
    {
        id: 'faceless-vision',
        name: 'Faceless Vision',
        description: 'Ankit’s blueprint for high-retention faceless YouTube channels.',
        promptTemplate: 'Create a Faceless YouTube Strategy for {topic}. Generate: 1. A High-Retention Script (First 30s Hook), 2. Visual Scene-by-Scene Description, 3. Voiceover Tone Guide.',
        icon: 'Youtube',
        category: 'Ankit AI'
    },
    {
        id: 'shorts-viral',
        name: 'Shorts Viral Lab',
        description: 'Convert any idea into a high-impact 60-second viral short.',
        promptTemplate: 'Idea: {topic}. Output: 3 Viral Hooks, A fast-paced 50-word script, and a recommended background music vibe (e.g., Aggressive Phonk, Calm Lo-Fi).',
        icon: 'Zap',
        category: 'Ankit AI'
    },
    {
        id: 'sales-prospector',
        name: 'AI Sales Prospector',
        description: 'Outskill’s elite lead generation and outreach engine.',
        promptTemplate: 'Act as a high-ticket sales prospector. Topic: {topic}. 1. Identify 5 target accounts. 2. Find their technical debt or growth bottlenecks. 3. Write a "hook-first" personalized outreach script.',
        icon: 'Mail',
        category: 'Outskill'
    },
    {
        id: 'autonomous-ops',
        name: 'Autonomous Ops Blueprint',
        description: 'Automate repetitive business operations with multi-agent systems.',
        promptTemplate: 'Design an autonomous operations workflow for {topic}. Step 1: Data Ingestion. Step 2: Intelligent Analysis & Routing. Step 3: Execution via API/Email. Step 4: Human-in-the-loop feedback.',
        icon: 'Workflow',
        category: 'Outskill'
    },
    {
        id: 'repurposing-engine',
        name: 'Outskill Content Engine',
        description: 'Repurpose long-form content into a multi-channel social ecosystem.',
        promptTemplate: 'Long-form Input: {topic}. Output: 3 Viral Twitter Hooks, 1 Authority LinkedIn Post, and 1 Educational Short-form Video Script.',
        icon: 'Rocket',
        category: 'Outskill'
    },
    {
        id: 'ai-object-vision',
        name: 'AI Object Vision',
        description: 'Computer vision-based element recognition inspired by QTP Object Repositories.',
        promptTemplate: 'Analyze the UI of {topic}. Generate a robust Object Map using visual descriptors (color, shape, text) instead of DOM selectors. Provide 5 self-healing locators.',
        icon: 'Eye',
        category: 'Testing'
    },
    {
        id: 'self-healing-qa',
        name: 'Self-Healing QA',
        description: 'Autonomous test script repair engine for dynamic UIs.',
        promptTemplate: 'Input: Broken test script for {topic}. Task: Identify the UI change, suggest a corrected locator strategy, and update the test logic to maintain 99.9% uptime.',
        icon: 'ShieldCheck',
        category: 'Testing'
    },
    {
        id: 'predictive-load',
        name: 'Predictive Load Engine',
        description: 'AI-driven performance modeling inspired by LoadRunner/WinRunner.',
        promptTemplate: 'System: {topic}. Task: Model a 10,000 user peak load. Identify 3 potential memory leaks, predict database deadlock points, and suggest horizontal scaling thresholds.',
        icon: 'Activity',
        category: 'Testing'
    },
    {
        id: 'manual-to-auto',
        name: 'Manual-to-Auto Blueprint',
        description: 'Convert manual test steps into production-ready automation scripts.',
        promptTemplate: 'Manual Steps: {topic}. Output: A structured Playwright/Selenium script with integrated AI wait-states and error handling blocks.',
        icon: 'Code',
        category: 'Testing'
    },
    {
        id: 'red-team-architect',
        name: 'Red Team Architect',
        description: 'Elite penetration testing and attack surface mapping engine.',
        promptTemplate: 'Target: {topic}. Task: 1. Map the attack surface. 2. Identify 3 potential entry vectors. 3. Design a multi-stage exploit chain (Conceptual). 4. Suggest remediation for each vector.',
        icon: 'ShieldAlert',
        category: 'Cyber'
    },
    {
        id: 'osint-recon',
        name: 'OSINT Intelligence',
        description: 'Automated intelligence gathering across the open-source surface.',
        promptTemplate: 'Input: {topic}. Task: Gather public intelligence. Search for leaked credentials, subdomains, social engineering hooks, and exposed infrastructure metadata.',
        icon: 'SearchCode',
        category: 'Cyber'
    },
    {
        id: 'vuln-hunter',
        name: 'Vulnerability Hunter',
        description: 'Analyze systems or source code for security flaws and CVEs.',
        promptTemplate: 'Subject: {topic}. Task: Perform a deep security audit. Look for OWASP Top 10 vulnerabilities, outdated dependencies, and logic flaws. Map to specific CVE IDs where applicable.',
        icon: 'Lock',
        category: 'Cyber'
    },
    {
        id: 'network-guardian',
        name: 'Network Guardian',
        description: 'Map network topologies and identify perimeter weaknesses.',
        promptTemplate: 'Network: {topic}. Task: Design a secure network architecture. Identify weak points in the DMZ, suggest firewall rule optimizations, and implement Zero-Trust segmentations.',
        icon: 'Network',
        category: 'Cyber'
    },
    {
        id: 'incident-responder',
        name: 'Incident Responder',
        description: 'Triage, contain, and eradicate threats during a breach.',
        promptTemplate: 'Scenario: {topic}. Task: 1. Triage the severity. 2. Outline immediate containment steps. 3. Define eradication procedures. 4. Plan the post-incident recovery and root-cause analysis.',
        icon: 'ShieldCheck',
        category: 'Cyber'
    },
    {
        id: 'transpiler-hub',
        name: 'Transpiler Hub',
        description: 'Source-to-source translation engine (e.g., Python to Rust).',
        promptTemplate: 'Source: {topic}. Task: Transpile the logic to the target language. Maintain semantic parity, implement idiomatic patterns (e.g., borrow checker in Rust), and optimize for target-specific performance.',
        icon: 'FileCode',
        category: 'Compiler'
    },
    {
        id: 'llvm-optimizer',
        name: 'LLVM Optimizer',
        description: 'Intermediate Representation (IR) optimization passes.',
        promptTemplate: 'Code: {topic}. Task: Apply O3-level optimizations. Perform dead code elimination, loop unrolling, and constant folding. Output the optimized IR and explaining the passes applied.',
        icon: 'Cpu',
        category: 'Compiler'
    },
    {
        id: 'ast-explorer',
        name: 'AST Semantic Explorer',
        description: 'Analyze code structures and semantic relationships.',
        promptTemplate: 'Language: {topic}. Task: Generate an Abstract Syntax Tree (AST) representation. Identify potential semantic errors, type mismatches, and scope violations.',
        icon: 'Brackets',
        category: 'Compiler'
    },
    {
        id: 'jit-architect',
        name: 'JIT Architect',
        description: 'Just-In-Time compilation strategy and execution logic.',
        promptTemplate: 'Environment: {topic}. Task: Design a JIT tiering strategy. Define triggers for hot-path compilation, implement de-optimization guards, and map the memory layout for execution buffers.',
        icon: 'Binary',
        category: 'Compiler'
    },
    {
        id: 'multi-agent-crew',
        name: 'Multi-Agent Orchestrator',
        description: 'Design complex multi-agent systems inspired by CrewAI and AutoGen.',
        promptTemplate: 'System: {topic}. Define: 1. Manager Agent (Cortex). 2. Research Agent (OSINT). 3. Execution Agent (Writer). 4. Critique Agent (QA). Map the task hand-off logic and state management.',
        icon: 'Bot',
        category: 'Hyperautomation'
    },
    {
        id: 'n8n-architect',
        name: 'n8n Workflow Architect',
        description: 'Advanced n8n workflow design with custom nodes and self-hosting logic.',
        promptTemplate: 'Goal: {topic}. Task: Design a full n8n JSON schema logic. Include: Error Trigger nodes, HTTP Request loops, Code nodes for data transformation, and multi-branch conditional routing.',
        icon: 'Workflow',
        category: 'Hyperautomation'
    },
    {
        id: 'local-llm-bridge',
        name: 'Local LLM Bridge',
        description: 'Local LLM orchestration patterns using Ollama and LM Studio.',
        promptTemplate: 'Topic: {topic}. Task: Create a deployment blueprint for a local-first RAG. Model: Llama-3 (8B). Tool: Ollama. Vector Store: ChromaDB. Strategy: Offline-only neural processing.',
        icon: 'Terminal',
        category: 'Hyperautomation'
    },
    {
        id: 'voice-ai-vapi',
        name: 'Voice AI Dispatcher',
        description: 'High-performance Voice AI systems inspired by Vapi and Retell.',
        promptTemplate: 'Persona: {topic}. Task: Configure a low-latency Voice Agent. Define: 1. STT Engine (Deepgram). 2. LLM (Gemini). 3. TTS (ElevenLabs). 4. Conversation Guardrails and Function Calling.',
        icon: 'Mic',
        category: 'Hyperautomation'
    },
    {
        id: 'rag-architect',
        name: 'RAG Knowledge Architect',
        description: 'Enterprise-grade Retrieval Augmented Generation systems.',
        promptTemplate: 'Knowledge Base: {topic}. Task: Design the RAG pipeline. 1. Chunking strategy (Recursive/Overlapping). 2. Embedding model selection. 3. Vector indexing. 4. Hybrid Search logic (Semantic + Keyword).',
        icon: 'Boxes',
        category: 'Hyperautomation'
    },
    {
        id: 'ik-solver-pro',
        name: 'IK Solver Pro',
        description: 'Inverse Kinematics engine inspired by AnimMasterLib.',
        promptTemplate: 'Rig: {topic}. Task: Design a 2-bone and multi-chain IK solver. Implement CCD (Cyclic Coordinate Descent) and FABRIK algorithms. Handle pole targets and rotation constraints.',
        icon: 'Move',
        category: 'Animation'
    },
    {
        id: 'procedural-motion',
        name: 'Procedural Motion Engine',
        description: 'Dynamic animation generation for lifelike character behavior.',
        promptTemplate: 'Character: {topic}. Task: Design procedural systems for: 1. Foot planting (Raycasting). 2. Body tilting/leaning. 3. Breathing idle cycles. 4. Eye tracking/gaze logic.',
        icon: 'Waves',
        category: 'Animation'
    },
    {
        id: 'anim-state-machine',
        name: 'Anim State Machine',
        description: 'Complex transition logic for fluid character movements.',
        promptTemplate: 'State Tree: {topic}. Task: Map the state machine. Define: Idle -> Run -> Jump transitions. Implement Crossfading, Layered blending (Upper Body/Lower Body), and Weight normalization.',
        icon: 'Dna',
        category: 'Animation'
    },
    {
        id: 'motion-warping-hub',
        name: 'Motion Warping Hub',
        description: 'Context-aware animation adjustment for world interaction.',
        promptTemplate: 'Interaction: {topic}. Task: Design a motion warping blueprint. Adjust attack or vaulting animations to dynamically hit target coordinates regardless of starting distance.',
        icon: 'Film',
        category: 'Animation'
    },
    {
        id: 'data-transmuter',
        name: 'Data Transmuter',
        description: 'Convert between structured data formats (CSV, JSON, XML, YAML).',
        promptTemplate: 'Input: {topic}. Task: Transmute the data to [Target Format]. Ensure schema validation, preserve data types, and optimize for nested structures.',
        icon: 'FileJson',
        category: 'Converter'
    },
    {
        id: 'doc-architect',
        name: 'Doc Architect',
        description: 'Transform documents between Markdown, HTML, LaTeX, and Plain Text.',
        promptTemplate: 'Source: {topic}. Task: Convert to [Target Format]. Maintain semantic hierarchy, preserve styling rules, and ensure cross-platform compatibility.',
        icon: 'FileText',
        category: 'Converter'
    },
    {
        id: 'universal-converter',
        name: 'Universal Converter',
        description: 'General purpose file format conversion and logic mapping.',
        promptTemplate: 'File/Logic: {topic}. Task: Identify the source format and convert to the desired output. Handle encoding, metadata preservation, and format-specific optimizations.',
        icon: 'RefreshCw',
        category: 'Converter'
    },
    {
        id: 'code-logic-converter',
        name: 'Logic Transpiler',
        description: 'Deep semantic conversion of logic between programming languages.',
        promptTemplate: 'Logic: {topic}. Task: Transpile from [Source Language] to [Target Language]. Map idioms, handle memory management differences, and maintain logic parity.',
        icon: 'Code2',
        category: 'Converter'
    },
    {
        id: 'logicbase-blueprint',
        name: 'LogicBase Blueprint',
        description: 'Elite infrastructure mapping for autonomous business units.',
        promptTemplate: 'Business: {topic}. Task: Design a full LogicBase Blueprint. Include: 1. Data Ingestion (Layer 1). 2. Processing & Reasoning (Layer 2). 3. Multi-Channel Distribution (Layer 3). 4. Persistence & CRM Sync.',
        icon: 'Target',
        category: 'LogicBase'
    },
    {
        id: 'voice-agent-architect',
        name: 'Voice Agent Architect',
        description: 'Low-latency conversational AI using Vapi, Deepgram, and ElevenLabs.',
        promptTemplate: 'Use Case: {topic}. Task: Configure a production voice agent. Set STT: Deepgram (Nova-2), LLM: Gemini-1.5-Flash, TTS: ElevenLabs (Turbo v2.5). Define interrupt behavior and tool-use (function calling).',
        icon: 'Mic',
        category: 'LogicBase'
    },
    {
        id: 'multi-agent-swarm',
        name: 'Autonomous Agent Swarm',
        description: 'Complex orchestration of 5+ specialized agents with manager hand-offs.',
        promptTemplate: 'Workflow: {topic}. Task: Design an agent swarm. Roles: Researcher, Architect, Developer, Reviewer, Manager. Define specific hand-off triggers, memory sharing protocol, and state management.',
        icon: 'Bot',
        category: 'LogicBase'
    },
    {
        id: 'self-healing-n8n',
        name: 'Self-Healing n8n Logic',
        description: 'Robust automation loops with integrated error correction nodes.',
        promptTemplate: 'Process: {topic}. Task: Design a self-healing n8n workflow. Include: 1. Error Trigger node. 2. AI Reasoner to diagnose failures. 3. Auto-fix path vs. Human-in-the-loop path. 4. Retry exponential backoff.',
        icon: 'RefreshCw',
        category: 'LogicBase'
    },
    {
        id: 'viral-content-matrix',
        name: 'Viral Content Matrix',
        description: 'Automated YouTube & Social media growth infrastructure.',
        promptTemplate: 'Niche: {topic}. Task: Design a content automation pipeline. 1. Trend Research (Perplexity/GPT-4o). 2. Scripting (LogicBase Style). 3. Voiceover (ElevenLabs). 4. Visual Selection (Midjourney/Pexels). 5. Auto-publish.',
        icon: 'Youtube',
        category: 'LogicBase'
    }
];

const UTKARSH_TOOLS = [
    { id: 'search', name: 'Google Search', icon: <Search size={14} />, status: 'online' },
    { id: 'yt', name: 'YT Data API', icon: <Youtube size={14} />, status: 'online' },
    { id: 'github', name: 'GitHub Scraper', icon: <Code size={14} />, status: 'online' },
    { id: 'niyi', name: 'Niyi Logic', icon: <Zap size={14} />, status: 'online' },
    { id: 'ankit', name: 'Ankit Engine', icon: <Youtube size={14} />, status: 'online' },
    { id: 'outskill', name: 'Outskill Logic', icon: <CpuIcon size={14} />, status: 'online' },
    { id: 'qa-vision', name: 'QA Vision', icon: <ShieldCheck size={14} />, status: 'online' },
    { id: 'cyber-vault', name: 'Cyber Vault', icon: <ShieldAlert size={14} />, status: 'online' },
    { id: 'n8n', name: 'n8n Webhook', icon: <Workflow size={14} />, status: 'standby' },
    { id: 'vapi', name: 'Vapi Voice', icon: <Smartphone size={14} />, status: 'offline' },
    { id: 'logicbase', name: 'LogicBase Core', icon: <Target size={14} />, status: 'online' },
    { id: 'db', name: 'Cloud SQL', icon: <Database size={14} />, status: 'online' },
];

const VertexAgentLab: React.FC = () => {
    const [input, setInput] = useState('');
    const [isExecuting, setIsExecuting] = useState(false);
    const [user, setUser] = useState<FirebaseUser | null>(null);
    const [sessions, setSessions] = useState<AutomationSession[]>([]);
    const [strategies, setStrategies] = useState<AgentStrategy[]>(DEFAULT_STRATEGIES);
    const [activeStrategy, setActiveStrategy] = useState<AgentStrategy | null>(null);
    const [selectedCategory, setSelectedCategory] = useState<string>('All');
    const [showBrowser, setShowBrowser] = useState(false);
    const [browserContent, setBrowserContent] = useState<string | undefined>(undefined);
    const [attachedFiles, setAttachedFiles] = useState<{ name: string, type: string, data: string }[]>([]);
    const [activeNodes, setActiveNodes] = useState<WorkflowNode[]>([
        { id: '1', label: 'Instruction Parse', status: 'idle', icon: <Terminal size={16} /> },
        { id: '2', label: 'Semantic Reasoner', status: 'idle', icon: <CpuIcon size={16} /> },
        { id: '3', label: 'Online Retrieval', status: 'idle', icon: <Globe size={16} /> },
        { id: '4', label: 'Neural Mapping', status: 'idle', icon: <Network size={16} /> },
        { id: '5', label: 'Execution Output', status: 'idle', icon: <Send size={16} /> }
    ]);
    const [currentOutput, setCurrentOutput] = useState<string | null>(null);
    const [isPromptEnhancing, setIsPromptEnhancing] = useState(false);
    const [metrics, setMetrics] = useState({ time: '0s', confidence: '0%', tokens: 0 });
    const [viewMode, setViewMode] = useState<'canvas' | 'database'>('canvas');
    const scrollRef = useRef<HTMLDivElement>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const loadHistory = async () => {
        const history = await getAutomationHistory(15);
        setSessions(history);
    };

    const loadStrategies = async () => {
        const dbStrategies = await getAgentStrategies();
        if (dbStrategies.length > 0) {
            setStrategies([...DEFAULT_STRATEGIES, ...dbStrategies]);
        }
    };

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (u) => {
            setUser(u);
            if (u) {
                loadHistory();
                loadStrategies();
            }
        });
        return () => unsubscribe();
    }, []);

    const handleLogin = async () => {
        try {
            await signInWithPopup(auth, googleProvider);
        } catch (error) {
            console.error("Login failed", error);
        }
    };

    const handleLogout = async () => {
        await signOut(auth);
        setSessions([]);
    };

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [currentOutput, isExecuting]);

    const updateNodeStatus = (id: string, status: WorkflowNode['status']) => {
        setActiveNodes(prev => prev.map(n => n.id === id ? { ...n, status } : n));
    };

    const executeAgent = async (customPrompt?: string) => {
        const promptToUse = customPrompt || input;
        if (!promptToUse.trim() || isExecuting) return;

        setIsExecuting(true);
        setCurrentOutput(null);
        setMetrics({ time: '0s', confidence: '0%', tokens: 0 });
        
        // Reset nodes
        setActiveNodes(prev => prev.map(n => ({ ...n, status: 'idle' })));

        const startTime = Date.now();

        try {
            // Step 1: Input Received
            updateNodeStatus('1', 'completed');
            setMetrics(m => ({ ...m, confidence: '45%', tokens: 120 }));
            await new Promise(r => setTimeout(r, 600));

            // Step 2: Reasoning
            updateNodeStatus('2', 'processing');
            await new Promise(r => setTimeout(r, 800));
            updateNodeStatus('2', 'completed');
            setMetrics(m => ({ ...m, confidence: '82%', tokens: 450 }));

            // Step 3: Neural Strategy Mounting
            updateNodeStatus('3', 'processing');
            
            const endpoint = activeStrategy ? '/api/vertex/execute' : '/api/vertex/agent';
            const body = activeStrategy ? {
                prompt: promptToUse,
                strategyId: activeStrategy.id,
                strategyName: activeStrategy.name,
                template: activeStrategy.promptTemplate,
                attachments: attachedFiles
            } : {
                prompt: promptToUse,
                history: [],
                attachments: attachedFiles
            };

            const response = await fetch(endpoint, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(body)
            });
            
            const data = await response.json();
            
            if (data.error) throw new Error(data.error);

            updateNodeStatus('3', 'completed');
            setMetrics(m => ({ ...m, confidence: '94%', tokens: 1850 }));

            // Step 4: Neural Refinement
            updateNodeStatus('4', 'processing');
            await new Promise(r => setTimeout(r, 1000));
            updateNodeStatus('4', 'completed');

            // Step 5: Output
            const duration = ((Date.now() - startTime) / 1000).toFixed(1);
            setMetrics(m => ({ ...m, time: `${duration}s`, confidence: '99%', tokens: 2400 }));
            setCurrentOutput(data.text);
            updateNodeStatus('5', 'completed');

            if (user) {
                await saveAutomationSession({
                    prompt: promptToUse,
                    response: data.text,
                    workflow: activeNodes.map(n => ({ label: n.label, status: 'completed' })),
                    groundingSources: activeStrategy ? [activeStrategy.name] : ['Vertex Search']
                });
                loadHistory();
            }

        } catch (error: unknown) {
            console.error(error);
            setActiveNodes(prev => prev.map(n => n.status === 'processing' ? { ...n, status: 'error' } : n));
            setCurrentOutput("Error: Failed to process agentic workflow. " + (error as Error).message);
        } finally {
            setIsExecuting(false);
            setInput('');
            setAttachedFiles([]);
        }
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files;
        if (!files) return;

        Array.from(files).forEach(file => {
            const reader = new FileReader();
            reader.onload = (event) => {
                const base64 = event.target?.result as string;
                const data = base64.split(',')[1]; // Remove prefix
                setAttachedFiles(prev => [...prev, {
                    name: file.name,
                    type: file.type,
                    data: data
                }]);
            };
            reader.readAsDataURL(file);
        });
    };

    const removeFile = (index: number) => {
        setAttachedFiles(prev => prev.filter((_, i) => i !== index));
    };

    const applyStrategy = (strat: AgentStrategy) => {
        setActiveStrategy(strat);
        const prompt = strat.promptTemplate.replace('{topic}', input || '[Enter Topic Above]');
        setInput(prompt);
    };

    const enhancePrompt = async () => {
        if (!input.trim() || isPromptEnhancing) return;
        setIsPromptEnhancing(true);
        try {
            const response = await fetch('/api/vertex/agent', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ 
                    prompt: `Enhance this AI prompt to be more specific, professional, and effective for a strategic agent: "${input}". Return only the enhanced prompt text.`, 
                    history: [] 
                })
            });
            const data = await response.json();
            if (data.text) setInput(data.text);
        } catch (e) {
            console.error("Enhancement failed", e);
        } finally {
            setIsPromptEnhancing(false);
        }
    };

    const deleteSession = async (id: string) => {
        if (!confirm("Are you sure you want to delete this strategic log?")) return;
        setSessions(prev => prev.filter(s => s.id !== id));
    };

    const clearHistory = async () => {
        if (!confirm("Wipe all strategic history?")) return;
        setSessions([]);
    };

    const launchInBrowser = () => {
        if (currentOutput) {
            setBrowserContent(currentOutput);
            setShowBrowser(true);
        }
    };

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-12">
            {/* WAVE-LIKE EDGE PANEL (TOP) */}
            <div className="relative -mx-4 md:-mx-8 -mt-8 mb-4 overflow-hidden shadow-2xl">
                <div className="bg-slate-900 pt-6 pb-14 relative z-10">
                    {/* INTELLIGENCE TICKER (Aiera Style) */}
                    <div className="flex animate-marquee whitespace-nowrap">
                        {[
                            { symbol: 'NVDA', status: '+2.4%', signal: 'BULLISH' },
                            { symbol: 'AAPL', status: '-0.5%', signal: 'NEUTRAL' },
                            { symbol: 'TSLA', status: '+1.8%', signal: 'BULLISH' },
                            { symbol: 'MSFT', status: '+0.2%', signal: 'STABLE' },
                            { symbol: 'GOOGL', status: '+1.1%', signal: 'BULLISH' },
                            { symbol: 'AMZN', status: '-1.2%', signal: 'BEARISH' }
                        ].map((item, i) => (
                            <div key={i} className="flex items-center space-x-3 px-8 border-r border-slate-800">
                                <span className="text-[10px] font-black text-white tracking-widest">{item.symbol}</span>
                                <span className={`text-[10px] font-bold ${item.status.startsWith('+') ? 'text-emerald-400' : 'text-rose-400'}`}>
                                    {item.status}
                                </span>
                                <span className={`text-[8px] px-1.5 py-0.5 rounded-sm font-black uppercase tracking-widest ${
                                    item.signal === 'BULLISH' ? 'bg-emerald-500/10 text-emerald-500' :
                                    item.signal === 'BEARISH' ? 'bg-rose-500/10 text-rose-500' :
                                    'bg-slate-500/10 text-slate-400'
                                }`}>
                                    {item.signal}
                                </span>
                            </div>
                        ))}
                        {/* Duplicate for seamless loop */}
                        {[
                            { symbol: 'NVDA', status: '+2.4%', signal: 'BULLISH' },
                            { symbol: 'AAPL', status: '-0.5%', signal: 'NEUTRAL' },
                            { symbol: 'TSLA', status: '+1.8%', signal: 'BULLISH' },
                            { symbol: 'MSFT', status: '+0.2%', signal: 'STABLE' },
                            { symbol: 'GOOGL', status: '+1.1%', signal: 'BULLISH' },
                            { symbol: 'AMZN', status: '-1.2%', signal: 'BEARISH' }
                        ].map((item, i) => (
                            <div key={`dup-${i}`} className="flex items-center space-x-3 px-8 border-r border-slate-800">
                                <span className="text-[10px] font-black text-white tracking-widest">{item.symbol}</span>
                                <span className={`text-[10px] font-bold ${item.status.startsWith('+') ? 'text-emerald-400' : 'text-rose-400'}`}>
                                    {item.status}
                                </span>
                                <span className={`text-[8px] px-1.5 py-0.5 rounded-sm font-black uppercase tracking-widest ${
                                    item.signal === 'BULLISH' ? 'bg-emerald-500/10 text-emerald-500' :
                                    item.signal === 'BEARISH' ? 'bg-rose-500/10 text-rose-500' :
                                    'bg-slate-500/10 text-slate-400'
                                }`}>
                                    {item.signal}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
                
                {/* Decorative Wave Edge */}
                <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0] z-20 pointer-events-none">
                    <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-full h-12 fill-white">
                        <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"></path>
                    </svg>
                </div>
                
                {/* Subtle Neural Overlay */}
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 pointer-events-none z-0" />
            </div>

            {/* AGENTIC HEADER */}
            <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative z-10">
                <div className="flex items-center space-x-5">
                    <div className="w-16 h-16 bg-slate-900 rounded-3xl flex items-center justify-center text-indigo-400 shadow-2xl shadow-indigo-100 rotate-3 border-2 border-indigo-500/20">
                        <Rocket size={32} />
                    </div>
                    <div>
                        <h2 className="text-4xl font-black text-slate-900 uppercase tracking-tighter">
                            NiyiTech <span className="text-indigo-600">Standard</span>
                        </h2>
                        <div className="flex items-center space-x-2 mt-1">
                            <p className="text-slate-400 font-bold uppercase tracking-[0.2em] text-[10px]">
                                Neural Orchestration Lab x Dainik
                            </p>
                            <span className="w-1 h-1 bg-slate-200 rounded-full" />
                            <span className="text-[10px] font-black text-emerald-400 uppercase tracking-widest">STANDARD MODE ACTIVE</span>
                        </div>
                    </div>
                </div>
                
                <div className="flex items-center space-x-4">
                    <div className="flex bg-slate-100 p-1 rounded-2xl border border-slate-200">
                        <button 
                            onClick={() => setViewMode('canvas')}
                            className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                                viewMode === 'canvas' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-400 hover:text-slate-600'
                            }`}
                        >
                            <div className="flex items-center space-x-2">
                                <Workflow size={14} />
                                <span>Canvas</span>
                            </div>
                        </button>
                        <button 
                            onClick={() => setViewMode('database')}
                            className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                                viewMode === 'database' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-400 hover:text-slate-600'
                            }`}
                        >
                            <div className="flex items-center space-x-2">
                                <Database size={14} />
                                <span>Database</span>
                            </div>
                        </button>
                    </div>

                    <div className="w-px h-8 bg-slate-200" />
                    
                    <div className="flex items-center space-x-3">
                        {!user ? (
                            <button 
                                onClick={handleLogin}
                                className="flex items-center space-x-2 px-6 py-3 bg-white border border-slate-200 rounded-2xl text-[10px] font-black uppercase tracking-widest text-slate-900 hover:bg-slate-50 transition-all shadow-sm"
                            >
                                <LogIn size={16} />
                                <span>Connect Cloud</span>
                            </button>
                        ) : (
                            <div className="flex items-center space-x-4">
                                <div className="flex flex-col items-end">
                                    <span className="text-[10px] font-black text-slate-900">{user.email?.split('@')[0]}</span>
                                    <button onClick={handleLogout} className="text-[8px] font-bold text-rose-500 uppercase tracking-widest hover:underline flex items-center">
                                        <LogOut size={10} className="mr-1" /> Disconnect
                                    </button>
                                </div>
                                <div className="w-10 h-10 bg-indigo-50 rounded-full flex items-center justify-center border border-indigo-100 text-indigo-600 shadow-sm">
                                    <User size={20} />
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </header>

            {viewMode === 'canvas' ? (
                <>
                    {/* STRATEGY GRID */}
                    <div className="flex flex-col space-y-4">
                        <div className="flex items-center justify-between">
                            <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-400 flex items-center space-x-2">
                                <Layers size={14} />
                                <span>Blueprint Library</span>
                            </h3>
                            <div className="flex space-x-2">
                                {[
                                    { label: 'All Categories', value: 'All' },
                                    { label: 'Intelligence', value: 'Intelligence' },
                                    { label: 'YouTube AI', value: 'Ankit AI' },
                                    { label: 'Outskill', value: 'Outskill' },
                                    { label: 'Testing & QA', value: 'Testing' },
                                    { label: 'Cyber Security', value: 'Cyber' },
                                    { label: 'Compilers', value: 'Compiler' },
                                    { label: 'Hyperautomation', value: 'Hyperautomation' },
                                    { label: 'Animation', value: 'Animation' },
                                    { label: 'Converters', value: 'Converter' },
                                    { label: 'LogicBase', value: 'LogicBase' }
                                ].map(cat => (
                                    <button 
                                        key={cat.value}
                                        onClick={() => setSelectedCategory(cat.value)}
                                        className={`px-3 py-1.5 border rounded-lg text-[9px] font-black uppercase tracking-widest transition-all ${
                                            selectedCategory === cat.value 
                                                ? 'bg-slate-900 border-slate-900 text-white shadow-lg' 
                                                : 'bg-white border-slate-200 text-slate-500 hover:text-indigo-600 hover:border-indigo-100'
                                        }`}
                                    >
                                        {cat.label}
                                    </button>
                                ))}
                                <button className="p-1.5 bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-colors">
                                    <Plus size={14} />
                                </button>
                            </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                            {strategies
                                .filter(s => selectedCategory === 'All' || s.category === selectedCategory)
                                .map((strat) => (
                                <motion.button
                                    key={strat.id}
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    onClick={() => applyStrategy(strat)}
                                    className="p-5 bg-white border border-slate-100 rounded-3xl text-left hover:shadow-xl hover:border-indigo-100 transition-all group relative overflow-hidden"
                                >
                                    <div className="absolute -right-2 -top-2 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity">
                                        {strat.icon === 'Youtube' ? <Youtube size={64} /> :
                                         strat.icon === 'Mail' ? <Mail size={64} /> :
                                         strat.icon === 'Search' ? <Search size={64} /> :
                                         strat.icon === 'Eye' ? <Eye size={64} /> :
                                         strat.icon === 'ShieldCheck' ? <ShieldCheck size={64} /> :
                                         strat.icon === 'Activity' ? <Activity size={64} /> :
                                         strat.icon === 'ShieldAlert' ? <ShieldAlert size={64} /> :
                                         strat.icon === 'SearchCode' ? <SearchCode size={64} /> :
                                         strat.icon === 'Lock' ? <Lock size={64} /> :
                                         strat.icon === 'Network' ? <Network size={64} /> :
                                         strat.icon === 'FileCode' ? <FileCode size={64} /> :
                                         strat.icon === 'Binary' ? <Binary size={64} /> :
                                         strat.icon === 'Brackets' ? <Brackets size={64} /> :
                                         strat.icon === 'Cpu' ? <Cpu size={64} /> :
                                         strat.icon === 'Mic' ? <Mic size={64} /> :
                                         strat.icon === 'Bot' ? <Bot size={64} /> :
                                         strat.icon === 'Share2' ? <Share2 size={64} /> :
                                         strat.icon === 'Boxes' ? <Boxes size={64} /> :
                                         strat.icon === 'Film' ? <Film size={64} /> :
                                         strat.icon === 'Move' ? <Move size={64} /> :
                                         strat.icon === 'Waves' ? <Waves size={64} /> :
                                         strat.icon === 'Dna' ? <Dna size={64} /> :
                                         strat.icon === 'RefreshCw' ? <RefreshCw size={64} /> :
                                         strat.icon === 'FileJson' ? <FileJson size={64} /> :
                                         strat.icon === 'FileText' ? <FileText size={64} /> :
                                         strat.icon === 'Code2' ? <Code2 size={64} /> :
                                         strat.icon === 'Target' ? <Target size={64} /> :
                                         strat.icon === 'LayoutList' ? <LayoutList size={64} /> :
                                         strat.icon === 'Layers3' ? <Layers3 size={64} /> :
                                         strat.icon === 'Fingerprint' ? <Fingerprint size={64} /> :
                                         <Zap size={64} />}
                                    </div>
                                    <div className="flex items-center justify-between mb-3 relative z-10">
                                        <div className="w-9 h-9 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400 group-hover:text-indigo-600 transition-colors shadow-inner">
                                            {strat.icon === 'Youtube' ? <Youtube size={18} /> :
                                             strat.icon === 'Mail' ? <Mail size={18} /> :
                                             strat.icon === 'Search' ? <Search size={18} /> :
                                             strat.icon === 'Briefcase' ? <Briefcase size={18} /> :
                                             strat.icon === 'Eye' ? <Eye size={18} /> :
                                             strat.icon === 'ShieldCheck' ? <ShieldCheck size={18} /> :
                                             strat.icon === 'Activity' ? <Activity size={18} /> :
                                             strat.icon === 'Code' ? <Code size={18} /> :
                                             strat.icon === 'ShieldAlert' ? <ShieldAlert size={18} /> :
                                             strat.icon === 'SearchCode' ? <SearchCode size={18} /> :
                                             strat.icon === 'Lock' ? <Lock size={18} /> :
                                             strat.icon === 'Network' ? <Network size={18} /> :
                                             strat.icon === 'FileCode' ? <FileCode size={18} /> :
                                             strat.icon === 'Binary' ? <Binary size={18} /> :
                                             strat.icon === 'Brackets' ? <Brackets size={18} /> :
                                             strat.icon === 'Cpu' ? <Cpu size={18} /> :
                                             strat.icon === 'Mic' ? <Mic size={18} /> :
                                             strat.icon === 'Bot' ? <Bot size={18} /> :
                                             strat.icon === 'Share2' ? <Share2 size={18} /> :
                                             strat.icon === 'Boxes' ? <Boxes size={18} /> :
                                             strat.icon === 'Film' ? <Film size={18} /> :
                                             strat.icon === 'Move' ? <Move size={18} /> :
                                             strat.icon === 'Waves' ? <Waves size={18} /> :
                                             strat.icon === 'Dna' ? <Dna size={18} /> :
                                             strat.icon === 'RefreshCw' ? <RefreshCw size={18} /> :
                                             strat.icon === 'FileJson' ? <FileJson size={18} /> :
                                             strat.icon === 'FileText' ? <FileText size={18} /> :
                                             strat.icon === 'Code2' ? <Code2 size={18} /> :
                                             strat.icon === 'Target' ? <Target size={18} /> :
                                             strat.icon === 'LayoutList' ? <LayoutList size={18} /> :
                                             strat.icon === 'Layers3' ? <Layers3 size={18} /> :
                                             strat.icon === 'Fingerprint' ? <Fingerprint size={18} /> :
                                             <Zap size={18} />}
                                        </div>
                                        <span className="text-[7px] font-black uppercase tracking-widest text-slate-300 group-hover:text-indigo-400 px-2 py-1 bg-slate-50 rounded-md">
                                            {strat.category}
                                        </span>
                                    </div>
                                    <h4 className="text-[11px] font-black text-slate-900 uppercase tracking-tight relative z-10">{strat.name}</h4>
                                    <p className="text-[9px] text-slate-400 mt-1 line-clamp-2 leading-relaxed relative z-10">{strat.description}</p>
                                </motion.button>
                            ))}
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 min-h-[600px]">
                        {/* TOOLBOX SIDEBAR (Utkarsh Special) */}
                        <div className="lg:col-span-1 hidden lg:flex flex-col space-y-4 pt-2">
                            <div className="flex flex-col items-center space-y-4 bg-white/50 backdrop-blur-sm border border-slate-100 p-3 rounded-3xl shadow-sm">
                                {UTKARSH_TOOLS.map(tool => (
                                    <div key={tool.id} className="group relative">
                                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${
                                            tool.status === 'online' ? 'bg-indigo-50 text-indigo-600 border border-indigo-100' :
                                            tool.status === 'standby' ? 'bg-amber-50 text-amber-600 border border-amber-100' :
                                            'bg-slate-50 text-slate-400 border border-slate-100 opacity-50'
                                        }`}>
                                            {tool.icon}
                                        </div>
                                        <div className="absolute left-14 top-1/2 -translate-y-1/2 px-2 py-1 bg-slate-900 text-white text-[8px] font-black uppercase tracking-widest rounded-md opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap z-50">
                                            {tool.name} • {tool.status}
                                        </div>
                                    </div>
                                ))}
                                <div className="w-full h-px bg-slate-100" />
                                <button className="w-10 h-10 rounded-xl flex items-center justify-center bg-slate-900 text-white hover:bg-slate-800 transition-colors shadow-lg">
                                    <Settings size={16} />
                                </button>
                            </div>
                        </div>

                        {/* WORKFLOW VIEW (n8n Style) */}
                        <div className="lg:col-span-7 flex flex-col space-y-6">
                            {/* Visualizer Panel */}
                            <div className="flex-1 bg-slate-900 rounded-[3rem] p-10 relative overflow-hidden shadow-2xl border-4 border-slate-800">
                                <div className="absolute inset-0 opacity-5 pointer-events-none">
                                    <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
                                </div>

                                {/* Nodes Layout */}
                                <div className="relative h-full flex flex-col justify-between z-10">
                                    <div className="flex justify-between items-center mb-8">
                                        <h3 className="text-[10px] font-black uppercase tracking-widest text-indigo-400 flex items-center space-x-2">
                                            <Shield size={12} />
                                            <span>Active Workflow Pipeline</span>
                                        </h3>
                                        <div className="flex space-x-6">
                                            {[
                                                { label: 'Time', value: metrics.time },
                                                { label: 'Conf', value: metrics.confidence },
                                                { label: 'Tokens', value: metrics.tokens }
                                            ].map(m => (
                                                <div key={m.label} className="flex flex-col items-end">
                                                    <span className="text-[7px] font-black text-slate-500 uppercase tracking-widest">{m.label}</span>
                                                    <span className="text-[10px] font-black text-white tabular-nums">{m.value}</span>
                                                </div>
                                            ))}
                                            <div className="flex space-x-2 self-center">
                                                <div className={`w-2 h-2 rounded-full transition-colors ${isExecuting ? 'bg-indigo-500 animate-pulse' : 'bg-slate-700'}`} />
                                                <div className={`w-2 h-2 rounded-full transition-colors ${isExecuting ? 'bg-indigo-500/50 animate-pulse delay-75' : 'bg-slate-700'}`} />
                                                <div className={`w-2 h-2 rounded-full transition-colors ${isExecuting ? 'bg-indigo-500/20 animate-pulse delay-150' : 'bg-slate-700'}`} />
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex-1 flex flex-col justify-center space-y-8">
                                        {activeNodes.map((node, i) => (
                                            <div key={node.id} className="relative flex items-center group">
                                                {/* Connector Line */}
                                                {i < activeNodes.length - 1 && (
                                                    <div className="absolute left-[26px] top-12 bottom-[-32px] w-0.5 bg-slate-800 overflow-hidden">
                                                        <motion.div 
                                                            initial={{ y: "-100%" }}
                                                            animate={node.status === 'completed' ? { y: "100%" } : { y: "-100%" }}
                                                            transition={{ duration: 1, repeat: node.status === 'processing' ? Infinity : 0 }}
                                                            className="w-full h-full bg-indigo-500"
                                                        />
                                                    </div>
                                                )}

                                                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center relative transition-all duration-500 z-10 ${
                                                    node.status === 'idle' ? 'bg-slate-800 text-slate-500 grayscale' :
                                                    node.status === 'processing' ? 'bg-indigo-600 text-white shadow-[0_0_20px_rgba(79,70,229,0.5)] scale-110 border-2 border-indigo-400' :
                                                    node.status === 'completed' ? 'bg-emerald-500 text-white shadow-[0_0_15px_rgba(16,185,129,0.3)]' :
                                                    'bg-rose-500 text-white'
                                                }`}>
                                                    {node.status === 'processing' ? (
                                                        <Loader2 size={24} className="animate-spin" />
                                                    ) : (
                                                        node.icon
                                                    )}
                                                    
                                                    {node.status === 'completed' && (
                                                        <div className="absolute -top-1 -right-1 bg-white rounded-full text-emerald-500 border-2 border-emerald-500">
                                                            <CheckCircle2 size={14} />
                                                        </div>
                                                    )}
                                                </div>

                                                <div className="ml-6">
                                                    <p className={`text-[10px] font-black uppercase tracking-widest ${
                                                        node.status === 'idle' ? 'text-slate-600' :
                                                        node.status === 'processing' ? 'text-indigo-300' :
                                                        'text-slate-300'
                                                    }`}>
                                                        Neural Stage {i + 1}
                                                    </p>
                                                    <p className={`text-lg font-black uppercase tracking-tighter ${
                                                        node.status === 'idle' ? 'text-slate-700' : 'text-white'
                                                    }`}>
                                                        {node.label}
                                                    </p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Terminal / Log overlay */}
                                <div className="absolute bottom-10 right-10 w-80 bg-black/40 backdrop-blur-xl border border-white/10 rounded-2xl p-6 font-mono text-[9px] text-indigo-300 space-y-2">
                                    <div className="flex items-center space-x-2 text-white/40 mb-3">
                                        <Terminal size={12} />
                                        <span className="uppercase font-bold tracking-widest">Execution Pulse</span>
                                    </div>
                                    <div className="space-y-1">
                                        {isExecuting ? (
                                            <>
                                                <p className="animate-pulse">{'>'} Initializing AI Testing Engine...</p>
                                                <p className="animate-pulse delay-75">{'>'} Mounting QA Object Repositories...</p>
                                                <p className="animate-pulse delay-100">{'>'} Sequencing LoadRunner Benchmarks...</p>
                                                <p className="animate-pulse delay-150">{'>'} [OK] Testing Blueprint Live.</p>
                                                <p className="animate-pulse">{'>'} Deploying Cyber Vault Infrastructure...</p>
                                                <p className="animate-pulse delay-75">{'>'} Scoping Multi-Vector Attack Surface...</p>
                                                <p className="animate-pulse delay-100">{'>'} Decrypting Neural Security Gradients...</p>
                                                <p className="animate-pulse delay-150">{'>'} [OK] Ethical Hacking Engine Online.</p>
                                                <p className="animate-pulse">{'>'} Initializing Compiler & IR Hub...</p>
                                                <p className="animate-pulse delay-75">{'>'} Generating AST Semantic Buffers...</p>
                                                <p className="animate-pulse delay-100">{'>'} Compiling JIT Optimized Vectors...</p>
                                                <p className="animate-pulse delay-150">{'>'} [OK] Language Engineering Blueprint Live.</p>
                                                <p className="animate-pulse">{'>'} Initializing Hyperautomation Pipeline...</p>
                                                <p className="animate-pulse delay-75">{'>'} Spawning Autonomous Multi-Agent Nodes...</p>
                                                <p className="animate-pulse delay-100">{'>'} Calibrating n8n Neural Webhooks...</p>
                                                <p className="animate-pulse delay-150">{'>'} [OK] Hyperautomation Logic Online.</p>
                                                <p className="animate-pulse">{'>'} Booting AnimMaster Motion Engine...</p>
                                                <p className="animate-pulse delay-75">{'>'} Resolving IK FABRIK Bone Chains...</p>
                                                <p className="animate-pulse delay-100">{'>'} Warping Procedural Foot Gradients...</p>
                                                <p className="animate-pulse delay-150">{'>'} [OK] Motion Engineering Pipeline Live.</p>
                                                <p className="animate-pulse">{'>'} Initializing Data Transmutation Core...</p>
                                                <p className="animate-pulse delay-75">{'>'} Mapping Semantic Schemas & Encoding...</p>
                                                <p className="animate-pulse delay-100">{'>'} Transmuting Universal File Formats...</p>
                                                <p className="animate-pulse delay-150">{'>'} [OK] Conversion Matrix Online.</p>
                                                <p className="animate-pulse">{'>'} Deploying LogicBase Orchestration...</p>
                                                <p className="animate-pulse delay-75">{'>'} Mapping Autonomous Agent Swarms...</p>
                                                <p className="animate-pulse delay-100">{'>'} Tuning Voice AI Latency Vectors...</p>
                                                <p className="animate-pulse delay-150">{'>'} [OK] LogicBase Standard Live.</p>
                                            </>
                                        ) : currentOutput ? (
                                            <p className="text-emerald-400 uppercase font-black">{'>'} [OK] Workflow Terminated Successfully.</p>
                                        ) : (
                                            <p className="text-slate-500 italic">Listening for trigger input...</p>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* Interaction Input */}
                            <div className="bg-white p-6 rounded-[2.5rem] border border-slate-100 shadow-xl relative overflow-hidden">
                                <div className="flex flex-col space-y-4">
                                    {/* ATTACHMENT LIST */}
                                    <AnimatePresence>
                                        {attachedFiles.length > 0 && (
                                            <motion.div 
                                                initial={{ opacity: 0, height: 0 }}
                                                animate={{ opacity: 1, height: 'auto' }}
                                                exit={{ opacity: 0, height: 0 }}
                                                className="flex flex-wrap gap-2 px-2 pb-2"
                                            >
                                                {attachedFiles.map((file, idx) => (
                                                    <div 
                                                        key={idx} 
                                                        className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl flex items-center space-x-2 group/file"
                                                    >
                                                        {file.type.startsWith('image/') ? (
                                                            <ImageIcon size={14} className="text-indigo-500" />
                                                        ) : file.type === 'application/pdf' ? (
                                                            <FileText size={14} className="text-rose-500" />
                                                        ) : (
                                                            <File size={14} className="text-slate-500" />
                                                        )}
                                                        <span className="text-[10px] font-bold text-slate-700 truncate max-w-[120px]">{file.name}</span>
                                                        <button 
                                                            onClick={() => removeFile(idx)}
                                                            className="text-slate-300 hover:text-rose-500 transition-colors"
                                                        >
                                                            <X size={12} />
                                                        </button>
                                                    </div>
                                                ))}
                                            </motion.div>
                                        )}
                                    </AnimatePresence>

                                    <div className="flex items-center space-x-4">
                                        <div className="flex-1 relative group">
                                            <input 
                                                type="file" 
                                                ref={fileInputRef}
                                                onChange={handleFileChange}
                                                multiple
                                                className="hidden"
                                            />
                                            <textarea 
                                                rows={1}
                                                value={input}
                                                onChange={(e) => setInput(e.target.value)}
                                                onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), executeAgent())}
                                                placeholder="Describe your strategy or automation goal..."
                                                className="w-full bg-slate-50 border-none rounded-2xl px-6 py-4 text-xs font-bold text-slate-900 placeholder:text-slate-400 focus:ring-2 focus:ring-indigo-100 resize-none min-h-[56px] flex items-center pr-20"
                                            />
                                            <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center space-x-2">
                                                <button 
                                                    onClick={() => fileInputRef.current?.click()}
                                                    className="p-1.5 hover:bg-white rounded-lg text-slate-400 hover:text-indigo-600 transition-colors shadow-sm"
                                                    title="Attach Intelligence (Images, PDFs, Docs)"
                                                >
                                                    <Paperclip size={14} />
                                                </button>
                                                <button 
                                                    onClick={enhancePrompt}
                                                    disabled={isPromptEnhancing || !input.trim()}
                                                    className="p-1.5 hover:bg-white rounded-lg text-indigo-400 hover:text-indigo-600 transition-colors shadow-sm group-hover:scale-110"
                                                    title="Enhance with Neural Logic"
                                                >
                                                    {isPromptEnhancing ? <Loader2 size={14} className="animate-spin" /> : <Sparkles size={14} />}
                                                </button>
                                            </div>
                                        </div>
                                        <button 
                                            onClick={() => executeAgent()}
                                            disabled={isExecuting || !input.trim()}
                                            className={`h-[56px] px-8 rounded-2xl font-black uppercase tracking-[0.2em] text-[10px] flex items-center space-x-3 transition-all ${
                                                isExecuting 
                                                ? 'bg-slate-100 text-slate-400 cursor-not-allowed' 
                                                : 'bg-indigo-600 text-white hover:bg-indigo-500 shadow-xl shadow-indigo-100'
                                            }`}
                                        >
                                            {isExecuting ? <Loader2 size={16} className="animate-spin" /> : <Play size={16} />}
                                            <span>Execute</span>
                                        </button>
                                    </div>
                                    
                                    <div className="flex items-center justify-between px-2">
                                        <div className="flex items-center space-x-4">
                                            <div className="flex items-center space-x-1.5 text-[9px] font-black uppercase tracking-widest text-slate-400">
                                                <Globe size={10} />
                                                <span>Grounding: <span className="text-emerald-500">Enabled</span></span>
                                            </div>
                                            <div className="flex items-center space-x-1.5 text-[9px] font-black uppercase tracking-widest text-slate-400">
                                                <Database size={10} />
                                                <span>Storage: <span className="text-indigo-500">Firestore</span></span>
                                            </div>
                                        </div>
                                        <div className="flex items-center space-x-3">
                                            <span className="text-[8px] font-bold text-slate-300 uppercase">System Prompt v4.2</span>
                                            <button className="p-1 hover:bg-slate-50 rounded text-slate-400">
                                                <Code size={12} />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* SIDEBAR: OUTPUT & HISTORY */}
                        <div className="lg:col-span-4 flex flex-col space-y-6 overflow-hidden">
                            {/* Live Output */}
                            <div className="flex-1 bg-white border border-slate-100 rounded-[3rem] p-8 shadow-sm flex flex-col overflow-hidden relative">
                                <div className="flex items-center justify-between mb-6 shrink-0">
                                    <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-400 flex items-center space-x-2">
                                        <Briefcase size={14} />
                                        <span>Execution Result</span>
                                    </h3>
                                    <div className="flex items-center space-x-2">
                                        <button 
                                            onClick={launchInBrowser}
                                            disabled={!currentOutput}
                                            className="p-2 hover:bg-slate-50 rounded-xl text-slate-400 hover:text-indigo-600 transition-colors"
                                            title="Launch in HubNet Browser"
                                        >
                                            <Monitor size={18} />
                                        </button>
                                        <button className="p-2 hover:bg-slate-50 rounded-xl text-slate-400">
                                            <Save size={16} />
                                        </button>
                                    </div>
                                </div>
                                
                                <div ref={scrollRef} className="flex-1 overflow-y-auto no-scrollbar pr-2 space-y-4">
                                    {currentOutput ? (
                                        <div className="space-y-6">
                                            <div className="p-6 bg-slate-50 rounded-[2rem] border border-slate-100 relative group">
                                                <p className="text-xs font-bold leading-relaxed text-slate-700 whitespace-pre-wrap">
                                                    {currentOutput}
                                                </p>
                                            </div>
                                            
                                            <div className="space-y-3">
                                                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Grounding Infrastructure</p>
                                                <div className="flex flex-wrap gap-2">
                                                    {(activeStrategy ? [activeStrategy.name] : ['Vertex Search', 'Neural Link']).map(src => (
                                                        <div key={src} className="px-3 py-1.5 bg-indigo-50 border border-indigo-100 rounded-lg flex items-center space-x-2">
                                                            <Globe size={10} className="text-indigo-400" />
                                                            <span className="text-[9px] font-black text-indigo-600 uppercase tracking-tighter">{src}</span>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="h-full flex flex-col items-center justify-center text-center space-y-6 opacity-30 px-6">
                                            <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center">
                                                <Workflow size={40} className="text-slate-300" />
                                            </div>
                                            <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 leading-relaxed">
                                                Awaiting input to initialize <br /> automation pipeline
                                            </p>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* History */}
                            <div className="h-80 bg-slate-50 rounded-[3rem] border border-slate-100 p-8 flex flex-col overflow-hidden shadow-inner">
                                <div className="flex items-center justify-between mb-6 shrink-0">
                                    <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-400">Strategic History</h3>
                                    <button 
                                        onClick={clearHistory}
                                        className="text-slate-300 hover:text-rose-500 transition-colors"
                                    >
                                        <Trash2 size={14} />
                                    </button>
                                </div>
                                <div className="flex-1 overflow-y-auto space-y-3 no-scrollbar">
                                    {sessions.map(session => (
                                        <div key={session.id} className="p-4 bg-white rounded-2xl border border-slate-100 group hover:shadow-lg transition-all cursor-pointer">
                                            <div className="flex justify-between items-start mb-1">
                                                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">
                                                    {session.timestamp?.toDate ? session.timestamp.toDate().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'Just now'}
                                                </p>
                                                <ArrowRight size={12} className="text-slate-200 group-hover:text-indigo-400 transition-colors" />
                                            </div>
                                            <p className="text-[10px] font-black text-slate-900 uppercase tracking-tight line-clamp-1">
                                                {session.prompt}
                                            </p>
                                        </div>
                                    ))}
                                    {sessions.length === 0 && (
                                        <div className="h-full flex flex-col items-center justify-center text-center opacity-40">
                                            <History size={24} className="mb-2" />
                                            <p className="text-[9px] font-black uppercase tracking-widest">No strategies stored</p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </>
            ) : (
                <div className="bg-white border border-slate-100 rounded-[3rem] p-10 min-h-[600px] shadow-sm animate-in fade-in zoom-in-95 duration-500">
                    <div className="flex items-center justify-between mb-10">
                        <div>
                            <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tighter">Strategic Database</h3>
                            <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mt-1">Cross-referenced execution logs & extracted data</p>
                        </div>
                        <div className="flex items-center space-x-3">
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-300" size={14} />
                                <input 
                                    type="text" 
                                    placeholder="Filter by Niche..." 
                                    className="pl-9 pr-4 py-2 bg-slate-50 border-none rounded-xl text-[10px] font-black uppercase tracking-widest focus:ring-2 focus:ring-indigo-100"
                                />
                            </div>
                            <button className="p-2 bg-slate-900 text-white rounded-xl">
                                <ExternalLink size={16} />
                            </button>
                        </div>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="border-b border-slate-50">
                                    <th className="text-left pb-4 text-[10px] font-black uppercase tracking-widest text-slate-300">Timestamp</th>
                                    <th className="text-left pb-4 text-[10px] font-black uppercase tracking-widest text-slate-300">Prompt / Strategy</th>
                                    <th className="text-left pb-4 text-[10px] font-black uppercase tracking-widest text-slate-300">Output Summary</th>
                                    <th className="text-left pb-4 text-[10px] font-black uppercase tracking-widest text-slate-300">Status</th>
                                    <th className="text-right pb-4 text-[10px] font-black uppercase tracking-widest text-slate-300">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-50">
                                {sessions.map(session => (
                                    <tr key={session.id} className="group hover:bg-slate-50 transition-colors">
                                        <td className="py-6 text-[10px] font-bold text-slate-400 whitespace-nowrap">
                                            {session.timestamp?.toDate ? session.timestamp.toDate().toLocaleDateString() : 'N/A'}
                                        </td>
                                        <td className="py-6">
                                            <p className="text-xs font-black text-slate-900 uppercase tracking-tight">{session.prompt.substring(0, 40)}...</p>
                                            <span className="text-[9px] font-black text-indigo-500 uppercase tracking-widest">Neural Execution</span>
                                        </td>
                                        <td className="py-6">
                                            <p className="text-[11px] text-slate-500 line-clamp-2 max-w-md leading-relaxed">
                                                {session.response}
                                            </p>
                                        </td>
                                        <td className="py-6">
                                            <span className="px-2 py-1 bg-emerald-50 text-emerald-600 text-[8px] font-black uppercase tracking-widest rounded-md border border-emerald-100">
                                                Completed
                                            </span>
                                        </td>
                                        <td className="py-6 text-right">
                                            <button 
                                                onClick={() => deleteSession(session.id!)}
                                                className="p-2 text-slate-300 hover:text-rose-500 transition-colors"
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                                {sessions.length === 0 && (
                                    <tr>
                                        <td colSpan={5} className="py-20 text-center">
                                            <div className="flex flex-col items-center opacity-20">
                                                <Database size={48} className="mb-4" />
                                                <p className="text-[10px] font-black uppercase tracking-widest">Database is empty</p>
                                            </div>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
            {/* BROWSER PREVIEW OVERLAY */}
            <AnimatePresence>
                {showBrowser && (
                    <BrowserPreview 
                        content={browserContent}
                        onClose={() => setShowBrowser(false)}
                    />
                )}
            </AnimatePresence>
        </div>
    );
};

export default VertexAgentLab;
