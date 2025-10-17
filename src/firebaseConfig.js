// src/firebaseConfig.js
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';   // 👈 Firestore
import { getStorage } from 'firebase/storage';       // 👈 Storage (for avatars)

const firebaseConfig = {
  apiKey: "AIzaSyDwDiIRczzm_6yPeVDcyEjkI4w69qotELw",
  authDomain: "pourtoi-app.firebaseapp.com",
  projectId: "pourtoi-app",
  storageBucket: "pourtoi-app.appspot.com", // ✅ corrected domain
  messagingSenderId: "805284473245",
  appId: "1:805284473245:web:f7e2e99cd7a7e54bb86774",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export services
export const auth = getAuth(app);
export const db = getFirestore(app);     // 👈 Firestore instance
export const storage = getStorage(app);  // 👈 Storage instance