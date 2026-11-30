// Import modul Firebase dari CDN resmi (bisa dibuka langsung di browser / Vercel)
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-analytics.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// Konfigurasi Firebase Web App
export const FIREBASE_CONFIG = {
  apiKey: "AIzaSyDIsgfA-cQ3FZcfktRvZQ5No31-tiHWIDY",
  authDomain: "woodballmelayu.firebaseapp.com",
  projectId: "woodballmelayu",
  storageBucket: "woodballmelayu.firebasestorage.app",
  messagingSenderId: "118393128642",
  appId: "1:118393128642:web:220111d142cd904195dd5b",
  measurementId: "G-EK70D2YN8G"
};

// Akun admin (buat di Firebase Console > Authentication > Email/Password, sandi = Karimun2026)
export const ADMIN_EMAIL = "admin@woodball.local";

// Initialize Firebase (hanya sekali)
export const app = initializeApp(FIREBASE_CONFIG);
export const db = getFirestore(app);
export const analytics = typeof window !== "undefined" ? getAnalytics(app) : null;
