# Portfolio — Muhammad Rizki Syahputra

Portofolio Next.js 16 + Tailwind CSS 4 + Framer Motion. Tema cyber security (matrix rain, terminal animasi,
efek glitch, kartu tilt 3D, galeri project dengan swipe), responsive dari HP sampai desktop.

## Jalankan lokal
```
npm install
npm run dev        # http://localhost:3200
```

## Build untuk hosting
```
npm run build
```
Hasilnya folder **`out/`** berisi HTML/CSS/JS statis. Upload **isi** folder `out/` ke hosting:
- **cPanel / shared hosting**: upload ke `public_html/` (lewat File Manager atau FTP).
- **Netlify / Vercel**: hubungkan repo, build command `npm run build`, publish directory `out`.
- **VPS (Nginx/Apache)**: arahkan root ke folder `out/`.

## Edit konten
Semua teks ada di `data/site.ts` (profil, layanan security, project, pengalaman, stack).
Gambar project ada di `public/projects/`. Tambah project baru = tambah objek di array `projects`
dan taruh screenshot-nya di `public/projects/`.

Form kontak membuka aplikasi email pengunjung (mailto), jadi tidak butuh backend.
