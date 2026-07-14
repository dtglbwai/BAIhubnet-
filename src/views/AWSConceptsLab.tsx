import React from 'react';
import { ShieldCheck, Server, Database, Network, Cloud } from 'lucide-react';

const AWSConceptsLab: React.FC = () => {
    const concepts = [
        { title: "IAM", icon: <ShieldCheck />, desc: "Manages access to AWS resources." },
        { title: "EC2", icon: <Server />, desc: "Provides virtual servers in the cloud." },
        { title: "S3", icon: <Database />, desc: "Stores files and objects securely." },
        { title: "VPC", icon: <Network />, desc: "Creates isolated private networks." },
        { title: "Security Groups", icon: <ShieldCheck />, desc: "Acts as a firewall." },
        { title: "Load Balancer", icon: <Network />, desc: "Distributes incoming traffic." },
        { title: "Auto Scaling", icon: <Cloud />, desc: "Adjusts compute capacity." },
        { title: "RDS", icon: <Database />, desc: "Managed relational databases." },
        { title: "Lambda", icon: <Server />, desc: "Executes code triggered by events." },
        { title: "CloudWatch", icon: <Cloud />, desc: "Monitors metrics, logs, and alarms." },
        { title: "Route 53", icon: <Network />, desc: "Routes domain traffic." },
        { title: "CloudFront", icon: <Cloud />, desc: "Delivers content faster worldwide." }
    ];

    return (
        <div className="p-10 bg-slate-50 min-h-screen space-y-8">
            <header>
                <h1 className="text-4xl font-black uppercase tracking-tighter">12 AWS Concepts</h1>
                <p className="text-slate-600">Network Engineer Should Know</p>
            </header>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {concepts.map(c => (
                    <div key={c.title} className="p-6 bg-white rounded-3xl shadow-sm border border-slate-100 flex gap-4 items-start">
                        <div className="p-3 bg-orange-100 text-orange-600 rounded-xl">{c.icon}</div>
                        <div>
                            <h3 className="font-bold">{c.title}</h3>
                            <p className="text-sm text-slate-600">{c.desc}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default AWSConceptsLab;
