import React from 'react';
import { ArrowLeft } from 'lucide-react';

interface LayoutProps {
    children: React.ReactNode;
    title: string;
    onBack: () => void;
    showBack: boolean;
}

const Layout: React.FC<LayoutProps> = ({ children, title, onBack, showBack }) => {
    return (
        <div className="min-h-screen bg-slate-50">
            <header className="sticky top-0 z-50 bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between">
                <div className="flex items-center gap-4">
                    {showBack && (
                        <button onClick={onBack} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
                            <ArrowLeft size={20} />
                        </button>
                    )}
                    <h1 className="text-xl font-black text-slate-900 uppercase tracking-tight">{title}</h1>
                </div>
            </header>
            <main className="p-6">
                {children}
            </main>
        </div>
    );
};

export default Layout;
