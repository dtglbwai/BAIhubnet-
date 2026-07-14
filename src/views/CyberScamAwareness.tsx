import React from 'react';
import { ShieldAlert, PhoneOff, Lock, AlertTriangle, FileText, Search, WifiOff, Fingerprint, Smartphone } from 'lucide-react';

const SCAM_TIPS = [
    {
        title: 'Beware of Unknown Links',
        description: 'Never click on links in unsolicited SMS or emails claiming to be from banks or government entities.',
        icon: <ShieldAlert className="text-red-500" />
    },
    {
        title: 'Protect Your OTP',
        description: 'Never share your One-Time Password (OTP) with anyone. Legitimate organizations will never ask for it.',
        icon: <Lock className="text-amber-500" />
    },
    {
        title: 'Verify Caller Identity',
        description: 'If you receive a suspicious call, hang up and call the official number from the institution\'s verified website.',
        icon: <PhoneOff className="text-blue-500" />
    },
    {
        title: 'Identify Fake Job Offers',
        description: 'Be wary of high-paying jobs that require you to pay fees for "training," "equipment," or "processing."',
        icon: <FileText className="text-emerald-500" />
    },
    {
        title: 'Check Official Sources',
        description: 'Always verify claims of government benefits or lottery winnings through official .gov websites.',
        icon: <Search className="text-purple-500" />
    },
    {
        title: 'Report Immediately',
        description: 'If scammed, report it to the local cyber crime department immediately at national cyber help portals.',
        icon: <AlertTriangle className="text-rose-500" />
    },
    {
        title: 'Avoid Public Wi-Fi for Banking',
        description: 'Never access sensitive accounts or perform financial transactions on public, unencrypted Wi-Fi networks.',
        icon: <WifiOff className="text-orange-500" />
    },
    {
        title: 'Stronger Passwords',
        description: 'Use unique, strong passwords for each account and enable Two-Factor Authentication (2FA) wherever possible.',
        icon: <Fingerprint className="text-indigo-500" />
    },
    {
        title: 'Monitor App Permissions',
        description: 'Review the permissions granted to apps on your phone. If an app doesn\'t need access to camera or contacts, deny it.',
        icon: <Smartphone className="text-teal-500" />
    }
];

const CyberScamAwareness: React.FC = () => {
    return (
        <div className="p-8 space-y-8 bg-slate-50 min-h-screen">
            <header className="space-y-2">
                <h1 className="text-3xl font-black text-slate-950 tracking-tighter">CYBER SCAM AWARENESS</h1>
                <p className="text-slate-600 font-medium">Protect yourself from common cyber threats with these essential security practices.</p>
            </header>

            <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {SCAM_TIPS.map((tip, i) => (
                    <div key={i} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex flex-col gap-4">
                        <div className="p-3 bg-slate-100 rounded-2xl w-fit">
                            {tip.icon}
                        </div>
                        <div>
                            <h3 className="font-black text-slate-950 text-lg">{tip.title}</h3>
                            <p className="text-sm text-slate-600 mt-1">{tip.description}</p>
                        </div>
                    </div>
                ))}
            </section>
        </div>
    );
};

export default CyberScamAwareness;
