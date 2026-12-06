export type GalleryCategory = 'Cahaya & Suasana' | 'Gerak (Shutter)' | 'Ruang Tajam';

export interface GalleryItem {
  id: string;
  title: string;
  category: GalleryCategory;
  image: string;
  alt: string;
  technique: string;
  description: string;
}

export const GALLERY_CATEGORIES: ('Semua' | GalleryCategory)[] = [
  'Semua',
  'Cahaya & Suasana',
  'Gerak (Shutter)',
  'Ruang Tajam'
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'night-street',
    title: 'Jalan Kota Malam',
    category: 'Cahaya & Suasana',
    image: '/images/gallery/night-street.jpg',
    alt: 'Jalan raya kota pada malam hari setelah hujan dengan pantulan lampu jalan di aspal basah',
    technique: 'Low Light & Refleksi',
    description: 'Memanfaatkan permukaan aspal basah untuk memantulkan cahaya lampu kota. Pada kondisi minim cahaya, bukaan lensa lebar dan ISO yang cukup membantu menjaga detail tanpa membuat lampu terlalu silau.'
  },
  {
    id: 'freeze-motion',
    title: 'Percikan Air Membeku',
    category: 'Gerak (Shutter)',
    image: '/images/gallery/freeze-motion.jpg',
    alt: 'Percikan air jernih yang membeku di udara dengan latar belakang biru',
    technique: 'Freeze Motion (Shutter Cepat)',
    description: 'Menggunakan Shutter Speed sangat tinggi agar butiran air yang bergerak cepat tertangkap tajam seolah berhenti di udara.'
  },
  {
    id: 'bokeh-rose',
    title: 'Mawar Merah',
    category: 'Ruang Tajam',
    image: '/images/gallery/bokeh-rose.jpg',
    alt: 'Bunga mawar merah tajam di depan latar belakang dedaunan yang blur lembut',
    technique: 'Shallow Depth of Field (Bokeh)',
    description: 'Bukaan diafragma lebar (angka f-stop kecil) dan jarak dekat ke subjek membuat kelopak mawar tajam sementara latar belakang menjadi blur lembut.'
  },
  {
    id: 'golden-hour',
    title: 'Senja di Pegunungan',
    category: 'Cahaya & Suasana',
    image: '/images/gallery/golden-hour.jpg',
    alt: 'Matahari terbenam berwarna keemasan di balik deretan bukit dan pegunungan',
    technique: 'Golden Hour & Landscape',
    description: 'Cahaya hangat menjelang matahari terbenam menciptakan gradasi langit dan siluet berlapis pada perbukitan.'
  },
  {
    id: 'silhouette',
    title: 'Siluet di Puncak Batu',
    category: 'Cahaya & Suasana',
    image: '/images/gallery/silhouette.jpg',
    alt: 'Siluet seseorang merentangkan tangan di atas batu besar dengan latar langit senja',
    technique: 'Siluet (Backlight)',
    description: 'Mengukur eksposur pada langit senja yang terang (bukan pada subjek) sehingga sosok di depan cahaya tampil gelap tegas berbentuk siluet.'
  },
  {
    id: 'panning-cyclist',
    title: 'Pesepeda Melaju',
    category: 'Gerak (Shutter)',
    image: '/images/gallery/panning-cyclist.jpg',
    alt: 'Pesepeda dengan helm merah tampak tajam sementara jalanan di belakangnya blur bergerak',
    technique: 'Panning',
    description: 'Kamera digerakkan mengikuti kecepatan pesepeda sambil memotret dengan Shutter Speed sedang, menghasilkan subjek tajam dan latar belakang bergaris gerak.'
  }
];
