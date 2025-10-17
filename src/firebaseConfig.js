// src/firebaseConfig.js

import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

// ✅ Config values must match your Firebase Console → Project Settings
const firebaseConfig = {
  apiKey: "AIzaSyDwDiIRczzm_6yPeVDcyEjkI4w69qotELw",
  authDomain: "pourtoi-app.firebaseapp.com",
  projectId: "pourtoi-app",
  storageBucket: "pourtoi-app.appspot.com", // double‑check this matches Firebase
  messagingSenderId: "805284473245",
  appId: "1:805284473245:web:f7e2e99cd7a7e54bb86774",
};

// Initialize Firebase once
const app = initializeApp(firebaseConfig);

// Export initialized services for use across the app
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app; // 👈 optional, if you ever need the raw app instance