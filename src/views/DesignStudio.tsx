import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
    MousePointer2, Square, Circle, Type, 
    Layers, Settings as SettingsIcon,
    Share2, Grid, ChevronDown, Plus, Minus,
    Maximize, Sparkles, Film
} from 'lucide-react';

interface Element {
    id: string;
    type: 'rect' | 'circle' | 'text';
    x: number;
    y: number;
    w: number;
    h: number;
    color: string;
    text?: string;
    opacity: number;
    radius: number;
}

const DesignStudio: React.FC = () => {
    const [elements, setElements] = useState<Element[]>([
        { id: '1', type: 'rect', x: 100, y: 100, w: 200, h: 200, color: 'bg-indigo-500', opacity: 1, radius: 24 },
        { id: '2', type: 'circle', x: 400, y: 150, w: 150, h: 150, color: 'bg-rose-500', opacity: 0.8, radius: 999 },
        { id: '3', type: 'text', x: 150, y: 400, w: 300, h: 50, color: 'text-slate-900', text: 'COLLABORATIVE CANVAS', opacity: 1, radius: 0 },
    ]);
    const [selectedId, setSelectedId] = useState<string | null>(null);
    const [zoom, setZoom] = useState(100);
    const [activeTool, setActiveTool] = useState<'select' | 'rect' | 'circle' | 'text'>('select');

    const selectedElement = elements.find(e => e.id === selectedId);

    const updateElement = (id: string, updates: Partial<Element>) => {
        setElements(elements.map(e => e.id === id ? { ...e, ...updates } : e));
    };

    return (
        <div className="flex h-[calc(100vh-12rem)] bg-slate-50 overflow-hidden rounded-[3rem] border border-slate-100 shadow-2xl animate-in fade-in zoom-in duration-700">
            {/* Sidebar: Layers */}
            <aside className="w-72 bg-white border-r border-slate-100 flex flex-col">
                <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                    <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-400">Layers Protocol</h3>
                    <button className="text-slate-300 hover:text-slate-900 transition-colors">
                        <Plus size={14} />
                    </button>
                </div>
                <div className="flex-1 overflow-y-auto p-4 space-y-1">
                    {elements.map((el) => (
                        <button
                            key={el.id}
                            onClick={() => setSelectedId(el.id)}
                            className={`w-full flex items-center space-x-3 px-4 py-2.5 rounded-xl text-left transition-all ${
                                selectedId === el.id ? 'bg-slate-900 text-white' : 'text-slate-500 hover:bg-slate-50'
                            }`}
                        >
                            {el.type === 'rect' ? <Square size={14} /> : el.type === 'circle' ? <Circle size={14} /> : <Type size={14} />}
                            <span className="text-[10px] font-bold uppercase tracking-widest truncate">
                                {el.type === 'text' ? el.text : `${el.type.toUpperCase()}_0${el.id}`}
                            </span>
                        </button>
                    ))}
                </div>
                <div className="p-6 border-t border-slate-100 bg-slate-50/50">
                    <div className="flex items-center space-x-2 text-indigo-600 mb-3">
                        <Sparkles size={14} />
                        <span className="text-[10px] font-black uppercase tracking-widest">Neural Stitch</span>
                    </div>
                    <p className="text-[9px] text-slate-400 font-medium leading-relaxed">
                        Design tokens synced with Material Design System v3.
                    </p>
                </div>
            </aside>

            {/* Main Canvas Area */}
            <main className="flex-1 relative overflow-hidden bg-[#F0F2F5] flex flex-col">
                {/* Canvas Options */}
                <div className="absolute top-6 left-6 right-6 z-20 flex items-center justify-between pointer-events-none">
                    <div className="flex items-center space-x-2 bg-white rounded-2xl p-1 shadow-sm border border-slate-100 pointer-events-auto">
                        <button 
                            onClick={() => setActiveTool('select')}
                            className={`p-2.5 rounded-xl transition-all ${activeTool === 'select' ? 'bg-slate-900 text-white shadow-lg' : 'text-slate-400 hover:text-slate-900'}`}
                        >
                            <MousePointer2 size={18} />
                        </button>
                        <div className="w-px h-4 bg-slate-100" />
                        <button 
                            onClick={() => setActiveTool('rect')}
                            className={`p-2.5 rounded-xl transition-all ${activeTool === 'rect' ? 'bg-slate-900 text-white shadow-lg' : 'text-slate-400 hover:text-slate-900'}`}
                        >
                            <Square size={18} />
                        </button>
                        <button 
                            onClick={() => setActiveTool('circle')}
                            className={`p-2.5 rounded-xl transition-all ${activeTool === 'circle' ? 'bg-slate-900 text-white shadow-lg' : 'text-slate-400 hover:text-slate-900'}`}
                        >
                            <Circle size={18} />
                        </button>
                        <button 
                            onClick={() => setActiveTool('text')}
                            className={`p-2.5 rounded-xl transition-all ${activeTool === 'text' ? 'bg-slate-900 text-white shadow-lg' : 'text-slate-400 hover:text-slate-900'}`}
                        >
                            <Type size={18} />
                        </button>
                        <div className="w-px h-4 bg-slate-100" />
                        <button 
                            onClick={() => alert("OpenMontage Video Pipeline Initialized")}
                            className={`p-2.5 rounded-xl transition-all text-indigo-500 hover:bg-indigo-50`}
                        >
                            <Film size={18} />
                        </button>
                    </div>

                    <div className="flex items-center space-x-3 pointer-events-auto">
                        <div className="flex items-center space-x-1 bg-white rounded-2xl p-1 shadow-sm border border-slate-100">
                            <button onClick={() => setZoom(Math.max(10, zoom - 10))} className="p-2 text-slate-400 hover:text-slate-900"><Minus size={14} /></button>
                            <span className="text-[10px] font-black text-slate-900 w-12 text-center">{zoom}%</span>
                            <button onClick={() => setZoom(Math.min(400, zoom + 10))} className="p-2 text-slate-400 hover:text-slate-900"><Plus size={14} /></button>
                        </div>
                        <button className="bg-slate-900 text-white px-6 py-2.5 rounded-2xl text-[10px] font-black uppercase tracking-widest flex items-center shadow-xl shadow-slate-200">
                            <Share2 size={14} className="mr-2" />
                            Collaboration
                        </button>
                    </div>
                </div>

                {/* The Infinite Grid */}
                <div 
                    className="flex-1 relative cursor-crosshair overflow-hidden"
                    style={{ 
                        backgroundImage: 'radial-gradient(circle, #CBD5E1 1px, transparent 1px)', 
                        backgroundSize: `${20 * (zoom/100)}px ${20 * (zoom/100)}px`,
                        transform: `scale(${zoom/100})`,
                        transformOrigin: '0 0'
                    }}
                    onClick={() => setSelectedId(null)}
                >
                    {elements.map((el) => (
                        <motion.div
                            key={el.id}
                            drag
                            dragMomentum={false}
                            onDrag={(e, info) => {
                                updateElement(el.id, { x: el.x + info.delta.x, y: el.y + info.delta.y });
                            }}
                            onClick={(e) => {
                                e.stopPropagation();
                                setSelectedId(el.id);
                            }}
                            className={`absolute cursor-grab active:cursor-grabbing group transition-shadow ${
                                selectedId === el.id ? 'ring-2 ring-blue-500 ring-offset-2' : ''
                            } ${el.type !== 'text' ? el.color : ''}`}
                            style={{ 
                                left: el.x, 
                                top: el.y, 
                                width: el.w, 
                                height: el.h,
                                opacity: el.opacity,
                                borderRadius: el.radius,
                                pointerEvents: zoom < 20 ? 'none' : 'auto'
                            }}
                        >
                            {el.type === 'text' && (
                                <span className={`w-full h-full text-sm font-black uppercase tracking-tighter ${el.color}`}>
                                    {el.text}
                                </span>
                            )}
                            {/* Selection Handles */}
                            {selectedId === el.id && (
                                <>
                                    <div className="absolute -top-1.5 -left-1.5 w-3 h-3 bg-white border-2 border-blue-500 rounded-full" />
                                    <div className="absolute -top-1.5 -right-1.5 w-3 h-3 bg-white border-2 border-blue-500 rounded-full" />
                                    <div className="absolute -bottom-1.5 -left-1.5 w-3 h-3 bg-white border-2 border-blue-500 rounded-full" />
                                    <div className="absolute -bottom-1.5 -right-1.5 w-3 h-3 bg-white border-2 border-blue-500 rounded-full" />
                                </>
                            )}
                        </motion.div>
                    ))}
                </div>

                {/* Bottom Bar: Context */}
                <div className="h-12 bg-white border-t border-slate-100 px-6 flex items-center justify-between">
                    <div className="flex items-center space-x-6 text-[10px] font-black uppercase tracking-widest text-slate-400">
                        <div className="flex items-center space-x-2">
                            <Grid size={14} />
                            <span>X: {selectedElement?.x || 0} Y: {selectedElement?.y || 0}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                            <Maximize size={14} />
                            <span>W: {selectedElement?.w || 0} H: {selectedElement?.h || 0}</span>
                        </div>
                    </div>
                    <div className="flex items-center space-x-4 bg-slate-50 px-3 py-1 rounded-lg">
                        <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                        <span className="text-[8px] font-black uppercase tracking-widest text-slate-500">Live Syncing Prototype...</span>
                    </div>
                </div>
            </main>

            {/* Sidebar: Properties */}
            <aside className="w-80 bg-white border-l border-slate-100 flex flex-col">
                <div className="p-6 border-b border-slate-100">
                    <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-400">Properties Protocol</h3>
                </div>
                
                {selectedElement ? (
                    <div className="flex-1 overflow-y-auto p-6 space-y-8">
                        {/* Transform */}
                        <section className="space-y-4">
                            <div className="flex items-center justify-between text-[8px] font-black text-slate-400 uppercase tracking-widest opacity-50">
                                <span>Geometry Neural Transform</span>
                                <ChevronDown size={14} />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-1">
                                    <label className="text-[8px] font-black text-slate-400 uppercase">Width</label>
                                    <input 
                                        type="number" 
                                        value={selectedElement.w}
                                        onChange={(e) => updateElement(selectedElement.id, { w: Number(e.target.value) })}
                                        className="w-full bg-slate-50 border-none rounded-lg p-2 text-xs font-bold"
                                    />
                                </div>
                                <div className="space-y-1">
                                    <label className="text-[8px] font-black text-slate-400 uppercase">Height</label>
                                    <input 
                                        type="number" 
                                        value={selectedElement.h}
                                        onChange={(e) => updateElement(selectedElement.id, { h: Number(e.target.value) })}
                                        className="w-full bg-slate-50 border-none rounded-lg p-2 text-xs font-bold"
                                    />
                                </div>
                                <div className="space-y-1">
                                    <label className="text-[8px] font-black text-slate-400 uppercase">X_POS</label>
                                    <input 
                                        type="number" 
                                        value={selectedElement.x}
                                        onChange={(e) => updateElement(selectedElement.id, { x: Number(e.target.value) })}
                                        className="w-full bg-slate-50 border-none rounded-lg p-2 text-xs font-bold"
                                    />
                                </div>
                                <div className="space-y-1">
                                    <label className="text-[8px] font-black text-slate-400 uppercase">Y_POS</label>
                                    <input 
                                        type="number" 
                                        value={selectedElement.y}
                                        onChange={(e) => updateElement(selectedElement.id, { y: Number(e.target.value) })}
                                        className="w-full bg-slate-50 border-none rounded-lg p-2 text-xs font-bold"
                                    />
                                </div>
                            </div>
                        </section>

                        {/* Appearance */}
                        <section className="space-y-4 pt-4 border-t border-slate-100">
                            <div className="flex items-center justify-between text-[8px] font-black text-slate-400 uppercase tracking-widest opacity-50">
                                <span>Appearance Semantic Fill</span>
                                <ChevronDown size={14} />
                            </div>
                            <div className="space-y-4">
                                <div className="flex items-center justify-between">
                                    <span className="text-[10px] font-bold text-slate-900 uppercase">Chromatic Fill</span>
                                    <div className="flex space-x-1">
                                        {['bg-slate-900', 'bg-indigo-500', 'bg-rose-500', 'bg-emerald-500', 'bg-amber-500'].map(bg => (
                                            <button 
                                                key={bg}
                                                onClick={() => updateElement(selectedElement.id, { color: bg })}
                                                className={`w-6 h-6 rounded-full border-2 ${bg} ${selectedElement.color === bg ? 'border-blue-500 scale-110 shadow-lg' : 'border-transparent'}`}
                                            />
                                        ))}
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <div className="flex justify-between text-[8px] font-black uppercase text-slate-400">
                                        <span>Opacity Protocol</span>
                                        <span>{Math.round(selectedElement.opacity * 100)}%</span>
                                    </div>
                                    <input 
                                        type="range" 
                                        min="0" max="1" step="0.1" 
                                        value={selectedElement.opacity}
                                        onChange={(e) => updateElement(selectedElement.id, { opacity: Number(e.target.value) })}
                                        className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                                    />
                                </div>
                                <div className="space-y-1">
                                    <label className="text-[8px] font-black text-slate-400 uppercase">Border Radius (Neural Corner)</label>
                                    <input 
                                        type="number" 
                                        value={selectedElement.radius}
                                        onChange={(e) => updateElement(selectedElement.id, { radius: Number(e.target.value) })}
                                        className="w-full bg-slate-50 border-none rounded-lg p-2 text-xs font-bold"
                                    />
                                </div>
                            </div>
                        </section>

                        <button className="w-full bg-slate-50 text-slate-400 p-4 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] border border-slate-100 hover:bg-slate-900 hover:text-white transition-all flex items-center justify-center">
                            <SettingsIcon size={14} className="mr-2" />
                            Advanced Node Config
                        </button>
                    </div>
                ) : (
                    <div className="flex-1 flex flex-col items-center justify-center p-12 text-center space-y-4 opacity-30">
                        <Layers size={48} className="text-slate-200" />
                        <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Select an element to access properties</p>
                    </div>
                )}
                
                <div className="p-6 border-t border-slate-100 bg-slate-50/30">
                    <div className="flex items-center justify-between">
                        <div className="flex -space-x-2">
                            {[1, 2, 3].map(i => (
                                <div key={i} className="w-6 h-6 rounded-full border-2 border-white bg-slate-200" />
                            ))}
                        </div>
                        <span className="text-[8px] font-black text-slate-400 uppercase">3 Collaborative Nodes Active</span>
                    </div>
                </div>
            </aside>
        </div>
    );
};

export default DesignStudio;
