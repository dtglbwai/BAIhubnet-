import { 
    collection, 
    addDoc, 
    query, 
    where, 
    getDocs, 
    orderBy, 
    limit, 
    Timestamp
} from 'firebase/firestore';
import { db, auth } from './firebase';

export enum OperationType {
    CREATE = 'create',
    UPDATE = 'update',
    DELETE = 'delete',
    LIST = 'list',
    GET = 'get',
    WRITE = 'write',
}

interface FirestoreErrorInfo {
    error: string;
    operationType: OperationType;
    path: string | null;
    authInfo: {
        userId?: string | null;
        email?: string | null;
        emailVerified?: boolean | null;
        isAnonymous?: boolean | null;
    }
}

function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
    const errInfo: FirestoreErrorInfo = {
        error: error instanceof Error ? error.message : String(error),
        authInfo: {
            userId: auth.currentUser?.uid,
            email: auth.currentUser?.email,
            emailVerified: auth.currentUser?.emailVerified,
            isAnonymous: auth.currentUser?.isAnonymous,
        },
        operationType,
        path
    };
    console.error('Firestore Error: ', JSON.stringify(errInfo));
    throw new Error(JSON.stringify(errInfo));
}

export interface AutomationSession {
    id?: string;
    prompt: string;
    response: string;
    timestamp: Timestamp;
    userEmail: string;
    workflow?: { label: string; status: string }[];
    groundingSources?: string[];
}

export const saveAutomationSession = async (session: Omit<AutomationSession, 'timestamp' | 'userEmail'>) => {
    if (!auth.currentUser) throw new Error('User must be authenticated to save sessions');
    
    const path = 'automation_sessions';
    try {
        const docRef = await addDoc(collection(db, path), {
            ...session,
            timestamp: Timestamp.now(),
            userEmail: auth.currentUser.email,
        });
        return docRef.id;
    } catch (error) {
        handleFirestoreError(error, OperationType.CREATE, path);
    }
};

export const getAutomationHistory = async (count: number = 20) => {
    if (!auth.currentUser) return [];
    
    const path = 'automation_sessions';
    try {
        const q = query(
            collection(db, path),
            where('userEmail', '==', auth.currentUser.email),
            orderBy('timestamp', 'desc'),
            limit(count)
        );
        const snapshot = await getDocs(q);
        return snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        })) as AutomationSession[];
    } catch (error) {
        handleFirestoreError(error, OperationType.LIST, path);
        return [];
    }
};

export interface AgentStrategy {
    id?: string;
    name: string;
    description: string;
    promptTemplate: string;
    icon?: string;
    category: string;
}

export const getAgentStrategies = async () => {
    const path = 'agent_strategies';
    try {
        const snapshot = await getDocs(collection(db, path));
        return snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        })) as AgentStrategy[];
    } catch (error) {
        handleFirestoreError(error, OperationType.LIST, path);
        return [];
    }
};
