// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDIsgfA-cQ3FZcfktRvZQ5No31-tiHWIDY",
  authDomain: "woodballmelayu.firebaseapp.com",
  projectId: "woodballmelayu",
  storageBucket: "woodballmelayu.firebasestorage.app",
  messagingSenderId: "118393128642",
  appId: "1:118393128642:web:220111d142cd904195dd5b",
  measurementId: "G-EK70D2YN8G"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
// Akun admin (buat di Firebase Console > Authentication > Email/Password, sandi = Karimun2026)
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const ADMIN_EMAIL = "admin@woodball.local";
