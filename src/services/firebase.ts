import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

// The API key is read from the environment (VITE_FIREBASE_API_KEY); the rest is non-secret project config.
const app = initializeApp({
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY as string,
  authDomain: 'freezer-41a99.firebaseapp.com',
  projectId: 'freezer-41a99',
  storageBucket: 'freezer-41a99.firebasestorage.app',
  messagingSenderId: '172173568740',
  appId: '1:172173568740:web:5d58dcf4fc85daabda9af1',
});

export const db = getFirestore(app);
export { app };
