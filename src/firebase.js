import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCtKJAX633zwFEcHEXQwrqmp495GzOow6Q",
  authDomain: "fir-chat-app-a3ec0.firebaseapp.com",
  projectId: "fir-chat-app-a3ec0",
  storageBucket: "fir-chat-app-a3ec0.firebasestorage.app",
  messagingSenderId: "646247298642",
  appId: "1:646247298642:web:256e0f9f3e13c922bd918b"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);