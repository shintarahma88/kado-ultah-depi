# Website Surprise Ulang Tahun 🎉

Frontend React + TypeScript (.tsx) + Tailwind CSS, tanpa backend (semua data disimpan di kode/browser).

## Fitur
- 🎁 Hero interaktif: buka kado untuk masuk ke halaman
- ⏳ Countdown menuju hari ulang tahun
- 🕯️ Kue + lilin yang bisa "ditiup" satu per satu (klik)
- 🎊 Confetti & efek kembang api saat momen puncak
- 🖼️ Galeri foto kenangan dengan lightbox
- 💌 Wall ucapan dari tamu (tersimpan sementara di browser)
- 🎵 Tombol musik latar

## Cara Menjalankan

1. Install dependency:
   ```bash
   npm install
   ```

2. Jalankan mode development:
   ```bash
   npm run dev
   ```
   Lalu buka URL yang muncul di terminal (biasanya `http://localhost:5173`).

3. Build untuk production:
   ```bash
   npm run build
   ```
   Hasil build ada di folder `dist/`, tinggal upload ke hosting statis (Vercel, Netlify, atau taruh di `public/` Laravel kamu).

## Cara Personalisasi

Semua yang perlu kamu ganti ada di **`src/config.ts`**:
- `name` — nama orang yang diberi surprise
- `birthdayDate` — tanggal & jam ulang tahun (format ISO)
- `age` — umur (menentukan jumlah lilin, maksimal 12 biar muat)
- `heroMessage`, `heroSubMessage`, `closingMessage` — teks di halaman
- `photos` — daftar foto (taruh file gambar di `public/photos/`)
- `musicSrc` — file musik latar (taruh file mp3 di `public/music/`)

Tidak perlu edit file komponen lain kecuali ingin ubah tampilan/layout.

## Menghubungkan ke Backend Laravel (opsional, untuk nanti)

Saat ini wall ucapan (`WishesWall.tsx`) hanya menyimpan data di state React (hilang saat reload).
Kalau nanti mau menyimpan ucapan tamu secara permanen lewat backend Laravel kamu:
1. Buat endpoint API di Laravel, misalnya `POST /api/wishes` dan `GET /api/wishes`.
2. Di `WishesWall.tsx`, ganti `setWishes(...)` dengan `fetch('/api/wishes', { method: 'POST', body: ... })`,
   dan ambil data awal dengan `fetch('/api/wishes')` di dalam `useEffect`.

## Struktur Folder
```
src/
  App.tsx              -> halaman utama, menyusun semua bagian
  config.ts             -> semua data yang bisa kamu ganti
  components/
    GiftUnwrap.tsx       -> kado pembuka
    Countdown.tsx        -> hitung mundur
    CandleCake.tsx        -> kue & tiup lilin
    PhotoGallery.tsx     -> galeri foto
    WishesWall.tsx        -> ucapan dari tamu
    MusicToggle.tsx       -> tombol musik
  utils/
    celebration.ts        -> fungsi confetti & kembang api
```
