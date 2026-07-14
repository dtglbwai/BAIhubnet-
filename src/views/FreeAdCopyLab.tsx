import React, { useState } from 'react';
import { Copy, Sparkles, Target } from 'lucide-react';

const FreeAdCopyLab: React.FC = () => {
    const [product, setProduct] = useState('');
    const [description, setDescription] = useState('');
    const [adCopy, setAdCopy] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    const generateAdCopy = async () => {
        if (!product || !description) return;
        setIsLoading(true);
        try {
            const response = await fetch('/api/generate-ad-copy', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ product, description }),
            });
            const data = await response.json();
            setAdCopy(data.adCopy);
        } catch (error) {
            console.error('Error generating ad copy:', error);
            setAdCopy('Failed to generate ad copy.');
        }
        setIsLoading(false);
    };

    return (
        <div className="p-10 bg-slate-50 min-h-screen space-y-8">
            <header className="text-center space-y-2">
                <h1 className="text-4xl font-black uppercase tracking-tighter">Free Ad Copy Lab</h1>
                <p className="text-slate-600">Generate high-converting ad copy in seconds.</p>
            </header>

            <div className="max-w-2xl mx-auto p-8 bg-white rounded-3xl shadow-sm border border-slate-100 space-y-6">
                <div className="space-y-4">
                    <input
                        value={product}
                        onChange={(e) => setProduct(e.target.value)}
                        placeholder="Product Name"
                        className="w-full p-4 rounded-xl border border-slate-200"
                    />
                    <textarea
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="Product Description"
                        className="w-full p-4 rounded-xl border border-slate-200 h-32"
                    />
                    <button
                        onClick={generateAdCopy}
                        disabled={isLoading}
                        className="w-full bg-indigo-600 text-white p-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-indigo-700"
                    >
                        {isLoading ? <Sparkles className="animate-spin" /> : <Target />}
                        Generate Ad Copy
                    </button>
                </div>

                {adCopy && (
                    <div className="p-6 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
                        <h3 className="font-bold flex items-center gap-2"><Copy size={18}/> Generated Copy</h3>
                        <p className="text-slate-700 whitespace-pre-line">{adCopy}</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default FreeAdCopyLab;
