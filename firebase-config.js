import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getAuth, GoogleAuthProvider } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyCIqC6VKSsDPQhVSO37rkZLQP9L4kxk7g4",
  authDomain: "naukri-3a355.firebaseapp.com",
  projectId: "naukri-3a355",
  storageBucket: "naukri-3a355.firebasestorage.app",
  messagingSenderId: "1053655516411",
  appId: "1:1053655516411:web:6b7c4ff0ea07b3d5ef5c5e"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const googleProvider = new GoogleAuthProvider();