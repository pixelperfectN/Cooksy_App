import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

// 🔐 Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyC0BgGcn-pe07meDN_IhXCYTPX8dy94I10",
  authDomain: "cooksy-55377.firebaseapp.com",
  projectId: "cooksy-55377",
  storageBucket: "cooksy-55377.firebasestorage.app",
  messagingSenderId: "906989376280",
  appId: "1:906989376280:web:f60bb38d407fd415c4846d",
};

// 🔥 Initialize app
const app = initializeApp(firebaseConfig);

// 🔥 Firestore DB
export const db = getFirestore(app);

// 🔥 Firebase Auth
export const auth = getAuth(app);