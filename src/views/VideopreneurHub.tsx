import React from 'react';
import { Video, DollarSign, TrendingUp, Users } from 'lucide-react';

const VideopreneurHub: React.FC = () => (
    <div className="p-6 space-y-6">
        <h2 className="text-2xl font-bold">Videopreneur Hub</h2>
        <div className="grid grid-cols-2 gap-4">
            <div className="p-4 bg-white rounded-xl shadow-sm border border-slate-100 flex items-center gap-3">
                <Video className="text-rose-500" />
                <span className="font-bold">Production Workflows</span>
            </div>
            <div className="p-4 bg-white rounded-xl shadow-sm border border-slate-100 flex items-center gap-3">
                <DollarSign className="text-emerald-500" />
                <span className="font-bold">Monetization Engine</span>
            </div>
        </div>
    </div>
);

export default VideopreneurHub;
