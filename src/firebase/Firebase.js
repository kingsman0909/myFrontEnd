// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyARsEb1Lw4MciUsW9rfcKyLrQNKnjc4pVg",
  authDomain: "faithbook-9fdd9.firebaseapp.com",
  projectId: "faithbook-9fdd9",
  storageBucket: "faithbook-9fdd9.firebasestorage.app",
  messagingSenderId: "943331280245",
  appId: "1:943331280245:web:fa46b454e2f3dbacbe3f3c",
  measurementId: "G-0TJ3FN3T7Q"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Auth & DB
export const auth = getAuth(app);
export const db = getFirestore(app);
