import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
    Compass, ShoppingBag, Camera, 
    Sparkles, Wand2, Video, 
    Globe, Heart, Star, Navigation,
    Backpack, Mic, Smartphone, Share2,
    Calendar, MapPin, ArrowRight
} from 'lucide-react';

interface GearItem {
    id: string;
    name: string;
    category: 'Camera' | 'Audio' | 'Storage' | 'Travel' | 'Biking' | 'Hiking' | 'Water' | 'Solo';
    price: string;
    rating: number;
    image: string;
    description: string;
}

interface ItineraryStep {
    time: string;
    activity: string;
    location: string;
    shotIdea: string;
}

const Travolop: React.FC = () => {
    const [activeTab, setActiveTab] = useState<'planner' | 'store' | 'creative' | 'social'>('planner');
    const [storeFilter, setStoreFilter] = useState<string>('All');
    const [destination, setDestination] = useState('');
    const [isGenerating, setIsGenerating] = useState(false);

    const [socialPosts] = useState([
        { id: '1', user: 'Alex Wander', avatar: 'AW', location: 'Tokyo, Japan', content: 'Just landed in Shibuya! The neon lights are perfect for the new vlog series. 🇯🇵', likes: 124, miles: 5840, level: 42, time: '2h ago' },
        { id: '2', user: 'Sarah Sky', avatar: 'SS', location: 'Santorini, Greece', content: 'Sunset at Oia. Pure magic. Check out my latest travelogue! 🌅', likes: 890, miles: 12100, level: 56, time: '5h ago' },
        { id: '3', user: 'Marco Polo', avatar: 'MP', location: 'Cusco, Peru', content: 'Preparing for the Inca Trail tomorrow. Gear check complete. 🥾', likes: 56, miles: 3200, level: 18, time: '1d ago' },
    ]);

    const gear: GearItem[] = [
        { id: '1', name: 'Neural-Stabilize Gimbal', category: 'Camera', price: '$499', rating: 4.9, image: 'https://images.unsplash.com/photo-1589156229687-496a31ad1d1f?auto=format&fit=crop&q=80&w=200', description: 'Advanced 3-axis stabilization for cinematic vlog shots.' },
        { id: '2', name: 'Sonic-Flow Lav Mic', category: 'Audio', price: '$129', rating: 4.8, image: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&q=80&w=200', description: 'Crystal clear audio even in windy summit conditions.' },
        { id: '3', name: 'Atlas Vlogger Pack', category: 'Travel', price: '$189', rating: 5.0, image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&q=80&w=200', description: 'The ultimate backpack for camera gear and travel essentials.' },
        { id: '4', name: 'Quantum SSD 4TB', category: 'Storage', price: '$350', rating: 4.7, image: 'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?auto=format&fit=crop&q=80&w=200', description: 'Rugged high-speed storage for multi-day 4K footage.' },
        { id: '5', name: 'Aero-Mesh Bike Pannier', category: 'Biking', price: '$145', rating: 4.9, image: 'https://images.unsplash.com/photo-1501139083538-0139583c060f?auto=format&fit=crop&q=80&w=200', description: 'Waterproof, solar-charging panniers for long-distance cycling.' },
        { id: '6', name: 'Summit-Core Boots', category: 'Hiking', price: '$280', rating: 4.8, image: 'https://images.unsplash.com/photo-1520639889457-3755353d9e36?auto=format&fit=crop&q=80&w=200', description: 'All-terrain boots with thermal regulation and neural grip.' },
        { id: '7', name: 'Titan-Carbon Paddle', category: 'Water', price: '$210', rating: 4.9, image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&q=80&w=200', description: 'Ultra-lightweight carbon fiber paddle for extreme kayaking.' },
        { id: '8', name: 'Solo-Guard Beacon', category: 'Solo', price: '$299', rating: 5.0, image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=200', description: 'Satellite-linked SOS beacon with AI location optimization.' },
        { id: '9', name: 'Oxy-Flow Ascent Kit', category: 'Hiking', price: '$850', rating: 4.9, image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=200', description: 'Lightweight oxygen system for high-altitude mountaineering.' },
        { id: '10', name: 'Nexus Group Hub 12', category: 'Travel', price: '$1,200', rating: 5.0, image: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&q=80&w=200', description: '12-person modular smart tent system with integrated power.' },
        { id: '11', name: 'Velox Pro Wheelset', category: 'Biking', price: '$580', rating: 4.7, image: 'https://images.unsplash.com/photo-1532298229144-0ee0c57515c5?auto=format&fit=crop&q=80&w=200', description: 'Aerodynamic wheelset optimized for endurance road cycling.' },
        { id: '12', name: 'Amphib-Dry Suit', category: 'Water', price: '$420', rating: 4.8, image: 'https://images.unsplash.com/photo-1481143890201-13109a068f6b?auto=format&fit=crop&q=80&w=200', description: 'Professional grade dry-suit for cold water kayakers.' },
    ];

    const filteredGear = gear.filter(item => storeFilter === 'All' || item.category === storeFilter);

    const storeCategories = ['All', 'Biking', 'Hiking', 'Water', 'Solo', 'Camera', 'Audio'];

    const mockItinerary: ItineraryStep[] = [
        { time: '05:30 AM', activity: 'Sunrise at Hawa Mahal', location: 'Jaipur, India', shotIdea: 'Slow-motion pan with street morning light' },
        { time: '09:00 AM', activity: 'Local Market Exploration', location: 'Johari Bazaar', shotIdea: 'POV transition through colorful fabrics' },
        { time: '01:00 PM', activity: 'Rooftop Rajasthani Lunch', location: 'City View Cafe', shotIdea: 'Food close-ups with depth effect' },
        { time: '04:30 PM', activity: 'Amber Fort Sunset', location: 'Amer', shotIdea: 'Drone-style wide shot of the fortifications' },
    ];

    const generatePlan = () => {
        if (!destination) return;
        setIsGenerating(true);
        setTimeout(() => setIsGenerating(false), 2000);
    };

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-emerald-600 rounded-2xl flex items-center justify-center text-white shadow-xl -rotate-3">
                        <Compass size={28} />
                    </div>
                    <div>
                        <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tighter flex items-center">
                            Travolop
                            <div className="ml-3 px-2 py-0.5 bg-emerald-100 text-emerald-600 text-[8px] font-black rounded-full uppercase tracking-widest">
                                AI Travel Hub
                            </div>
                        </h2>
                        <p className="text-slate-400 font-bold uppercase tracking-[0.2em] text-[10px] mt-1">
                            Smart Itineraries & Vlogger Gear Matrix
                        </p>
                    </div>
                </div>
                
                <nav className="flex items-center space-x-2 bg-slate-100/50 p-1.5 rounded-2xl border border-slate-200/50 backdrop-blur-md">
                    {(['planner', 'social', 'store', 'creative'] as const).map(tab => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                                activeTab === tab 
                                ? 'bg-white text-emerald-600 shadow-sm border border-slate-200' 
                                : 'text-slate-400 hover:text-slate-600'
                            }`}
                        >
                            {tab}
                        </button>
                    ))}
                </nav>
            </header>

            <AnimatePresence mode="wait">
                {activeTab === 'planner' && (
                    <motion.div 
                        key="planner"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="grid grid-cols-1 lg:grid-cols-3 gap-8"
                    >
                        <div className="lg:col-span-1 space-y-6">
                            <div className="bg-white border border-slate-100 rounded-[3rem] p-10 shadow-sm">
                                <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight mb-6">Plan Your Voyage</h3>
                                <div className="space-y-4">
                                    <div>
                                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 block mb-2">Destination</label>
                                        <input 
                                            type="text"
                                            value={destination}
                                            onChange={(e) => setDestination(e.target.value)}
                                            placeholder="Where to, explorer?"
                                            className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-medium focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
                                        />
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 block mb-2">Duration</label>
                                            <select className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-2xl text-xs font-bold outline-none">
                                                <option>1-3 Days</option>
                                                <option>One Week</option>
                                                <option>Full Month</option>
                                            </select>
                                        </div>
                                        <div>
                                            <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 block mb-2">Style</label>
                                            <select className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-2xl text-xs font-bold outline-none">
                                                <option>Adventure</option>
                                                <option>Luxury</option>
                                                <option>Budget</option>
                                            </select>
                                        </div>
                                    </div>
                                    <button 
                                        onClick={generatePlan}
                                        className="w-full py-5 bg-emerald-600 text-white rounded-[2rem] font-black uppercase tracking-[0.2em] text-xs hover:bg-emerald-500 transition-all shadow-lg shadow-emerald-100 flex items-center justify-center space-x-2"
                                    >
                                        {isGenerating ? <Sparkles className="animate-spin" size={16} /> : <Wand2 size={16} />}
                                        <span>{isGenerating ? 'AI Mapping...' : 'Generate Itinerary'}</span>
                                    </button>
                                </div>
                            </div>

                            <div className="bg-slate-900 rounded-[3rem] p-10 text-white relative overflow-hidden">
                                <div className="absolute top-0 right-0 p-8 opacity-20">
                                    <Navigation size={100} />
                                </div>
                                <div className="relative z-10 space-y-4">
                                    <h4 className="text-2xl font-black uppercase tracking-tighter">Smart Assist</h4>
                                    <p className="text-slate-400 text-sm font-medium leading-relaxed">
                                        Our AI engine correlates flight data, weather patterns, and vlogger-preferred locations to build the perfect route.
                                    </p>
                                    <div className="pt-4 flex items-center space-x-4">
                                        <div className="flex -space-x-2">
                                            {[1, 2, 3].map(i => (
                                                <div key={i} className="w-8 h-8 rounded-full bg-white/10 border-2 border-slate-900" />
                                            ))}
                                        </div>
                                        <span className="text-[10px] font-black uppercase tracking-widest text-emerald-400">12k Active Users</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="lg:col-span-2 space-y-6">
                            <div className="bg-white border border-slate-100 rounded-[3rem] p-10 shadow-sm min-h-[500px]">
                                <div className="flex items-center justify-between mb-10">
                                    <div className="flex items-center space-x-3">
                                        <Calendar size={24} className="text-emerald-600" />
                                        <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight">Vlog Sequence - Day 01</h3>
                                    </div>
                                    <button className="p-3 bg-slate-50 text-slate-400 rounded-2xl hover:text-emerald-600 transition-colors">
                                        <Share2 size={20} />
                                    </button>
                                </div>

                                <div className="space-y-6 relative">
                                    <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-slate-100" />
                                    {mockItinerary.map((step, idx) => (
                                        <motion.div 
                                            key={idx}
                                            initial={{ opacity: 0, x: 20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: idx * 0.1 }}
                                            className="relative pl-14 group"
                                        >
                                            <div className="absolute left-[18px] top-1 w-3 h-3 rounded-full bg-emerald-500 border-2 border-white shadow-sm z-10 group-hover:scale-150 transition-transform" />
                                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 bg-slate-50/50 rounded-3xl border border-transparent hover:border-emerald-100 hover:bg-white hover:shadow-sm transition-all">
                                                <div>
                                                    <span className="text-[10px] font-black text-emerald-600 uppercase tracking-widest">{step.time}</span>
                                                    <h4 className="text-lg font-black text-slate-900 uppercase tracking-tighter mt-1">{step.activity}</h4>
                                                    <div className="flex items-center space-x-2 text-slate-400 mt-2">
                                                        <MapPin size={12} />
                                                        <span className="text-[10px] font-bold uppercase tracking-widest">{step.location}</span>
                                                    </div>
                                                </div>
                                                <div className="bg-white px-5 py-3 rounded-2xl border border-slate-100 shadow-sm max-w-xs">
                                                    <div className="flex items-center space-x-2 mb-1">
                                                        <Video size={12} className="text-rose-500" />
                                                        <span className="text-[8px] font-black uppercase text-slate-400">Shot Idea</span>
                                                    </div>
                                                    <p className="text-[11px] font-medium text-slate-600">{step.shotIdea}</p>
                                                </div>
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}

                {activeTab === 'social' && (
                    <motion.div 
                        key="social"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="grid grid-cols-1 lg:grid-cols-3 gap-8"
                    >
                        {/* Gamified Profile Side */}
                        <div className="space-y-6">
                            <div className="bg-emerald-600 rounded-[3rem] p-10 text-white relative overflow-hidden">
                                <div className="absolute top-0 right-0 p-8 opacity-20">
                                    <Globe size={120} />
                                </div>
                                <div className="relative z-10 space-y-6">
                                    <div className="flex items-center space-x-4">
                                        <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center text-2xl font-black backdrop-blur-md border border-white/20">
                                            ME
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-black uppercase tracking-tight">Explorer Me</h3>
                                            <p className="text-emerald-200 text-[10px] font-black uppercase tracking-widest">Master Vlogger</p>
                                        </div>
                                    </div>
                                    
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="bg-white/10 p-4 rounded-2xl border border-white/10">
                                            <p className="text-[8px] font-black text-emerald-200 uppercase tracking-widest">Explunger Level</p>
                                            <p className="text-2xl font-black">Lvl 48</p>
                                        </div>
                                        <div className="bg-white/10 p-4 rounded-2xl border border-white/10">
                                            <p className="text-[8px] font-black text-emerald-200 uppercase tracking-widest">Miles Covered</p>
                                            <p className="text-2xl font-black">24.2k</p>
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <div className="flex justify-between items-center text-[8px] font-black uppercase tracking-widest text-emerald-200">
                                            <span>Progress to Level 49</span>
                                            <span>75%</span>
                                        </div>
                                        <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                                            <div className="h-full bg-white w-3/4" />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-white border border-slate-100 rounded-[2.5rem] p-8 space-y-6">
                                <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400 flex items-center space-x-2">
                                    <Star size={14} className="text-amber-500" />
                                    <span>Vlogger Bucket List</span>
                                </h4>
                                <div className="space-y-4">
                                    {[
                                        { place: 'Iceland Highlands', icon: '❄️' },
                                        { place: 'Kyoto Temples', icon: '⛩️' },
                                        { place: 'Patagonia Peaks', icon: '🏔️' },
                                        { place: 'Amazon Rainforest', icon: '🦜' }
                                    ].map((b, i) => (
                                        <div key={i} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl group cursor-pointer hover:bg-emerald-50 transition-all">
                                            <div className="flex items-center space-x-3">
                                                <span className="text-lg">{b.icon}</span>
                                                <span className="text-xs font-bold text-slate-700">{b.place}</span>
                                            </div>
                                            <ArrowRight size={14} className="text-slate-300 group-hover:text-emerald-500 transition-colors" />
                                        </div>
                                    ))}
                                </div>
                                <button className="w-full py-4 border-2 border-dashed border-slate-200 rounded-2xl text-[10px] font-black uppercase tracking-widest text-slate-400 hover:border-emerald-500 hover:text-emerald-500 transition-all">
                                    Add Destination
                                </button>
                            </div>
                        </div>

                        {/* Social Feed */}
                        <div className="lg:col-span-2 space-y-6">
                            <div className="bg-white border border-slate-100 rounded-[3rem] p-8 shadow-sm">
                                <div className="flex items-center justify-between mb-8">
                                    <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight">Travelogue Feed</h3>
                                    <div className="flex items-center space-x-2 bg-slate-50 px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest text-slate-400">
                                        <Smartphone size={14} />
                                        <span>Check-in Live</span>
                                    </div>
                                </div>

                                <div className="space-y-8">
                                    {socialPosts.map((post) => (
                                        <motion.div 
                                            key={post.id}
                                            initial={{ opacity: 0, x: 20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            className="p-6 bg-slate-50/50 rounded-[2.5rem] border border-slate-100 hover:border-emerald-100 transition-all"
                                        >
                                            <div className="flex items-start justify-between mb-6">
                                                <div className="flex items-center space-x-4">
                                                    <div className="w-12 h-12 bg-indigo-100 rounded-2xl flex items-center justify-center text-indigo-600 font-black">
                                                        {post.avatar}
                                                    </div>
                                                    <div>
                                                        <h4 className="text-sm font-black text-slate-900 uppercase tracking-tight">{post.user}</h4>
                                                        <div className="flex items-center space-x-2 text-slate-400">
                                                            <MapPin size={10} />
                                                            <span className="text-[10px] font-bold uppercase tracking-widest">{post.location}</span>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="text-right">
                                                    <span className="text-[10px] font-black text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">Lvl {post.level}</span>
                                                    <p className="text-[8px] font-bold text-slate-400 uppercase tracking-widest mt-1">{post.time}</p>
                                                </div>
                                            </div>
                                            
                                            <p className="text-slate-600 text-sm leading-relaxed mb-6">
                                                {post.content}
                                            </p>

                                            <div className="flex items-center justify-between pt-6 border-t border-slate-100">
                                                <div className="flex items-center space-x-6">
                                                    <button className="flex items-center space-x-2 text-slate-400 hover:text-rose-500 transition-colors">
                                                        <Heart size={16} />
                                                        <span className="text-[10px] font-black">{post.likes}</span>
                                                    </button>
                                                    <button className="flex items-center space-x-2 text-slate-400 hover:text-emerald-500 transition-colors">
                                                        <Share2 size={16} />
                                                        <span className="text-[10px] font-black uppercase tracking-widest">Share Log</span>
                                                    </button>
                                                </div>
                                                <div className="flex items-center space-x-2 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                                                    <Navigation size={14} className="text-emerald-500" />
                                                    <span>{post.miles} miles logged</span>
                                                </div>
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>

                                <button className="w-full mt-8 py-5 bg-slate-50 border border-slate-100 rounded-[2rem] text-[10px] font-black uppercase tracking-widest text-slate-400 hover:bg-white hover:border-emerald-200 hover:text-emerald-600 transition-all">
                                    Load More Adventures
                                </button>
                            </div>
                        </div>
                    </motion.div>
                )}

                {activeTab === 'store' && (
                    <motion.div 
                        key="store"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="space-y-10"
                    >
                        <div className="flex flex-wrap gap-2 mb-8">
                            {storeCategories.map(cat => (
                                <button
                                    key={cat}
                                    onClick={() => setStoreFilter(cat)}
                                    className={`px-5 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all ${
                                        storeFilter === cat 
                                        ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-100' 
                                        : 'bg-white border border-slate-100 text-slate-400 hover:text-slate-600'
                                    }`}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            {filteredGear.map((item) => (
                                <div key={item.id} className="bg-white border border-slate-100 rounded-[2.5rem] p-6 shadow-sm hover:shadow-xl transition-all group flex flex-col h-full">
                                    <div className="aspect-square rounded-3xl bg-slate-50 mb-6 overflow-hidden relative">
                                        <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                                        <div className="absolute top-4 right-4 p-2 bg-white/90 backdrop-blur-sm rounded-xl text-slate-900 shadow-sm cursor-pointer hover:text-rose-500 transition-colors">
                                            <Heart size={16} />
                                        </div>
                                    </div>
                                    <div className="space-y-2 mb-6 flex-grow">
                                        <div className="flex items-center justify-between">
                                            <span className="text-[8px] font-black uppercase tracking-widest text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">{item.category}</span>
                                            <div className="flex items-center space-x-1">
                                                <Star size={10} className="text-amber-400 fill-current" />
                                                <span className="text-[10px] font-bold">{item.rating}</span>
                                            </div>
                                        </div>
                                        <h4 className="text-sm font-black text-slate-900 uppercase tracking-widest leading-tight">{item.name}</h4>
                                        <p className="text-[10px] text-slate-400 font-medium leading-relaxed line-clamp-2">{item.description}</p>
                                        <p className="text-xl font-black text-slate-900 pt-2">{item.price}</p>
                                    </div>
                                    <button className="w-full py-4 bg-slate-900 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest flex items-center justify-center space-x-2 hover:bg-slate-800 transition-all">
                                        <ShoppingBag size={14} />
                                        <span>Add to Vault</span>
                                    </button>
                                </div>
                            ))}
                        </div>

                        <div className="bg-emerald-600 rounded-[4rem] p-16 text-white relative overflow-hidden">
                            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-white/10 via-transparent to-transparent" />
                            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                                <div className="space-y-8">
                                    <h3 className="text-5xl font-black uppercase tracking-tighter leading-none">The Vlogger\'s <br /> Ultimate Kit</h3>
                                    <p className="text-emerald-100 text-lg font-medium leading-relaxed max-w-lg">
                                        Hand-curated gear selection powered by our hardware analysis neural engine. Every piece of kit is tested for travel durability and neural-grade performance.
                                    </p>
                                    <div className="flex gap-4">
                                        <button className="px-10 py-5 bg-white text-emerald-600 rounded-[2rem] font-black uppercase tracking-widest text-xs hover:bg-emerald-50 transition-all shadow-xl">Explore Hub</button>
                                        <button className="px-10 py-5 bg-emerald-500 text-white rounded-[2rem] font-black uppercase tracking-widest text-xs hover:bg-emerald-400 transition-all">Gear Guide</button>
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 gap-6">
                                    {[
                                        { label: 'Camera Gear', icon: <Camera />, count: '2.4k' },
                                        { label: 'Audio Kits', icon: <Mic />, count: '1.2k' },
                                        { label: 'Tech Wear', icon: <Backpack />, count: '840+' },
                                        { label: 'Mobility', icon: <Smartphone />, count: '560+' }
                                    ].map((f, i) => (
                                        <div key={i} className="bg-white/10 border border-white/20 rounded-[2.5rem] p-8 space-y-4 backdrop-blur-md">
                                            <div className="text-white">{f.icon}</div>
                                            <div>
                                                <p className="text-[8px] font-black text-emerald-200 uppercase tracking-widest">{f.label}</p>
                                                <p className="text-2xl font-black text-white">{f.count}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}

                {activeTab === 'creative' && (
                    <motion.div 
                        key="creative"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="grid grid-cols-1 lg:grid-cols-2 gap-8"
                    >
                        <div className="bg-white border border-slate-100 rounded-[3rem] p-12 shadow-sm space-y-10">
                            <div className="flex items-center space-x-4">
                                <div className="p-3 bg-rose-50 text-rose-600 rounded-2xl">
                                    <Video size={24} />
                                </div>
                                <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tighter">AI Script Generator</h3>
                            </div>
                            
                            <div className="space-y-6">
                                <div className="p-8 bg-slate-50 rounded-[2.5rem] border-2 border-dashed border-slate-200">
                                    <div className="flex items-center space-x-3 mb-6">
                                        <div className="w-2 h-2 bg-rose-500 rounded-full animate-pulse" />
                                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Analysis Mode: Cinematic Narrative</span>
                                    </div>
                                    <div className="space-y-4">
                                        <div className="h-2 w-full bg-slate-200 rounded-full" />
                                        <div className="h-2 w-[80%] bg-slate-200 rounded-full" />
                                        <div className="h-2 w-[90%] bg-slate-200 rounded-full" />
                                        <div className="h-2 w-[40%] bg-slate-200 rounded-full" />
                                    </div>
                                </div>
                                <div className="flex gap-4">
                                    <button className="flex-1 py-4 bg-slate-900 text-white rounded-2xl font-black uppercase tracking-widest text-[10px] hover:bg-slate-800 transition-all">Generate Script</button>
                                    <button className="px-6 py-4 bg-slate-100 text-slate-400 rounded-2xl hover:text-slate-600 transition-all">
                                        <RefreshCcw size={18} />
                                    </button>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-8">
                            <div className="bg-slate-900 rounded-[3rem] p-12 text-white relative overflow-hidden h-full">
                                <div className="absolute bottom-0 right-0 p-8 opacity-10">
                                    <Share2 size={120} />
                                </div>
                                <div className="relative z-10 space-y-8">
                                    <div className="space-y-4">
                                        <h3 className="text-3xl font-black uppercase tracking-tighter leading-none text-emerald-400">Content <br /> Optimization</h3>
                                        <p className="text-slate-400 font-medium leading-relaxed">
                                            Our creative AI analyzes trending travel motifs and visual hooks to ensure your vlogs resonate with a global audience.
                                        </p>
                                    </div>
                                    <div className="space-y-4">
                                        {[
                                            { label: 'Hook Potential', val: 92 },
                                            { label: 'Visual Pacing', val: 85 },
                                            { label: 'Trend Alignment', val: 88 }
                                        ].map((stat, i) => (
                                            <div key={i} className="space-y-2">
                                                <div className="flex justify-between items-center text-[8px] font-black uppercase tracking-widest text-slate-500">
                                                    <span>{stat.label}</span>
                                                    <span>{stat.val}%</span>
                                                </div>
                                                <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                                                    <div className="h-full bg-emerald-500" style={{ width: `${stat.val}%` }} />
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <footer className="bg-white border border-slate-100 rounded-[2.5rem] px-10 py-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm">
                <div className="flex items-center space-x-8">
                    <div className="flex items-center space-x-3">
                        <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-900">GPS Uplink Active</span>
                    </div>
                    <div className="flex items-center space-x-3">
                        <Globe size={16} className="text-slate-300" />
                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Global Destination Matrix</span>
                    </div>
                </div>
                <button className="flex items-center space-x-3 text-[10px] font-black uppercase tracking-widest text-emerald-600 group">
                    <span>Explore Virtual Tours</span>
                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </button>
            </footer>
        </div>
    );
};

const RefreshCcw = ({ size, className }: { size: number, className?: string }) => (
    <svg 
        xmlns="http://www.w3.org/2000/svg" 
        width={size} 
        height={size} 
        viewBox="0 0 24 24" 
        fill="none" 
        stroke="currentColor" 
        strokeWidth="2" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
        className={className}
    >
        <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/>
        <path d="M3 3v5h5"/>
        <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"/>
        <path d="M16 16h5v5"/>
    </svg>
);

export default Travolop;
