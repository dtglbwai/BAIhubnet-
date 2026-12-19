import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, Reorder } from 'motion/react';
import { 
    Video, FileText, Settings, 
    Sparkles, Network, PanelsTopLeft, Film, TrendingUp,
    Search, Bot, Cpu, Brain, Terminal, Youtube,
    Zap, Activity, Mic, Mic2, Type, PenTool, Music, Star, Moon,
    Shapes, Image as ImageIcon, Eye, Scroll, Paintbrush,
    MessageSquare, Palette, Atom, Workflow, Code2, ShieldCheck, Shield,
    Layout, Target, Layers, Scale, Stethoscope, Pill, Car, Truck, Telescope, Briefcase, Flag, Megaphone, HeartPulse, Github, Landmark, GraduationCap, Scissors, LayoutGrid,
    Cloud, Fish, Compass, Globe, Wrench, Map as LucideMap, Package,
    Users, User, Link2, ShieldAlert, Fingerprint,
    Microchip, BookOpen, Code, Database, FileSpreadsheet,
    Calculator, Award, CheckCircle, Download, Play, Send, BrainCircuit,
    ChevronDown, ChevronLeft, ChevronRight, LayoutDashboard
} from 'lucide-react';

// Components
import Dashboard from './views/Dashboard';
import KlingEngine from './views/KlingEngine';
import GammaEngine from './views/GammaEngine';
import RorkEngine from './views/RorkEngine';
import ComicEngine from './views/ComicEngine';
import SteveEngine from './views/SteveEngine';
import TimesFMEngine from './views/TimesFMEngine';
import UserSettings from './views/UserSettings';
import SecretRepository from './views/SecretRepository';
import GitHubLab from './views/GitHubLab';
import CompetitorXRay from './views/CompetitorXRay';
import LangChainLab from './views/LangChainLab';
import DesignStudio from './views/DesignStudio';
import KimiConsole from './views/KimiConsole';
import QuantumLab from './views/QuantumLab';
import BAIhubnetConsole from './views/BAIhubnetConsole';
import PromptArchitect from './views/PromptArchitect';
import RealtimeOps from './views/RealtimeOps';
import ComplianceCenter from './views/ComplianceCenter';
import SyntaxIDE from './views/SyntaxIDE';
import GLMConsole from './views/GLMConsole';
import ProjectCentral from './views/ProjectCentral';
import ApolloIntelligence from './views/ApolloIntelligence';
import NeuralStudio from './views/NeuralStudio';
import AtlassianHub from './views/AtlassianHub';
import AazurixLab from './views/AazurixLab';
import ClaudeHub from './views/ClaudeHub';
import ClaudeShipLab from './views/ClaudeShipLab';
import AIEngineeringRoadmap from './views/AIEngineeringRoadmap';
import FPSStatementGenerator from './views/FPSStatementGenerator';
import IDroidGuide from './views/IDroidGuide';
import AntigravityLab from './views/AntigravityLab';
import HermesLab from './views/HermesLab';
import SystemDesignRoadmap from './views/SystemDesignRoadmap';
import ClaudeLearningHub from './views/ClaudeLearningHub';
import GeminiHub from './views/GeminiHub';
import DeepSeekHub from './views/DeepSeekHub';
import HynxEngine from './views/HynxEngine';
import HappyHorseHub from './views/HappyHorseHub';
import AstrologyAILab from './views/AstrologyAILab';
import ResourceBoyHub from './views/ResourceBoyHub';
import ProductivityLab from './views/ProductivityLab';
import MarketingLab from './views/MarketingLab';
import AutomationHub from './views/AutomationHub';
import LegalAILab from './views/LegalAILab';
import MedicalAILab from './views/MedicalAILab';
import PharmacyLab from './views/PharmacyLab';
import AutomobileLab from './views/AutomobileLab';
import ComputerScienceLab from './views/ComputerScienceLab';
import ElectronicsLab from './views/ElectronicsLab';
import AstronomyLab from './views/AstronomyLab';
import BitwardenLab from './views/BitwardenLab';
import DupDubLab from './views/DupDubLab';
import N8NLab from './views/N8NLab';
import ZohoLab from './views/ZohoLab';
import AIHub from './views/AIHub';
import AIBlueprintLab from './views/AIBlueprintLab';
import IndiaAILab from './views/IndiaAILab';
import BharatCloudAILab from './views/BharatCloudAILab';
import SakanaAILab from './views/SakanaAILab';
import Be10xLab from './views/Be10xLab';
import LogisticsLab from './views/LogisticsLab';
import VertexAgentLab from './views/VertexAgentLab';
import GlobalAIExplorer from './views/GlobalAIExplorer';
import GlobalToolHub from './views/GlobalToolHub';
import Travolop from './views/Travolop';
import JobAutomationLab from './views/JobAutomationLab';
import GoogleAgenticAI from './views/GoogleAgenticAI';
import Truefintrade from './views/Truefintrade';
import AugustAIPharmacy from './views/AugustAIPharmacy';
import CyberSecurityLab from './views/CyberSecurityLab';
import HardwareFirmwareLab from './views/HardwareFirmwareLab';
import TerminalConsole from './views/TerminalConsole';
import ElevenLabsLab from './views/ElevenLabsLab';
import ChatGPTLab from './views/ChatGPTLab';
import AdsLab from './views/AdsLab';
import TrueMedLab from './views/TrueMedLab';
import GitHubSegments from './views/GitHubSegments';
import GovAILab from './views/GovAILab';
import GlobalAIForceHub from './views/GlobalAIForceHub';
import AgentConsole from './views/AgentConsole';
import ToruHub from './views/ToruHub';
import TorLink from './views/TorLink';
import AnupamTechieConsole from './views/AnupamTechieConsole';
import ParkerLeadGen from './views/ParkerLeadGen';
import ShadowBrokerVault from './views/ShadowBrokerVault';
import SkillwynHub from './views/SkillwynHub';
import UIDGenerator from './views/UIDGenerator';
import TokenReducer from './views/TokenReducer';
import ArchitectureLab from './views/ArchitectureLab';
import MahanAgentHub from './views/MahanAgentHub';
import PalomasAcademyHub from './views/PalomasAcademyHub';
import PreethiDevOpsHub from './views/PreethiDevOpsHub';
import ArucodeHub from './views/ArucodeHub';
import AIGeekAdvisorHub from './views/AIGeekAdvisorHub';
import SkTechDevHub from './views/SkTechDevHub';
import MariahBrunnerHub from './views/MariahBrunnerHub';
import MedviAIHub from './views/MedviAIHub';
import PublicAPIsHub from './views/PublicAPIsHub';
import SanskarPrajapatiHub from './views/SanskarPrajapatiHub';
import ExcelwithakHub from './views/ExcelwithakHub';
import PrimaryDashboard from './views/PrimaryDashboard';
import NetworkingHub from './views/NetworkingHub';
import AnalyticsConsole from './views/AnalyticsConsole';
import CodeToolsHub from './views/CodeToolsHub';
import AgenticDashboard from './views/AgenticDashboard';
import VideoCreationHub from './views/VideoCreationHub';
import GeoAxisLab from './views/GeoAxisLab';
import PillooAILabView from './views/PillooAILabView';
import VPNGuiderLabView from './views/VPNGuiderLabView';
import OmniRouteLabView from './views/OmniRouteLabView';
import TopAIToolsHubView from './views/TopAIToolsHubView';
import HiggsfieldAILabView from './views/HiggsfieldAILabView';
import YTSpeedrunLabView from './views/YTSpeedrunLabView';
import EducationLab from './views/EducationLab';
import AILongVideoCreator from './views/AILongVideoCreator';
import AWSConceptsLab from './views/AWSConceptsLab';
import FreeAdCopyLab from './views/FreeAdCopyLab';
import GenSparkLab from './views/GenSparkLab';
import AIAnatomyLab from './views/AIAnatomyLab';
import AIBattleLab from './views/AIBattleLab';
import MCPConnectorLab from './views/MCPConnectorLab';
import AITermsLab from './views/AITermsLab';
import AgenticRoadmapLab from './views/AgenticRoadmapLab';
import AIToolsHub from './views/AIToolsHub';
import BancsCoreLab from './views/BancsCoreLab';
import ProductivityToolsHub from './views/ProductivityToolsHub';
import AIUseCasesLab from './views/AIUseCasesLab';
import AIComparisonsLab from './views/AIComparisonsLab';
import ClaudeFable5Lab from './views/ClaudeFable5Lab';
import AIGuardrailsLab from './views/AIGuardrailsLab';
import AIFactoryStackLab from './views/AIFactoryStackLab';
import ThreeLevelsOfClaudeLab from './views/ThreeLevelsOfClaudeLab';
import RAGEvolutionLab from './views/RAGEvolutionLab';
import NotebookLMLab from './views/NotebookLMLab';

import AnthropicSecurityLab from './views/AnthropicSecurityLab';
import AffinityStudioHub from './views/AffinityStudioHub';
import AssistiveAILab from './views/AssistiveAILab';
import BroadcomAILab from './views/BroadcomAILab';
import MasterclassHub from './views/MasterclassHub';
import PoeHub from './views/PoeHub';
import StockPilotLab from './views/StockPilotLab';
import VertexAgentConsole from './views/VertexAgentConsole';
import YouTubeChannelViewer from './views/YouTubeChannelViewer';
import LamaxaiLab from './views/LamaxaiLab';
import AimasteryLab from './views/AimasteryLab';
import SolsetCRM from './views/SolsetCRM';
import NiyitechLab from './views/NiyitechLab';
import VisionaryCuts from './views/VisionaryCuts';
import BharatCloudAIGridView from './views/BharatCloudAIGridView';
import ClaudeAgenticOS from './views/ClaudeAgenticOS';
import SoftrStudio from './views/SoftrStudio';
import AiAutomationLab from './views/AiAutomationLab';
import AiResourceHub from './views/AiResourceHub';
import MasterConsole from './views/MasterConsole';
import YoutubeAutomationLab from './views/YoutubeAutomationLab';
import HardwareSpecs from './views/HardwareSpecs';
import WiFiSensingLab from './views/WiFiSensingLab';
import HttpSmsGatewayLab from './views/HttpSmsGatewayLab';
import GLM5Engine from './views/GLM5Engine';
import AgenticProductivityHub from './views/AgenticProductivityHub';
import AIStackLab from './views/AIStackLab';
import SeoAiDashboard from './views/SeoAiDashboard';
import IntelligenceLayersDashboard from './views/IntelligenceLayersDashboard';
import CvTipsDashboard from './views/CvTipsDashboard';
import VideoPitcherDashboard from './views/VideoPitcherDashboard';
import WhatsAppMarketingDashboard from './views/WhatsAppMarketingDashboard';
import CyberScamAwareness from './views/CyberScamAwareness';
import AgenticAIFramework from './views/AgenticAIFramework';
import KartikNaiduSaaSModel from './views/KartikNaiduSaaSModel';
import ScrollWorld from './views/ScrollWorld';
import AgentSkillsLab from './views/AgentSkillsLab';
import AiRoadmapLab from './views/AiRoadmapLab';
import LlmRagAgentComparison from './views/LlmRagAgentComparison';
import VidBeeDownloader from './views/VidBeeDownloader';
import ManimLab from './views/ManimLab';
import DmAutomationHub from './views/DmAutomationHub';
import HermesAgent from './views/HermesAgent';
import NvidiaBuildLab from './views/NvidiaBuildLab';
import WixelAILab from './views/WixelAILab';
import MtwAwards from './views/MtwAwards';
import Sidebar from './components/Sidebar';

import { View } from './types';
import { AuthButton } from './components/Auth';
import { ErrorBoundary } from './components/ErrorBoundary';

const BaiHubnetLogo: React.FC<{ onClick?: () => void }> = ({ onClick }) => {
    return (
        <div onClick={onClick} className="flex items-center space-x-2.5 select-none cursor-pointer group">
            {/* Logo Emblem */}
            <div className="relative w-10 h-10 flex items-center justify-center">
                {/* Glow Background */}
                <div className="absolute inset-0 bg-gradient-to-tr from-amber-500 to-indigo-600 rounded-xl blur-md opacity-40 group-hover:opacity-75 transition-opacity duration-500" />
                
                {/* Inner Border Shape */}
                <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-[#1a1c2e] to-slate-900 rounded-xl border-2 border-white/30 flex items-center justify-center shadow-[inset_0_0_15px_rgba(255,255,255,0.2),0_10px_25px_rgba(0,0,0,0.6)] transition-transform duration-300 group-hover:scale-105 group-hover:border-amber-500/60">
                    {/* Futuristic Geometric Lines */}
                    <div className="absolute top-1 right-1 w-2 h-2 border-t-2 border-r-2 border-amber-400 rounded-tr" />
                    <div className="absolute bottom-1 left-1 w-2 h-2 border-b-2 border-l-2 border-indigo-400 rounded-bl" />
                    
                    {/* Centered Monogram B */}
                    <span className="text-2xl font-black tracking-tighter bg-gradient-to-tr from-cyan-400 via-fuchsia-500 to-yellow-400 bg-clip-text text-transparent italic leading-none select-none drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)]">
                        B
                    </span>
                </div>
                
                {/* Orbital Node Dot */}
                <div className="absolute -top-1 -right-1 w-2 h-2 bg-amber-400 rounded-full border border-[#0f111e] shadow-sm animate-pulse" />
            </div>
            
            {/* Logo Text */}
            <div className="flex flex-col">
                <div className="flex items-center space-x-1">
                    <span className="text-sm font-black tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-slate-100 via-slate-200 to-slate-400 uppercase italic">
                        BAI
                    </span>
                    <span className="text-sm font-black tracking-widest text-amber-400 uppercase italic relative">
                        HUBNET
                        <span className="absolute left-0 right-0 -bottom-0.5 h-[1px] bg-gradient-to-r from-amber-400/0 via-amber-400/40 to-indigo-400/0" />
                    </span>
                </div>
                <span className="text-[9px] font-bold tracking-[0.25em] text-slate-500 uppercase leading-none mt-0.5">
                    INTELLIGENCE NET
                </span>
            </div>
        </div>
    );
};

const GenericView = ({ title }: { title: string }) => (
    <div className="bg-white rounded-[3rem] p-12 shadow-sm border border-slate-100 min-h-[60vh] flex flex-col items-center justify-center text-center space-y-6">
        <div className="w-24 h-24 bg-blue-50 text-blue-600 rounded-[2.5rem] flex items-center justify-center">
            <Sparkles size={48} className="animate-pulse" />
        </div>
        <div className="space-y-2">
            <h2 className="text-3xl font-black uppercase tracking-tighter text-slate-900">{title} ENGINE</h2>
            <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">AI-Powered Creative Processing v1.0</p>
        </div>
        <div className="max-w-md w-full p-8 bg-slate-300 rounded-3xl border border-slate-400/20 italic text-slate-500 font-medium">
            "Initializing neural weights for {title.toLowerCase()} synthesis..."
        </div>
    </div>
);

const llmCatalog = [
    {
        id: 'chatgpt',
        name: 'ChatGPT',
        icon: <Bot size={7} strokeWidth={2.5} />,
        color: 'text-emerald-500',
        modules: [
            { id: 'o1_preview', name: 'o1-preview', desc: 'Reasoning' },
            { id: 'gpt_4o', name: 'GPT-4o', desc: 'Omni' },
            { id: 'gpt_4_turbo', name: 'GPT-4 Turbo', desc: 'Creative' }
        ]
    },
    {
        id: 'claude',
        name: 'Claude',
        icon: <Brain size={7} strokeWidth={2.5} />,
        color: 'text-orange-500',
        modules: [
            { id: 'claude_5_fable', name: 'Claude 5 Fable', desc: 'Reasoning Frontier' },
            { id: 'claude_5_mythos', name: 'Claude 5 Mythos', desc: 'Secure Govt' },
            { id: 'claude_4_8_opus', name: 'Claude 4.8 Opus', desc: 'Deep Strategy' },
            { id: 'claude_4_6_sonnet', name: 'Claude 4.6 Sonnet', desc: 'Workhorse' },
            { id: 'claude_4_5_haiku', name: 'Claude 4.5 Haiku', desc: 'Fast Tooling' }
        ]
    },
    {
        id: 'gemini',
        name: 'Gemini',
        icon: <Sparkles size={7} strokeWidth={2.5} />,
        color: 'text-blue-500',
        modules: [
            { id: 'gemini_2_pro', name: 'Gemini 2.0 Pro', desc: 'Ultimate Logic' },
            { id: 'gemini_2_flash', name: 'Gemini 2.0 Flash', desc: 'Sub-second Speed' },
            { id: 'gemini_1_5_pro', name: 'Gemini 1.5 Pro', desc: 'Long Context' }
        ]
    },
    {
        id: 'kimi',
        name: 'Kimi',
        icon: <MessageSquare size={7} strokeWidth={2.5} />,
        color: 'text-indigo-500',
        modules: [
            { id: 'kimi_v1', name: 'Kimi v1.0', desc: 'Smart Assistant' },
            { id: 'kimi_ultra', name: 'Kimi Ultra', desc: 'Large Context' }
        ]
    },
    {
        id: 'glm',
        name: 'GLM',
        icon: <Cpu size={7} strokeWidth={2.5} />,
        color: 'text-purple-500',
        modules: [
            { id: 'glm_5', name: 'GLM-5', desc: 'Multi-modal' },
            { id: 'glm_4_all', name: 'GLM-4 All', desc: 'Universal' }
        ]
    },
    {
        id: 'deepseek',
        name: 'DeepSeek',
        icon: <Code2 size={14} strokeWidth={2.5} />,
        color: 'text-cyan-500',
        modules: [
            { id: 'deepseek_v3', name: 'DeepSeek V3', desc: 'Reasoning' },
            { id: 'deepseek_coder', name: 'DeepSeek Coder', desc: 'Programming' }
        ]
    },
    {
        id: 'hynx',
        name: 'Hynx',
        icon: <Zap size={14} strokeWidth={2.5} />,
        color: 'text-indigo-500',
        modules: [
            { id: 'hynx_1_pro', name: 'Hynx-1 Pro', desc: 'SOTA Multimodal' },
            { id: 'hynx_1_lite', name: 'Hynx-1 Lite', desc: 'Fast Efficiency' }
        ]
    },
    {
        id: 'happy_horse',
        name: 'Happy Horse',
        icon: <Star size={14} strokeWidth={2.5} />,
        color: 'text-orange-500',
        modules: [
            { id: 'hh_1_1_ai', name: 'Happy Horse 1.1', desc: 'Creative SOTA' },
            { id: 'hh_1_lite', name: 'HH-1 Lite', desc: 'Fast Gen' }
        ]
    },
    {
        id: 'astrology_ai',
        name: 'AstroAI',
        icon: <Moon size={14} strokeWidth={2.5} />,
        color: 'text-purple-500',
        modules: [
            { id: 'astro_v1', name: 'Astro-1.1', desc: 'Celestial Logic' },
            { id: 'astro_pro', name: 'Astro Pro', desc: 'Chart Specialist' }
        ]
    },
    {
        id: 'resource_boy',
        name: 'Resource Boy',
        icon: <Layout size={14} strokeWidth={2.5} />,
        color: 'text-blue-500',
        modules: [
            { id: 'rb_free', name: 'Free Library', desc: 'Mockups & Fonts' },
            { id: 'rb_premium', name: 'Premium Hub', desc: 'Exclusive Assets' }
        ]
    },
    {
        id: 'productivity_ai',
        name: 'Momentum AI',
        icon: <Target size={14} strokeWidth={2.5} />,
        color: 'text-indigo-500',
        modules: [
            { id: 'prod_v1', name: 'Scheduler Pro', desc: 'Time Mastery' },
            { id: 'prod_doc', name: 'Doc Intel', desc: 'Semantic Drafting' }
        ]
    },
    {
        id: 'marketing_ai',
        name: 'Influence AI',
        icon: <Sparkles size={14} strokeWidth={2.5} />,
        color: 'text-rose-500',
        modules: [
            { id: 'mkt_voice', name: 'Voice Engine', desc: 'Brand Consistency' },
            { id: 'mkt_social', name: 'Social Arch', desc: 'Viral Predictor' }
        ]
    }
];

const App: React.FC = () => {
    const [currentView, setCurrentView] = useState<View>('primary_dashboard');
    const scrollContainerRef = useRef<HTMLDivElement>(null);

    const scrollLeft = () => {
        if (scrollContainerRef.current) {
            scrollContainerRef.current.scrollBy({ left: -160, behavior: 'smooth' });
        }
    };

    const scrollRight = () => {
        if (scrollContainerRef.current) {
            scrollContainerRef.current.scrollBy({ left: 160, behavior: 'smooth' });
        }
    };

    const [searchQuery, setSearchQuery] = useState('');
    const [selectedLLM, setSelectedLLM] = useState(llmCatalog[0]);
    const [selectedModule, setSelectedModule] = useState(llmCatalog[0].modules[0]);
    const [isLLMMenuOpen, setIsLLMMenuOpen] = useState(false);
    const [isProcessing, setIsProcessing] = useState(false);

    interface NavItem {
        id: View;
        label: string;
        icon: React.ReactNode;
        color: string;
        bg: string;
    }

    const [navItems, setNavItems] = useState<NavItem[]>([
        { id: 'primary_dashboard', label: 'Dashboard', icon: <Layers size={18} strokeWidth={2.5} />, color: 'text-amber-500', bg: 'bg-white' },
        { id: 'ai_resource_hub', label: 'AI Resource Hub', icon: <Cpu size={18} strokeWidth={2.5} />, color: 'text-indigo-500', bg: 'bg-white' },
        { id: 'agent_console', label: 'Agent Console', icon: <Cpu size={18} strokeWidth={2.5} />, color: 'text-amber-400', bg: 'bg-white' },
        { id: 'mahan_hub', label: 'Mahan Hub', icon: <Sparkles size={18} strokeWidth={2.5} fill="currentColor" />, color: 'text-indigo-500', bg: 'bg-white' },
        { id: 'palomas_hub', label: 'Palomas AI', icon: <BookOpen size={18} strokeWidth={2.5} />, color: 'text-indigo-500', bg: 'bg-white' },
        { id: 'preethi_devops_hub', label: 'Preethi DevOps', icon: <Terminal size={18} strokeWidth={2.5} />, color: 'text-emerald-500', bg: 'bg-white' },
        { id: 'arucode_hub', label: 'Arucode Hub', icon: <Code size={18} strokeWidth={2.5} />, color: 'text-sky-500', bg: 'bg-white' },
        { id: 'sk_techdev_hub', label: 'Sk.TechDev', icon: <Database size={18} strokeWidth={2.5} />, color: 'text-emerald-500', bg: 'bg-white' },
        { id: 'mariah_brunner_hub', label: 'Mariah Brunner', icon: <Sparkles size={18} strokeWidth={2.5} />, color: 'text-pink-500', bg: 'bg-white' },
        { id: 'medvi_ai_hub', label: 'Medvi AI', icon: <Stethoscope size={18} strokeWidth={2.5} />, color: 'text-teal-500', bg: 'bg-white' },
        { id: 'public_apis_hub', label: 'Public APIs', icon: <Database size={18} strokeWidth={2.5} />, color: 'text-cyan-500', bg: 'bg-white' },
        { id: 'excelwithak_hub', label: 'Excelwithak', icon: <FileSpreadsheet size={18} strokeWidth={2.5} />, color: 'text-emerald-500', bg: 'bg-white' },
        { id: 'sanskar_prajapati_hub', label: 'Sanskar Prajapati', icon: <Layout size={18} strokeWidth={2.5} />, color: 'text-amber-500', bg: 'bg-white' },
        { id: 'skillwyn_hub', label: 'Skillwyn Hub', icon: <GraduationCap size={18} strokeWidth={2.5} />, color: 'text-violet-500', bg: 'bg-white' },
        { id: 'aigeek_advisor_hub', label: 'AI Geek Advisor', icon: <Brain size={18} strokeWidth={2.5} />, color: 'text-amber-500', bg: 'bg-white' },
        { id: 'toru_hub', label: 'Toru AI', icon: <Bot size={18} strokeWidth={2.5} />, color: 'text-indigo-500', bg: 'bg-white' },
        { id: 'architecture_lab', label: 'Arch Lab', icon: <Layout size={18} strokeWidth={2.5} />, color: 'text-indigo-400', bg: 'bg-white' },
        { id: 'token_reducer', label: 'Token Reducer', icon: <Zap size={18} strokeWidth={2.5} />, color: 'text-amber-400', bg: 'bg-white' },
        { id: 'uid_generator', label: 'UID Generator', icon: <Fingerprint size={18} strokeWidth={2.5} />, color: 'text-indigo-400', bg: 'bg-white' },
        { id: 'parker_leadgen', label: 'LeadGen Lab', icon: <Users size={18} strokeWidth={2.5} />, color: 'text-indigo-400', bg: 'bg-white' },
        { id: 'shadow_broker_vault', label: 'Shadow Vault', icon: <ShieldAlert size={18} strokeWidth={2.5} />, color: 'text-emerald-400', bg: 'bg-white' },
        { id: 'anupam_techie', label: 'Anupam Techie', icon: <User size={18} strokeWidth={2.5} />, color: 'text-amber-400', bg: 'bg-white' },
        { id: 'torlink', label: 'TorLink Hub', icon: <Link2 size={18} strokeWidth={2.5} />, color: 'text-indigo-400', bg: 'bg-white' },
        { id: 'force_hub', label: 'AI Force Hub', icon: <Zap size={18} strokeWidth={2.5} fill="currentColor" />, color: 'text-amber-400', bg: 'bg-white' },
        { id: 'resource_boy', label: 'Resource Boy', icon: <Layout size={18} strokeWidth={2.5} />, color: 'text-blue-500', bg: 'bg-white' },
        { id: 'productivity_lab', label: 'Productivity', icon: <Target size={18} strokeWidth={2.5} />, color: 'text-indigo-500', bg: 'bg-white' },
        { id: 'marketing_lab', label: 'Marketing AI', icon: <Sparkles size={18} strokeWidth={2.5} />, color: 'text-rose-500', bg: 'bg-white' },
        { id: 'chatgpt_lab', label: 'ChatGPT Lab', icon: <Bot size={18} strokeWidth={2.5} />, color: 'text-emerald-500', bg: 'bg-white' },
        { id: 'ads_lab', label: 'AdTech Lab', icon: <Megaphone size={18} strokeWidth={2.5} />, color: 'text-blue-500', bg: 'bg-white' },
        { id: 'astrology_ai_lab', label: 'Astrology AI', icon: <Moon size={18} strokeWidth={2.5} />, color: 'text-purple-500', bg: 'bg-white' },
        { id: 'happy_horse', label: 'Happy Horse', icon: <Star size={18} strokeWidth={2.5} fill="currentColor" />, color: 'text-orange-500', bg: 'bg-white' },
        { id: 'hynx', label: 'Hynx AI', icon: <Zap size={18} strokeWidth={2.5} fill="currentColor" />, color: 'text-indigo-500', bg: 'bg-white' },
        { id: 'india_ai_lab', label: 'Bharat AI', icon: <Flag size={18} strokeWidth={2.5} />, color: 'text-orange-500', bg: 'bg-white' },
        { id: 'bharat_cloud_ai', label: 'BharatCloud AI', icon: <Cloud size={18} strokeWidth={2.5} />, color: 'text-blue-500', bg: 'bg-white' },
        { id: 'sakana_ai', label: 'Sakana AI', icon: <Fish size={18} strokeWidth={2.5} />, color: 'text-rose-500', bg: 'bg-white' },
        { id: 'be10x_ai', label: 'Be10x AI', icon: <Zap size={18} strokeWidth={2.5} fill="currentColor" />, color: 'text-emerald-500', bg: 'bg-white' },
        { id: 'vertex_agent', label: 'Strategic AI', icon: <Sparkles size={18} strokeWidth={2.5} />, color: 'text-amber-500', bg: 'bg-white' },
        { id: 'logistics_lab', label: 'Logistics AI', icon: <Truck size={18} strokeWidth={2.5} />, color: 'text-blue-500', bg: 'bg-white' },
        { id: 'global_ai', label: 'Global AI', icon: <Globe size={18} strokeWidth={2.5} />, color: 'text-indigo-500', bg: 'bg-white' },
        { id: 'global_tool_hub', label: 'Global Tools', icon: <Wrench size={18} strokeWidth={2.5} />, color: 'text-slate-700', bg: 'bg-white' },
        { id: 'travolop', label: 'Travolop', icon: <Compass size={18} strokeWidth={2.5} />, color: 'text-emerald-500', bg: 'bg-white' },
        { id: 'google_agentic_ai', label: 'Vertex AI', icon: <Bot size={18} strokeWidth={2.5} />, color: 'text-blue-500', bg: 'bg-white' },
        { id: 'truefintrade', label: 'Truefintrade', icon: <TrendingUp size={18} strokeWidth={2.5} />, color: 'text-emerald-500', bg: 'bg-white' },
        { id: 'august_ai_pharmacy', label: 'August AI', icon: <Pill size={18} strokeWidth={2.5} />, color: 'text-rose-500', bg: 'bg-white' },
        { id: 'hardware_firmware_lab', label: 'Firmware Lab', icon: <Microchip size={18} strokeWidth={2.5} />, color: 'text-amber-500', bg: 'bg-white' },
        { id: 'cyber_security_lab', label: 'Security Lab', icon: <Shield size={18} strokeWidth={2.5} />, color: 'text-blue-500', bg: 'bg-white' },
        { id: 'anthropic_security_lab', label: 'Anthropic Security', icon: <ShieldCheck size={18} strokeWidth={2.5} />, color: 'text-indigo-500', bg: 'bg-white' },
        { id: 'pillooai', label: 'Pilloo AI', icon: <Calculator size={18} strokeWidth={2.5} />, color: 'text-emerald-500', bg: 'bg-white' },
        { id: 'vpnguider_lab', label: 'VPN Guider', icon: <ShieldCheck size={18} strokeWidth={2.5} />, color: 'text-blue-500', bg: 'bg-white' },
        { id: 'omniroute_lab', label: 'OmniRoute', icon: <Cpu size={18} strokeWidth={2.5} />, color: 'text-indigo-500', bg: 'bg-white' },
        { id: 'top_ai_tools_hub', label: 'AI Tools', icon: <LayoutGrid size={18} strokeWidth={2.5} />, color: 'text-amber-500', bg: 'bg-white' },
        { id: 'higgsfield_ai_lab', label: 'Higgsfield AI', icon: <Video size={18} strokeWidth={2.5} />, color: 'text-indigo-500', bg: 'bg-white' },
        { id: 'ytspeedrun_lab', label: 'YT Speedrun', icon: <Sparkles size={18} strokeWidth={2.5} />, color: 'text-amber-500', bg: 'bg-white' },
        { id: 'job_automation_lab', label: 'JobFlow AI', icon: <Briefcase size={18} strokeWidth={2.5} />, color: 'text-blue-500', bg: 'bg-white' },
        { id: 'ai_blueprint_lab', label: 'AI Blueprint', icon: <Brain size={18} strokeWidth={2.5} />, color: 'text-slate-700', bg: 'bg-white' },
        { id: 'ai_hub', label: 'AI Hub', icon: <Bot size={18} strokeWidth={2.5} />, color: 'text-indigo-500', bg: 'bg-white' },
        { id: 'zoho_lab', label: 'Zoho Lab', icon: <Briefcase size={18} strokeWidth={2.5} />, color: 'text-red-500', bg: 'bg-white' },
        { id: 'n8n_lab', label: 'n8n Lab', icon: <Workflow size={18} strokeWidth={2.5} />, color: 'text-orange-500', bg: 'bg-white' },
        { id: 'dupdub_lab', label: 'DupDub Lab', icon: <Mic2 size={18} strokeWidth={2.5} />, color: 'text-pink-500', bg: 'bg-white' },
        { id: 'bitwarden_lab', label: 'Bitwarden Lab', icon: <Shield size={18} strokeWidth={2.5} />, color: 'text-blue-600', bg: 'bg-white' },
        { id: 'astronomy_lab', label: 'Space Lab', icon: <Telescope size={18} strokeWidth={2.5} />, color: 'text-slate-700', bg: 'bg-white' },
        { id: 'electronics_lab', label: 'Electronics', icon: <Cpu size={18} strokeWidth={2.5} />, color: 'text-amber-500', bg: 'bg-white' },
        { id: 'computer_science_lab', label: 'CS Lab', icon: <Code2 size={18} strokeWidth={2.5} />, color: 'text-indigo-500', bg: 'bg-white' },
        { id: 'automobile_lab', label: 'Automobile Lab', icon: <Car size={18} strokeWidth={2.5} />, color: 'text-blue-500', bg: 'bg-white' },
        { id: 'pharmacy_lab', label: 'Pharmacy Lab', icon: <Pill size={18} strokeWidth={2.5} />, color: 'text-emerald-500', bg: 'bg-white' },
        { id: 'truemed_lab', label: 'TrueMed+', icon: <HeartPulse size={18} strokeWidth={2.5} />, color: 'text-blue-500', bg: 'bg-white' },
        { id: 'github_segments', label: 'Repo Hub', icon: <Github size={18} strokeWidth={2.5} />, color: 'text-slate-700', bg: 'bg-white' },
        { id: 'gov_ai_lab', label: 'Policy Hub', icon: <Landmark size={18} strokeWidth={2.5} />, color: 'text-red-500', bg: 'bg-white' },
        { id: 'medical_ai_lab', label: 'Medical AI Lab', icon: <Stethoscope size={18} strokeWidth={2.5} />, color: 'text-red-500', bg: 'bg-white' },
        { id: 'legal_ai_lab', label: 'Legal AI Lab', icon: <Scale size={18} strokeWidth={2.5} />, color: 'text-slate-700', bg: 'bg-white' },
        { id: 'automation_hub', label: 'Automation', icon: <Workflow size={18} strokeWidth={2.5} />, color: 'text-orange-500', bg: 'bg-white' },
        { id: 'claude_hub', label: 'Claude 43', icon: <Sparkles size={18} strokeWidth={2.5} />, color: 'text-orange-500', bg: 'bg-white' },
        { id: 'claude_learning_hub', label: 'Claude Learn', icon: <GraduationCap size={18} strokeWidth={2.5} />, color: 'text-orange-400', bg: 'bg-white' },
        { id: 'kimi', label: 'Kimi', icon: <MessageSquare size={18} strokeWidth={2.5} />, color: 'text-indigo-500', bg: 'bg-white' },
        { id: 'architect', label: 'Architect', icon: <Workflow size={18} strokeWidth={2.5} />, color: 'text-indigo-500', bg: 'bg-white' },
        { id: 'quantum', label: 'Quantum', icon: <Atom size={18} strokeWidth={2.5} />, color: 'text-blue-500', bg: 'bg-white' },
        { id: 'ops', label: 'Ops', icon: <Activity size={18} strokeWidth={2.5} />, color: 'text-emerald-500', bg: 'bg-white' },
        { id: 'syntax', label: 'Syntax', icon: <Code2 size={18} strokeWidth={2.5} />, color: 'text-slate-700', bg: 'bg-white' },
        { id: 'project', label: 'Project', icon: <Layout size={18} strokeWidth={2.5} />, color: 'text-blue-500', bg: 'bg-white' },
        { id: 'glm', label: 'GLM-5', icon: <Cpu size={18} strokeWidth={2.5} />, color: 'text-indigo-500', bg: 'bg-white' },
        { id: 'apollo', label: 'Apollo', icon: <Target size={18} strokeWidth={2.5} />, color: 'text-orange-500', bg: 'bg-white' },
        { id: 'neural', label: 'Neural', icon: <Brain size={18} strokeWidth={2.5} />, color: 'text-purple-500', bg: 'bg-white' },
        { id: 'atlassian', label: 'Atlassian', icon: <Layers size={18} strokeWidth={2.5} />, color: 'text-blue-600', bg: 'bg-white' },
        { id: 'aazurix', label: 'Aazurix', icon: <Zap size={18} strokeWidth={2.5} />, color: 'text-indigo-600', bg: 'bg-white' },
        { id: 'compliance', label: 'Ethics', icon: <ShieldCheck size={18} strokeWidth={2.5} />, color: 'text-blue-500', bg: 'bg-white' },
        { id: 'studio', label: 'Studio', icon: <Palette size={18} strokeWidth={2.5} />, color: 'text-indigo-500', bg: 'bg-white' },
        { id: 'lab', label: 'Lab', icon: <Cpu size={18} strokeWidth={2.5} />, color: 'text-blue-500', bg: 'bg-white' },
        { id: 'rork', label: 'Nexus', icon: <Network size={18} strokeWidth={2.5} />, color: 'text-blue-400', bg: 'bg-white' },
        { id: 'steve', label: 'Steve', icon: <Film size={18} strokeWidth={2.5} />, color: 'text-orange-400', bg: 'bg-white' },
        { id: 'timesfm', label: 'Forecast', icon: <TrendingUp size={18} strokeWidth={2.5} />, color: 'text-emerald-400', bg: 'bg-white' },
        { id: 'typography', label: 'Typography', icon: <Type size={18} strokeWidth={2.5} />, color: 'text-blue-500', bg: 'bg-white' },
        { id: 'calligraphy', label: 'Calligraphy', icon: <PenTool size={18} strokeWidth={2.5} />, color: 'text-indigo-500', bg: 'bg-white' },
        { id: 'soundography', label: 'Sound', icon: <Music size={18} strokeWidth={2.5} />, color: 'text-purple-500', bg: 'bg-white' },
        { id: 'iconography', label: 'Icons', icon: <Shapes size={18} strokeWidth={2.5} />, color: 'text-pink-500', bg: 'bg-white' },
        { id: 'pictography', label: 'Picts', icon: <ImageIcon size={18} strokeWidth={2.5} />, color: 'text-rose-500', bg: 'bg-white' },
        { id: 'visualography', label: 'Visuals', icon: <Eye size={18} strokeWidth={2.5} />, color: 'text-cyan-500', bg: 'bg-white' },
        { id: 'epigraphy', label: 'Epigraphy', icon: <Scroll size={18} strokeWidth={2.5} />, color: 'text-amber-500', bg: 'bg-white' },
        { id: 'artography', label: 'Art', icon: <Paintbrush size={18} strokeWidth={2.5} />, color: 'text-lime-500', bg: 'bg-white' },
        { id: 'comic', label: 'Comic', icon: <PanelsTopLeft size={18} strokeWidth={2.5} />, color: 'text-rose-400', bg: 'bg-white' },
        { id: 'kling', label: 'Kling', icon: <Video size={18} strokeWidth={2.5} />, color: 'text-indigo-400', bg: 'bg-white' },
        { id: 'gamma', label: 'Gamma', icon: <FileText size={18} strokeWidth={2.5} />, color: 'text-amber-400', bg: 'bg-white' },
        { id: 'vault', label: 'Vault', icon: <Terminal size={18} strokeWidth={2.5} />, color: 'text-slate-500', bg: 'bg-white' },
        { id: 'settings', label: 'Nodes', icon: <Settings size={18} strokeWidth={2.5} />, color: 'text-slate-400', bg: 'bg-white' },
        { id: 'networking_hub', label: 'Network Hub', icon: <Network size={18} strokeWidth={2.5} />, color: 'text-blue-500', bg: 'bg-white' },
        { id: 'analytics_console', label: 'AI Analytics', icon: <Brain size={18} strokeWidth={2.5} />, color: 'text-emerald-500', bg: 'bg-white' },
        { id: 'code_tools_hub', label: 'Code Tools', icon: <Code size={18} strokeWidth={2.5} />, color: 'text-purple-500', bg: 'bg-white' },
        { id: 'agentic_dashboard', label: 'Agentic Ops', icon: <Bot size={18} strokeWidth={2.5} />, color: 'text-pink-500', bg: 'bg-white' },
        { id: 'video_creation_hub', label: 'Video Hub', icon: <Video size={18} strokeWidth={2.5} />, color: 'text-purple-500', bg: 'bg-white' },
        { id: 'geoaxis_lab', label: 'GeoAxis AI', icon: <LucideMap size={18} strokeWidth={2.5} />, color: 'text-emerald-500', bg: 'bg-white' },
        { id: 'affinity_studio_hub', label: 'Affinity Studio', icon: <Palette size={18} strokeWidth={2.5} />, color: 'text-purple-500', bg: 'bg-white' },
        { id: 'assistive_ai_lab', label: 'Assistive AI', icon: <Users size={18} strokeWidth={2.5} />, color: 'text-teal-500', bg: 'bg-white' },
        { id: 'broadcom_ai', label: 'Broadcom AI', icon: <Cpu size={18} strokeWidth={2.5} />, color: 'text-red-500', bg: 'bg-white' },
        { id: 'masterclass_hub', label: 'Masterclass', icon: <GraduationCap size={18} strokeWidth={2.5} />, color: 'text-indigo-500', bg: 'bg-white' },
        { id: 'poe_hub', label: 'Poe Hub', icon: <Sparkles size={18} strokeWidth={2.5} />, color: 'text-pink-500', bg: 'bg-white' },
        { id: 'stock_pilot', label: 'Stock Pilot', icon: <Package size={18} strokeWidth={2.5} />, color: 'text-indigo-500', bg: 'bg-white' },
        { id: 'vertex_agent_console', label: 'Vertex Console', icon: <Bot size={18} strokeWidth={2.5} />, color: 'text-amber-500', bg: 'bg-white' },
        { id: 'youtube_channel_viewer', label: 'YouTube Viewer', icon: <Youtube size={18} strokeWidth={2.5} />, color: 'text-red-500', bg: 'bg-white' },
        { id: 'lamaxai', label: 'LamaxAI', icon: <Youtube size={18} strokeWidth={2.5} />, color: 'text-red-500', bg: 'bg-white' },
        { id: 'aimastery', label: 'AImastery', icon: <Youtube size={18} strokeWidth={2.5} />, color: 'text-red-500', bg: 'bg-white' },
        { id: 'solset_crm', label: 'Solset CRM', icon: <Users size={18} strokeWidth={2.5} />, color: 'text-blue-500', bg: 'bg-white' },
        { id: 'niyitech', label: 'Niyitech', icon: <Brain size={18} strokeWidth={2.5} />, color: 'text-indigo-500', bg: 'bg-white' },
        { id: 'visionary_cuts', label: 'Visionary Cuts', icon: <Scissors size={18} strokeWidth={2.5} />, color: 'text-slate-900', bg: 'bg-white' },
        { id: 'claude_agentic_os', label: 'Claude Agentic OS', icon: <Bot size={18} strokeWidth={2.5} />, color: 'text-emerald-500', bg: 'bg-white' },
        { id: 'ai_stack_lab', label: 'AI Stack Lab', icon: <Layers size={18} strokeWidth={2.5} />, color: 'text-blue-500', bg: 'bg-white' },
        { id: 'hermes_agent', label: 'Hermes Agent', icon: <Bot size={18} strokeWidth={2.5} />, color: 'text-amber-500', bg: 'bg-white' },
        { id: 'nvidia_build_lab', label: 'NVIDIA Build', icon: <Cpu size={18} strokeWidth={2.5} />, color: 'text-emerald-500', bg: 'bg-white' },
        { id: 'wixel_ai', label: 'WixelAI', icon: <Bot size={18} strokeWidth={2.5} />, color: 'text-indigo-500', bg: 'bg-white' },
        { id: 'mtw_awards', label: 'MTW Awards', icon: <Award size={18} strokeWidth={2.5} />, color: 'text-amber-500', bg: 'bg-white' },
        { id: 'seo_ai_dashboard', label: 'SEO AI Dashboard', icon: <Search size={18} strokeWidth={2.5} />, color: 'text-sky-500', bg: 'bg-white' },
        { id: 'intelligence_layers', label: 'AI Layers', icon: <Network size={18} strokeWidth={2.5} />, color: 'text-purple-500', bg: 'bg-white' },
        { id: 'cv_tips', label: 'CV Tips', icon: <CheckCircle size={18} strokeWidth={2.5} />, color: 'text-rose-500', bg: 'bg-white' },
        { id: 'video_pitcher', label: 'VideoPitcher', icon: <Video size={18} strokeWidth={2.5} />, color: 'text-sky-500', bg: 'bg-white' },
        { id: 'cyber_scam', label: 'Cyber Scam Tips', icon: <ShieldAlert size={18} strokeWidth={2.5} />, color: 'text-red-500', bg: 'bg-white' },
        { id: 'agentic_framework', label: 'Agentic Framework', icon: <Bot size={18} strokeWidth={2.5} />, color: 'text-blue-500', bg: 'bg-white' },
        { id: 'kartik_naidu_saas', label: 'Kartik Naidu SaaS', icon: <Target size={18} strokeWidth={2.5} />, color: 'text-indigo-500', bg: 'bg-white' },
        { id: 'agent_skills', label: 'Agent Skills', icon: <BookOpen size={18} strokeWidth={2.5} />, color: 'text-purple-500', bg: 'bg-white' },
        { id: 'ai_roadmap', label: 'AI Roadmap', icon: <TrendingUp size={18} strokeWidth={2.5} />, color: 'text-emerald-500', bg: 'bg-white' },
        { id: 'llm_layers', label: 'AI Layers', icon: <Brain size={18} strokeWidth={2.5} />, color: 'text-rose-500', bg: 'bg-white' },
        { id: 'scroll_world', label: 'Scroll World', icon: <LayoutDashboard size={18} strokeWidth={2.5} />, color: 'text-amber-500', bg: 'bg-white' },
        { id: 'wa_marketing', label: 'WA Marketing', icon: <MessageSquare size={18} strokeWidth={2.5} />, color: 'text-green-500', bg: 'bg-white' },
        { id: 'vidbee', label: 'VidBee Downloader', icon: <Download size={18} strokeWidth={2.5} />, color: 'text-purple-500', bg: 'bg-white' },
        { id: 'manim', label: 'Manim Lab', icon: <Play size={18} strokeWidth={2.5} />, color: 'text-emerald-500', bg: 'bg-white' },
        { id: 'dm_auto', label: 'DM Automation', icon: <Send size={18} strokeWidth={2.5} />, color: 'text-indigo-500', bg: 'bg-white' },
        { id: 'competitor_xray', label: 'Competitor X-Ray', icon: <Search size={18} strokeWidth={2.5} />, color: 'text-rose-500', bg: 'bg-white' },
        { id: 'langchain_lab', label: 'LangChain Lab', icon: <Cpu size={18} strokeWidth={2.5} />, color: 'text-blue-500', bg: 'bg-white' },
        { id: 'master_ai', label: 'BAIhubnet Console', icon: <BrainCircuit size={18} strokeWidth={2.5} />, color: 'text-rose-500', bg: 'bg-white' },
    ]);

    const handleSearch = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && searchQuery.trim()) {
            setIsProcessing(true);
            setTimeout(() => {
                setIsProcessing(false);
                setSearchQuery('');
            }, 2000);
        }
    };

    const viewMap: Record<string, React.ReactNode> = {
        'primary_dashboard': <PrimaryDashboard />,
        'dashboard': <Dashboard setView={setCurrentView} />,
        'networking_hub': <NetworkingHub />,
        'analytics_console': <AnalyticsConsole />,
        'code_tools_hub': <CodeToolsHub />,
        'agentic_dashboard': <AgenticDashboard />,
        'video_creation_hub': <VideoCreationHub />,
        'geoaxis_lab': <GeoAxisLab />,
        'automation_hub': <AutomationHub />,
        'legal_ai_lab': <LegalAILab />,
        'medical_ai_lab': <MedicalAILab />,
        'truemed_lab': <TrueMedLab />,
        'github_segments': <GitHubSegments />,
        'gov_ai_lab': <GovAILab />,
        'pharmacy_lab': <PharmacyLab />,
        'automobile_lab': <AutomobileLab />,
        'computer_science_lab': <ComputerScienceLab />,
        'electronics_lab': <ElectronicsLab />,
        'astronomy_lab': <AstronomyLab />,
        'bitwarden_lab': <BitwardenLab />,
        'dupdub_lab': <DupDubLab />,
        'n8n_lab': <N8NLab />,
        'zoho_lab': <ZohoLab />,
        'ai_hub': <AIHub />,
        'ai_blueprint_lab': <AIBlueprintLab />,
        'india_ai_lab': <IndiaAILab />,
        'bharat_cloud_ai': <BharatCloudAILab />,
        'sakana_ai': <SakanaAILab />,
        'be10x_ai': <Be10xLab />,
        'vertex_agent': <VertexAgentLab />,
        'logistics_lab': <LogisticsLab />,
        'global_ai': <GlobalAIExplorer />,
        'global_tool_hub': <GlobalToolHub />,
        'travolop': <Travolop />,
        'google_agentic_ai': <GoogleAgenticAI />,
        'truefintrade': <Truefintrade />,
        'august_ai_pharmacy': <AugustAIPharmacy />,
        'hardware_firmware_lab': <HardwareFirmwareLab />,
        'cyber_security_lab': <CyberSecurityLab />,
        'anthropic_security_lab': <AnthropicSecurityLab />,
        'pillooai': <PillooAILabView />,
        'vpnguider_lab': <VPNGuiderLabView />,
        'omniroute_lab': <OmniRouteLabView />,
        'top_ai_tools_hub': <TopAIToolsHubView />,
        'higgsfield_ai_lab': <HiggsfieldAILabView />,
        'ytspeedrun_lab': <YTSpeedrunLabView />,
        'education_lab': <EducationLab />,
        'ai_long_video': <AILongVideoCreator />,
        'aws_concepts': <AWSConceptsLab />,
        'free_ad_copy': <FreeAdCopyLab />,
        'genspark_lab': <GenSparkLab />,
        'ai_anatomy_lab': <AIAnatomyLab />,
        'ai_battle_lab': <AIBattleLab />,
        'mcp_connector_lab': <MCPConnectorLab />,
        'ai_terms_lab': <AITermsLab />,
        'ai_tools_hub': <AIToolsHub />,
        'bancs_core_lab': <BancsCoreLab />,
        'productivity_tools_hub': <ProductivityToolsHub />,
        'ai_use_cases_lab': <AIUseCasesLab />,
        'ai_comparisons_lab': <AIComparisonsLab />,
        'claude_fable_5_lab': <ClaudeFable5Lab />,
        'ai_guardrails_lab': <AIGuardrailsLab />,
        'ai_factory_stack_lab': <AIFactoryStackLab />,
        'three_levels_of_claude_lab': <ThreeLevelsOfClaudeLab />,
        'rag_evolution_lab': <RAGEvolutionLab />,
        'claude_ship': <ClaudeShipLab />,
        'ai_engineering_roadmap': <AIEngineeringRoadmap />,
        'system_design_roadmap': <SystemDesignRoadmap />,
        'fps_statement_generator': <FPSStatementGenerator />,
        'idroid_guide': <IDroidGuide />,
        'antigravity_lab': <AntigravityLab />,
        'hermes_lab': <HermesLab />,
        'notebook_lm_lab': <NotebookLMLab />,
        'agentic_roadmap_lab': <AgenticRoadmapLab />,
        'terminal_console': <TerminalConsole />,
        'eleven_labs': <ElevenLabsLab />,
        'force_hub': <GlobalAIForceHub />,
        'torlink': <TorLink />,
        'anupam_techie': <AnupamTechieConsole />,
        'parker_leadgen': <ParkerLeadGen />,
        'shadow_broker_vault': <ShadowBrokerVault />,
        'uid_generator': <UIDGenerator />,
        'token_reducer': <TokenReducer />,
        'architecture_lab': <ArchitectureLab />,
        'agent_console': <AgentConsole />,
        'mahan_hub': <MahanAgentHub />,
        'palomas_hub': <PalomasAcademyHub />,
        'preethi_devops_hub': <PreethiDevOpsHub />,
        'arucode_hub': <ArucodeHub />,
        'sk_techdev_hub': <SkTechDevHub />,
        'mariah_brunner_hub': <MariahBrunnerHub />,
        'medvi_ai_hub': <MedviAIHub />,
        'public_apis_hub': <PublicAPIsHub />,
        'excelwithak_hub': <ExcelwithakHub />,
        'sanskar_prajapati_hub': <SanskarPrajapatiHub />,
        'skillwyn_hub': <SkillwynHub />,
        'aigeek_advisor_hub': <AIGeekAdvisorHub />,
        'job_automation_lab': <JobAutomationLab />,
        'toru_hub': <ToruHub />,
        'claude_hub': <ClaudeHub />,
        'claude_learning_hub': <ClaudeLearningHub />,
        'gemini_hub': <GeminiHub />,
        'deepseek_hub': <DeepSeekHub />,
        'hynx': <HynxEngine />,
        'happy_horse': <HappyHorseHub />,
        'astrology_ai_lab': <AstrologyAILab />,
        'resource_boy': <ResourceBoyHub />,
        'productivity_lab': <ProductivityLab />,
        'marketing_lab': <MarketingLab />,
        'chatgpt_lab': <ChatGPTLab />,
        'ads_lab': <AdsLab />,
        'rork': <RorkEngine />,
        'comic': <ComicEngine />,
        'steve': <SteveEngine />,
        'timesfm': <TimesFMEngine />,
        'kling': <KlingEngine />,
        'gamma': <GammaEngine />,
        'lab': <GitHubLab />,
        'hermes_agent': <HermesAgent />,
        'nvidia_build': <NvidiaBuildLab />,
        'wixel_ai': <WixelAILab />,
        'mtw_awards': <MtwAwards />,
        'seo_ai_dashboard': <SeoAiDashboard />,
        'intelligence_layers': <IntelligenceLayersDashboard />,
        'cv_tips': <CvTipsDashboard />,
        'video_pitcher': <VideoPitcherDashboard />,
        'cyber_scam': <CyberScamAwareness />,
        'agentic_framework': <AgenticAIFramework />,
        'kartik_naidu_saas': <KartikNaiduSaaSModel />,
        'agent_skills': <AgentSkillsLab />,
        'ai_roadmap': <AiRoadmapLab />,
        'llm_layers': <LlmRagAgentComparison />,
        'scroll_world': <ScrollWorld />,
        'wa_marketing': <WhatsAppMarketingDashboard />,
        'vidbee': <VidBeeDownloader />,
        'manim': <ManimLab />,
        'dm_auto': <DmAutomationHub />,
        'competitor_xray': <CompetitorXRay />,
        'langchain_lab': <LangChainLab />,
        'master_ai': <BAIhubnetConsole />,
        'studio': <DesignStudio />,
        'kimi': <KimiConsole />,
        'quantum': <QuantumLab />,
        'architect': <PromptArchitect />,
        'ops': <RealtimeOps />,
        'syntax': <SyntaxIDE />,
        'glm': <GLMConsole />,
        'project': <ProjectCentral />,
        'apollo': <ApolloIntelligence />,
        'neural': <NeuralStudio />,
        'atlassian': <AtlassianHub />,
        'aazurix': <AazurixLab />,
        'compliance': <ComplianceCenter />,
        'vault': <SecretRepository />,
        'settings': <UserSettings />,
        'typography': <GenericView title="Typography" />,
        'calligraphy': <GenericView title="Calligraphy" />,
        'soundography': <GenericView title="Soundography" />,
        'iconography': <GenericView title="Iconography" />,
        'pictography': <GenericView title="Pictography" />,
        'visualography': <GenericView title="Visualography" />,
        'epigraphy': <GenericView title="Epigraphy" />,
        'artography': <GenericView title="Artography" />,
        'affinity_studio_hub': <AffinityStudioHub />,
        'assistive_ai_lab': <AssistiveAILab />,
        'broadcom_ai': <BroadcomAILab />,
        'masterclass_hub': <MasterclassHub />,
        'poe_hub': <PoeHub />,
        'stock_pilot': <StockPilotLab />,
        'vertex_agent_console': <VertexAgentConsole />,
        'youtube_channel_viewer': <YouTubeChannelViewer />,
        'lamaxai': <LamaxaiLab />,
        'aimastery': <AimasteryLab />,
        'solset_crm': <SolsetCRM />,
        'niyitech': <NiyitechLab />,
        'visionary_cuts': <VisionaryCuts />,
        'bharat_cloud_ai_grid': <BharatCloudAIGridView />,
        'claude_agentic_os': <ClaudeAgenticOS />,
        'softr': <SoftrStudio />,
        'ai_automation_lab': <AiAutomationLab />,
        'ai_resource_hub': <AiResourceHub />,
        'master_console': <MasterConsole setView={setCurrentView} />,
        'youtube_automation_lab': <YoutubeAutomationLab />,
        'hardware_specs': <HardwareSpecs />,
        'wifi_sensing_lab': <WiFiSensingLab />,
        'httpsms_gateway_lab': <HttpSmsGatewayLab />,
        'glm5_engine': <GLM5Engine />,
        'agentic_productivity_hub': <AgenticProductivityHub />,
        'ai_stack_lab': <AIStackLab />
    };

    const renderView = () => viewMap[currentView] || <Dashboard setView={setCurrentView} />;

    return (
        <div className="fixed inset-0 bg-amber-400 selection:bg-amber-900 selection:text-amber-100 overflow-hidden select-none overscroll-none ring-[1px] ring-black/5 shadow-[0_0_50px_rgba(0,0,0,0.1)]">
            {/* Ambient Background Glows - Refined for Yellow Theme */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-white/20 rounded-full blur-[120px] -translate-y-1/3 translate-x-1/3 pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-orange-500/20 rounded-full blur-[120px] translate-y-1/3 -translate-x-1/3 pointer-events-none" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-amber-300/30 rounded-full blur-[150px] pointer-events-none" />
            <Sidebar currentView={currentView} setView={setCurrentView} />


            {/* RIGHT: Header + Content Stage */}
            <div className="absolute left-[3.25rem] right-1 top-1 bottom-1 flex flex-col bg-white/80 backdrop-blur-3xl ring-[1px] ring-black/5 rounded-2xl shadow-[0_0_50px_rgba(0,0,0,0.1)] border border-black/5">
                {/* TOP FRAME: Search & Menu */}
                <header className="shrink-0 z-40 flex flex-col bg-white/60 backdrop-blur-md relative border-b border-black/5">
                    {/* TOP ACTION BAR - Unified with Sidebar Aesthetic */}
                    <div className="h-16 flex items-center px-6 relative shrink-0 shadow-[0_4px_20px_-10px_rgba(0,0,0,0.05)]">
                        <div className="max-w-none mx-auto w-full flex items-center justify-between relative z-10">
                            <div className="flex items-center space-x-6">
                                <BaiHubnetLogo onClick={() => setCurrentView('dashboard')} />
                                <AuthButton />
                                
                                <div className="hidden md:block relative">
                                    <button
                                        onClick={() => setIsLLMMenuOpen(!isLLMMenuOpen)}
                                        className="flex items-center space-x-3 bg-[#121420] px-4 py-2 rounded-2xl border border-white/5 shadow-[2px_2px_4px_rgba(0,0,0,0.4),-2px_-2px_4px_rgba(255,255,255,0.02)] hover:shadow-[1px_1px_2px_rgba(0,0,0,0.4)] transition-all"
                                    >
                                        <div className={`w-4 h-4 rounded-md flex items-center justify-center transition-all bg-[#121420] shadow-[inset_1px_1px_2px_rgba(0,0,0,0.5),inset_-2px_-2px_4px_rgba(255,255,255,0.05)] ${selectedLLM.color}`}>
                                            {React.cloneElement(selectedLLM.icon as React.ReactElement, { size: 7, strokeWidth: 2.5 })}
                                        </div>
                                        <div className="flex flex-col items-start">
                                            <span className="text-[10px] font-black uppercase tracking-widest text-slate-200 leading-none mb-0.5">{selectedLLM.name}</span>
                                            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider leading-none">{selectedModule.name}</span>
                                        </div>
                                        <ChevronDown size={7} strokeWidth={2.5} className={`text-slate-400 transition-transform duration-300 ${isLLMMenuOpen ? 'rotate-180' : ''}`} />
                                    </button>

                                    <AnimatePresence>
                                        {isLLMMenuOpen && (
                                            <motion.div
                                                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                                className="absolute left-0 top-full mt-2 w-72 bg-[#121420] rounded-3xl shadow-[0_20px_40px_rgba(0,0,0,0.5)] border border-slate-800/80 overflow-hidden z-50 p-2"
                                            >
                                                <div className="grid grid-cols-1 gap-1">
                                                    {llmCatalog.map(llm => (
                                                        <div key={llm.id} className="p-1">
                                                            <div className="px-3 py-1 text-[8px] font-black uppercase tracking-widest text-slate-400 flex items-center gap-1.5 italic">
                                                                {llm.name} SYSTEM
                                                            </div>
                                                            <div className="space-y-0.5">
                                                                {llm.modules.map(mod => (
                                                                        <button
                                                                            key={mod.id}
                                                                            onClick={() => {
                                                                                setSelectedLLM(llm);
                                                                                setSelectedModule(mod);
                                                                                setIsLLMMenuOpen(false);
                                                                                if (llm.id === 'chatgpt') setCurrentView('chatgpt_lab');
                                                                                if (llm.id === 'claude') setCurrentView('claude_hub');
                                                                                if (llm.id === 'gemini') setCurrentView('gemini_hub');
                                                                                if (llm.id === 'deepseek') setCurrentView('deepseek_hub');
                                                                                if (llm.id === 'hynx') setCurrentView('hynx');
                                                                                if (llm.id === 'happy_horse') setCurrentView('happy_horse');
                                                                                if (llm.id === 'astrology_ai') setCurrentView('astrology_ai_lab');
                                                                                if (llm.id === 'resource_boy') setCurrentView('resource_boy');
                                                                                if (llm.id === 'productivity_ai') setCurrentView('productivity_lab');
                                                                                if (llm.id === 'marketing_ai') setCurrentView('marketing_lab');
                                                                                if (llm.id === 'kimi') setCurrentView('kimi');
                                                                                if (llm.id === 'glm') setCurrentView('glm');
                                                                            }}
                                                                            className={`w-full flex items-center space-x-3 p-2.5 rounded-xl transition-all group ${
                                                                                selectedModule.id === mod.id 
                                                                                ? 'bg-slate-300 shadow-[inset_4px_4px_8px_#d1d9e6,inset_-4px_-4px_8px_#ffffff]' 
                                                                                : 'hover:bg-white/30'
                                                                            }`}
                                                                        >
                                                                            <div className={`w-4 h-4 rounded-md flex items-center justify-center transition-all bg-[#dee2ee] shadow-[2px_2px_4px_#d1d9e6,-2px_-2px_4px_#ffffff] ${llm.color}`}>
                                                                                {React.cloneElement(llm.icon as React.ReactElement, { size: 7, strokeWidth: 2.5 })}
                                                                            </div>
                                                                        <div className="flex flex-col items-start">
                                                                            <span className="text-[10px] font-black uppercase tracking-tight text-slate-700">
                                                                                {mod.name}
                                                                            </span>
                                                                            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest leading-none mt-0.5">
                                                                                {mod.desc}
                                                                            </span>
                                                                        </div>
                                                                        {selectedModule.id === mod.id && (
                                                                            <div className="flex-1 flex justify-end">
                                                                                <div className="w-1.5 h-1.5 bg-blue-600 rounded-full" />
                                                                            </div>
                                                                        )}
                                                                    </button>
                                                                ))}
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            </div>
    
                            <div className="w-full bg-[#0f111a] border-b border-slate-800 p-4">
                                <div className="max-w-4xl mx-auto relative group">
                                    <div className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-400 transition-colors flex items-center space-x-2">
                                        <Mic size={16} strokeWidth={2.5} className="cursor-pointer hover:text-indigo-400 transition-colors" />
                                        <div className="w-px h-6 bg-slate-800" />
                                    </div>
                                    <input 
                                        type="text"
                                        placeholder={`BAI Hubnet Command Center: Ask ${selectedLLM.name} ${selectedModule.name} anything...`}
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                        onKeyDown={handleSearch}
                                        disabled={isProcessing}
                                        className="w-full h-14 bg-[#121420]/90 border-2 border-slate-700 rounded-3xl pl-16 pr-20 text-md font-bold text-white placeholder:text-slate-500 shadow-[0_10px_25px_rgba(0,0,0,0.5)] focus:outline-none focus:border-indigo-500 transition-all disabled:opacity-50 italic uppercase tracking-widest"
                                    />
                                    <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center space-x-3">
                                        {isProcessing ? (
                                            <div className="w-10 h-10 flex items-center justify-center">
                                                <div className="w-5 h-5 border-2 border-slate-700 border-t-indigo-500 rounded-full animate-spin" />
                                            </div>
                                        ) : (
                                            <button 
                                                onClick={() => handleSearch({ key: 'Enter' } as React.KeyboardEvent)}
                                                className="w-10 h-10 bg-indigo-600 hover:bg-indigo-500 text-white rounded-2xl flex items-center justify-center transition-all shadow-lg hover:shadow-indigo-500/20"
                                            >
                                                <Search size={20} strokeWidth={2.5} />
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </div>
    
                            <div className="hidden xl:flex items-center space-x-3 text-slate-400 shrink-0">
                                <div className="flex items-center space-x-2 bg-[#121420] px-3 py-1.5 rounded-xl border border-white/5 shadow-[4px_4px_8px_rgba(0,0,0,0.4),-4px_-4px_8px_rgba(255,255,255,0.02)]">
                                    <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
                                    <span className="text-[10px] font-black tracking-widest uppercase italic text-slate-200">System: OK</span>
                                </div>
                            </div>
                        </div>
                    </div>
    
                    <div className="bg-sky-50 h-10 flex items-center px-4 sticky top-0 z-20 border-b border-white/5">
                        <button 
                            onClick={scrollLeft}
                            className="w-6 h-6 rounded-lg flex items-center justify-center bg-white border border-white/5 text-slate-400 hover:text-slate-200 shadow-[3px_3px_6px_rgba(0,0,0,0.05),-2px_-2px_4px_rgba(0,0,0,0.02)] hover:shadow-[1px_1px_2px_rgba(0,0,0,0.1)] transition-all shrink-0 mr-2"
                            title="Scroll Left"
                        >
                            <ChevronLeft size={14} strokeWidth={3} />
                        </button>
                        
                        <div ref={scrollContainerRef} className="flex-1 overflow-x-auto no-scrollbar scroll-smooth">
                            <Reorder.Group 
                                axis="x" 
                                values={navItems} 
                                onReorder={setNavItems}
                                className="flex items-center space-x-2 py-1 px-1"
                            >
                                {navItems.map(item => (
                                    <Reorder.Item 
                                        key={item.id} 
                                        value={item}
                                        className="shrink-0"
                                    >
                                        <button 
                                            onClick={() => setCurrentView(item.id)}
                                            className={`flex items-center justify-center transition-all cursor-pointer border border-white/5 select-none rounded-lg ${
                                                currentView === item.id 
                                                ? `h-7 px-2 bg-white shadow-[inset_2px_2px_4px_rgba(0,0,0,0.1),inset_-1px_-1px_3px_rgba(0,0,0,0.05)] text-slate-900 space-x-1` 
                                                : `w-7 h-7 bg-white shadow-[3px_3px_6px_rgba(0,0,0,0.05),-2px_-2px_4px_rgba(0,0,0,0.02)] hover:shadow-[1px_1px_2px_rgba(0,0,0,0.1)] text-slate-500 hover:text-slate-900`
                                            }`}
                                        >
                                            <div className={`${item.color} ${currentView === item.id ? 'scale-90 opacity-100' : 'opacity-70'}`}>
                                                {React.cloneElement(item.icon as React.ReactElement, { size: 14, strokeWidth: 2.5 })}
                                            </div>
                                            {currentView === item.id && (
                                                <span className="text-[9px] font-black uppercase tracking-widest text-slate-200 whitespace-nowrap">
                                                    {item.label}
                                                </span>
                                            )}
                                        </button>
                                    </Reorder.Item>
                                ))}
                            </Reorder.Group>
                        </div>

                        <button 
                            onClick={scrollRight}
                            className="w-6 h-6 rounded-lg flex items-center justify-center bg-white border border-white/5 text-slate-400 hover:text-slate-200 shadow-[3px_3px_6px_rgba(0,0,0,0.05),-2px_-2px_4px_rgba(0,0,0,0.02)] hover:shadow-[1px_1px_2px_rgba(0,0,0,0.1)] transition-all shrink-0 ml-2"
                            title="Scroll Right"
                        >
                            <ChevronRight size={14} strokeWidth={3} />
                        </button>
                    </div>
                </header>

                {/* CONTENT STAGE */}
                <main className="flex-1 relative z-10 w-full overflow-y-auto overflow-x-hidden scroll-smooth">
                    <div className="max-w-none mx-auto px-6 py-12">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={currentView}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                transition={{ duration: 0.3, ease: "easeOut" }}
                            >
                                <ErrorBoundary key={currentView}>
                                    {renderView()}
                                </ErrorBoundary>
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </main>
            </div>
        </div>
    );
};

export default App;
