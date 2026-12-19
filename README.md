# Misi Daisy: Keluar dari Dunia Glitch

Permainan pengembaraan interaktif (React + Vite) untuk Asas Sains Komputer Tingkatan 1.
Standard Pembelajaran 1.1.2: menyelesaikan tugasan menggunakan teknik leraian dan menentukan langkah secara tertib.

## Jalankan
```
npm install
npm run dev
```
Buka alamat yang dipaparkan (biasanya http://localhost:5173).

## Bina untuk diterbitkan
```
npm run build
npm run preview   # semak hasil build (pilihan)
```
Folder `dist/` ialah laman statik penuh. Navigasi menggunakan hash (`#/map`), jadi tiada tetapan pelayan khas diperlukan.

## Terbitkan
- **Netlify**: seret folder `dist/` ke https://app.netlify.com/drop, atau sambung repositori (build: `npm run build`, publish: `dist`).
- **Vercel**: import repositori, tetapan lalai Vite berfungsi.
- **GitHub Pages**: muat naik kandungan `dist/` ke cabang `gh-pages` atau gunakan GitHub Actions.
- **Pelayan sekolah**: salin kandungan `dist/` ke folder web.

## Kemajuan murid
Disimpan dalam `localStorage` (kunci `misi-daisy-v1`) pada pelayar dan peranti yang sama. Jika localStorage tidak tersedia, kemajuan disimpan dalam memori sepanjang sesi. Jawapan terbuka murid boleh dilihat guru melalui butang **Panduan Guru**.

## Struktur
- `src/data.js` : cerita, misi, recap dan ganjaran
- `src/storage.js` : simpanan kemajuan (localStorage)
- `src/router.js` : navigasi berasaskan hash
- `src/components/` : Daisy, Bins (leraian), Order (urutan), komponen biasa
- `src/pages/` : Utama, Cerita, Taklimat, Peta, Misi, Log Misi, Rumusan, Pencapaian
- `src/styles.css` : tema dunia glitch

## Render (Static Site)
- Build Command: `npm install && npm run build`
- Publish Directory: `dist`
- Versi Node ditetapkan melalui fail `.node-version`.
