# Ruang Baca — Peminjaman Buku Perpustakaan

Frontend React + Vite untuk tugas PaaS. Sudah disiapkan agar dapat dijalankan di VS Code dan di-deploy ke Vercel.

## Menjalankan di VS Code

1. Ekstrak ZIP.
2. Buka folder `peminjaman-buku-vercel` di VS Code.
3. Pastikan Node.js versi LTS sudah terpasang.
4. Buka Terminal di VS Code, lalu jalankan:

```bash
npm install
npm run dev
```

5. Buka alamat lokal yang muncul (biasanya `http://localhost:5173`).

## Build untuk memastikan siap deploy

```bash
npm run build
```

Jika berhasil, folder `dist` akan dibuat.

## Deploy ke Vercel

1. Push seluruh isi folder project ke repository GitHub.
2. Login ke https://vercel.com menggunakan GitHub.
3. Pilih **Add New → Project**.
4. Import repository ini.
5. Framework Preset: **Vite**.
6. Build Command: `npm run build`.
7. Output Directory: `dist`.
8. Klik **Deploy**.

Tidak memerlukan environment variable untuk versi demo ini.

## Catatan penyesuaian kelompok

Halaman Profil Anggota telah diisi dengan nama:
- Rayhan Rizki Putra
- Iklil Bahy Sabaiki

NIM, kelas, foto, dan kontribusi belum diberikan, jadi ditandai untuk dilengkapi oleh kelompok. Data katalog dan statistik di halaman ini merupakan data contoh (demo), bukan database peminjaman sungguhan.

## Struktur folder

```text
peminjaman-buku-vercel/
├── index.html
├── package.json
├── vite.config.js
├── vercel.json
├── README.md
└── src/
    ├── main.jsx
    ├── App.jsx
    └── styles.css
```
