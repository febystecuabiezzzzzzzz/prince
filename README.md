# TechNova

Situs profil perusahaan digital yang dibuat dengan React dan Vite. Halaman terdiri
dari navigasi, pengenalan layanan, daftar layanan, profil tim, formulir konsultasi,
dan footer.

## Menjalankan proyek

```sh
npm ci
npm run dev
```

Perintah lain yang tersedia:

- `npm run lint` memeriksa kode JavaScript dan JSX dengan ESLint.
- `npm run build` membuat versi produksi di folder `dist`.
- `npm run preview` menjalankan pratinjau hasil build.

## Struktur berkas utama

- `index.html` menyediakan metadata halaman dan elemen `root` untuk React.
- `src/main.jsx` memasang komponen utama ke DOM dan memuat CSS global.
- `src/App.jsx` menyusun komponen halaman dalam urutan tampil.
- `src/components/` berisi komponen navigasi, hero, layanan, tim, kontak, dan footer.
- `src/App.css` mengatur tata letak, tampilan komponen, dan responsivitas halaman.
- `src/index.css` menetapkan gaya global, tipografi, fokus keyboard, dan reset dasar.
- `src/assets/icon1.svg`, `icon2.svg`, dan `icon3.svg` adalah ilustrasi profil tim.
- `public/` berisi aset statis yang dapat diakses langsung oleh browser.
- `vite.config.js` mengatur plugin React untuk Vite.
- `eslint.config.js` mengatur pemeriksaan kualitas kode.
- `.gitignore` menentukan berkas lokal dan hasil build yang tidak dilacak Git.

## Berkas konfigurasi dependensi

- `package.json` mencatat nama proyek, perintah npm, serta dependensi langsung.
- `package-lock.json` mengunci versi lengkap dependensi agar instalasi konsisten;
  berkas ini dibuat dan diperbarui oleh npm, jadi jangan diedit manual.
- `node_modules/` berisi paket hasil instalasi dan tidak perlu dimasukkan ke Git.
- `dist/` berisi hasil build produksi dan dapat dibuat kembali dengan `npm run build`.

Berkas gambar biner seperti `src/assets/hero.png` tidak dapat diberi komentar kode;
fungsinya dijelaskan di dokumentasi ini. Aset template yang tidak dipakai oleh
komponen saat ini tetap disimpan tanpa mengubah perilaku proyek.
