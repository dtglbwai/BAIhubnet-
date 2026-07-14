import { Zap, Shield, Search, Workflow, Brain, Users, Database, Wrench, Network, Globe, Book, Layers } from 'lucide-react';
import React from 'react';

export interface AgentTool {
    id: string;
    name: string;
    icon: React.ReactNode;
    desc: string;
    category: 'Analysis' | 'Security' | 'Automation' | 'Neural' | 'Interaction';
}

export const agentTools: AgentTool[] = [
    { id: 'browser', name: 'Browser Autopilot', icon: React.createElement(Globe, { size: 12 }), desc: 'Autonomous web navigation & data extraction', category: 'Interaction' },
    { id: 'memory', name: 'Long-Term Memory', icon: React.createElement(Book, { size: 12 }), desc: 'Persistent semantic storage across sessions', category: 'Neural' },
    { id: 'architect', name: 'Project Architect', icon: React.createElement(Layers, { size: 12 }), desc: 'High-level system design & module mapping', category: 'Automation' },
    { id: 'reflection', name: 'Self-Reflection', icon: React.createElement(Brain, { size: 12 }), desc: 'Recursive output refinement & error correction', category: 'Neural' },
    { id: 'planning', name: 'Task Decomposer', icon: React.createElement(Workflow, { size: 12 }), desc: 'Hierarchical goal decomposition & module mapping', category: 'Automation' },
    { id: 'human_loop', name: 'Human-In-Loop', icon: React.createElement(Users, { size: 12 }), desc: 'Checkpoint verification & collaborative steering', category: 'Analysis' },
    { id: 'agentic_rag', name: 'Agentic RAG', icon: React.createElement(Database, { size: 12 }), desc: 'Intelligent retrieval with multi-hop reasoning', category: 'Analysis' },
    { id: 'tool_forge', name: 'Dynamic Tooling', icon: React.createElement(Wrench, { size: 12 }), desc: 'On-the-fly API & script generation for novel tasks', category: 'Automation' },
    { id: 'security_audit', name: 'Mesh Auditor', icon: React.createElement(Shield, { size: 12 }), desc: 'Infrastructure vulnerability & compliance scan', category: 'Security' },
    { id: 'grounding', name: 'Search Uplink', icon: React.createElement(Search, { size: 12 }), desc: 'Real-time grounding via Google Search mesh', category: 'Analysis' },
    { id: 'multi_agent', name: 'Swarm Manager', icon: React.createElement(Network, { size: 12 }), desc: 'Orchestrating concurrent specialized agents', category: 'Automation' },
    { id: 'optimization', name: 'Prompt Scaler', icon: React.createElement(Zap, { size: 12 }), desc: 'Efficiency scaling & token density optimization', category: 'Neural' }
];
