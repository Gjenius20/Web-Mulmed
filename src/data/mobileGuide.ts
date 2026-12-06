export interface MobileTutorialStep {
  id: string;
  title: string;
  summary: string;
  action: string;
}

export const MOBILE_TUTORIAL_STEPS: MobileTutorialStep[] = [
  {
    id: 'prep',
    title: '1. Persiapan Lensa dan Grid 3x3',
    summary: 'Lensa HP sering terkena sidik jari karena keluar-masuk saku. Lap lensa dengan kain lembut sebelum memotret, lalu aktifkan garis bantu Grid 3x3 di pengaturan kamera.',
    action: 'Pegang HP dengan dua tangan menempel ke tubuh agar stabil, lalu posisikan subjek utama di salah satu titik potong garis Grid (Rule of Thirds).'
  },
  {
    id: 'ae-af',
    title: '2. Kunci Fokus dan Geser Eksposur (AE/AF Lock)',
    summary: 'Jangan hanya memotret langsung. Ketuk layar pada subjek utama, lalu tahan sekitar 2 detik hingga muncul tulisan AE/AF Lock agar fokus dan kecerahan tidak berubah-ubah.',
    action: 'Setelah terkunci, geser ikon matahari (slider kecerahan) ke bawah sedikit bila latar belakang terlalu silau agar detail langit atau wajah tidak hilang.'
  },
  {
    id: 'pro-mode',
    title: '3. Menerapkan Mode Pro / Manual di HP',
    summary: 'Sebagian besar HP Android memiliki Mode Pro (atau aplikasi kamera manual di iOS) yang menyediakan pengaturan ISO dan Shutter Speed mirip DSLR/Mirrorless.',
    action: 'Karena Aperture lensa HP umumnya tetap (misalnya f/1.8), atur ISO serendah mungkin di tempat terang (100-200) dan gunakan Shutter cepat untuk objek bergerak. Untuk efek bokeh, dekatkan HP ke subjek atau pakai Mode Portrait.'
  },
  {
    id: 'light-zoom',
    title: '4. Hindari Zoom Digital dan Pakai Cahaya Alami',
    summary: 'Mencubit layar (pinch zoom) melebihi lensa telefoto bawaan hanya memotong piksel (zoom digital) sehingga gambar pecah.',
    action: 'Lebih baik melangkah mendekati subjek secara fisik. Arahkan subjek menghadap jendela atau sumber cahaya alami dari samping, dan matikan flash bawaan HP agar bayangan tidak keras.'
  }
];

export const MOBILE_PRO_MAP = [
  {
    concept: 'Aperture (f-stop)',
    dslr: 'Diatur lewat dial kamera dan cincin lensa',
    mobile: 'Umumnya tetap; gunakan jarak dekat atau Mode Portrait untuk bokeh'
  },
  {
    concept: 'Shutter Speed',
    dslr: 'Diatur lewat dial kecepatan rana',
    mobile: 'Tersedia di Mode Pro (simbol S) untuk freeze atau light trail'
  },
  {
    concept: 'ISO',
    dslr: 'Tombol ISO khusus di bodi kamera',
    mobile: 'Tersedia di Mode Pro (simbol ISO) atau otomatis lewat slider cahaya'
  },
  {
    concept: 'Fokus (AF/MF)',
    dslr: 'Switch AF/MF di lensa dan setengah tekan shutter',
    mobile: 'Ketuk layar pada subjek dan tahan untuk AE/AF Lock'
  }
] as const;

export const MOBILE_CHECKLIST = [
  { id: 'c1', label: 'Membersihkan kaca lensa belakang HP sebelum memotret' },
  { id: 'c2', label: 'Mengaktifkan Grid 3x3 di pengaturan kamera HP' },
  { id: 'c3', label: 'Mencoba ketuk dan tahan layar untuk AE/AF Lock' },
  { id: 'c4', label: 'Mengatur ISO dan Shutter Speed di Mode Pro (jika tersedia)' },
  { id: 'c5', label: 'Memotret tanpa zoom digital dengan memanfaatkan cahaya alami' }
] as const;
