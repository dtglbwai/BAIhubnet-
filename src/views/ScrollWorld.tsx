import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

// Isometric diorama scene component
const DioramaSection = ({ title, description, color, rotation }: { title: string, description: string, color: string, rotation: number }) => {
    return (
        <div className="h-screen flex flex-col items-center justify-center snap-start">
            <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className={`w-64 h-64 ${color} rounded-3xl shadow-2xl flex items-center justify-center`}
                style={{ transform: `rotateX(45deg) rotateZ(${rotation}deg)` }}
            >
                <div className="text-white text-6xl">📦</div>
            </motion.div>
            <div className="mt-12 text-center">
                <h2 className="text-4xl font-black text-slate-950 tracking-tighter">{title}</h2>
                <p className="text-slate-600 mt-4 max-w-md">{description}</p>
            </div>
        </div>
    );
};

const ScrollWorld: React.FC = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({ container: containerRef });

    // Parallax effect for a background element
    const backgroundMove = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

    return (
        <div 
            ref={containerRef} 
            className="h-screen overflow-y-scroll snap-y snap-mandatory bg-slate-50 relative"
        >
            <motion.div 
                className="absolute inset-0 bg-blue-100 opacity-20"
                style={{ y: backgroundMove }}
            />
            
            <DioramaSection 
                title="The Beginning" 
                description="Your journey starts in a minimalist world designed for exploration." 
                color="bg-blue-500"
                rotation={45}
            />
            <DioramaSection 
                title="Deep Dive" 
                description="Uncover complex layers as you scroll deeper into the experience." 
                color="bg-purple-500"
                rotation={-45}
            />
            <DioramaSection 
                title="The Peak" 
                description="Reach the pinnacle of your discovery." 
                color="bg-emerald-500"
                rotation={0}
            />
        </div>
    );
};

export default ScrollWorld;
