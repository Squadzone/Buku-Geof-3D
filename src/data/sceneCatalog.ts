import type { ChapterId, LabGroupId } from '../types';

export type SceneVariantIndex = 0 | 1 | 2;

export interface SceneVariantMeta {
  index: SceneVariantIndex;
  shortLabel: string;
  title: string;
  nmsopRef: string;
  scaleLabel: string;
  description: string;
}

export interface ChapterSceneChoice {
  labGroup: LabGroupId;
  variant: SceneVariantIndex;
  shortLabel: string;
  title: string;
  nmsopRef: string;
  scaleLabel: string;
}

/**
 * Katalog lengkap 24 simulasi 3D interaktif yang dikelompokkan per mesin lab (1–8)
 * untuk melayani seluruh 17 Bab resmi NMSOP-2 & Information Sheets.
 */
export const SCENE_CATALOG: Record<LabGroupId, [SceneVariantMeta, SceneVariantMeta, SceneVariantMeta]> = {
  1: [
    {
      index: 0,
      shortLabel: 'Blok Sesar',
      title: 'Mekanika Sesar & Pelentingan Elastis',
      nmsopRef: 'NMSOP-2 Ch. 1–2',
      scaleLabel: '10 km',
      description: 'Deformasi kerak berlapis, jenis patahan, dan klik tebak hiposenter/episenter.',
    },
    {
      index: 1,
      shortLabel: 'Batas Lempeng',
      title: 'Subduksi, Punggung Samudra & Transform',
      nmsopRef: 'NMSOP-2 Ch. 1',
      scaleLabel: '100 km',
      description: 'Tiga tipe batas lempeng tektonik utama lengkap dengan parit, magma naik, dan sesar geser.',
    },
    {
      index: 2,
      shortLabel: 'Siklus Asperity',
      title: 'Penguncian Bidang Sesar & Siklus Gempa',
      nmsopRef: 'NMSOP-2 Ch. 1 & 3',
      scaleLabel: '15 km',
      description: 'Zona asperity terkunci memerah seiring naiknya tegangan lalu melepas slip elastis.',
    },
  ],
  2: [
    {
      index: 0,
      shortLabel: 'Bumi & IASPEI',
      title: 'Penampang PREM & Lintasan Fase Inti',
      nmsopRef: 'NMSOP-2 Ch. 2 & 11',
      scaleLabel: '2.000 km',
      description: 'Gelombang P, S, PcP, PKP, zona bayangan, dan mikroskop partikel 6×6×6.',
    },
    {
      index: 1,
      shortLabel: 'Hukum Snellius',
      title: 'Refleksi, Refraksi Kritis Pn & Konversi P–S',
      nmsopRef: 'NMSOP-2 Ch. 2',
      scaleLabel: '50 km',
      description: 'Pembiasan sinar seismik pada batas kerak–mantel (Moho) akibat kontras kecepatan.',
    },
    {
      index: 2,
      shortLabel: 'Permukaan',
      title: 'Dispersi Gelombang Rayleigh & Love',
      nmsopRef: 'NMSOP-2 Ch. 2',
      scaleLabel: '5 km',
      description: 'Gerakan elips mundur Rayleigh dan geser transversal Love di atas lapisan sedimen.',
    },
  ],
  3: [
    {
      index: 0,
      shortLabel: 'Perbandingan Situs',
      title: 'Derau Laut, Kota, Vault & Borehole',
      nmsopRef: 'NMSOP-2 Ch. 4 & 7',
      scaleLabel: '200 m',
      description: 'Bandingkan tingkat getaran di pesisir, jalan raya, bukit granit, dan lubang bor dalam.',
    },
    {
      index: 1,
      shortLabel: 'Anatomi Vault',
      title: 'Desain Ruang Vault Permanen (IS 7.1)',
      nmsopRef: 'NMSOP-2 Ch. 7 · IS 7.1',
      scaleLabel: '1 m',
      description: 'Pier beton terpisah dari dinding, isolasi termal berlapis, kedap tekanan, dan drainase.',
    },
    {
      index: 2,
      shortLabel: 'Derau Angin',
      title: 'Gangguan Angin, Pohon & Barometrik',
      nmsopRef: 'NMSOP-2 Ch. 4',
      scaleLabel: '20 m',
      description: 'Goyangan pohon menyalurkan derau miring (tilt) ke sensor permukaan dibanding bawah tanah.',
    },
  ],
  4: [
    {
      index: 0,
      shortLabel: 'Sensor Potongan',
      title: 'Seismometer Broadband Force-Balance',
      nmsopRef: 'NMSOP-2 Ch. 5',
      scaleLabel: '15 cm',
      description: 'Massa inersia, pegas suspensi, redaman kritis, dan kumparan umpan balik listrik.',
    },
    {
      index: 1,
      shortLabel: '3 Komponen',
      title: 'Orientasi Z, N–S, E–W & Polaritas SEED',
      nmsopRef: 'NMSOP-2 Ch. 5 · IS 5.1',
      scaleLabel: '20 cm',
      description: 'Susunan sumbu ortogonal standar SEED dan respons terhadap vektor gelombang datang 3D.',
    },
    {
      index: 2,
      shortLabel: 'Rantai Digital',
      title: 'ADC 24-bit, Filter Anti-Aliasing & GNSS',
      nmsopRef: 'NMSOP-2 Ch. 6',
      scaleLabel: '50 cm',
      description: 'Alur sinyal analog dari sensor menuju digitalisasi, cap waktu satelit, dan MiniSEED.',
    },
  ],
  5: [
    {
      index: 0,
      shortLabel: 'Array 9 Sensor',
      title: 'Beamforming & Muka Gelombang Bidang',
      nmsopRef: 'NMSOP-2 Ch. 9',
      scaleLabel: '1 km',
      description: 'Pengaturan back-azimuth dan slowness untuk memaksimalkan koherensi & penguatan SNR.',
    },
    {
      index: 1,
      shortLabel: 'Celah Azimut',
      title: 'Azimuthal Gap & Elips Kesalahan Lokasi',
      nmsopRef: 'NMSOP-2 Ch. 8',
      scaleLabel: '80 km',
      description: 'Dampak distribusi stasiun merata vs timpang terhadap ukuran elips ketidakpastian gempa.',
    },
    {
      index: 2,
      shortLabel: 'Telemetri FDSN',
      title: 'Aliran Data Radio, Satelit VSAT & Arsip',
      nmsopRef: 'NMSOP-2 Ch. 10',
      scaleLabel: '500 km',
      description: 'Pengiriman paket SeedLink real-time ke pusat observatorium (StationXML/QuakeML).',
    },
  ],
  6: [
    {
      index: 0,
      shortLabel: 'Triangulasi Peta',
      title: 'Studi Kasus Regional Sumatra Utara',
      nmsopRef: 'NMSOP-2 Ch. 11 · IS 11.1',
      scaleLabel: '100 km',
      description: 'Perpotongan lingkaran jarak ts–tp dari stasiun MNSI, LHMI, BKNI, dan BSI.',
    },
    {
      index: 1,
      shortLabel: 'Ruang 3D & Wadati',
      title: 'Perpotongan Bola Jarak Hiposenter 3D',
      nmsopRef: 'NMSOP-2 Ch. 11',
      scaleLabel: '60 km',
      description: 'Empat bola radius hiposentral bertemu di satu titik fokus di bawah permukaan tanah.',
    },
    {
      index: 2,
      shortLabel: 'Skala Magnitudo',
      title: 'Perbandingan Bidang Patahan & Energi Mw',
      nmsopRef: 'NMSOP-2 Ch. 3 · IS 3.1',
      scaleLabel: '50 km',
      description: 'Visualisasi skala logaritmik Mw 5, Mw 7, dan Mw 8,5+ yang menjelaskan saturasi ML/mb.',
    },
  ],
  7: [
    {
      index: 0,
      shortLabel: 'Beachball & Tomo',
      title: 'Bola Fokus 3D & Tomografi Subduksi',
      nmsopRef: 'NMSOP-2 Ch. 3 & 15',
      scaleLabel: '150 km',
      description: 'Polaritas gelombang P pada bola fokus serta anomali lempeng dingin dan kantong magma.',
    },
    {
      index: 1,
      shortLabel: 'Hodogram 3D',
      title: 'Polarisasi Partikel Z–N–E (P, S, Rayleigh)',
      nmsopRef: 'NMSOP-2 Ch. 14 · IS 14.1',
      scaleLabel: '1 mm',
      description: 'Jejak gerak partikel 3D untuk membedakan polarisasi linear P terhadap geser S.',
    },
    {
      index: 2,
      shortLabel: 'Receiver Func.',
      title: 'Pemetaan Moho & Konversi Fase Ps',
      nmsopRef: 'NMSOP-2 Ch. 15',
      scaleLabel: '40 km',
      description: 'Gelombang P teleseismik berubah menjadi S di batas Moho untuk mengukur tebal kerak.',
    },
  ],
  8: [
    {
      index: 0,
      shortLabel: 'Gunung & Tsunami',
      title: 'Stratovolcano, ShakeMap MMI & Tsunami',
      nmsopRef: 'NMSOP-2 Ch. 12, 13, 17',
      scaleLabel: '50 km',
      description: 'Potongan gunung api aktif, dapur magma, intensitas pesisir, dan gelombang tsunami.',
    },
    {
      index: 1,
      shortLabel: 'Resonansi H/V',
      title: 'Spektrum Bangunan & Tanah Lunak (Nakamura)',
      nmsopRef: 'NMSOP-2 Ch. 16',
      scaleLabel: '30 m',
      description: 'Tiga gedung berbeda tinggi beresonansi berbeda sesuai kekerasan tanah dan magnitudo.',
    },
    {
      index: 2,
      shortLabel: 'EEWS Cepat',
      title: 'Peringatan Dini Gelombang P vs S',
      nmsopRef: 'NMSOP-2 Ch. 17',
      scaleLabel: '40 km',
      description: 'Sensor pesisir menangkap gelombang P lebih dulu untuk mengaktifkan sirine kota sebelum S.',
    },
  ],
};

function pickScene(labGroup: LabGroupId, variant: SceneVariantIndex): ChapterSceneChoice {
  const meta = SCENE_CATALOG[labGroup][variant];
  return {
    labGroup,
    variant,
    shortLabel: meta.shortLabel,
    title: meta.title,
    nmsopRef: meta.nmsopRef,
    scaleLabel: meta.scaleLabel,
  };
}

/**
 * Urutan simulasi 3D yang paling relevan untuk setiap Bab resmi NMSOP-2 (Bab 1–17).
 * Elemen pertama menjadi tampilan 3D utama ketika pengguna membuka bab tersebut.
 */
export const CHAPTER_SCENE_CHOICES: Record<ChapterId, ChapterSceneChoice[]> = {
  1: [pickScene(1, 0), pickScene(1, 1), pickScene(1, 2)],
  2: [pickScene(2, 0), pickScene(2, 1), pickScene(2, 2)],
  3: [pickScene(6, 2), pickScene(7, 0), pickScene(1, 2)],
  4: [pickScene(3, 0), pickScene(3, 2)],
  5: [pickScene(4, 0), pickScene(4, 1)],
  6: [pickScene(4, 2), pickScene(4, 0)],
  7: [pickScene(3, 1), pickScene(3, 0), pickScene(3, 2)],
  8: [pickScene(5, 1), pickScene(5, 0)],
  9: [pickScene(5, 0), pickScene(5, 1)],
  10: [pickScene(5, 2), pickScene(4, 2)],
  11: [pickScene(6, 0), pickScene(6, 1), pickScene(2, 0)],
  12: [pickScene(8, 0), pickScene(8, 1)],
  13: [pickScene(8, 0), pickScene(7, 0)],
  14: [pickScene(7, 1), pickScene(7, 0)],
  15: [pickScene(7, 2), pickScene(7, 0)],
  16: [pickScene(8, 1), pickScene(8, 0)],
  17: [pickScene(8, 2), pickScene(8, 0)],
};

export function getDefaultSceneForChapter(chapter: ChapterId): { labGroup: LabGroupId; variant: SceneVariantIndex } {
  const first = CHAPTER_SCENE_CHOICES[chapter][0];
  return { labGroup: first.labGroup, variant: first.variant };
}

