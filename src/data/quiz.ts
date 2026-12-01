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
    question: 'Apa fungsi menekan tombol Shutter setengah jalan sebelum menekan penuh?',
    options: [
      'Menghapus foto terakhir di kartu memori',
      'Mengunci fokus otomatis (autofocus) sebelum mengambil gambar',
      'Mengubah mode dari Manual ke Auto',
      'Menyalakan lampu flash internal secara paksa'
    ],
    correctIndex: 1,
    explanation: 'Menekan tombol Shutter setengah jalan memberi waktu kamera untuk mengunci fokus dan mengukur cahaya sebelum gambar diambil.'
  },
  {
    id: 'q2',
    topic: 'Tombol Kamera',
    question: 'Bagian logam di atas punuk kamera yang digunakan untuk memasang flash atau mikrofon eksternal disebut apa?',
    options: [
      'Mode Dial',
      'Lens Release',
      'Hot Shoe',
      'Viewfinder'
    ],
    correctIndex: 2,
    explanation: 'Hot Shoe adalah dudukan aksesori di bagian atas kamera untuk memasang lampu kilat eksternal, trigger nirkabel, atau mikrofon.'
  },
  {
    id: 'q3',
    topic: 'Tipe Kamera',
    question: 'Apa perbedaan utama jendela bidik (viewfinder) pada DSLR dibanding Mirrorless?',
    options: [
      'DSLR memakai viewfinder optik dengan cermin dan pentaprisma, sedangkan Mirrorless memakai EVF elektronik langsung dari sensor',
      'DSLR tidak memiliki viewfinder, sedangkan Mirrorless selalu memakai viewfinder optik',
      'DSLR hanya menampilkan foto hitam-putih di viewfinder',
      'Keduanya sama-sama tidak bisa melihat komposisi sebelum memotret'
    ],
    correctIndex: 0,
    explanation: 'DSLR memantulkan cahaya lewat cermin dan pentaprisma ke viewfinder optik, sedangkan Mirrorless menampilkan pratinjau digital dari sensor melalui Electronic Viewfinder (EVF).'
  },
  {
    id: 'q4',
    topic: 'Tipe Kamera',
    question: 'Manakah ciri khas utama kamera Compact / Pocket?',
    options: [
      'Bobotnya selalu di atas 900 gram',
      'Lensa permanen (tidak bisa diganti) dan bodi sangat ringkas untuk masuk saku',
      'Wajib memakai flash eksternal di hot shoe',
      'Selalu memiliki cermin pentaprisma di dalamnya'
    ],
    correctIndex: 1,
    explanation: 'Kamera Compact / Pocket dirancang praktis dengan lensa terintegrasi (retractable) yang tidak bisa dilepas-pasang.'
  },
  {
    id: 'q5',
    topic: 'Segitiga Eksposur',
    question: 'Jika Anda ingin memotret potret dengan latar belakang blur lembut (bokeh), pengaturan Aperture manakah yang paling tepat?',
    options: [
      'f/16',
      'f/11',
      'f/1.8',
      'f/22'
    ],
    correctIndex: 2,
    explanation: 'Angka f-stop kecil seperti f/1.8 berarti bukaan diafragma lebar, sehingga ruang tajam menjadi sempit dan latar belakang tampak blur (bokeh).'
  },
  {
    id: 'q6',
    topic: 'Segitiga Eksposur',
    question: 'Untuk membekukan gerakan objek yang melintas cepat tanpa blur gerak (motion blur), apa yang harus Anda pilih?',
    options: [
      'Shutter Speed lambat seperti 1/15s',
      'Shutter Speed cepat seperti 1/1000s',
      'Menurunkan ISO ke 100 sambil memakai 1/8s',
      'Menutup Aperture ke f/16 saja'
    ],
    correctIndex: 1,
    explanation: 'Shutter Speed tinggi (misalnya 1/1000s) membuka rana sangat singkat sehingga gerakan cepat tampak diam membeku.'
  },
  {
    id: 'q7',
    topic: 'Rumus Eksposur',
    question: 'Berdasarkan Hukum Timbal Balik (Reciprocity Law), jika Anda membuka Aperture sebesar +1 stop dan ingin kecerahan foto tetap sama, apa yang harus dilakukan?',
    options: [
      'Menaikkan ISO sebesar +1 stop juga',
      'Mempercepat Shutter Speed atau menurunkan ISO sebesar -1 stop',
      'Tidak perlu mengubah apa pun',
      'Mematikan autofocus di lensa'
    ],
    correctIndex: 1,
    explanation: 'Agar Delta Stop = 0 (kecerahan setara), tambahan cahaya +1 stop dari satu parameter harus diimbangi dengan pengurangan -1 stop pada parameter lainnya.'
  },
  {
    id: 'q8',
    topic: 'Fakta & Viewfinder',
    question: 'Dari mana asal ukuran sensor Full-Frame (36 x 24 mm) pada kamera digital modern?',
    options: [
      'Dari ukuran layar LCD belakang kamera pertama',
      'Diwariskan dari ukuran satu bingkai film 35mm pada kamera analog',
      'Ditetapkan secara acak oleh pembuat lensa zoom',
      'Diambil dari ukuran kartu memori SD'
    ],
    correctIndex: 1,
    explanation: 'Sensor Full-Frame mempertahankan dimensi 36 x 24 mm yang sama dengan satu bingkai film 35mm pada kamera analog.'
  }
];
