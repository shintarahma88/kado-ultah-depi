// ==========================================================
// GANTI SEMUA DATA DI BAWAH INI SESUAI KEBUTUHAN KAMU
// ==========================================================

export interface Photo {
  src: string;
  caption?: string;
}

export const siteConfig = {
  // Nama orang yang diberi surprise
  name: "Depi",

  // Tanggal & jam ulang tahun (format ISO). Countdown akan menghitung mundur ke sini.
  birthdayDate: "2026-07-16T00:00:00",

  // Umur yang berulang tahun (dipakai untuk jumlah lilin di kue)
  age: 1,

  // Pesan utama di hero setelah kado dibuka
  heroMessage: "Selamat ulang tahun, Depp! 🎂",
  heroSubMessage: "Semoga hari ini penuh tawa, kejutan, dan semua hal baik yang kamu suka.",

  // Foto-foto kenangan. Taruh file gambar di folder /public/photos lalu isi path-nya di sini.
  photos: [
    { src: "/photos/1.jpg.jpeg" },
    { src: "/photos/2.jpg.jpeg" },
    { src: "/photos/3.jpg.jpeg" },
    { src: "/photos/4.jpg.jpeg" },
  ] as Photo[],

  // Musik latar. Taruh file mp3 di /public/music lalu isi nama filenya di sini.
  musicSrc: "/music/bday-song.mp3",

  // Pesan penutup di bagian bawah halaman
  closingMessage: "Thanks for ur achievements until this day, and u deserve to get all of it. ILY! 💛",
};
