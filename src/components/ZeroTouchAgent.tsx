import React, { useState, useEffect } from 'react';
import { Bot, RefreshCw, CheckCircle, Loader2 } from 'lucide-react';

interface ContentItem {
  id: string;
  title: string;
  productionStatus: string;
  publishStatus: string;
}

export const ZeroTouchAgent = () => {
  const [queue, setQueue] = useState<ContentItem[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let isMounted = true;
    const fetchQueue = async () => {
        setLoading(true);
        try {
            const response = await fetch('/api/zerotouch/queue', { method: 'POST', body: JSON.stringify({ userId: 'demo_user' }), headers: { 'Content-Type': 'application/json' }});
            const data = await response.json();
            if (isMounted) {
                setQueue(data);
            }
        } catch (e) {
            console.error(e);
        } finally {
            if (isMounted) {
                setLoading(false);
            }
        }
    };
    fetchQueue();
    return () => { isMounted = false; };
  }, []);

  const refreshQueue = async () => {
    // Re-use logic or make fetchQueue exportable/shared
    // For now, simple re-fetch
    setLoading(true);
    try {
        const response = await fetch('/api/zerotouch/queue', { method: 'POST', body: JSON.stringify({ userId: 'demo_user' }), headers: { 'Content-Type': 'application/json' }});
        const data = await response.json();
        setQueue(data);
    } catch (e) {
        console.error(e);
    } finally {
        setLoading(false);
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 mt-8">
      <h2 className="text-2xl font-bold mb-6 text-slate-950 flex items-center gap-2">
        <Bot className="text-purple-600" />
        ZeroTouch AI Publishing Agent
      </h2>
      {loading && <div className="text-purple-600 flex items-center gap-2 mb-4"><Loader2 className="animate-spin" /> Loading queue...</div>}
      <div className="space-y-4">
        {queue.map((item) => (
          <div key={item.id} className="flex items-center justify-between p-4 bg-slate-50 border border-slate-200 rounded-lg">
            <div>
              <p className="font-semibold">{item.title}</p>
              <p className="text-sm text-slate-600">Status: {item.productionStatus} | {item.publishStatus}</p>
            </div>
            <div className="flex gap-2">
                {item.publishStatus === 'Todo' && <button className="text-purple-600 font-medium">Process</button>}
                {item.publishStatus === 'Done' && <CheckCircle className="text-emerald-500" />}
            </div>
          </div>
        ))}
      </div>
      <button onClick={refreshQueue} className="mt-4 flex items-center gap-2 text-slate-600 hover:text-purple-700">
        <RefreshCw size={16} /> Refresh Queue
      </button>
    </div>
  );
};
