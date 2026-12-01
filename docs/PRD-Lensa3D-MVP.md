# Product Requirements Document: Lensa3D MVP

## Executive Summary
- **Product:** Lensa3D *(working title)*
- **Version:** MVP (1.0)
- **Document Status:** Draft
- **Last Updated:** 2026-12-01

### Product Vision
Lensa3D membantu siswa SMK Multimedia/DKV dan mahasiswa pemula memahami fungsi tombol fisik kamera serta perbedaan jenis kamera (DSLR, Mirrorless, dan Compact/Pocket) melalui visualisasi 3D interaktif berbasis Three.js langsung di browser, tanpa bergantung pada ketersediaan unit kamera fisik di kelas.

### Success Criteria
- Siswa dapat memutar, memperbesar, dan mengeklik hotspot tombol pada 3 model kamera 3D (DSLR, Mirrorless, Compact/Pocket) dengan lancar di laptop maupun ponsel.
- Siswa dapat memahami fungsi tiap komponen utama kamera serta perbedaan mendasar ketiga tipe kamera dalam satu halaman pembelajaran tanpa hambatan login.

---

## Problem Statement

### Problem Definition
Siswa pemula sering kesulitan memetakan materi teks atau foto 2D statis ke letak tombol fisik kamera yang sebenarnya (seperti Mode Dial, Shutter Button, AF/MF switch, dan Lens Release). Di sisi lain, jumlah unit kamera fisik di laboratorium sekolah atau kampus terbatas sehingga siswa tidak bisa memegang semua tipe kamera secara bersamaan.

### Impact Analysis
- **User Impact:** Mengurangi kebingungan siswa saat praktik perdana memegang kamera asli dan mempercepat pengenalan tata letak tombol lintas tipe kamera.
- **Market Impact:** Cocok untuk kebutuhan praktikum SMK Multimedia/DKV, kelas pengantar fotografi kampus, dan pembelajar otodidak berbahasa Indonesia.
- **Business Impact:** Proyek edukasi/pembelajaran dengan biaya operasional nol (aset CC0 dan static hosting) yang mudah dibagikan lewat tautan.

---

## Target Audience

### Primary Persona: Siswa SMK Multimedia/DKV & Mahasiswa Pemula
- **Demographics:**
  - Usia 15–20 tahun, pelajar SMK atau mahasiswa semester awal di Indonesia.
  - Mengakses materi lewat laptop laboratorium atau ponsel pribadi.
- **Psychographics:**
  - Belajar paling cepat lewat eksplorasi visual dan interaksi langsung dibanding membaca modul PDF panjang.
  - Mudah kewalahan jika antarmuka penuh istilah teknis tanpa konteks letak tombolnya.
- **Jobs to Be Done:**
  1. **Functional:** Mengetahui letak, nama, dan fungsi tombol-tombol utama pada kamera DSLR, Mirrorless, dan Compact/Pocket.
  2. **Emotional:** Merasa percaya diri sebelum memegang unit kamera asli saat praktik kelas.
  3. **Social:** Dapat mengikuti instruksi guru/dosen saat diminta mengatur mode atau tombol tertentu di kamera.

### Current Solutions & Pain Points
| Current Solution | Pain Points | Our Advantage |
| :--- | :--- | :--- |
| Modul PDF / slide 2D statis | Hanya menampilkan satu sudut pandang; tombol di sisi samping/belakang sering tidak terlihat | Model 3D bisa diputar 360° dan di-zoom ke tiap tombol |
| Video tutorial YouTube | Pasif; siswa harus pause/seek manual untuk mencari letak tombol tertentu | Eksplorasi mandiri via klik hotspot 3D atau daftar komponen |
| Praktik langsung kamera fisik | Unit terbatas dan umumnya hanya tersedia 1 tipe kamera di lab | Menyediakan 3 tipe kamera sekaligus (DSLR, Mirrorless, Compact/Pocket) |

### Secondary Personas
- **Guru / Dosen Fotografi:** Menggunakan website di layar proyektor saat menjelaskan anatomi kamera dan perbedaan tipe kamera di depan kelas.

---

## User Stories

### Epic: Eksplorasi Komponen & Jenis Kamera 3D
**Primary User Story:** "As a siswa pemula, I want to memutar model kamera 3D dan mengeklik titik tombolnya so that saya langsung paham nama, letak, dan fungsi setiap tombol kamera."
- **Acceptance Criteria:**
  - [ ] Model 3D kamera dapat diputar (orbit), di-zoom, dan di-reset ke posisi awal.
  - [ ] Setiap tombol/komponen utama memiliki hotspot interaktif yang menampilkan kartu penjelasan saat diklik.
  - [ ] Pengguna dapat berpindah antara tipe DSLR, Mirrorless, dan Compact/Pocket dalam satu halaman.

### Supporting User Stories
1. "As a pengguna HP atau keyboard, I want to memilih nama komponen dari daftar teks so that saya tetap bisa mempelajari tombol tanpa kesulitan mengeklik titik kecil di layar 3D."
   - **AC:** Daftar komponen tersedia di panel samping/bawah dan sinkron dengan fokus kamera 3D serta kartu materi.
2. "As a siswa yang bingung memilih/membedakan kamera, I want to melihat ringkasan perbedaan DSLR, Mirrorless, dan Compact/Pocket so that saya paham kelebihan, ukuran, dan sistem masing-masing."
   - **AC:** Tersedia kartu/tabel perbandingan ringkas untuk ketiga tipe kamera yang sedang dipelajari.
3. "As a siswa atau guru di kelas, I want to melakukan ice breaking tes ketajaman mata bergantian (mata kiri & kanan) membaca huruf dari terbesar ke terkecil so that suasana belajar lebih seru sekaligus mengenal relevansi *diopter adjustment* di viewfinder kamera."
   - **AC:** Tersedia bagan huruf Snellen interaktif dengan panduan tutup sebelah mata, tombol acak huruf, penanda baris mata kiri/kanan, dan disclaimer non-medis.
4. "As a siswa pemula, I want to mempelajari fungsi Aperture, ISO, dan Shutter Speed beserta contoh efeknya so that saya paham dasar pengaturan eksposur sebelum memotret."
   - **AC:** Tersedia section materi Segitiga Eksposur yang menjelaskan Aperture, ISO, dan Shutter Speed secara visual dan mudah dipahami.

---

## Functional Requirements

### Core Features (MVP — P0)

#### Feature 1: Viewer 3D Kamera Interaktif (Three.js)
- **Description:** Kanvas Three.js untuk menampilkan model kamera `.glb` (aset CC0/gratis terkompresi) dengan kontrol orbit, zoom, pan terbatas, pencahayaan studio netral, dan tombol Reset View. Model DSLR mengacu pada referensi visual kamera DSLR standar (seperti Canon EOS 5D Mark IV).
- **User Value:** Siswa dapat mengamati bentuk fisik kamera dari segala sudut seperti memegang unit asli.
- **Business Value:** Menjadi inti pembeda produk dibanding modul 2D biasa.
- **Acceptance Criteria:**
  - [ ] Mendukung orbit 360°, zoom in/out dengan batas aman agar model tidak hilang, dan tombol Reset View.
  - [ ] Model `.glb` dimuat secara lazy-load per tipe kamera dengan indikator loading yang jelas.
  - [ ] Menampilkan pesan fallback informatif jika WebGL tidak didukung atau model gagal dimuat.
- **Dependencies:** Three.js (`GLTFLoader`, `OrbitControls`), 3 file model `.glb` CC0/gratis.
- **Estimated Effort:** M

#### Feature 2: Hotspot Interaktif Fungsi Tombol & Komponen
- **Description:** Pin bernomor/berlabel yang menempel pada koordinat 3D komponen utama kamera (minimal: Shutter Button, Mode Dial, Hot Shoe, Viewfinder/EVF, Ring Zoom & Focus, Switch AF/MF & Stabilizer, Lens Release, dan LCD/Control Dial — disesuaikan dengan tiap tipe kamera). Klik hotspot memfokuskan kamera 3D secara halus (*smooth lerp*) dan menampilkan kartu materi berisi nama tombol, fungsi utama, dan contoh penggunaan.
- **User Value:** Menghubungkan langsung posisi fisik tombol dengan penjelasan fungsinya.
- **Business Value:** Memenuhi tujuan pembelajaran utama tanpa perlu fitur tambahan yang rumit.
- **Acceptance Criteria:**
  - [ ] Setiap hotspot dapat diklik dari kanvas 3D maupun dipilih dari daftar komponen.
  - [ ] Saat dipilih, kamera melakukan transisi halus ke sudut pandang optimal komponen tersebut dan kartu materi terbuka.
  - [ ] Tersedia tombol untuk menyembunyikan/menampilkan semua pin hotspot agar tampilan model tetap bersih saat diamati.
- **Dependencies:** Data JSON/konfigurasi koordinat hotspot per tipe kamera.
- **Estimated Effort:** M

#### Feature 3: Pemilih & Ringkasan 3 Jenis/Tipe Kamera
- **Description:** Pengalih (*switcher*) untuk memilih 3 tipe kamera utama (DSLR, Mirrorless, Compact/Pocket) lengkap dengan panel ringkasan perbandingan (sistem cermin/viewfinder, ukuran & bobot, fleksibilitas lensa, dan kecocokan untuk pemula).
- **User Value:** Siswa memahami perbedaan mendasar antar jenis kamera selain fungsi tombolnya.
- **Business Value:** Menjawab kebutuhan materi jenis & tipe kamera secara ringkas di satu tempat.
- **Acceptance Criteria:**
  - [ ] Switcher mengganti model 3D aktif beserta daftar hotspot yang relevan dengan tipe kamera tersebut.
  - [ ] Panel perbandingan menampilkan poin perbedaan utama ketiga tipe kamera secara ringkas dan mudah dipindai.
- **Dependencies:** Aset `.glb` untuk masing-masing dari 3 tipe kamera dan data perbandingan.
- **Estimated Effort:** S

#### Feature 4: Ice Breaking — Tes Ketajaman Mata (Snellen Chart)
- **Description:** Section ice breaking di bawah area pembelajaran utama yang menampilkan bagan huruf bergaya Snellen (11 baris dari huruf terbesar hingga terkecil lengkap dengan garis hijau dan merah sesuai referensi). Disertai panduan singkat langkah pakai (atur jarak nyaman, tutup mata kiri lalu kanan secara bergantian, baca dari atas ke bawah), tombol **Acak Huruf** agar urutan tidak dihafal saat berganti mata atau giliran teman, serta penanda baris terkecil yang terbaca untuk mata kiri dan mata kanan. Ditutup dengan trivia singkat keterkaitannya dengan tombol *Diopter Adjustment* di viewfinder kamera dan **disclaimer jelas bahwa fitur ini hanya untuk hiburan/ice breaking kelas, bukan alat pemeriksaan atau diagnosis medis**.
- **User Value:** Mencairkan suasana kelas sebelum atau di sela materi teknis fotografi dengan aktivitas visual yang relevan dengan penggunaan viewfinder.
- **Business Value:** Meningkatkan engagement siswa dengan usaha implementasi minimal (tanpa aset eksternal).
- **Acceptance Criteria:**
  - [ ] Menampilkan 11 baris huruf bergaya Snellen (terbesar ke terkecil) dengan garis hijau & merah yang terbaca jelas di desktop maupun mobile.
  - [ ] Tombol **Acak Huruf** menghasilkan kombinasi huruf baru pada tiap baris, dan pengguna dapat menandai baris terkecil yang terbaca untuk mata kiri & kanan.
  - [ ] Menampilkan panduan singkat tutup sebelah mata, trivia *Diopter Adjustment*, dan disclaimer non-medis secara jelas.
- **Dependencies:** None (pure HTML/CSS/JS).
- **Estimated Effort:** S

#### Feature 5: Materi Segitiga Eksposur (Aperture, ISO, & Shutter Speed)
- **Description:** Section materi interaktif ringkas yang menjelaskan tiga pilar eksposur: **Aperture (f-stop)** dan efek ruang tajam (*depth of field* / bokeh), **Shutter Speed** dan efek gerak (*freeze* vs *motion blur*), serta **ISO** dan efek sensitivitas cahaya beserta *noise*. Dilengkapi kontrol sederhana (preset/slider contoh) untuk memperlihatkan perubahan efek visual dasar dan kaitannya satu sama lain dalam Segitiga Eksposur.
- **User Value:** Siswa memahami tidak hanya letak tombol kamera, tetapi juga konsep dasar apa yang diatur oleh tombol-tombol tersebut saat memotret.
- **Business Value:** Melengkapi kurikulum dasar fotografi pemula dalam satu halaman tanpa perlu membangun simulator kamera yang berat.
- **Acceptance Criteria:**
  - [ ] Menyajikan penjelasan ringkas dan contoh nilai umum untuk Aperture, ISO, dan Shutter Speed.
  - [ ] Menyediakan kontrol interaktif sederhana (preset atau slider) yang menampilkan perubahan efek visual (latar blur/tajam, objek diam/blur gerak, gelap/terang & noise).
- **Dependencies:** None (pure HTML/CSS/JS + aset ilustrasi/SVG ringan).
- **Estimated Effort:** S

### Should Have (P1)
- **Kuis Singkat Pemahaman:** Kuis interaktif tebak letak tombol atau perbedaan tipe kamera untuk evaluasi mandiri setelah eksplorasi.
- **Mode Exploded View / Penampang Sensor:** Animasi memisahkan bodi, lensa, cermin/pentaprisma (DSLR), dan sensor untuk menjelaskan cara kerja cahaya masuk.
- **Tambahan Tipe Kamera:** Action Cam dan Medium Format.

### Could Have (P2)
- **Simulasi Segitiga Eksposur Lanjutan:** Simulator kamera penuh dengan berbagai skenario pemotretan (malam hari, olahraga, potret) dan pratinjau foto realistis.
- **Mode Presentasi Kelas:** Tampilan layar penuh khusus proyektor untuk guru/dosen.

### Out of Scope (Not in MVP)
- **Login / Akun Siswa & Guru:** Tidak diperlukan untuk eksplorasi materi; menambah friksi tanpa nilai inti di MVP.
- **Backend, Database, & LMS/Penilaian:** MVP berjalan 100% client-side sebagai static web app.
- **CMS Admin:** Data materi dan koordinat hotspot cukup dikelola lewat file konfigurasi statis di repo.
- **AI Chatbot / Asisten:** Tidak dibutuhkan untuk materi anatomi dan jenis kamera statis.

---

## Non-Functional Requirements

### Performance
- **Page Load:** First contentful load < 3 detik pada koneksi standar; model `.glb` dimuat lazy-load per tipe kamera (target ukuran terkompresi < 3–5 MB per model).
- **API Response:** N/A (100% static client-side).
- **Concurrent Users:** Mendukung akses serentak satu kelas (30–100 siswa) melalui CDN static hosting.
- **Frame Rate:** ≥ 60 FPS pada desktop modern dan ≥ 30 FPS pada perangkat mobile menengah.

### Security
- **Authentication:** Tidak ada (akses publik tanpa login).
- **Authorization:** Tidak ada.
- **Data Protection:** Tidak ada pengumpulan atau penyimpanan data pribadi siswa.
- **Compliance:** Mematuhi lisensi aset 3D (CC0 / atribusi sesuai lisensi model yang dipilih).
- **AI/Tool Permissions:** N/A.

### AI / Automation Requirements
- **AI Surface:** None (tidak ada fitur AI di dalam produk MVP).
- **Provider Strategy:** No product AI.
- **Output Contract:** N/A.
- **Action Permissions:** N/A.
- **Data Retention:** N/A.
- **Cost Ceiling:** N/A.
- **Fallback Behavior:** N/A.
- **Eval Set:** N/A.

### Usability
- **Accessibility:** WCAG 2.1 AA untuk kontras teks UI; navigasi daftar komponen mendukung keyboard (Tab/Enter) sebagai alternatif klik kanvas 3D.
- **Browser Support:** Chrome, Edge, Firefox, Safari (2 versi terbaru dengan dukungan WebGL).
- **Mobile Support:** Desain responsif untuk iOS 14+ dan Android 10+ (kanvas 3D di atas, daftar & materi di bawah).
- **Internationalization:** Bahasa Indonesia sebagai bahasa utama MVP.

### Scalability
- **User Growth:** Static hosting (Vercel / Cloudflare Pages / GitHub Pages) menangani lonjakan trafik hingga 10x tanpa perubahan arsitektur.
- **Data Growth:** Penambahan tipe kamera baru cukup menambah file `.glb` dan entri konfigurasi JSON.
- **Geographic Distribution:** Didistribusikan melalui CDN bawaan static hosting.

### Quality Standards
*Engineering quality standards (type safety, testing, code rules) are defined later in `AGENTS.md` (Part 4), not in this document.*

---

## UI/UX Requirements

### Design Principles
1. **Canvas-First:** Area 3D mendominasi layar (≥ 60% viewport desktop) agar fokus siswa tertuju pada objek kamera.
2. **Progressive Disclosure:** Penjelasan tombol hanya muncul saat hotspot atau item daftar dipilih agar layar tidak penuh teks.
3. **Accessible Fallback:** Setiap interaksi di kanvas 3D memiliki padanan di daftar komponen berbasis teks untuk pengguna mobile dan keyboard.

### Information Architecture
```text
├── Header & Switcher Tipe Kamera (DSLR | Mirrorless | Compact/Pocket)
├── Workspace Utama
│   ├── 3D Viewport (Three.js + Hotspot + Tombol Reset View & Toggle Pin)
│   └── Panel Materi
│       ├── Kartu Penjelasan Komponen Terpilih
│       └── Daftar Komponen (klik untuk fokus 3D)
└── Bagian Ringkas Perbandingan 3 Tipe Kamera
└── Section Materi Segitiga Eksposur (Aperture, ISO, Shutter Speed)
└── Section Ice Breaking: Tes Ketajaman Mata (Snellen Chart)
```

### Key User Flows
**Flow 1: Mempelajari Fungsi Tombol via Kanvas 3D**
1. Siswa membuka halaman utama (default: kamera DSLR) → 2. Memutar model 3D dan mengeklik pin hotspot tombol (mis. Mode Dial) → 3. Kamera 3D fokus ke Mode Dial dan kartu materi menampilkan nama, fungsi, serta contoh penggunaan.

**Flow 2: Mempelajari Tombol via Daftar Komponen (Mobile / Keyboard)**
1. Siswa membuka daftar komponen di panel materi → 2. Memilih salah satu komponen → 3. Jika model 3D aktif, kamera otomatis berputar mengarah ke tombol tersebut dan kartu materi diperbarui.

**Flow 3: Membandingkan Jenis & Tipe Kamera**
1. Siswa mengeklik tab tipe kamera lain (mis. Mirrorless atau Compact/Pocket) → 2. Model 3D dan daftar hotspot berganti sesuai tipe kamera → 3. Siswa melihat panel perbandingan untuk memahami perbedaan sistem cermin, ukuran, dan lensanya.

**Flow 4: Ice Breaking Tes Ketajaman Mata**
1. Siswa/guru membuka section Ice Breaking di halaman utama → 2. Menutup sebelah mata dan membaca bagan huruf dari baris terbesar ke terkecil, lalu menandai baris terakhir yang terbaca → 3. Menekan **Acak Huruf** dan mengulangi dengan mata sebelahnya, lalu membaca trivia *Diopter Adjustment* pada viewfinder.

**Flow 5: Mempelajari Segitiga Eksposur (Aperture, ISO, Shutter Speed)**
1. Siswa menggulir ke section Segitiga Eksposur → 2. Memilih tab/kartu Aperture, ISO, atau Shutter Speed untuk membaca fungsi dan contoh angkanya → 3. Menggeser slider atau memilih preset contoh untuk melihat perbedaan efek visualnya secara langsung.

---

## Success Metrics
| Category | Metric | Target | Measurement |
| :--- | :--- | :--- | :--- |
| Activation | Siswa berinteraksi dengan ≥ 1 hotspot dalam sesi pertama | ≥ 80% sesi | Event klik hotspot (opsional analytics ringan) |
| Engagement | Rata-rata komponen yang dibuka per sesi | ≥ 5 komponen | Event klik hotspot / daftar komponen |
| Retention | Siswa berpindah melihat ≥ 2 tipe kamera | ≥ 60% sesi | Event ganti tab tipe kamera |

---

## Constraints & Assumptions

### Constraints
- **Budget:** Rp 0 (menggunakan aset 3D CC0/gratis dan static hosting gratis).
- **Timeline:** Estimasi 2–3 minggu untuk MVP (asumsi).
- **Resources:** Dikerjakan mandiri/tim kecil.
- **Technical:** Aplikasi web client-side menggunakan Three.js dan format model `.glb`.

### Assumptions
- Siswa mengakses website melalui browser modern yang mendukung WebGL.
- Tersedia 3 model `.glb` CC0/gratis untuk DSLR, Mirrorless, dan Compact/Pocket yang memiliki detail tombol cukup jelas untuk dipasangi hotspot.
- Tingkat teknis pembuat diasumsikan Level C (in-between) hingga dikonfirmasi lebih lanjut.

### Open Questions
- Apakah nama **Lensa3D** sudah final atau ada nama lain yang diinginkan?
- Apakah 3 aset `.glb` CC0 (DSLR, Mirrorless, Compact/Pocket) sudah dipilih atau perlu dicari/dikompresi terlebih dahulu?

### Dependencies
- Library Three.js (dan helper `OrbitControls`, `GLTFLoader`).
- 3 file aset 3D `.glb` berlisensi CC0/gratis.

---

## MVP Definition of Done

### Feature Complete
- [ ] Viewer 3D Three.js berjalan lancar untuk DSLR, Mirrorless, dan Compact/Pocket.
- [ ] Hotspot interaktif dan daftar komponen sinkron menampilkan materi fungsi tombol.
- [ ] Panel perbandingan 3 tipe kamera lengkap dan terbaca jelas di desktop maupun mobile.
- [ ] Section materi Segitiga Eksposur (Aperture, ISO, Shutter Speed) beserta kontrol efek visual dasar berfungsi dengan baik.
- [ ] Section ice breaking Snellen chart (acak huruf, penanda baris kiri/kanan, trivia diopter, dan disclaimer non-medis) berfungsi dengan baik.

### Quality Assurance
- [ ] Pengujian manual di browser desktop (Chrome/Edge) dan mobile.
- [ ] Tidak ada error konsol saat berpindah tipe kamera atau mengeklik hotspot berulang kali.
- [ ] Ukuran model `.glb` terkompresi sehingga waktu muat tetap ringan.

### Documentation
- [ ] README singkat cara menjalankan proyek dan struktur data hotspot.

### Release Ready
- [ ] Terdeploy di static hosting dan dapat diakses lewat tautan publik.

---

<details>
<summary><b>Enterprise add-on — skip for MVP</b></summary>

*These frameworks matter post-launch (or for funded teams reporting to stakeholders) — not for a first MVP with zero users. Come back to them once you have real usage data.*

### North Star Metric
Persentase siswa yang menyelesaikan eksplorasi seluruh komponen inti pada minimal 2 tipe kamera.

### OKRs (First 90 Days)
**Objective 1:** Memvalidasi efektivitas pembelajaran 3D di kelas fotografi.
- **KR1:** Digunakan oleh minimal 2 kelas/kelompok belajar.
- **KR2:** ≥ 80% siswa berhasil mengenali fungsi tombol utama setelah menggunakan aplikasi.

### Full AARRR Metrics Framework
| Category | Metric | Target | Measurement |
| :--- | :--- | :--- | :--- |
| Acquisition | Kunjungan unik dari tautan kelas | 100+ siswa | Web analytics |
| Activation | Klik hotspot pertama | ≥ 80% | Event tracking |
| Retention | Kembali mengakses sebelum ujian/praktik | ≥ 30% | Web analytics |
| Revenue | N/A (gratis untuk edukasi) | - | - |
| Referral | Dibagikan ke sesama siswa/pengajar | ≥ 10% | Share/referrer |

### Risk Matrix
| Risk | Probability | Impact | Mitigation |
| :--- | :--- | :--- | :--- |
| Model `.glb` terlalu berat untuk HP siswa | High | High | Kompresi Draco/meshopt, target < 3–5 MB, lazy-load per tipe |
| Detail tombol model CC0 kurang akurat | Med | High | Pilih model dengan geometri tombol jelas atau sesuaikan posisi pin |

### Appendices
- **A. Competitive Analysis:** Modul PDF statis, video YouTube, dan praktik lab terbatas.
- **B. Technical Specifications:** Akan disusun pada tahap Technical Design Document.
- **C. Mockups/Wireframes:** Referensi visual DSLR dari pengguna (Canon EOS 5D Mark IV).

</details>

---

**PRD Version:** 1.0 | **Next Review:** Setelah validasi aset `.glb` | **Owner:** User | **Stakeholders:** Siswa & Pengajar Fotografi

## Handoff Context
<!-- Machine-readable summary for the next workflow step. Do not delete; the next prompt in the workflow reads this block. -->
- Stage: prd
- App name: Lensa3D
- User level: C
- Target platform: Web (Desktop & Mobile Browser)
- Budget: Rp 0 (free/CC0 assets & static hosting)
- Timeline: 2-3 weeks (assumed)
- AI in product scope: no
- Research status: user reference images provided (Canon EOS 5D Mark IV & Snellen chart)
- Constraints: Three.js + .glb CC0/free models, no login/backend in MVP, Bahasa Indonesia
- Decisions: Target = siswa SMK Multimedia/DKV & mahasiswa pemula; 3 camera types = DSLR, Mirrorless, Compact/Pocket; P0 = 3D viewer, interactive button hotspots + text list, camera type switcher & comparison, ice breaking Snellen eye-test section with non-medical disclaimer, exposure triangle section (Aperture, ISO, Shutter Speed)
- Open questions: Final app name confirmation; availability/selection of 3 lightweight CC0 .glb models
- Source files: none → docs/PRD-Lensa3D-MVP.md
