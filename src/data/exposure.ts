export interface ExposurePreset {
  id: string;
  label: string;
  apertureIndex: number;
  shutterIndex: number;
  isoIndex: number;
  note: string;
}

export const APERTURE_STOPS = ['f/1.8', 'f/2.8', 'f/4', 'f/5.6', 'f/8', 'f/11', 'f/16'] as const;
export const SHUTTER_STOPS = ['1/1000s', '1/500s', '1/250s', '1/125s', '1/60s', '1/30s', '1/15s'] as const;
export const ISO_STOPS = [100, 200, 400, 800, 1600, 3200, 6400] as const;

export const EXPOSURE_PRESETS: ExposurePreset[] = [
  {
    id: 'bokeh',
    label: 'Potret Bokeh',
    apertureIndex: 0,
    shutterIndex: 2,
    isoIndex: 0,
    note: 'Bukaan lebar (f/1.8) membuat latar belakang blur lembut sehingga subjek menonjol.'
  },
  {
    id: 'freeze',
    label: 'Bekukan Gerak',
    apertureIndex: 2,
    shutterIndex: 0,
    isoIndex: 2,
    note: 'Shutter cepat (1/1000s) membekukan gerakan objek yang melintas cepat tanpa blur.'
  },
  {
    id: 'lowlight',
    label: 'Cahaya Redup',
    apertureIndex: 1,
    shutterIndex: 4,
    isoIndex: 5,
    note: 'ISO tinggi (3200) membantu sensor menangkap cahaya di ruangan redup dengan risiko bintik noise.'
  }
];

export const EXPOSURE_GUIDES = [
  {
    id: 'aperture',
    title: 'Aperture (f-stop)',
    short: 'Mengatur besar lubang diafragma lensa.',
    detail: 'Angka kecil (f/1.8) berarti lubang besar: cahaya masuk banyak dan latar belakang menjadi blur (bokeh). Angka besar (f/16) membuat seluruh pemandangan tajam dari depan ke belakang.'
  },
  {
    id: 'shutter',
    title: 'Shutter Speed',
    short: 'Mengatur lama sensor menerima cahaya.',
    detail: 'Kecepatan tinggi (1/1000s) membekukan gerakan olahraga atau air. Kecepatan lambat (1/15s) menghasilkan efek gerak blur (motion blur) dan membutuhkan tangan stabil atau tripod.'
  },
  {
    id: 'iso',
    title: 'ISO',
    short: 'Mengatur tingkat kepekaan sensor terhadap cahaya.',
    detail: 'ISO rendah (100) menghasilkan gambar paling bersih dan halus untuk kondisi terang. ISO tinggi (3200 atau 6400) menerangkan foto di tempat gelap, namun memunculkan bintik noise.'
  }
] as const;
