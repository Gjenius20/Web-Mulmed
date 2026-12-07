export type CameraType = 'dslr' | 'mirrorless' | 'compact';

export interface CameraComponent {
  id: string;
  label: string;
  position: [number, number, number];
  cameraPos: [number, number, number];
  targetPos: [number, number, number];
  summary: string;
  whenToUse: string;
}

export interface CameraSpec {
  id: CameraType;
  name: string;
  subtitle: string;
  viewfinder: string;
  sizeWeight: string;
  lensFlexibility: string;
  bestFor: string;
  defaultCameraPos: [number, number, number];
  defaultTarget: [number, number, number];
  components: CameraComponent[];
}

export const CAMERA_LIST: CameraSpec[] = [
  {
    id: 'dslr',
    name: 'DSLR',
    subtitle: 'Digital Single-Lens Reflex',
    viewfinder: 'Optik (cermin dan pentaprisma memantulkan cahaya langsung ke mata)',
    sizeWeight: 'Besar dan cukup berat (sekitar 600g sampai 900g bodi saja)',
    lensFlexibility: 'Lensa bisa diganti (mounting EF/F-mount dengan pilihan sangat banyak)',
    bestFor: 'Siswa yang ingin belajar ergonomi tombol fisik lengkap dan baterai tahan lama',
    defaultCameraPos: [2.7, 1.5, 3.1],
    defaultTarget: [0, 0.1, 0.2],
    components: [
      {
        id: 'shutter',
        label: 'Tombol Shutter',
        position: [0.95, 0.72, 0.42],
        cameraPos: [1.9, 1.4, 1.7],
        targetPos: [0.9, 0.65, 0.35],
        summary: 'Tombol utama untuk mengunci fokus (tekan setengah) dan mengambil gambar (tekan penuh).',
        whenToUse: 'Setiap kali memotret. Biasakan menekan setengah dulu sampai bunyi bip fokus terdengar.'
      },
      {
        id: 'mode-dial',
        label: 'Mode Dial',
        position: [-0.88, 0.78, 0.05],
        cameraPos: [-1.8, 1.6, 1.2],
        targetPos: [-0.85, 0.72, 0.05],
        summary: 'Roda pemutar untuk memilih mode pemotretan seperti Manual (M), Aperture Priority (Av/A), Shutter Priority (Tv/S), dan Auto.',
        whenToUse: 'Saat berpindah dari mode otomatis ke pengaturan eksposur manual atau semi-manual.'
      },
      {
        id: 'hot-shoe',
        label: 'Hot Shoe',
        position: [0, 1.06, 0.02],
        cameraPos: [0.8, 1.85, 1.3],
        targetPos: [0, 0.98, 0],
        summary: 'Dudukan logam di atas punuk kamera untuk memasang lampu kilat eksternal (flash) atau trigger nirkabel.',
        whenToUse: 'Saat memotret di ruangan minim cahaya atau studio yang membutuhkan flash tambahan.'
      },
      {
        id: 'viewfinder',
        label: 'Viewfinder Optik (OVF)',
        position: [0, 0.78, -0.58],
        cameraPos: [0.9, 1.2, -2.1],
        targetPos: [0, 0.72, -0.5],
        summary: 'Jendela bidik optik yang menampilkan pemandangan asli melalui pantulan cermin dan prisma tanpa jeda layar.',
        whenToUse: 'Saat memotret di bawah sinar matahari terik agar komposisi tetap terlihat jelas.'
      },
      {
        id: 'zoom-focus-ring',
        label: 'Cincin Zoom & Fokus',
        position: [0, 0.02, 1.08],
        cameraPos: [1.6, 0.7, 2.3],
        targetPos: [0, 0, 1.05],
        summary: 'Dua cincin karet pada laras lensa: cincin besar untuk mengatur pembesaran (zoom), cincin depan untuk fokus manual.',
        whenToUse: 'Saat mengatur framing objek tanpa berpindah tempat atau saat memakai fokus manual (MF).'
      },
      {
        id: 'af-mf-switch',
        label: 'Switch AF/MF & Stabilizer',
        position: [-0.46, 0.08, 0.92],
        cameraPos: [-1.8, 0.55, 1.9],
        targetPos: [-0.45, 0.05, 0.9],
        summary: 'Sakelar di sisi kiri lensa untuk mengganti Auto Focus (AF) ke Manual Focus (MF) serta mengaktifkan peredam getar (IS/VR).',
        whenToUse: 'Ubah ke MF saat memotret makro atau kondisi gelap; nyalakan stabilizer saat memotret handheld.'
      },
      {
        id: 'lens-release',
        label: 'Tombol Pelepas Lensa',
        position: [-0.54, -0.1, 0.45],
        cameraPos: [-1.7, 0.3, 1.7],
        targetPos: [-0.5, -0.08, 0.42],
        summary: 'Tombol pengunci di sebelah dudukan lensa yang ditekan saat memutar dan melepas lensa dari bodi kamera.',
        whenToUse: 'Hanya ditekan saat mengganti lensa, pastikan kamera dalam kondisi mati agar debu tidak menempel di sensor.'
      },
      {
        id: 'lcd-dial',
        label: 'Layar LCD & Dial Kontrol',
        position: [0.15, -0.12, -0.54],
        cameraPos: [0.7, 0.4, -2.3],
        targetPos: [0.1, -0.1, -0.5],
        summary: 'Layar belakang untuk meninjau hasil foto, melihat menu, serta Quick Control Dial untuk mengubah ISO, Aperture, atau Shutter.',
        whenToUse: 'Untuk mengecek ketajaman foto hasil jepretan dan mengatur parameter dengan cepat.'
      }
    ]
  },
  {
    id: 'mirrorless',
    name: 'Mirrorless',
    subtitle: 'Interchangeable Lens Mirrorless',
    viewfinder: 'Elektronik (EVF menampilkan pratinjau eksposur langsung dari sensor)',
    sizeWeight: 'Lebih ringkas dan ringan (sekitar 350g sampai 600g)',
    lensFlexibility: 'Lensa bisa diganti (jarak flange pendek, mendukung banyak adaptor lensa)',
    bestFor: 'Konten kreator, street photography, dan siswa yang butuh bodi ringan dengan pratinjau eksposur real-time',
    defaultCameraPos: [2.4, 1.35, 2.8],
    defaultTarget: [0, 0.08, 0.15],
    components: [
      {
        id: 'shutter',
        label: 'Tombol Shutter',
        position: [0.85, 0.62, 0.3],
        cameraPos: [1.7, 1.25, 1.5],
        targetPos: [0.8, 0.58, 0.25],
        summary: 'Tombol pemicu fokus setengah tekan dan pengambilan gambar penuh pada dek atas kanan.',
        whenToUse: 'Setiap kali mengambil foto atau memulai fokus otomatis.'
      },
      {
        id: 'mode-dial',
        label: 'Mode Dial',
        position: [0.46, 0.66, -0.04],
        cameraPos: [1.3, 1.45, 1.0],
        targetPos: [0.45, 0.62, -0.04],
        summary: 'Pemilih mode eksposur (M, Av, Tv, P, Auto) yang ditempatkan di sisi atas bodi.',
        whenToUse: 'Saat menyesuaikan tingkat kendali eksposur sesuai kebutuhan pemotretan.'
      },
      {
        id: 'evf',
        label: 'Electronic Viewfinder (EVF)',
        position: [-0.08, 0.68, -0.4],
        cameraPos: [0.7, 1.05, -1.9],
        targetPos: [-0.08, 0.65, -0.38],
        summary: 'Jendela bidik digital mini yang langsung memperlihatkan terang-gelap hasil akhir foto sebelum tombol shutter ditekan.',
        whenToUse: 'Sangat membantu pemula melihat efek perubahan ISO, Shutter, dan Aperture secara langsung.'
      },
      {
        id: 'hot-shoe',
        label: 'Hot Shoe',
        position: [-0.08, 0.84, 0.02],
        cameraPos: [0.7, 1.55, 1.2],
        targetPos: [-0.08, 0.8, 0.02],
        summary: 'Slot aksesori di bagian atas untuk memasang flash eksternal maupun mikrofon eksternal.',
        whenToUse: 'Saat merekam video dengan mikrofon tambahan atau memotret dengan flash.'
      },
      {
        id: 'focus-ring',
        label: 'Cincin Fokus Lensa',
        position: [0, 0.02, 0.78],
        cameraPos: [1.4, 0.6, 2.0],
        targetPos: [0, 0, 0.75],
        summary: 'Cincin putar pada lensa ringkas untuk mengatur ketajaman fokus secara halus.',
        whenToUse: 'Saat memakai fokus manual atau mengaktifkan fitur focus peaking di EVF.'
      },
      {
        id: 'lens-release',
        label: 'Tombol Pelepas Lensa',
        position: [-0.46, -0.08, 0.34],
        cameraPos: [-1.5, 0.25, 1.5],
        targetPos: [-0.44, -0.08, 0.32],
        summary: 'Tombol pengunci dudukan lensa untuk melepas dan mengganti lensa mirrorless.',
        whenToUse: 'Saat berganti antara lensa wide, prime, atau tele.'
      },
      {
        id: 'lcd-screen',
        label: 'Layar LCD Belakang',
        position: [0.08, -0.08, -0.39],
        cameraPos: [0.6, 0.35, -2.0],
        targetPos: [0.05, -0.08, -0.35],
        summary: 'Layar utama untuk Live View, navigasi menu sentuh, dan peninjauan foto.',
        whenToUse: 'Saat memotret dari sudut rendah atau tinggi menggunakan layar.'
      }
    ]
  },
  {
    id: 'compact',
    name: 'Compact / Pocket',
    subtitle: 'Point-and-Shoot Digital Camera',
    viewfinder: 'Umumnya tanpa viewfinder (mengandalkan layar LCD belakang)',
    sizeWeight: 'Sangat kecil dan ringan (150g sampai 320g, masuk saku)',
    lensFlexibility: 'Lensa permanen (tidak bisa diganti, umumnya zoom optik terpadu)',
    bestFor: 'Dokumentasi harian, perjalanan ringkas, dan pemula yang mengutamakan kepraktisan',
    defaultCameraPos: [2.1, 1.15, 2.4],
    defaultTarget: [0, 0.04, 0.1],
    components: [
      {
        id: 'shutter-zoom',
        label: 'Tombol Shutter & Tuas Zoom',
        position: [0.66, 0.52, 0.1],
        cameraPos: [1.4, 1.15, 1.2],
        targetPos: [0.65, 0.48, 0.1],
        summary: 'Tombol shutter yang dikelilingi tuas W/T (Wide/Tele) untuk memperbesar atau menjauhkan gambar dengan satu jari.',
        whenToUse: 'Untuk mengatur zoom optik sekaligus memotret dengan cepat.'
      },
      {
        id: 'mode-dial',
        label: 'Mode Dial Ringkas',
        position: [0.34, 0.52, -0.04],
        cameraPos: [1.0, 1.25, 0.9],
        targetPos: [0.34, 0.48, -0.04],
        summary: 'Roda kecil untuk memilih mode Auto, Scene, Video, atau Manual dasar.',
        whenToUse: 'Saat ingin berpindah cepat antara mode foto otomatis dan perekaman video.'
      },
      {
        id: 'built-in-flash',
        label: 'Flash Internal',
        position: [-0.62, 0.32, 0.25],
        cameraPos: [-1.4, 0.8, 1.5],
        targetPos: [-0.6, 0.3, 0.22],
        summary: 'Lampu kilat kecil bawaan di sudut depan bodi untuk membantu pencahayaan jarak dekat.',
        whenToUse: 'Saat memotret di ruangan gelap atau melawan cahaya matahari (fill flash).'
      },
      {
        id: 'retractable-lens',
        label: 'Lensa Retractable',
        position: [-0.04, -0.02, 0.56],
        cameraPos: [1.1, 0.45, 1.8],
        targetPos: [-0.04, -0.02, 0.5],
        summary: 'Lensa terintegrasi yang memanjang saat kamera dinyalakan dan masuk rata ke bodi saat dimatikan.',
        whenToUse: 'Otomatis bekerja saat tombol daya ditekan; jaga agar tidak terhalang jari.'
      },
      {
        id: 'lcd-screen',
        label: 'Layar LCD Belakang',
        position: [-0.14, -0.04, -0.25],
        cameraPos: [-0.5, 0.3, -1.7],
        targetPos: [-0.1, -0.04, -0.22],
        summary: 'Layar utama untuk membidik komposisi, melihat indikator baterai, dan meninjau hasil foto.',
        whenToUse: 'Digunakan terus-menerus sebagai pengganti viewfinder pada kamera saku.'
      },
      {
        id: 'nav-buttons',
        label: 'Tombol Menu & Navigasi',
        position: [0.62, -0.08, -0.25],
        cameraPos: [1.1, 0.25, -1.6],
        targetPos: [0.6, -0.08, -0.22],
        summary: 'Tombol arah dan Menu/OK di sebelah kanan layar untuk mengatur timer, flash, dan ukuran gambar.',
        whenToUse: 'Saat mengaktifkan self-timer atau mengubah pengaturan flash.'
      }
    ]
  }
];

export const CAMERA_HISTORY = [
  {
    year: '1826',
    title: 'Foto Permanen Pertama',
    figure: 'Joseph Nicephore Niepce',
    figureBio: 'Penemu asal Prancis yang merintis proses heliografi untuk merekam cahaya secara permanen.',
    image: '/images/history/1826-niepce.png',
    alt: 'Potret Joseph Nicephore Niepce bersama kamera kotak kayu dan foto permanen pertama',
    detail: 'Joseph Nicephore Niepce merekam gambar permanen pertama (View from the Window at Le Gras) dengan waktu bukaan sekitar 8 jam.'
  },
  {
    year: '1888',
    title: 'Era Roll Film Kodak',
    figure: 'George Eastman',
    figureBio: 'Pendiri Eastman Kodak yang menyederhanakan kamera kotak dengan roll film siap pakai.',
    image: '/images/history/1888-eastman.png',
    alt: 'Potret George Eastman bersama kamera kotak Kodak dan gulungan roll film',
    detail: 'George Eastman memperkenalkan kamera Kodak dengan roll film sehingga fotografi mulai bisa dipakai masyarakat umum, bukan hanya studio.'
  },
  {
    year: '1925',
    title: 'Standar Format 35mm',
    figure: 'Oskar Barnack',
    figureBio: 'Insinyur optik Jerman perancang Leica I yang memanfaatkan film bioskop 35mm untuk kamera saku.',
    image: '/images/history/1925-barnack.png',
    alt: 'Potret Oskar Barnack bersama kamera Leica I dan film 35mm',
    detail: 'Leica I memopulerkan penggunaan film 35mm untuk kamera foto saku yang kelak menjadi dasar ukuran sensor Full-Frame modern.'
  },
  {
    year: '1975',
    title: 'Prototipe Kamera Digital Pertama',
    figure: 'Steven Sasson',
    figureBio: 'Insinyur elektro di Kodak yang membangun kamera digital pertama tanpa film menggunakan sensor CCD.',
    image: '/images/history/1975-sasson.png',
    alt: 'Potret Steven Sasson bersama prototipe kamera digital pertama dan pita kaset',
    detail: 'Steven Sasson di Kodak merakit kamera digital pertama berbobot 3,6 kg yang menyimpan foto hitam-putih 0,01 megapiksel ke pita kaset.'
  },
  {
    year: '2008',
    title: 'Lahirnya Era Mirrorless Modern',
    figure: 'Tim Pengembang Panasonic Lumix G1',
    figureBio: 'Tim insinyur sistem Micro Four Thirds yang menggantikan cermin optik DSLR dengan Electronic Viewfinder.',
    image: '/images/history/2008-lumix-g1.png',
    alt: 'Tim pengembang bersama kamera mirrorless Panasonic Lumix G1',
    detail: 'Panasonic Lumix G1 hadir tanpa cermin pantul DSLR, membuka jalan bagi bodi kamera ringkas dengan Electronic Viewfinder.'
  }
] as const;

export const CAMERA_FUN_FACTS = [
  {
    title: 'Asal Kata "Kamera"',
    detail: 'Berasal dari istilah Latin "camera obscura" yang berarti "ruang gelap": kotak tertutup dengan lubang kecil yang memproyeksikan bayangan luar ke dinding dalam.'
  },
  {
    title: 'Cahaya Sebenarnya Terbalik di Sensor',
    detail: 'Lensa memproyeksikan gambar secara terbalik ke sensor. Pada DSLR, cermin dan pentaprisma membalikkan cahaya itu lagi agar tampak tegak di viewfinder optik.'
  },
  {
    title: 'Asal Bunyi "Klik" Kamera',
    detail: 'Suara khas jepretan berasal dari gerakan tirai shutter mekanis dan naik-turunnya cermin DSLR. Kamera mirrorless modern bisa memotret senyap dengan electronic shutter.'
  },
  {
    title: 'Ukuran Sensor Full-Frame',
    detail: 'Dimensi sensor Full-Frame (36 x 24 mm) diwariskan langsung dari satu bingkai film 35mm yang dipakai pada kamera analog abad ke-20.'
  }
] as const;
