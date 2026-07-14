import React, { useState } from 'react';
import { FileText, Video, Upload, Bot, CheckCircle } from 'lucide-react';

const YoutubeAutomationLab: React.FC = () => {
  const [idea, setIdea] = useState('');
  const [script, setScript] = useState('');
  const [step, setStep] = useState(1);
  const [status, setStatus] = useState<'idle' | 'processing' | 'done'>('idle');

  const handleGenerateScript = () => {
    setStatus('processing');
    setTimeout(() => {
        setScript(`Here is your script for "${idea}":
1. Hook: Start with a powerful question.
2. Intro: Brief background.
3. Points: Detailed points 1 to 10.
4. Conclusion: Summary and CTA.`);
        setStatus('idle');
        setStep(2);
    }, 1500);
  };

  const handleGenerateVideo = () => {
    setStatus('processing');
    setTimeout(() => {
        setStatus('done');
        setStep(3);
    }, 2000);
  };

  const handleUpload = () => {
    setStatus('processing');
    setTimeout(() => {
        setStatus('done');
        setStep(4);
    }, 1000);
  };

  return (
    <div className="p-8 space-y-8 bg-slate-50 min-h-screen">
      <header>
        <h1 className="text-4xl font-black text-slate-900 tracking-tighter">Youtube Automation Lab</h1>
        <p className="text-slate-500 font-medium">Lazy Creator’s 4-Step Strategy.</p>
      </header>

      <div className="max-w-3xl bg-white p-8 rounded-3xl border border-slate-100 shadow-sm space-y-6">
        {step === 1 && (
            <div className="space-y-4">
                <h2 className="text-xl font-bold flex items-center gap-2"><Bot /> 1. Input Idea</h2>
                <input type="text" value={idea} onChange={(e) => setIdea(e.target.value)} placeholder="e.g. Top 10 best countries..." className="w-full p-4 rounded-xl border border-slate-200" />
                <button onClick={handleGenerateScript} disabled={status === 'processing'} className="bg-indigo-600 text-white px-6 py-3 rounded-full font-bold">Generate Script</button>
            </div>
        )}
        {step === 2 && (
            <div className="space-y-4">
                <h2 className="text-xl font-bold flex items-center gap-2"><FileText /> 2. Review Script</h2>
                <textarea value={script} readOnly className="w-full h-40 p-4 rounded-xl border border-slate-200 font-mono text-sm" />
                <button onClick={handleGenerateVideo} disabled={status === 'processing'} className="bg-indigo-600 text-white px-6 py-3 rounded-full font-bold">Generate Video</button>
            </div>
        )}
        {step === 3 && (
            <div className="space-y-4">
                <h2 className="text-xl font-bold flex items-center gap-2"><Video /> 3. Video Ready</h2>
                <div className="bg-slate-100 h-48 rounded-xl flex items-center justify-center font-bold text-slate-500">Video Preview</div>
                <button onClick={handleUpload} disabled={status === 'processing'} className="flex items-center gap-2 bg-indigo-600 text-white px-6 py-3 rounded-full font-bold">
                    <Upload size={18} /> Upload to YouTube
                </button>
            </div>
        )}
        {step === 4 && (
            <div className="text-center space-y-4 py-8">
                <CheckCircle size={48} className="text-green-500 mx-auto" />
                <h2 className="text-2xl font-bold">Video Uploaded!</h2>
                <p className="text-slate-500">Your traffic is rolling in.</p>
            </div>
        )}
      </div>
    </div>
  );
};

export default YoutubeAutomationLab;
