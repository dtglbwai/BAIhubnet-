import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
    X, RotateCcw, 
    ChevronLeft, ChevronRight, Globe, 
    Lock, Shield, ExternalLink,
    Search, Layout
} from 'lucide-react';

interface BrowserPreviewProps {
    url?: string;
    title?: string;
    content?: string;
    onClose: () => void;
}

export const BrowserPreview: React.FC<BrowserPreviewProps> = ({ 
    url = "https://hubnet.ai/preview/current-build", 
    title = "BAI HubNet Preview", 
    content,
    onClose 
}) => {
    const [isMaximized, setIsMaximized] = useState(false);
    const [currentUrl, setCurrentUrl] = useState(url);

    return (
        <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className={`fixed z-[100] bg-white shadow-2xl border border-slate-200 overflow-hidden flex flex-col transition-all duration-300 ${
                isMaximized ? 'inset-4 rounded-xl' : 'bottom-8 right-8 w-[90%] h-[80%] md:w-[800px] md:h-[600px] rounded-2xl'
            }`}
        >
            {/* Title Bar */}
            <div className="bg-slate-100 px-4 py-3 border-b border-slate-200 flex items-center justify-between select-none">
                <div className="flex items-center space-x-2">
                    <div className="flex space-x-1.5 pr-4">
                        <button onClick={onClose} className="w-3 h-3 rounded-full bg-rose-500 hover:bg-rose-600 transition-colors" />
                        <div className="w-3 h-3 rounded-full bg-amber-400" />
                        <button onClick={() => setIsMaximized(!isMaximized)} className="w-3 h-3 rounded-full bg-emerald-500 hover:bg-emerald-600 transition-colors" />
                    </div>
                    <div className="flex items-center space-x-2 text-slate-500">
                        <Layout size={14} />
                        <span className="text-[10px] font-black uppercase tracking-widest">{title}</span>
                    </div>
                </div>
                <div className="flex items-center space-x-4">
                    <button className="text-slate-400 hover:text-slate-600"><RotateCcw size={14} /></button>
                    <button onClick={onClose} className="text-slate-400 hover:text-rose-500"><X size={16} /></button>
                </div>
            </div>

            {/* Address Bar Area */}
            <div className="bg-white border-b border-slate-100 p-2 flex items-center space-x-2">
                <div className="flex items-center space-x-1 pr-2">
                    <button className="p-1.5 hover:bg-slate-50 rounded-md text-slate-400"><ChevronLeft size={16} /></button>
                    <button className="p-1.5 hover:bg-slate-50 rounded-md text-slate-400"><ChevronRight size={16} /></button>
                </div>
                <div className="flex-1 bg-slate-50 border border-slate-200 rounded-full px-4 py-1.5 flex items-center space-x-2 group focus-within:border-indigo-300 focus-within:ring-2 focus-within:ring-indigo-100 transition-all">
                    <Lock size={12} className="text-emerald-500" />
                    <input 
                        type="text" 
                        value={currentUrl}
                        onChange={(e) => setCurrentUrl(e.target.value)}
                        className="flex-1 bg-transparent border-none outline-none text-xs text-slate-600 font-medium"
                    />
                    <Globe size={12} className="text-slate-300 group-hover:text-slate-400 transition-colors" />
                </div>
                <div className="flex items-center space-x-1 pl-2">
                    <button className="p-1.5 hover:bg-slate-50 rounded-md text-slate-400"><Shield size={16} /></button>
                    <button className="p-1.5 hover:bg-slate-50 rounded-md text-slate-400"><ExternalLink size={16} /></button>
                </div>
            </div>

            {/* Content Area */}
            <div className="flex-1 bg-slate-50 overflow-auto p-8 font-sans">
                {content ? (
                    <div className="max-w-3xl mx-auto space-y-6">
                        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 animate-in fade-in zoom-in duration-500">
                            <h1 className="text-2xl font-black text-slate-900 mb-4 tracking-tight">Deployment Ready Artifact</h1>
                            <div className="prose prose-slate max-w-none">
                                <pre className="bg-slate-900 text-indigo-300 p-4 rounded-xl overflow-x-auto text-[11px] font-mono leading-relaxed border border-slate-800">
                                    {content}
                                </pre>
                            </div>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-4">
                            <div className="p-6 bg-indigo-600 rounded-2xl text-white shadow-xl shadow-indigo-200">
                                <h3 className="text-sm font-black uppercase tracking-widest mb-2">Live Status</h3>
                                <p className="text-xs opacity-90 leading-relaxed font-medium">Your agentic blueprint is active and monitoring the defined neural vectors.</p>
                            </div>
                            <div className="p-6 bg-white border border-slate-100 rounded-2xl shadow-sm">
                                <h3 className="text-sm font-black uppercase tracking-widest mb-2 text-slate-900">Neural Sync</h3>
                                <p className="text-xs text-slate-500 leading-relaxed font-medium">99.8% semantic parity achieved with target environment specifications.</p>
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="h-full flex flex-col items-center justify-center text-slate-400 space-y-4">
                        <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center">
                            <Search size={32} />
                        </div>
                        <p className="text-sm font-black uppercase tracking-widest">Awaiting Command Launch...</p>
                    </div>
                )}
            </div>

            {/* Status Bar */}
            <div className="bg-slate-50 px-4 py-2 border-t border-slate-200 flex items-center justify-between text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                <div className="flex items-center space-x-3">
                    <span className="flex items-center space-x-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                        <span>Platform Independent Runtime</span>
                    </span>
                    <span>SSL: AES-256 Verified</span>
                </div>
                <div>BAI HubNet v0.1.0-alpha</div>
            </div>
        </motion.div>
    );
};
