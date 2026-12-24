export interface GlossaryItem {
  term: string;
  enTerm: string;
  category: 'Dasar' | 'Gelombang' | 'Instrumentasi' | 'Analisis' | 'Bahaya';
  definition: string;
}

export interface PhaseRow {
  code: string;
  category: string;
  path: string;
  distanceRange: string;
  notes: string;
}

export interface FormulaItem {
  name: string;
  formula: string;
  variables: string;
  usage: string;
}

export interface MmiLevel {
  roman: string;
  num: number;
  label: string;
  color: string;
  pgaRange: string;
  description: string;
}

export const GLOSSARY_ITEMS: GlossaryItem[] = [
  {
    term: 'Hiposenter (Fokus)',
    enTerm: 'Hypocenter / Focus',
    category: 'Dasar',
    definition: 'Titik awal mulainya pergeseran patahan batuan di bawah permukaan bumi tempat gelombang seismik pertama kali dipancarkan.',
  },
  {
    term: 'Episenter',
    enTerm: 'Epicenter',
    category: 'Dasar',
    definition: 'Titik di permukaan bumi yang berada tepat tegak lurus di atas hiposenter.',
  },
  {
    term: 'Pelentingan Elastis',
    enTerm: 'Elastic Rebound',
    category: 'Dasar',
    definition: 'Mekanisme pelepasan energi regangan elastis batuan secara tiba-tiba ketika gaya tektonik melampaui kuat geser bidang sesar.',
  },
  {
    term: 'Diskontinuitas Moho',
    enTerm: 'Mohorovičić Discontinuity',
    category: 'Gelombang',
    definition: 'Batas pemisah antara kerak bumi dan mantel atas tempat kecepatan gelombang P melonjak tajam dari ~6,5 km/dtk menjadi ~8,0 km/dtk.',
  },
  {
    term: 'Zona Bayangan',
    enTerm: 'Shadow Zone',
    category: 'Gelombang',
    definition: 'Rentang jarak sudut episenter (103°–142° untuk P, 103°–180° untuk S) di mana gelombang badan langsung tidak diterima akibat pembiasan/absorpsi inti luar cair.',
  },
  {
    term: 'Mikroseismik Laut',
    enTerm: 'Ocean Microseisms',
    category: 'Instrumentasi',
    definition: 'Derau seismik latar belakang alami terkuat di bumi (periode dominan 4–18 detik) yang ditimbulkan oleh interaksi gelombang laut.',
  },
  {
    term: 'Model NLNM / NHNM',
    enTerm: 'Peterson Noise Models',
    category: 'Instrumentasi',
    definition: 'Kurva batas bawah (tenang) dan batas atas (bising) spektrum daya percepatan derau stasiun seismik standar global (Peterson, 1993).',
  },
  {
    term: 'Redaman Kritis',
    enTerm: 'Critical Damping (ζ = 0.707)',
    category: 'Instrumentasi',
    definition: 'Rasio peredaman optimal pada seismometer agar massa inersia segera berhenti berosilasi tanpa memotong respons gelombang asli.',
  },
  {
    term: 'Frekuensi Nyquist & Aliasing',
    enTerm: 'Nyquist Frequency & Aliasing',
    category: 'Instrumentasi',
    definition: 'Frekuensi Nyquist adalah setengah dari laju pencuplikan (fs/2). Sinyal di atas batas ini melipat menjadi gelombang palsu berfrekuensi rendah.',
  },
  {
    term: 'Beamforming',
    enTerm: 'Delay-and-Sum Array Processing',
    category: 'Analisis',
    definition: 'Teknik penundaan waktu terukur lalu penjumlahan sinyal dari banyak sensor array untuk meningkatkan SNR dan melacak arah datang gelombang.',
  },
  {
    term: 'Celah Azimut',
    enTerm: 'Azimuthal Gap',
    category: 'Analisis',
    definition: 'Sudut terbesar tanpa cakupan stasiun dilihat dari episenter gempa; semakin kecil celah, semakin akurat penentuan lokasi.',
  },
  {
    term: 'MiniSEED & StationXML',
    enTerm: 'Observatory Data Standards',
    category: 'Analisis',
    definition: 'Format standar global untuk pertukaran rekaman gelombang seismik (MiniSEED) beserta metadata koordinat dan kalibrasi instrumen (StationXML).',
  },
  {
    term: 'Diagram Bola Pantai',
    enTerm: 'Focal Mechanism (Beachball)',
    category: 'Analisis',
    definition: 'Proyeksi stereografis belahan bawah bola fokus yang menggambarkan bidang sesar serta kuadran kompresi (+) dan dilatasi (−).',
  },
  {
    term: 'Magnitudo Momen (Mw)',
    enTerm: 'Moment Magnitude',
    category: 'Analisis',
    definition: 'Skala kekuatan gempa modern berbasis momen seismik (kekakuan batuan × luas patahan × pergeseran rata-rata) yang tidak jenuh pada gempa raksasa.',
  },
  {
    term: 'Tremor Vulkanik',
    enTerm: 'Volcanic Tremor',
    category: 'Bahaya',
    definition: 'Getaran harmonik menerus akibat pergerakan magma dan gas bertekanan di dalam saluran gunung berapi aktif.',
  },
  {
    term: 'Amplifikasi Tanah Lunak',
    enTerm: 'Site Amplification',
    category: 'Bahaya',
    definition: 'Peningkatan amplitudo dan durasi guncangan seismik pada lapisan sedimen aluvial lunak dibandingkan batuan dasar keras.',
  },
  {
    term: 'Poles & Zeros (PAZ)',
    enTerm: 'Instrument Transfer Function',
    category: 'Instrumentasi',
    definition: 'Representasi matematis kutub dan nol fungsi transfer seismometer dalam domain frekuensi untuk melakukan dekonvolusi sinyal.',
  },
  {
    term: 'Vespagram & Analisis F–K',
    enTerm: 'Slowness–Azimuth Array Analysis',
    category: 'Analisis',
    definition: 'Metode pemetaan energi koheren gelombang terhadap kelambatan semu (slowness) dan arah datang (back-azimuth) pada array seismik.',
  },
  {
    term: 'Receiver Function',
    enTerm: 'Teleseismic P-to-S Conversion',
    category: 'Analisis',
    definition: 'Teknik pengolahan gelombang gempa jauh untuk menyingkap kedalaman batas Moho dan lapisan diskontinuitas di bawah stasiun.',
  },
  {
    term: 'Rasio Spektrum H/V (Nakamura)',
    enTerm: 'HVSR Microtremor Method',
    category: 'Bahaya',
    definition: 'Perbandingan spektrum komponen horizontal terhadap vertikal getaran ambien untuk menentukan frekuensi resonansi alami tanah (f₀).',
  },
  {
    term: 'QuakeML & FDSN',
    enTerm: 'Seismic Metadata & Exchange',
    category: 'Analisis',
    definition: 'QuakeML adalah standar XML katalog gempa, sedangkan FDSN adalah konsorsium federasi jaringan seismik global penyedia data terbuka.',
  },
  {
    term: 'PSHA (Bahaya Probabilistik)',
    enTerm: 'Probabilistic Seismic Hazard Analysis',
    category: 'Bahaya',
    definition: 'Pendekatan statistik untuk menghitung peluang terlampauinya tingkat percepatan tanah (PGA/Sa) di suatu lokasi dalam kurun waktu tertentu.',
  },
  {
    term: 'Skala EMS-98',
    enTerm: 'European Macroseismic Scale',
    category: 'Bahaya',
    definition: 'Penyempurnaan skala intensitas 12 tingkat yang secara tegas membedakan kelas kerentanan bangunan dan tingkat kerusakan struktural.',
  },
  {
    term: 'Deteksi STA/LTA',
    enTerm: 'Short-Term / Long-Term Average',
    category: 'Analisis',
    definition: 'Algoritma pemicu otomatis observatorium yang membandingkan rata-rata energi sinyal jendela pendek terhadap jendela latar panjang.',
  },
];

export const PHASE_TABLE: PhaseRow[] = [
  { code: 'Pg / Sg', category: 'Kerak Lokal', path: 'Langsung melalui kerak bumi bagian atas', distanceRange: '0° – 12°', notes: 'Umum digunakan pada jaringan gempa lokal dan regional.' },
  { code: 'Pn / Sn', category: 'Kerak–Mantel', path: 'Terbias menyusuri batas Moho di mantel teratas', distanceRange: '1,5° – 16°', notes: 'Mendahului Pg/Sg setelah jarak crossover (~120–180 km).' },
  { code: 'P / S', category: 'Mantel Utama', path: 'Gelombang badan langsung menembus mantel', distanceRange: '10° – 103°', notes: 'P adalah kompresional, S adalah geser (transversal).' },
  { code: 'pP / sP', category: 'Fase Kedalaman', path: 'Memantul sekali di permukaan tepat di atas hiposenter', distanceRange: '10° – 103°', notes: 'Selisih pP − P sangat akurat untuk mengunci kedalaman fokus.' },
  { code: 'PP / SS', category: 'Pantulan Permukaan', path: 'Memantul satu kali di permukaan tengah lintasan', distanceRange: '30° – 180°', notes: 'Datang setelah gelombang P/S langsung.' },
  { code: 'PcP / ScS', category: 'Batas Inti–Mantel', path: 'Memantul dari batas mantel dan inti luar cair (CMB)', distanceRange: '0° – 95°', notes: 'Membantu memetakan topografi batas inti–mantel.' },
  { code: 'SKS', category: 'Konversi Inti', path: 'S di mantel → P di inti luar cair → S di mantel', distanceRange: '82° – 145°', notes: 'Bukti klasik sifat cair inti luar bumi.' },
  { code: 'PKP', category: 'Inti Luar', path: 'Menembus inti luar cair sebagai gelombang kompresional', distanceRange: '142° – 180°', notes: 'Menghasilkan amplitudo fokus kaustik di sekitar 145°.' },
  { code: 'PKIKP', category: 'Inti Dalam', path: 'Menembus inti luar cair sekaligus inti dalam padat', distanceRange: '110° – 180°', notes: 'Tiba paling awal pada jarak teleseismik sangat jauh.' },
  { code: 'LQ / LR', category: 'Gelombang Permukaan', path: 'Love (LQ) dan Rayleigh (LR) menyusuri kerak atas', distanceRange: 'Semua jarak', notes: 'Menjalar paling lambat dengan energi kerusakan terbesar.' },
];

export const PRACTICAL_FORMULAS: FormulaItem[] = [
  {
    name: 'Estimasi Jarak Episenter (Wadati)',
    formula: 'Δ ≈ (tS − tP) · (Vp · Vs) / (Vp − Vs)',
    variables: 'tS − tP dalam detik; Vp ≈ 6,4 km/dtk; Vs ≈ 3,68 km/dtk',
    usage: 'Menentukan jari-jari lingkaran triangulasi di setiap stasiun (aturan praktis regional ≈ 8,4 × selisih tS−tP dalam km).',
  },
  {
    name: 'Estimasi Kedalaman dari Fase Kedalaman',
    formula: 'h ≈ (tpP − tP) · Vp / (2 · cos i)',
    variables: 'h = kedalaman (km), tpP − tP = selisih waktu tiba (dtk), i = sudut keluar',
    usage: 'Menghindari kesalahan kedalaman gempa pada daerah dengan sedikit stasiun jarak dekat.',
  },
  {
    name: 'Momen Seismik & Magnitudo Momen (Mw)',
    formula: 'Mw = (2/3) · log₁₀(M₀) − 6,07  (M₀ dalam N·m)',
    variables: 'M₀ = μ · A · D (kekakuan × luas sesar × pergeseran rata-rata)',
    usage: 'Standar utama IASPEI/NMSOP-2 karena tidak mengalami kejenuhan pada gempa raksasa.',
  },
  {
    name: 'Batas Frekuensi Nyquist',
    formula: 'fN = fs / 2',
    variables: 'fs = laju pencuplikan (sampling rate) dalam Hz atau sampel/detik',
    usage: 'Menentukan batas tertinggi frekuensi yang dapat direkam tanpa distorsi aliasing.',
  },
  {
    name: 'Penguatan Ideal Array Seismik',
    formula: 'G (dB) = 10 · log₁₀(N)',
    variables: 'N = jumlah sensor dalam array (misal N=9 → +9,54 dB)',
    usage: 'Mengukur peningkatan rasio sinyal terhadap derau (SNR) dari beamforming koheren.',
  },
  {
    name: 'Energi Seismik Gutenberg–Richter',
    formula: 'log₁₀(E) ≈ 1,5 · Mw + 4,8  (E dalam Joule)',
    variables: 'Setiap kenaikan 1,0 satuan Mw menaikkan energi sekitar 31,6 kali lipat.',
    usage: 'Membandingkan skala pelepasan energi antar-gempa bumi.',
  },
  {
    name: 'Frekuensi Resonansi Tanah (H/V)',
    formula: 'f₀ = Vs / (4 · H)',
    variables: 'Vs = kecepatan gelombang geser sedimen (m/dtk), H = ketebalan lapisan (m)',
    usage: 'Menentukan apakah frekuensi alami tanah berpotensi beresonansi dengan tinggi bangunan.',
  },
  {
    name: 'Rentang Dinamis Digitizer (ADC)',
    formula: 'DR (dB) ≈ 6,02 · B  (B = jumlah bit efektif)',
    variables: 'Digitizer observatorium 24-bit ideal ≈ 144 dB (~135–140 dB efektif)',
    usage: 'Menjamin satu instrumen sanggup merekam derau sangat lemah sekaligus gempa besar tanpa clipping.',
  },
];

export const MMI_SCALE: MmiLevel[] = [
  { roman: 'I', num: 1, label: 'Tidak Dirasakan', color: '#475569', pgaRange: '< 0,5 gal', description: 'Tidak dirasakan kecuali dalam kondisi sangat tenang dan tercatat hanya oleh seismograf.' },
  { roman: 'II', num: 2, label: 'Lemah', color: '#60a5fa', pgaRange: '0,5 – 2,0 gal', description: 'Dirasakan oleh beberapa orang yang beristirahat di lantai atas gedung.' },
  { roman: 'III', num: 3, label: 'Ringan', color: '#38bdf8', pgaRange: '2,0 – 5,0 gal', description: 'Terasa di dalam rumah seperti truk besar melintas; benda gantung bergoyang pelan.' },
  { roman: 'IV', num: 4, label: 'Sedang Ringan', color: '#22d3ee', pgaRange: '5,0 – 15 gal', description: 'Dirasakan banyak orang di dalam ruangan; jendela, pintu, dan piring bergetar.' },
  { roman: 'V', num: 5, label: 'Sedang', color: '#34d399', pgaRange: '15 – 40 gal', description: 'Dirasakan hampir semua orang; barang ringan bergeser atau terjatuh.' },
  { roman: 'VI', num: 6, label: 'Kuat', color: '#a3e635', pgaRange: '40 – 90 gal', description: 'Seluruh penduduk merasakan; perabot berat bergeser; plesteran dinding retak ringan.' },
  { roman: 'VII', num: 7, label: 'Sangat Kuat', color: '#facc15', pgaRange: '90 – 180 gal', description: 'Kerusakan ringan pada bangunan baik, kerusakan sedang pada bangunan tanpa tulangan.' },
  { roman: 'VIII', num: 8, label: 'Parah', color: '#fb923c', pgaRange: '180 – 340 gal', description: 'Dinding retak berat, cerobong dan tiang rapuh roboh, pengendara mobil kesulitan mengemudi.' },
  { roman: 'IX', num: 9, label: 'Sangat Parah', color: '#f97316', pgaRange: '340 – 650 gal', description: 'Kerusakan berat pada rangka bangunan; pipa bawah tanah putus dan tanah merekah.' },
  { roman: 'X', num: 10, label: 'Merusak', color: '#ef4444', pgaRange: '650 – 1000 gal', description: 'Sebagian besar bangunan batu hancur; jembatan dan rel kereta bengkok berat.' },
  { roman: 'XI', num: 11, label: 'Ekstrem', color: '#dc2626', pgaRange: '1000 – 1400 gal', description: 'Hampir tidak ada struktur bata berdiri; tanah longsor dan patahan permukaan lebar.' },
  { roman: 'XII', num: 12, label: 'Katastrofik', color: '#991b1b', pgaRange: '> 1400 gal', description: 'Kerusakan menyeluruh; kontur permukaan berubah dan benda terlempar ke udara.' },
];
