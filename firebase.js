import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyA5yBG_--ph727SA8Kwpo6f3XfcQoyJ_cY",
  authDomain: "taskify-2c354.firebaseapp.com",
  projectId: "taskify-2c354",
  storageBucket: "taskify-2c354.firebasestorage.app",
  messagingSenderId: "150872307511",
  appId: "1:150872307511:web:bfca042b31c7cf420f8cb2"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);