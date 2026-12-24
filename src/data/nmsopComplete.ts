import type { LabGroupId } from '../types';

export interface NmsopChapterEntry {
  num: number;
  title: string;
  enTitle: string;
  linkedLabChapter: LabGroupId;
  summary: string;
  topics: string[];
  standards: string;
}

export interface InformationSheetEntry {
  code: string;
  title: string;
  relatedChapter: number;
  linkedLabChapter: LabGroupId;
  purpose: string;
  checklist: string[];
  keyValues: Array<{ label: string; value: string }>;
}

/**
 * Pemetaan lengkap 17 Bab Utama New Manual of Seismological Observatory Practice (NMSOP-2, IASPEI / GFZ)
 */
export const NMSOP2_ALL_CHAPTERS: NmsopChapterEntry[] = [
  {
    num: 1,
    title: 'Pendahuluan Seismologi & Tektonik',
    enTitle: 'Seismology – Introduction',
    linkedLabChapter: 1,
    summary:
      'Menjelaskan sejarah, ruang lingkup observatorium seismologi, keterkaitan tektonik lempeng dengan sebaran gempa global, serta peran data seismik dalam mitigasi bencana.',
    topics: [
      'Struktur dasar Bumi (kerak, mantel, inti)',
      'Batas lempeng konvergen, divergen, dan transform',
      'Klasifikasi gempa tektonik, vulkanik, dan runtuhan',
      'Peran observatorium regional dan jaringan global (GSN/FDSN)',
    ],
    standards: 'Konvensi koordinat WGS84 & waktu universal UTC',
  },
  {
    num: 2,
    title: 'Penjalaran Gelombang Seismik & Model Bumi',
    enTitle: 'Seismic Wave Propagation and Earth Models',
    linkedLabChapter: 2,
    summary:
      'Membahas teori elastisitas, penjalaran gelombang badan (P, S) dan permukaan (Love, Rayleigh), dispersi, atenuasi (faktor Q), serta model kecepatan bumi standar global.',
    topics: [
      'Hukum Snellius, refleksi, refraksi, dan konversi fase P–S',
      'Diskontinuitas Moho, 410 km, 660 km, dan batas inti–mantel (CMB)',
      'Model bumi referensi PREM, IASP91, dan AK135',
      'Zona bayangan gelombang P (103°–142°) dan S (103°–180°)',
    ],
    standards: 'Tabel waktu tempuh IASPEI (AK135 / IASP91)',
  },
  {
    num: 3,
    title: 'Sumber Seismik & Parameter Sumber',
    enTitle: 'Seismic Sources and Source Parameters',
    linkedLabChapter: 6,
    summary:
      'Menguraikan geometri bidang sesar, model patahan double-couple, tensor momen, parameter spektral (frekuensi sudut & penurunan tegangan), dan seluruh skala magnitudo gempa.',
    topics: [
      'Parameter Strike, Dip, Rake & diagram Beachball',
      'Momen seismik (M₀), penurunan tegangan (Δσ), dan frekuensi sudut (fc)',
      'Skala magnitudo standar: ML, mb, mB, Ms, Mw, dan energi Me',
      'Efek saturasi magnitudo pada gempa besar & raksasa',
    ],
    standards: 'Prosedur rekomendasi IASPEI Magnitude Working Group (2013)',
  },
  {
    num: 4,
    title: 'Derau Seismik (Seismic Noise)',
    enTitle: 'Seismic Noise',
    linkedLabChapter: 3,
    summary:
      'Menganalisis sumber dan karakteristik spektral derau alami serta buatan manusia untuk mengevaluasi kualitas rekaman stasiun seismik sepanjang waktu.',
    topics: [
      'Derau budaya (> 1–2 Hz): lalu lintas, industri, permesinan',
      'Mikroseismik laut primer (~14 dtk) dan sekunder (~6 dtk)',
      'Derau atmosfer, angin, dan perubahan suhu periode panjang (> 20 dtk)',
      'Estimasi Power Spectral Density (PSD) & PDF (PQLX/McNamara)',
    ],
    standards: 'Model Derau Referensi Peterson (NLNM / NHNM, 1993)',
  },
  {
    num: 5,
    title: 'Sensor Seismik & Kalibrasinya',
    enTitle: 'Seismic Sensors and their Calibration',
    linkedLabChapter: 4,
    summary:
      'Membedah mekanika bandul inersia, prinsip force-balance feedback pada seismometer pita lebar, sensor periode pendek, akselerometer strong-motion, serta prosedur kalibrasi absolut.',
    topics: [
      'Fungsi transfer instrumen dalam representasi Poles & Zeros',
      'Rasio redaman kritis (ζ = 0,707) & kebisingan mandiri (self-noise)',
      'Orientasi 3 komponen (Z, N–S, E–W) & uji polaritas arah',
      'Kalibrasi listrik dengan pulsa step, sinus, dan sinyal acak (PRBS)',
    ],
    standards: 'Konvensi orientasi SEED (Z+ ke atas, N+ utara, E+ timur)',
  },
  {
    num: 6,
    title: 'Akuisisi Data & Perekaman Digital',
    enTitle: 'Seismic Data Acquisition and Recording',
    linkedLabChapter: 4,
    summary:
      'Menjelaskan konversi sinyal analog menjadi digital (ADC 24-bit Sigma-Delta), filter anti-aliasing FIR, rentang dinamis, dan sinkronisasi waktu presisi berbasis satelit.',
    topics: [
      'Laju pencuplikan (sampling rate) & Kriteria Nyquist',
      'Rentang dinamis (Dynamic Range ≈ 6,02 × bit dB)',
      'Sinkronisasi waktu GNSS/GPS (akurasi < 1 ms)',
      'Sistem penyimpanan lokal, buffer telemetri, dan proteksi daya',
    ],
    standards: 'Format paket digitalisasi MiniSEED & sinkronisasi UTC/GPS',
  },
  {
    num: 7,
    title: 'Pemilihan Lokasi, Persiapan & Instalasi Stasiun',
    enTitle: 'Site Selection, Preparation and Installation',
    linkedLabChapter: 3,
    summary:
      'Memberikan panduan lapangan menyeluruh mulai dari survei geologi, pengujian derau sementara, pembangunan pier beton di atas batuan dasar, hingga isolasi termal vault dan lubang bor.',
    topics: [
      'Kriteria jarak aman dari laut, sungai, rel, dan jalan raya',
      'Konstruksi seismic vault anti-lembap dan anti-konveksi udara',
      'Instalasi seismometer lubang bor (borehole) pada sedimen tebal',
      'Pencegahan petir, pentanahan (grounding), dan perawatan berkala',
    ],
    standards: 'Protokol survei kelayakan lokasi minimum 48 jam–1 minggu',
  },
  {
    num: 8,
    title: 'Jaringan Seismik (Seismic Networks)',
    enTitle: 'Seismic Networks',
    linkedLabChapter: 5,
    summary:
      'Merancang geometri jaringan stasiun lokal, regional, hingga global agar mampu menangkap gempa secara merata dengan ketidakpastian lokasi dan celah azimut sekecil mungkin.',
    topics: [
      'Optimasi kepadatan stasiun terhadap ambang magnitudo deteksi (Mc)',
      'Pengaruh celah azimut (Azimuthal Gap) pada error ellipse',
      'Pemantauan kesehatan data real-time (availability, latency, gap)',
      'Kolaborasi jaringan antar-negara untuk gempa perbatasan/laut',
    ],
    standards: 'Penamaan jaringan FDSN (2 huruf) & kode stasiun unik',
  },
  {
    num: 9,
    title: 'Array Seismik (Seismic Arrays)',
    enTitle: 'Seismic Arrays',
    linkedLabChapter: 5,
    summary:
      'Mengolah susunan sensor jarak rapat sebagai antena gelombang terpadu untuk meningkatkan rasio sinyal terhadap derau (SNR) dan mengukur arah datang serta kecepatan semu.',
    topics: [
      'Apertur array, jarak antar-elemen, dan Array Response Function (ARF)',
      'Delay-and-sum Beamforming linear & non-linear (N-th root)',
      'Analisis frekuensi–bilangan gelombang (F–K Analysis)',
      'Visualisasi Vespagram untuk memisahkan fase inti dan mantel lemah',
    ],
    standards: 'Standar array IMS/CTBTO & peningkatan SNR ideal 10·log₁₀(N)',
  },
  {
    num: 10,
    title: 'Format Data, Pertukaran & Pengarsipan',
    enTitle: 'Seismic Data Formats, Exchange and Archiving',
    linkedLabChapter: 5,
    summary:
      'Menetapkan format standar internasional agar rekaman gelombang, metadata instrumen, dan katalog parameter gempa dapat dipertukarkan secara mulus antar-observatorium dunia.',
    topics: [
      'MiniSEED untuk data deret waktu gelombang terkompresi (Steim-1/2)',
      'StationXML untuk deskripsi koordinat dan respons lengkap sensor',
      'QuakeML untuk pertukaran katalog gempa, picking, dan solusi fokus',
      'Protokol streaming SeedLink & layanan arsip FDSN Web Services',
    ],
    standards: 'Spesifikasi FDSN StationXML, QuakeML, dan MiniSEED v2/v3',
  },
  {
    num: 11,
    title: 'Analisis Data & Interpretasi Seismogram',
    enTitle: 'Data Analysis and Seismogram Interpretation',
    linkedLabChapter: 6,
    summary:
      'Menjadi panduan harian analis observatorium dalam membaca onset fase P/S, memberi bobot ketajaman (i/e), menyusun diagram Wadati, dan menentukan lokasi serta kedalaman gempa.',
    topics: [
      'Identifikasi fase lokal (Pg/Pn/Sg/Sn) & teleseismik (P/S/pP/PKP)',
      'Pembobotan waktu tiba: impulsif (i), emergen (e), ketidakpastian (dt)',
      'Metode Wadati untuk mengestimasi waktu asal dan rasio Vp/Vs',
      'Inversi lokasi hiposenter iteratif & analisis elips kesalahan',
    ],
    standards: 'Standar kode fase IASPEI & pembobotan residu RMS',
  },
  {
    num: 12,
    title: 'Intensitas & Makroseismologi',
    enTitle: 'Intensity and Macroseismology',
    linkedLabChapter: 8,
    summary:
      'Menilai dampak nyata guncangan gempa terhadap manusia, benda, bangunan, dan lingkungan alam untuk menyusun peta isoseismal dan katalog gempa bersejarah.',
    topics: [
      'Skala intensitas MMI (I–XII) dan EMS-98 (kelas kerentanan A–F)',
      'Kuesioner laporan terasa masyarakat (DYFI / Did You Feel It)',
      'Hubungan empiris antara intensitas makroseismik dan PGA/PGV',
      'Integrasi data makroseismik ke dalam ShakeMap pasca-gempa',
    ],
    standards: 'European Macroseismic Scale (EMS-98) & Modified Mercalli',
  },
  {
    num: 13,
    title: 'Seismologi Gunung Berapi',
    enTitle: 'Volcano Seismology',
    linkedLabChapter: 8,
    summary:
      'Menginterpretasi getaran khas di sekitar tubuh gunung api aktif guna mendeteksi tekanan batuan, pergerakan fluida magma/gas, serta potensi letusan secara dini.',
    topics: [
      'Klasifikasi event: VT (perekahan), LP (fluida), Hybrid, Guguran',
      'Tremor vulkanik harmonik & spasmodik beserta analisis spektrogram',
      'RSAM (Real-time Seismic Amplitude Measurement) untuk eskalasi erupsi',
      'Pemosisian sumber tremor dan integrasi dengan data deformasi/gas',
    ],
    standards: 'Klasifikasi sinyal gunung api & tingkat aktivitas vulkanik',
  },
  {
    num: 14,
    title: 'Pemrosesan Sinyal dalam Seismologi',
    enTitle: 'Signal Processing in Seismology',
    linkedLabChapter: 7,
    summary:
      'Menyediakan teknik matematis untuk membersihkan derau, menghapus respons alat (dekonvolusi), menganalisis polarisasi partikel 3D, dan mengekstraksi spektrum energi gempa.',
    topics: [
      'Filter digital Lowpass, Highpass, Bandpass, dan Zero-phase Butterworth',
      'Koreksi baseline, penghapusan mean/trend, dan tapering sinyal',
      'Dekonvolusi respons instrumen ke perpindahan/kecepatan/percepatan',
      'Analisis polarisasi 3 komponen (rectilinearity & sudut insidensi)',
    ],
    standards: 'Prosedur water-level deconvolution & filter kausal/akausal',
  },
  {
    num: 15,
    title: 'Pencitraan Kerak & Mantel Atas',
    enTitle: 'Crustal and Upper Mantle Imaging',
    linkedLabChapter: 7,
    summary:
      'Memanfaatkan rekaman gempa jauh maupun derau ambien untuk memetakan ketebalan kerak, kedalaman batas Moho, zona subduksi, hingga kantong magma di bawah permukaan.',
    topics: [
      'Tomografi waktu tempuh gelombang P & S (anomali kecepatan tinggi/rendah)',
      'Receiver Functions (konversi fase P-ke-S untuk ketebalan kerak & Vp/Vs)',
      'Ambient Noise Tomography menggunakan korelasi silang antar-stasiun',
      'Anisotropi mantel melalui pemisahan gelombang geser (SKS splitting)',
    ],
    standards: 'Koreksi ellipticity & referensi model 1D latar (AK135)',
  },
  {
    num: 16,
    title: 'Bahaya Seismik, Risiko & Seismologi Teknik',
    enTitle: 'Seismic Hazard, Risk & Engineering Seismology',
    linkedLabChapter: 8,
    summary:
      'Menghubungkan katalog gempa dan data gerakan tanah kuat dengan penilaian bahaya (PSHA/DSHA), spektrum respons bangunan, serta amplifikasi lokal tanah lunak.',
    topics: [
      'Analisis Bahaya Seismik Probabilistik (PSHA) & Deterministik (DSHA)',
      'Persamaan Prediksi Gerakan Tanah (GMPE / Atenuasi PGA & Sa)',
      'Metode rasio spektrum H/V (Nakamura) untuk frekuensi dominan tanah',
      'Mikrozonasi bahaya likuefaksi dan resonansi cekungan sedimen',
    ],
    standards: 'Kurva bahaya 10% dan 2% peluang terlampaui dalam 50 tahun',
  },
  {
    num: 17,
    title: 'Operasional Observatorium, EEWS & Peringatan Tsunami',
    enTitle: 'Observatory Practice, EEWS & Tsunami Warning',
    linkedLabChapter: 8,
    summary:
      'Merangkum tata kelola pusat pemantauan 24/7, sistem peringatan dini gempa bumi berbasis gelombang P, serta kriteria cepat peringatan dini tsunami tektonik.',
    topics: [
      'Deteksi otomatis STA/LTA & asosiasi fase multi-stasiun real-time',
      'Prinsip EEWS: memanfaatkan jeda waktu tiba gelombang P terhadap S',
      'Kriteria tsunami: lokasi laut, kedalaman < 70 km, magnitudo ≥ 7,0 Mw',
      'Diseminasi peringatan cepat, verifikasi buoy/tide gauge, & edukasi publik',
    ],
    standards: 'Protokol latensi operasional < 3–5 menit untuk buletin tsunami',
  },
];

export const NMSOP2_INFO_SHEETS: InformationSheetEntry[] = [
  {
    code: 'IS 2.1',
    title: 'Standar Penamaan Fase Gelombang IASPEI',
    relatedChapter: 2,
    linkedLabChapter: 2,
    purpose: 'Menyeragamkan kode fase di seluruh katalog gempa dunia agar waktu tiba dapat dibandingkan lintas observatorium.',
    checklist: [
      'Gunakan huruf kecil untuk fase pantul dekat sumber (pP, sP, pwP) dan fase kerak lokal (Pg, Sg, Pn, Sn).',
      'Gunakan huruf kapital untuk fase mantel dan inti utama (P, S, PP, PcP, ScS, PKP, PKIKP, SKS).',
      'Bedakan gelombang permukaan Love (LQ) dan Rayleigh (LR) dengan kecepatan grup lebih lambat dari gelombang S.',
    ],
    keyValues: [
      { label: 'Batas Kerak–Mantel (Moho)', value: '~30–40 km (kontinen)' },
      { label: 'Batas Inti–Mantel (CMB)', value: '2.891 km' },
      { label: 'Batas Inti Dalam (ICB)', value: '5.150 km' },
    ],
  },
  {
    code: 'IS 3.1',
    title: 'Prosedur Perhitungan Magnitudo Standar IASPEI',
    relatedChapter: 3,
    linkedLabChapter: 6,
    purpose: 'Menghindari perbedaan sistematis antar-jaringan ketika melaporkan ML, mb, Ms, dan Mw.',
    checklist: [
      'Koreksi respons instrumen selalu dilakukan sebelum mengukur amplitudo maksimum ML (simulasi Wood–Anderson).',
      'Gunakan mb hanya untuk jarak 21°–100° pada rekaman gelombang P periode pendek (~1 detik).',
      'Gunakan Mw (Momen Seismik) sebagai acuan utama bila kekuatan gempa melampaui 6,8 untuk mencegah efek saturasi.',
    ],
    keyValues: [
      { label: 'ML (Lokal)', value: 'Δ < 1.000 km · Saturasi ~6,8' },
      { label: 'mb (Badan)', value: '21°–100° · Saturasi ~6,5' },
      { label: 'Mw (Momen)', value: 'Semua jarak · Tidak jenuh' },
    ],
  },
  {
    code: 'IS 4.1',
    title: 'Survei Derau Seismik & Analisis PDF/PSD',
    relatedChapter: 4,
    linkedLabChapter: 3,
    purpose: 'Memastikan kualitas tapak stasiun baru sebelum dilakukan pembangunan ruang vault permanen.',
    checklist: [
      'Rekam minimal 24–72 jam mencakup kondisi siang (aktivitas manusia puncak) dan malam hari.',
      'Bandingkan kurva persentil PSD ke-50 dan ke-10 terhadap model referensi Peterson NLNM dan NHNM.',
      'Identifikasi sumber gangguan periodik (mesin, pompa air, angin kencang, atau ombak pantai).',
    ],
    keyValues: [
      { label: 'Mikroseismik Sekunder', value: 'Periode 4–8 dtk' },
      { label: 'Derau Budaya', value: 'Frekuensi > 1–2 Hz' },
      { label: 'Derau Termal/Barometrik', value: 'Periode > 20 dtk' },
    ],
  },
  {
    code: 'IS 5.1',
    title: 'Kalibrasi Lapangan & Verifikasi Polaritas Sensor',
    relatedChapter: 5,
    linkedLabChapter: 4,
    purpose: 'Memvalidasi keakuratan arah komponen Z/N/E dan sensitivitas absolut (V/(m/s)) sensor terpasang.',
    checklist: [
      'Lakukan uji ketuk/angkat lembut atau rekaman teleseismik besar untuk memastikan komponen Z ke atas bernilai positif.',
      'Periksa keselarasan sudut utara magnetik vs utara geografis (deklinasi magnetik) menggunakan girokompas/GPS.',
      'Jalankan kalibrasi pulsa step atau sinus dan perbarui berkas StationXML bila ditemukan pergeseran gain > 2%.',
    ],
    keyValues: [
      { label: 'Redaman Kritis (ζ)', value: '0,707' },
      { label: 'Toleransi Gain', value: '≤ ±2%' },
      { label: 'Toleransi Azimut', value: '≤ ±2°' },
    ],
  },
  {
    code: 'IS 7.1',
    title: 'Desain Ruang Vault & Pier Batuan Dasar',
    relatedChapter: 7,
    linkedLabChapter: 3,
    purpose: 'Menekan gangguan suhu, tekanan udara, kelembapan, dan getaran angin pada sensor pita lebar.',
    checklist: [
      'Pasang pier beton bertulang langsung di atas batuan segar (granit/andesit) terpisah dari lantai dinding luar.',
      'Berikan penutup isolasi termal berlapis (styrofoam/wol mineral) di sekeliling kubah seismometer.',
      'Atur sistem drainase air dan saluran ventilasi tertutup rapat untuk menjaga stabilitas tekanan barometrik.',
    ],
    keyValues: [
      { label: 'Stabilitas Suhu Vault', value: '< 0,5 °C / hari' },
      { label: 'Kedalaman Borehole Umum', value: '30–120 m' },
      { label: 'Jarak Jalan Raya Utama', value: '> 2–5 km (ideal)' },
    ],
  },
  {
    code: 'IS 11.1',
    title: 'Panduan Picking Onset & Bobot Ketidakpastian',
    relatedChapter: 11,
    linkedLabChapter: 6,
    purpose: 'Menghasilkan hasil penentuan waktu tiba P dan S yang konsisten serta dapat dipertanggungjawabkan secara statistik.',
    checklist: [
      'Gunakan tampilan tanpa filter atau filter bandpass lebar untuk mencegah pergeseran waktu fase akibat filter kausal.',
      'Tandai "i" (impulsif) jika ketidakpastian pembacaan < 0,1 dtk dan "e" (emergen) jika onset landai atau berderau.',
      'Catat polaritas awal gelombang P (+ kompresi / − dilatasi) hanya jika onset jelas guna analisis Beachball.',
    ],
    keyValues: [
      { label: 'Bobot 0 (i)', value: 'Ketidakpastian ±0,05 dtk' },
      { label: 'Bobot 2 (e)', value: 'Ketidakpastian ±0,25 dtk' },
      { label: 'Rasio Vp/Vs Kerak Tipikal', value: '1,73 – 1,75' },
    ],
  },
  {
    code: 'IS 12.1',
    title: 'Investigasi Makroseismik & Skala EMS-98',
    relatedChapter: 12,
    linkedLabChapter: 8,
    purpose: 'Mengklasifikasikan tingkat kerusakan bangunan secara objektif pasca-gempa merusak.',
    checklist: [
      'Kelompokkan bangunan berdasarkan kelas kerentanan (A: bata tanpa rangka hingga F: struktur tahan gempa modern).',
      'Catat tingkat kerusakan struktural (Grade 1: retak rambut hingga Grade 5: runtuh total).',
      'Pisahkan efek tanah lokal (likuefaksi/longsor) dari tingkat kerusakan murni akibat guncangan bangunan.',
    ],
    keyValues: [
      { label: 'Skala EMS-98 / MMI', value: 'I – XII' },
      { label: 'Batas Kerusakan Awal', value: 'MMI VI (retak plester)' },
      { label: 'Amplifikasi Sedimen Lunak', value: '+1 hingga +2 MMI' },
    ],
  },
  {
    code: 'IS 14.1',
    title: 'Aturan Emas Pemrosesan Sinyal & Filter Digital',
    relatedChapter: 14,
    linkedLabChapter: 7,
    purpose: 'Mencegah artefak numerik (ringing & phase shift) saat membersihkan sinyal seismik.',
    checklist: [
      'Selalu lakukan remove mean, detrend linear, dan taper 5% sebelum menerapkan transformasi FFT atau filter bandpass.',
      'Gunakan filter zero-phase (maju-mundur) untuk analisis bentuk gelombang dan polaritas, bukan filter satu arah.',
      'Hindari memotong pita terlalu sempit di dekat frekuensi sudut gempa karena dapat merusak pembacaan magnitudo.',
    ],
    keyValues: [
      { label: 'Taper Hanning/Cosine', value: '2% – 5% ujung' },
      { label: 'Pita Bandpass Regional', value: '0,5 – 4,0 Hz' },
      { label: 'Pita Teleseismik P', value: '0,2 – 1,5 Hz' },
    ],
  },
];
