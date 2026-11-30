import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

// Replace the placeholder values below with your own Firebase project config.
// Only the API key is read from the environment (VITE_FIREBASE_API_KEY); the rest is public config.
const app = initializeApp({
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY as string,
  authDomain: 'freezer-app.firebaseapp.com',
  projectId: 'freezer-app',
  storageBucket: 'freezer-app.firebasestorage.app',
  messagingSenderId: '000000000000',
  appId: '1:000000000000:web:0000000000000000000000',
});

export const db = getFirestore(app);
export { app };
