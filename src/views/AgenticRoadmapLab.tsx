import React, { useState, useEffect } from 'react';
import { doc, getDoc, setDoc, onSnapshot } from 'firebase/firestore';
import { db, auth, OperationType, handleFirestoreError } from '../lib/firebase';
import { CheckCircle, Circle, Loader2 } from 'lucide-react';
import { motion } from 'motion/react';
import Layout from '../components/Layout';

const sections = [
  { id: 'p1', title: 'Programming & Prompting', items: ['Python', 'JavaScript', 'TypeScript', 'Shell/Bash'] },
  { id: 'p2', title: 'Basics of AI Agents', items: ['What are AI Agents?', 'Agent Architectures'] },
  { id: 'p3', title: 'LLMs & APIs', items: ['OpenAI', 'Claude', 'Gemini', 'Mistral'] },
  { id: 'p4', title: 'Tool Use & Integration', items: ['Tool Use System', 'Memory Integration'] },
  { id: 'p5', title: 'Agent Frameworks', items: ['LangChain', 'AutoGen', 'CrewAI'] },
  { id: 'p6', title: 'Orchestration & Automation', items: ['n8n', 'Make.com', 'Zapier'] },
  { id: 'p7', title: 'Memory Management', items: ['Short-Term', 'Long-Term', 'Episodic'] },
  { id: 'p8', title: 'Knowledge & RAG', items: ['RAG', 'Embedding Models', 'Custom Data Loaders'] },
  { id: 'p9', title: 'Deployment', items: ['API Deployment', 'Serverless Functions'] },
  { id: 'p10', title: 'Monitoring & Evaluation', items: ['Agent Evaluation', 'Human-in-the-Loop'] },
  { id: 'p11', title: 'Security & Governance', items: ['Prompt Injection', 'API Key Management'] },
];

const AgenticRoadmapLab: React.FC = () => {
  const [checkedItems, setCheckedItems] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!auth.currentUser) return;
    const docRef = doc(db, 'roadmap_progress', auth.currentUser.uid);
    const unsubscribe = onSnapshot(docRef, (docSnap) => {
      if (docSnap.exists()) {
        setCheckedItems(docSnap.data().checkedItems || []);
      }
      setLoading(false);
    }, (error) => {
      handleFirestoreError(error, OperationType.GET, 'roadmap_progress');
    });
    return () => unsubscribe();
  }, []);

  const toggleItem = async (item: string) => {
    if (!auth.currentUser) return;
    const newChecked = checkedItems.includes(item)
      ? checkedItems.filter(i => i !== item)
      : [...checkedItems, item];
    
    setCheckedItems(newChecked);
    try {
      await setDoc(doc(db, 'roadmap_progress', auth.currentUser.uid), {
        userId: auth.currentUser.uid,
        checkedItems: newChecked,
      }, { merge: true });
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, 'roadmap_progress');
    }
  };

  if (loading) return <div className="p-20 text-center"><Loader2 className="animate-spin mx-auto" /></div>;

  return (
    <Layout title="Agentic AI Roadmap 2025" onBack={() => {}} showBack={false}>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {sections.map(section => (
          <div key={section.id} className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
            <h2 className="font-black text-lg mb-4 text-slate-900">{section.title}</h2>
            <div className="space-y-2">
              {section.items.map(item => (
                <button key={item} onClick={() => toggleItem(item)} className="flex items-center gap-3 w-full text-left p-2 hover:bg-slate-50 rounded-lg">
                  {checkedItems.includes(item) ? <CheckCircle className="text-emerald-500" /> : <Circle className="text-slate-300" />}
                  <span className={`text-sm ${checkedItems.includes(item) ? 'line-through text-slate-400' : 'text-slate-700'}`}>{item}</span>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Layout>
  );
};

export default AgenticRoadmapLab;
