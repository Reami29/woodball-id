# Woodball Melayu 2026 (Vercel + Firebase + AI baca skor)
Struktur: index.html (klasemen/bagan/admin), submit.html (kirim skor), api/read.js (AI), firebase-config.js, firestore.rules

## Setup
1. Firebase Console: buat proyek, aktifkan **Firestore** dan **Authentication > Email/Password**.
2. Authentication > Users > Add user: email `admin@woodball.local`, sandi `Karimun2026` (ini akun admin; ikut mengamankan tulis data).
3. Isi `firebase-config.js` (Project settings > Web app). Tempel isi `firestore.rules` di Firestore > Rules > Publish.
4. Vercel: import folder ini. Environment Variables: `ANTHROPIC_API_KEY` (wajib), `EVENT_CODE` (opsional, kode acara agar tidak disalahgunakan), `CLAUDE_MODEL` (opsional).
5. Logo: taruh file `logo.jpeg` sejajar index.html. Klik logo 3x = login admin.
Uji lokal: `npx vercel dev` (jangan buka via file://, karena memakai module).
Foto disimpan (diperkecil) di Firestore, jadi **Firebase Storage tidak diperlukan**.
