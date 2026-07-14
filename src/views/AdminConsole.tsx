import React, { useEffect, useState } from 'react';
import { collection, getDocs, doc, updateDoc } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { ShieldCheck, User } from 'lucide-react';

interface UserData {
  id: string;
  role: string;
  subscribedModules: string[];
}

const AdminConsole: React.FC = () => {
  const [users, setUsers] = useState<UserData[]>([]);

  useEffect(() => {
    const fetchUsers = async () => {
      const usersCol = collection(db, 'users');
      const usersSnap = await getDocs(usersCol);
      setUsers(usersSnap.docs.map(doc => ({ id: doc.id, ...doc.data() } as UserData)));
    };
    fetchUsers();
  }, []);

  const toggleModule = async (userId: string, moduleId: string, isSubscribed: boolean) => {
    const userRef = doc(db, 'users', userId);
    const user = users.find(u => u.id === userId);
    if (!user) return;
    
    const newModules = isSubscribed 
        ? [...user.subscribedModules, moduleId]
        : user.subscribedModules.filter(m => m !== moduleId);
    
    await updateDoc(userRef, { subscribedModules: newModules });
    setUsers(users.map(u => u.id === userId ? { ...u, subscribedModules: newModules } : u));
  };

  return (
    <div className="p-8 bg-white rounded-3xl border border-slate-100 shadow-sm space-y-6">
      <header className="flex items-center gap-4">
        <div className="p-4 bg-rose-100 rounded-2xl"><ShieldCheck className="text-rose-600" /></div>
        <div>
          <h2 className="text-3xl font-black tracking-tighter">Admin Console</h2>
          <p className="text-slate-500">Manage user roles and module subscriptions.</p>
        </div>
      </header>
      <div className="space-y-4">
        {users.map(user => (
            <div key={user.id} className="p-4 bg-slate-50 rounded-xl flex items-center gap-4">
                <User />
                <span className="font-mono text-sm">{user.id}</span>
                <span className="text-xs bg-indigo-100 p-1 rounded">{user.role}</span>
                <span className="text-xs text-slate-500">Modules: {user.subscribedModules.join(', ')}</span>
                <button onClick={() => toggleModule(user.id, 'vibecoder', !user.subscribedModules.includes('vibecoder'))} className="text-xs bg-slate-200 p-2 rounded">Toggle Vibecoder</button>
            </div>
        ))}
      </div>
    </div>
  );
};

export default AdminConsole;
