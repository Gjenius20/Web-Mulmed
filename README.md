# Lensa3D

Website pembelajaran dasar fotografi interaktif berbasis React, TypeScript, dan Three.js.

## Fitur Utama
- **Eksplorasi 3D Kamera:** Model 3D DSLR, Mirrorless, dan Compact/Pocket dengan pin hotspot fungsi tombol, sejarah singkat, dan fakta menarik kamera.
- **Perbandingan Tipe Kamera:** Ringkasan perbedaan viewfinder, ukuran, fleksibilitas lensa, dan kecocokan untuk pemula.
- **Segitiga Eksposur:** Kontrol interaktif Aperture, Shutter Speed, dan ISO beserta diagram serta rumus Hukum Timbal Balik.
- **Ice Breaking (Snellen Chart):** Tes ketajaman mata bergantian (kiri/kanan) dengan tombol acak huruf dan trivia Diopter Adjustment.
- **Kuis Pemahaman:** 8 soal pilihan ganda beserta umpan balik dan skor akhir.

## Menjalankan Secara Lokal
```bash
npm install
npm run dev
```

Untuk build produksi:
```bash
npm run build
```

## Model 3D Opsional (`.glb`)
Secara bawaan Lensa3D memakai model 3D prosedural. Jika ingin memakai model `.glb` sendiri, taruh file di `public/models/` dengan nama `dslr.glb`, `mirrorless.glb`, dan `compact.glb`.
