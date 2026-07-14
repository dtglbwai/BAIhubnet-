import React, { useState, useEffect } from 'react';
import { signInWithPopup, GoogleAuthProvider, signOut, onAuthStateChanged, User } from 'firebase/auth';
import { auth } from '../lib/firebase';
import { LogIn, LogOut, User as UserIcon } from 'lucide-react';

export const AuthButton: React.FC = () => {
    const [user, setUser] = useState<User | null>(null);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            setUser(currentUser);
        });
        return unsubscribe;
    }, []);

    const signIn = async () => {
        const provider = new GoogleAuthProvider();
        try {
            await signInWithPopup(auth, provider);
        } catch (error) {
            console.error('Error signing in:', error);
        }
    };

    const handleSignOut = async () => {
        try {
            await signOut(auth);
        } catch (error) {
            console.error('Error signing out:', error);
        }
    };

    return (
        <div className="flex items-center space-x-2">
            {user ? (
                <>
                    <div className="flex items-center space-x-2 bg-slate-100 px-3 py-1 rounded-full">
                        <UserIcon size={16} />
                        <span className="text-xs font-bold text-slate-700">{user.displayName}</span>
                    </div>
                    <button onClick={handleSignOut} className="p-2 bg-rose-100 text-rose-600 rounded-full hover:bg-rose-200 transition">
                        <LogOut size={16} />
                    </button>
                </>
            ) : (
                <button onClick={signIn} className="flex items-center space-x-2 bg-indigo-600 text-white px-4 py-2 rounded-full hover:bg-indigo-700 transition text-xs font-bold uppercase tracking-widest">
                    <LogIn size={16} />
                    <span>Sign In</span>
                </button>
            )}
        </div>
    );
};
