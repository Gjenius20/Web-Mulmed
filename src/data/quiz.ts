export interface QuizQuestion {
  id: string;
  topic: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    topic: 'Tombol Kamera',
    question: 'Apa fungsi menekan tombol Shutter setengah jalan sebelum memotret?',
    options: [
      'Menghapus foto terakhir',
      'Mengunci fokus agar objek tidak blur',
      'Mematikan kamera',
      'Membuka menu pengaturan'
    ],
    correctIndex: 1,
    explanation: 'Menekan tombol Shutter setengah jalan memberi waktu kamera untuk mengunci fokus pada subjek sebelum gambar diambil.'
  },
  {
    id: 'q2',
    topic: 'Tombol Kamera',
    question: 'Dudukan di bagian atas kamera untuk memasang lampu kilat (flash) eksternal disebut apa?',
    options: [
      'Mode Dial',
      'Hot Shoe',
      'Cincin Zoom',
      'Tombol Pelepas Lensa'
    ],
    correctIndex: 1,
    explanation: 'Hot Shoe adalah dudukan logam di atas bodi kamera untuk memasang flash eksternal atau mikrofon.'
  },
  {
    id: 'q3',
    topic: 'Sejarah Kamera',
    question: 'Siapa tokoh yang berhasil membuat foto permanen pertama di dunia pada tahun 1826?',
    options: [
      'Joseph Nicephore Niepce',
      'George Eastman',
      'Oskar Barnack',
      'Steven Sasson'
    ],
    correctIndex: 0,
    explanation: 'Joseph Nicephore Niepce merekam foto permanen pertama pada tahun 1826 menggunakan kamera kotak kayu.'
  },
  {
    id: 'q4',
    topic: 'Tipe Kamera',
    question: 'Tipe kamera mana yang paling ringan, muat di saku, dan lensanya tidak bisa diganti?',
    options: [
      'DSLR',
      'Mirrorless',
      'Compact / Pocket',
      'Medium Format'
    ],
    correctIndex: 2,
    explanation: 'Kamera Compact / Pocket dirancang praktis dengan lensa permanen (retractable) dan ukuran paling ringkas.'
  },
  {
    id: 'q5',
    topic: 'Tipe Kamera',
    question: 'Apa keunggulan utama jendela bidik elektronik (EVF) pada kamera Mirrorless bagi pemula?',
    options: [
      'Baterai menjadi jauh lebih berat',
      'Langsung menampilkan terang-gelap hasil foto sebelum tombol ditekan',
      'Lensa tidak perlu difokuskan lagi',
      'Hanya bisa memotret di siang hari'
    ],
    correctIndex: 1,
    explanation: 'EVF menampilkan pratinjau langsung dari sensor, sehingga kita bisa melihat apakah foto sudah cukup terang atau terlalu gelap sebelum memotret.'
  },
  {
    id: 'q6',
    topic: 'Segitiga Eksposur',
    question: 'Pengaturan mana yang paling menentukan efek latar belakang blur (bokeh) pada foto potret?',
    options: [
      'Aperture (f-stop)',
      'Grid 3x3',
      'Hot Shoe',
      'Diopter Adjustment'
    ],
    correctIndex: 0,
    explanation: 'Aperture dengan bukaan lebar (angka kecil seperti f/1.8) menghasilkan ruang tajam sempit sehingga latar belakang tampak blur lembut.'
  },
  {
    id: 'q7',
    topic: 'Segitiga Eksposur',
    question: 'Untuk membekukan percikan air yang bergerak cepat agar tampak tajam, kita perlu memilih apa?',
    options: [
      'Shutter Speed lambat (misalnya 1/15s)',
      'Shutter Speed cepat (misalnya 1/1000s)',
      'Mematikan autofocus',
      'Mengaktifkan flash internal saja'
    ],
    correctIndex: 1,
    explanation: 'Shutter Speed cepat membuka rana sangat singkat sehingga gerakan cepat seperti percikan air tertangkap diam membeku.'
  },
  {
    id: 'q8',
    topic: 'Segitiga Eksposur',
    question: 'Apa efek samping yang muncul jika kita menaikkan ISO terlalu tinggi di tempat gelap?',
    options: [
      'Foto menjadi lebih berat filenya saja',
      'Muncul bintik-bintik kasar (noise) pada gambar',
      'Lensa otomatis melakukan zoom',
      'Warna foto berubah menjadi hitam-putih'
    ],
    correctIndex: 1,
    explanation: 'ISO tinggi memang membantu menerangkan foto di kondisi minim cahaya, tetapi juga memunculkan bintik noise.'
  },
  {
    id: 'q9',
    topic: 'Fotografi HP',
    question: 'Saat memotret objek yang agak jauh dengan HP, apa cara terbaik agar hasil foto tetap tajam dan tidak pecah?',
    options: [
      'Melangkah mendekati objek dibanding memakai pinch zoom digital',
      'Menggunakan zoom digital sampai maksimal',
      'Menyalakan flash HP dari jarak jauh',
      'Memotret tanpa mengunci fokus'
    ],
    correctIndex: 0,
    explanation: 'Zoom digital hanya memotong piksel sehingga gambar pecah. Mendekat secara fisik menjaga detail foto tetap tajam.'
  },
  {
    id: 'q10',
    topic: 'Galeri Karya',
    question: 'Teknik memotret pesepeda dengan menggerakkan kamera mengikuti arah lajunya agar subjek tajam dan latar blur bergerak disebut apa?',
    options: [
      'Siluet',
      'Golden Hour',
      'Panning',
      'Bokeh'
    ],
    correctIndex: 2,
    explanation: 'Panning adalah teknik mengikuti gerakan subjek dengan kamera saat memotret sehingga subjek tetap tajam sementara latar belakang tampak bergerak.'
  }
];
