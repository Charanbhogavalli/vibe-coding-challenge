import { initializeApp } from 'firebase/app';
import { initializeFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyDGyyz6KON02sYtN6ZUdOH4CKYLeN4nfZs",
  authDomain: "hypnotic-stream-wf4nj.firebaseapp.com",
  projectId: "hypnotic-stream-wf4nj",
  storageBucket: "hypnotic-stream-wf4nj.firebasestorage.app",
  messagingSenderId: "519489100621",
  appId: "1:519489100621:web:8fe54216cdb6688220f504"
};

// Initialize Firebase App
const app = initializeApp(firebaseConfig);

// Initialize Firestore using the custom databaseId provided by AI Studio as the third positional argument
const db = initializeFirestore(app, {}, "ai-studio-8fde40c9-4942-4f12-88ae-74703197ce26");

// Initialize Auth
const auth = getAuth(app);

export { app, db, auth };
