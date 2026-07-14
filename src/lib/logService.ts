import { db } from './firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

export const logInteraction = async (userId: string, agentId: string, input: string) => {
  try {
    await addDoc(collection(db, 'users', userId, 'interactions'), {
      agentId,
      input,
      status: 'completed',
      createdAt: serverTimestamp()
    });
  } catch (error) {
    console.error("Error logging interaction: ", error);
  }
};
