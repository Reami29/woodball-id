// Isi dari Firebase Console > Project settings > Web app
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
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const ADMIN_EMAIL = "admin@woodball.local";
