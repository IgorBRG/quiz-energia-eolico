// src/app/firebase-config.ts
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyCDrkIKlMik-zA9Ov0O-kb_eVZHhY0IPSw",
  authDomain: "quiz-final-6aaaa.firebaseapp.com",
  projectId: "quiz-final-6aaaa",
  storageBucket: "quiz-final-6aaaa.firebasestorage.app",
  messagingSenderId: "299124743032",
  appId: "1:299124743032:web:c5850a8d6cc0307a7b468d"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);