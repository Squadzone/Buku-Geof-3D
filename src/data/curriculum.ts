import type { ChapterId, LabGroupId } from '../types';

export interface ChapterData {
  id: ChapterId;
  labGroup: LabGroupId;
  shortTitle: string;
  fullTitle: string;
  level: 'Dasar' | 'Menengah' | 'Menengah–Lanjut' | 'Lanjutan' | 'Ahli' | 'Ahli & Terapan';
  nmsopRef: string;
  subtitle: string;
  intro: string;
  physicsPrinciples: Array<{
    title: string;
    body: string;
  }>;
  indonesiaContext: {
    title: string;
    body: string;
  };
  keyTakeaways: string[];
  practiceSteps: Array<{
    title: string;
    instruction: string;
    observation: string;
  }>;
  diagramType:
    | 'faults'
    | 'earth-rays'
    | 'beachball'
    | 'noise-sources'
    | 'seismometer'
    | 'digitizer'
    | 'vault-site'
    | 'network-gap'
    | 'array-beam'
    | 'data-format'
    | 'triangulation'
    | 'intensity-mmi'
    | 'volcano'
    | 'signal-filter'
    | 'tomography'
    | 'hazard-hv'
    | 'eews-tsunami';
}

/**
 * Kurikulum lengkap 17 Bab resmi New Manual of Seismological Observatory Practice (NMSOP-2, IASPEI / GFZ).
 * Setiap bab memiliki halaman materi mandiri, visualisasi 3D default yang relevan, serta panduan praktik.
 */
export const CHAPTERS: ChapterData[] = [
  {
    id: 1,
    labGroup: 1,
    shortTitle: 'Bab 1: Tektonik',
    fullTitle: 'Pendahuluan Seismologi & Tektonik Lempeng',
    level: 'Dasar',
    nmsopRef: 'NMSOP-2 Ch. 1',
    subtitle: 'Sejarah observatorium, dinamika lempeng tektonik, dan pelepasan energi gempa bumi.',
    intro:
      'Kerak bumi tersusun atas lempeng-lempeng tektonik yang bergerak beberapa sentimeter setiap tahun. Pada zona batas lempeng—konvergen (subduksi), divergen (pemekaran), dan transform (geser)—gaya gesek mengunci batuan sehingga energi elastis terakumulasi selama puluhan hingga ratusan tahun sebelum dilepaskan sebagai gempa bumi.',
    physicsPrinciples: [
      {
        title: 'Teori Pelentingan Elastis (Elastic Rebound)',
        body: 'Seperti mistar yang dibengkokkan, batuan di sekitar bidang sesar melengkung elastis ketika tegangan (stress) meningkat. Saat tegangan melampaui kuat geser batuan, patahan tergelincir tiba-tiba dan memancarkan energi regangan sebagai gelombang seismik.',
      },
      {
        title: 'Hiposenter, Episenter & Bidang Sesar',
        body: 'Hiposenter (Fokus) adalah titik awal mulainya patahan di kedalaman kerak bumi. Episenter adalah proyeksi tegak lurus hiposenter di permukaan. Blok batuan di atas bidang sesar miring disebut Hanging Wall, sedangkan blok di bawahnya disebut Footwall.',
      },
      {
        title: 'Tiga Tipe Batas Lempeng Global',
        body: 'Zona konvergen (subduksi) membentuk palung dan gempa megathrust; batas divergen memekarkan kerak samudra dengan gempa dangkal; batas transform menggeser lempeng secara mendatar (sesar strike-slip).',
      },
    ],
    indonesiaContext: {
      title: 'Subduksi Sunda & Sesar Besar Sumatra',
      body: 'Lempeng Indo-Australia menunjam miring ke bawah Lempeng Eurasia di Palung Sunda sehingga melahirkan dua sistem raksasa: zona Megathrust di lepas pantai barat serta Sesar Besar Sumatra (sesar geser menganan/dekstral ±1.900 km) di daratan.',
    },
    keyTakeaways: [
      'Jarak vertikal dari episenter ke hiposenter selalu sama dengan kedalaman fokus (h).',
      'Observatorium modern memakai acuan koordinat WGS84 dan waktu universal UTC.',
      'Gelombang P selalu memancar lebih cepat dibandingkan gelombang S dari hiposenter.',
    ],
    practiceSteps: [
      {
        title: 'Amati Pelentingan Elastis Sebelum Patah',
        instruction: 'Geser Akumulasi Tegangan dari 0% menuju 95% lalu amati lengkungan garis grid permukaan blok 3D.',
        observation: 'Grid permukaan melengkung di sekitar bidang sesar sebelum terjadi pelepasan patahan.',
      },
      {
        title: 'Bandingkan Tipe Batas Lempeng',
        instruction: 'Pilih mode 3D "2. Batas Lempeng" di bagian atas viewport dan putar sudut pandang.',
        observation: 'Subduksi menampilkan penunjaman lempeng ke mantel, sedangkan divergen menaikkan magma baru di punggung samudra.',
      },
      {
        title: 'Tebak Episenter & Hiposenter',
        instruction: 'Pada mode "1. Blok Sesar", aktifkan Mode Tebak Episenter lalu klik permukaan atas blok; lanjutkan dengan Tebak Hiposenter pada sisi depan.',
        observation: 'Bandingkan selisih jarak dan kedalaman hasil perkiraan Anda terhadap titik fokus aktual.',
      },
    ],
    diagramType: 'faults',
  },
  {
    id: 2,
    labGroup: 2,
    shortTitle: 'Bab 2: Gelombang',
    fullTitle: 'Penjalaran Gelombang Seismik & Model Bumi',
    level: 'Dasar',
    nmsopRef: 'NMSOP-2 Ch. 2',
    subtitle: 'Gelombang badan, gelombang permukaan, pembiasan Snellius, dan lapisan interior bumi.',
    intro:
      'Setiap gempa besar bertindak seperti lampu sorot bagi bagian dalam bumi. Karena kecepatan gelombang seismik meningkat bersama kerapatan dan kekakuan batuan, lintasan sinar gelombang (ray paths) melengkung di mantel dan terbias atau terpantul pada batas antar-lapisan utama bumi.',
    physicsPrinciples: [
      {
        title: 'Gelombang Badan (P, S) vs Permukaan (Love, Rayleigh)',
        body: 'Gelombang P (kompresional) melewati zat padat maupun cair, sedangkan gelombang S (geser) hanya melewati zat padat. Gelombang permukaan Love dan Rayleigh merambat dekat permukaan dengan amplitudo kerusakan terbesar.',
      },
      {
        title: 'Diskontinuitas & Zona Bayangan',
        body: 'Batas Moho memisahkan kerak dan mantel. Pada kedalaman 2.891 km (CMB), inti luar cair menghentikan gelombang S sehingga membentuk Zona Bayangan S (103°–180°) dan membiaskan P menjadi Zona Bayangan P (103°–142°).',
      },
      {
        title: 'Model Bumi Referensi Global',
        body: 'Perhitungan waktu tempuh standar IASPEI mengacu pada model kecepatan 1D seperti PREM, IASP91, dan AK135 yang memetakan lapisan kerak, mantel atas (410/660 km), mantel bawah, inti luar cair, dan inti dalam padat.',
      },
    ],
    indonesiaContext: {
      title: 'Fase Kedalaman pP di Zona Subduksi Indonesia',
      body: 'Untuk gempa menengah dan dalam di bawah Laut Banda maupun Selatan Jawa, selisih waktu tiba pP − P menjadi penentu utama kedalaman hiposenter tanpa bergantung penuh pada kerapatan stasiun dekat.',
    },
    keyTakeaways: [
      'Hilangnya gelombang S langsung di atas 103° membuktikan inti luar bumi bersifat cair.',
      'Gelombang Rayleigh menggerakkan partikel elips mundur, sedangkan Love bergetar horizontal.',
      'Di atas jarak 142°, gelombang P muncul kembali sebagai fase inti PKP dan PKIKP.',
    ],
    practiceSteps: [
      {
        title: 'Telusuri Zona Bayangan P dan S',
        instruction: 'Geser Jarak Sudut Stasiun dari 20° menuju 120° dan amati lintasan sinar pada penampang 3D.',
        observation: 'Setelah melewati 103°, sinar P dan S langsung menghilang sebelum muncul kembali sebagai fase inti di atas 142°.',
      },
      {
        title: 'Uji Hukum Snellius pada Batas Moho',
        instruction: 'Pindah ke simulasi 3D "2. Hukum Snellius" untuk mengamati refleksi, refraksi kritis Pn, dan konversi P–S.',
        observation: 'Perbedaan kecepatan kerak dan mantel membiaskan sinar di sepanjang batas Moho.',
      },
      {
        title: 'Bandingkan Dispersi Gelombang Permukaan',
        instruction: 'Buka simulasi "3. Permukaan" dan ganti mode partikel antara P, S, Rayleigh, dan Love.',
        observation: 'Arah getaran partikel berubah dari longitudinal, transversal, hingga elips permukaan.',
      },
    ],
    diagramType: 'earth-rays',
  },
  {
    id: 3,
    labGroup: 6,
    shortTitle: 'Bab 3: Sumber',
    fullTitle: 'Sumber Seismik & Parameter Sumber',
    level: 'Menengah',
    nmsopRef: 'NMSOP-2 Ch. 3',
    subtitle: 'Geometri patahan double-couple, momen seismik, dan saturasi skala magnitudo.',
    intro:
      'Sumber gempa bumi direpresentasikan secara fisis melalui luas bidang patahan, besar pergeseran rata-rata (slip), kekakuan batuan, serta orientasi tiga sudut sesar (Strike, Dip, Rake). Dari sinilah seluruh skala magnitudo dan mekanisme fokus diturunkan.',
    physicsPrinciples: [
      {
        title: 'Momen Seismik (M₀) & Magnitudo Momen (Mw)',
        body: 'M₀ = μ · A · D mengukur energi fisik patahan secara langsung. Magnitudo Momen (Mw) tidak mengalami kejenuhan (saturasi) bahkan pada gempa raksasa Mw > 9,0.',
      },
      {
        title: 'Saturasi Skala ML, mb, dan Ms',
        body: 'Skala magnitudo empiris mengukur amplitudo pada pita frekuensi terbatas. Untuk gempa sangat besar, energi tergeser ke periode panjang sehingga nilai ML (~6,8) dan mb (~6,5) berhenti naik meski energi gempa terus melonjak.',
      },
      {
        title: 'Model Double-Couple & Diagram Beachball',
        body: 'Bola fokus (Focal Sphere) membagi ruang di sekitar hiposenter menjadi kuadran kompresi (+) dan dilatasi (−) oleh bidang sesar dan bidang bantu yang saling tegak lurus.',
      },
    ],
    indonesiaContext: {
      title: 'Mengapa Sumatra–Andaman 2004 Wajib Dilaporkan dalam Mw',
      body: 'Patahan sepanjang lebih dari 1.200 km saat gempa Aceh 2004 tampak sekitar Ms ~8,5–8,8 pada pengukuran awal, namun perhitungan momen seismik mengonfirmasi energi sebenarnya mencapai Mw 9,1.',
    },
    keyTakeaways: [
      'Kenaikan 1 satuan Mw setara peningkatan energi seismik sekitar 31,6 kali lipat.',
      'Orientasi mekanisme fokus selalu dijelaskan oleh tiga parameter: Strike, Dip, dan Rake.',
      'Prosedur IASPEI merekomendasikan Mw untuk pelaporan resmi gempa kuat.',
    ],
    practiceSteps: [
      {
        title: 'Bandingkan Skala Bidang Patahan Mw',
        instruction: 'Amati model 3D "3. Skala Magnitudo" lalu geser slider Uji Saturasi Magnitudo (Mw) dari 5,0 hingga 9,0.',
        observation: 'Luas bidang patahan tumbuh logaritmik sementara nilai ML dan mb melandai di atas Mw ~6,8.',
      },
      {
        title: 'Putar Bola Fokus 3D',
        instruction: 'Beralih ke mode 3D "2. Beachball & Tomo" dan ubah sudut Strike, Dip, serta Rake.',
        observation: 'Kuadran kompresi merah dan dilatasi putih berpindah secara serentak mengikuti jenis patahan.',
      },
      {
        title: 'Periksa Zona Asperity Terkunci',
        instruction: 'Buka mode "3. Siklus Asperity" untuk melihat bagaimana konsentrasi tegangan membentuk titik pemicu patahan.',
        observation: 'Area terkunci menyimpan tegangan tinggi sebelum terlepas dalam satu slip utama.',
      },
    ],
    diagramType: 'beachball',
  },
  {
    id: 4,
    labGroup: 3,
    shortTitle: 'Bab 4: Derau',
    fullTitle: 'Derau Seismik (Seismic Noise)',
    level: 'Menengah',
    nmsopRef: 'NMSOP-2 Ch. 4',
    subtitle: 'Mengenali sumber derau budaya, mikroseismik laut, dan gangguan atmosfer menggunakan kurva Peterson.',
    intro:
      'Bumi tidak pernah benar-benar diam. Bahkan tanpa gempa bumi, seismometer sensitif selalu merekam getaran latar belakang yang disebut derau seismik (seismic noise). Analisis spektral derau menentukan batas deteksi gempa terkecil di sebuah stasiun.',
    physicsPrinciples: [
      {
        title: 'Derau Budaya (> 1–2 Hz)',
        body: 'Berasal dari aktivitas manusia seperti lalu lintas jalan raya, rel kereta api, dan mesin industri. Derau ini cepat melemah jika sensor dijauhkan atau dipasang di atas batuan keras.',
      },
      {
        title: 'Mikroseismik Laut Primer & Sekunder',
        body: 'Interaksi gelombang samudra di perairan dangkal dan tumbukan gelombang berlawanan arah menghasilkan puncak energi kuat pada periode ~14 detik (primer) dan ~6 detik (sekunder).',
      },
      {
        title: 'Kurva Referensi Peterson (NLNM / NHNM)',
        body: 'Power Spectral Density (PSD) stasiun dievaluasi di antara batas bawah New Low Noise Model (NLNM) dan batas atas New High Noise Model (NHNM) dalam satuan dB relatif (m/s²)²/Hz.',
      },
    ],
    indonesiaContext: {
      title: 'Tantangan Mikroseismik Negara Kepulauan',
      body: 'Hampir seluruh stasiun di Indonesia dikelilingi Samudra Hindia dan Pasifik sehingga puncak mikroseismik laut 4–8 detik sangat menonjol di spektrum PSD sepanjang tahun.',
    },
    keyTakeaways: [
      'Derau frekuensi tinggi (> 2 Hz) menurun tajam di lokasi jauh dari jalan raya.',
      'Mikroseismik laut (~6 detik) dapat merambat ratusan kilometer ke daratan.',
      'Angin dan perubahan suhu menciptakan derau kemiringan (tilt) pada periode > 20 detik.',
    ],
    practiceSteps: [
      {
        title: 'Evaluasi Kurva PSD di Panel Bawah',
        instruction: 'Ubah batuan dasar ke Aluvial lalu dekatkan jarak jalan raya ke 0,3 km dan pantai ke 5 km.',
        observation: 'Kurva stasiun aktif pada Spektrum PSD naik mendekati batas merah NHNM.',
      },
      {
        title: 'Amati Derau Angin & Barometrik',
        instruction: 'Pilih simulasi 3D "2. Derau Angin" untuk melihat bagaimana goyangan pohon dan tekanan udara mengganggu sensor.',
        observation: 'Sensor permukaan menerima gangguan kemiringan jauh lebih besar daripada sensor bawah tanah.',
      },
    ],
    diagramType: 'noise-sources',
  },
  {
    id: 5,
    labGroup: 4,
    shortTitle: 'Bab 5: Sensor',
    fullTitle: 'Sensor Seismik & Kalibrasinya',
    level: 'Menengah',
    nmsopRef: 'NMSOP-2 Ch. 5',
    subtitle: 'Mekanika massa inersia, redaman kritis, force-balance feedback, dan uji polaritas 3 komponen.',
    intro:
      'Seismometer bekerja berdasarkan sifat inersia massa gantung (proof mass). Ketika tanah dan rangka instrumen ikut berguncang, massa cenderung bertahan di posisinya sesaat sehingga perpindahan relatifnya dapat diubah menjadi tegangan listrik proporsional.',
    physicsPrinciples: [
      {
        title: 'Rasio Redaman Kritis (ζ = 0,707)',
        body: 'Tanpa peredam, bandul terus berayun sendiri setelah gempa berlalu. Redaman kritis meredam osilasi palsu dengan cepat sambil mempertahankan kepekaan tinggi terhadap gelombang seismik.',
      },
      {
        title: 'Force-Balance Feedback & Poles/Zeros',
        body: 'Sensor pita lebar (broadband) modern memakai kumparan umpan balik gaya listrik untuk menahan massa hampir diam. Karakteristik amplitudo dan fasanya disimpan dalam representasi matematis Poles & Zeros.',
      },
      {
        title: 'Orientasi 3 Komponen SEED & Kalibrasi',
        body: 'Tiga sumbu ortogonal wajib sejajar standar SEED: Z+ (atas), N+ (utara), dan E+ (timur). Kalibrasi listrik memakai pulsa step, sinus, atau PRBS untuk memverifikasi gain absolut.',
      },
    ],
    indonesiaContext: {
      title: 'Kombinasi Broadband & Strong-Motion di Perkotaan',
      body: 'Observatorium memadukan seismometer broadband berkepekaan tinggi untuk gempa jauh dengan akselerograf strong-motion di kota besar agar sinyal gempa lokal kuat tidak terpotong (clipping).',
    },
    keyTakeaways: [
      'Redaman terlalu kecil (< 0,3) menimbulkan resonansi palsu pada rekaman.',
      'Toleransi penyelarasan azimut Utara–Selatan pada standar lapangan adalah ≤ ±2°.',
      'Uji pulsa step memverifikasi kondisi fungsi transfer sensor secara berkala.',
    ],
    practiceSteps: [
      {
        title: 'Bandingkan Redaman Kurang vs Kritis',
        instruction: 'Geser Rasio Redaman dari 0,15 ke 0,71 dan amati gerak massa inersia 3D serta jejak biru seismogram.',
        observation: 'Pada 0,71, jejak respons alat mengikuti gerakan tanah asli tanpa dering resonansi berkepanjangan.',
      },
      {
        title: 'Periksa Orientasi 3 Komponen SEED',
        instruction: 'Beralih ke mode 3D "2. 3 Komponen" dan putar kamera untuk memverifikasi sumbu Z, N–S, dan E–W.',
        observation: 'Susunan tiga sensor ortogonal merekam seluruh komponen vektor getaran ruang 3D.',
      },
      {
        title: 'Aktifkan Pulsa Kalibrasi',
        instruction: 'Centang opsi Pulsa Kalibrasi Instrumen pada panel Kontrol 3D.',
        observation: 'Tampak respons transien terukur yang menjadi acuan pengujian kesehatan sensor.',
      },
    ],
    diagramType: 'seismometer',
  },
  {
    id: 6,
    labGroup: 4,
    shortTitle: 'Bab 6: Akuisisi',
    fullTitle: 'Akuisisi Data & Perekaman Digital',
    level: 'Menengah–Lanjut',
    nmsopRef: 'NMSOP-2 Ch. 6',
    subtitle: 'Konversi analog ke digital (ADC 24-bit), Kriteria Nyquist, aliasing, dan sinkronisasi waktu GNSS.',
    intro:
      'Sinyal listrik analog dari seismometer harus diubah menjadi deret angka digital oleh digitizer sebelum dapat dianalisis dan diarsipkan. Keutuhan gelombang bergantung pada resolusi bit, laju pencuplikan, filter anti-aliasing, serta cap waktu satelit.',
    physicsPrinciples: [
      {
        title: 'Laju Pencuplikan & Kriteria Nyquist',
        body: 'Frekuensi tertinggi yang dapat direkam tanpa distorsi adalah frekuensi Nyquist (fN = fs / 2). Bila sinyal mengandung frekuensi di atas fN, muncul gelombang palsu berfrekuensi rendah (aliasing).',
      },
      {
        title: 'Rentang Dinamis ADC 24-bit',
        body: 'Setiap tambahan 1 bit memperluas rentang dinamis sekitar 6,02 dB. Digitizer Sigma-Delta 24-bit memungkinkan perekaman derau latar sangat kecil sekaligus gempa kuat dalam satu kanal.',
      },
      {
        title: 'Sinkronisasi Waktu GNSS / GPS',
        body: 'Kesalahan penandaan waktu sekecil 1 detik dapat menggeser lokasi episenter hingga beberapa kilometer. Oleh karena itu setiap digitizer dikunci ke jam atom satelit GNSS (< 1 ms).',
      },
    ],
    indonesiaContext: {
      title: 'Standardisasi Perekaman 100 Hz di Jaringan Regional',
      body: 'Stasiun pemantauan nasional umumnya mencuplik pada 100 sps (Nyquist 50 Hz) dengan filter FIR anti-aliasing dan cadangan daya surya guna menjaga kontinuitas rekaman 24/7 di daerah terpencil.',
    },
    keyTakeaways: [
      'Frekuensi Nyquist selalu bernilai setengah laju pencuplikan (fs / 2).',
      'Filter anti-aliasing analog/FIR wajib memotong frekuensi tinggi sebelum proses downsampling.',
      'Kegagalan kunci waktu GPS merusak seluruh akurasi triangulasi antar-stasiun.',
    ],
    practiceSteps: [
      {
        title: 'Telusuri Rantai Digital 3D',
        instruction: 'Amati model 3D "1. Rantai Digital" dari sensor analog menuju digitizer ADC 24-bit, antena GNSS, dan penyimpanan MiniSEED.',
        observation: 'Setiap tahap menjaga fidelitas amplitudo dan ketepatan waktu sebelum dikirim ke server.',
      },
      {
        title: 'Picu Distorsi Aliasing Secara Langsung',
        instruction: 'Turunkan Sampling Rate menjadi 8 Hz (Nyquist 4 Hz) lalu bandingkan kanal Referensi dan kanal Digital pada konsol bawah.',
        observation: 'Komponen sinyal 6,5 Hz terlipat menjadi gelombang palsu berfrekuensi rendah.',
      },
    ],
    diagramType: 'digitizer',
  },
  {
    id: 7,
    labGroup: 3,
    shortTitle: 'Bab 7: Situs & Vault',
    fullTitle: 'Pemilihan Lokasi, Persiapan & Instalasi Stasiun',
    level: 'Menengah–Lanjut',
    nmsopRef: 'NMSOP-2 Ch. 7 · IS 7.1',
    subtitle: 'Survei geologi tapak, konstruksi ruang vault permanen, pier beton, dan instalasi borehole.',
    intro:
      'Kualitas data seismik jangka panjang sangat ditentukan pada hari pertama pemilihan lokasi. Instalasi yang tepat di atas batuan dasar segar di dalam ruang vault terisolasi termal dapat menurunkan tingkat derau puluhan desibel dibanding pemasangan di lantai gedung biasa.',
    physicsPrinciples: [
      {
        title: 'Pier Batuan Dasar Terpisah',
        body: 'Sensor wajib diletakkan di atas pier beton bertulang yang mengikat langsung ke batuan keras (granit/andesit) dan dipisahkan oleh celah isolasi dari lantai serta dinding bangunan vault.',
      },
      {
        title: 'Isolasi Termal & Kedap Tekanan',
        body: 'Selimut wol mineral atau styrofoam berlapis di sekitar kubah seismometer mencegah arus konveksi udara dan fluktuasi suhu (< 0,5 °C/hari) yang memicu derau periode panjang.',
      },
      {
        title: 'Instalasi Lubang Bor (Borehole)',
        body: 'Pada wilayah sedimen tebal atau perkotaan padat, sensor diturunkan 30–120 meter ke dalam lubang bor hingga mencapai lapisan batuan lebih tenang.',
      },
    ],
    indonesiaContext: {
      title: 'Tantangan Kelembapan Tropis & Petir',
      body: 'Instalasi lapangan di pegunungan Indonesia membutuhkan drainase air yang baik, pelindung kelembapan silika gel, serta sistem pentanahan (grounding) dan arrester petir untuk melindungi digitizer.',
    },
    keyTakeaways: [
      'Uji kelayakan tapak (site survey) idealnya direkam selama minimal 48 jam hingga 1 minggu.',
      'Jarak ideal stasiun permanen dari jalan raya utama minimal 2–5 km.',
      'Sensor borehole sangat efektif menekan derau lalu lintas dan angin permukaan.',
    ],
    practiceSteps: [
      {
        title: 'Bedah Anatomi Ruang Vault (IS 7.1)',
        instruction: 'Putar model 3D "1. Anatomi Vault" untuk mengamati pier terpisah, insulasi termal, dan lapisan batuan dasar.',
        observation: 'Getaran dinding luar tidak diteruskan ke pier beton tempat seismometer duduk.',
      },
      {
        title: 'Bandingkan Kedalaman Vault pada Kurva PSD',
        instruction: 'Geser Kedalaman Ruang Vault/Borehole dari 0 m ke 100 m sambil memantau Spektrum PSD bawah.',
        observation: 'Lantai derau periode pendek maupun panjang turun drastis mendekati batas bawah NLNM.',
      },
    ],
    diagramType: 'vault-site',
  },
  {
    id: 8,
    labGroup: 5,
    shortTitle: 'Bab 8: Jaringan',
    fullTitle: 'Jaringan Seismik (Seismic Networks)',
    level: 'Lanjutan',
    nmsopRef: 'NMSOP-2 Ch. 8',
    subtitle: 'Perancangan geometri stasiun, celah azimut (Azimuthal Gap), dan elips kesalahan lokasi.',
    intro:
      'Jaringan seismik menyebar puluhan hingga ratusan stasiun pada area lokal, regional, maupun global. Tujuan utamanya adalah mengepung episenter dari berbagai arah sehingga ketidakpastian posisi dan ambang magnitudo deteksi (Mc) tetap serendah mungkin.',
    physicsPrinciples: [
      {
        title: 'Celah Azimut (Azimuthal Gap)',
        body: 'Celah sudut terbesar antara dua stasiun berurutan dilihat dari episenter menentukan kualitas penguncian lokasi. Jika semua stasiun berada di satu sisi (> 180°), elips kesalahan memanjang tajam.',
      },
      {
        title: 'Kepadatan Jaringan & Magnitudo Kelengkapan (Mc)',
        body: 'Semakin rapat jarak antar-stasiun, semakin kecil magnitudo gempa yang dapat dideteksi dan dilokalisasi secara konsisten oleh jaringan tersebut.',
      },
      {
        title: 'Pemantauan Kesehatan Data Real-Time',
        body: 'Operator memantau persentase ketersediaan data (availability), celah transmisi (gap), dan latensi pengiriman agar peringatan dini tetap andal.',
      },
    ],
    indonesiaContext: {
      title: 'Peran Stasiun Pulau Terluar Nusantara',
      body: 'Stasiun di Simeulue, Nias, Mentawai, Enggano, hingga Sumba sangat krusial untuk memangkas celah azimut gempa megathrust yang terjadi jauh di samudra sisi barat Sumatra dan selatan Jawa.',
    },
    keyTakeaways: [
      'Celah azimut di bawah 120° menghasilkan lokasi episenter jauh lebih stabil.',
      'Setiap jaringan dunia memakai kode unik 2 huruf terdaftar di FDSN.',
      'Kerja sama pertukaran data lintas negara mempersempit ketidakpastian gempa perbatasan.',
    ],
    practiceSteps: [
      {
        title: 'Bandingkan Distribusi Stasiun Merata vs Timpang',
        instruction: 'Amati model 3D "1. Celah Azimut" untuk melihat ukuran elips ketidakpastian di sekitar episenter.',
        observation: 'Ketika stasiun tidak mengelilingi episenter, arah kesalahan lokasi memanjang menjauhi jaringan.',
      },
      {
        title: 'Geser Arah Datang & Evaluasi Koherensi',
        instruction: 'Gunakan slider Kemudi Back-Azimuth dan Tingkat Derau di tab Kontrol 3D.',
        observation: 'Stasiun yang tersebar merata menjaga kualitas pengukuran pada berbagai arah sumber.',
      },
    ],
    diagramType: 'network-gap',
  },
  {
    id: 9,
    labGroup: 5,
    shortTitle: 'Bab 9: Array',
    fullTitle: 'Array Seismik (Seismic Arrays)',
    level: 'Lanjutan',
    nmsopRef: 'NMSOP-2 Ch. 9',
    subtitle: 'Susunan sensor rapat sebagai antena gelombang: Delay-and-Sum Beamforming, Slowness & F–K.',
    intro:
      'Berbeda dengan jaringan regional yang tersebar luas, array seismik menempatkan sejumlah sensor berjarak rapat (ratusan meter hingga beberapa km) dalam satu klaster terpadu. Susunan ini bekerja layaknya teleskop gelombang untuk menyaring sinyal lemah dari balik derau acak.',
    physicsPrinciples: [
      {
        title: 'Delay-and-Sum Beamforming',
        body: 'Dengan mengompensasi jeda waktu tiba muka gelombang bidang antar-sensor lalu menjumlahkannya, sinyal gempa saling menguatkan secara koheren sedangkan derau acak saling melemahkan.',
      },
      {
        title: 'Slowness & Back-Azimuth',
        body: 'Slowness (s = 1/kecepatan semu) mengukur kelandaian muka gelombang terhadap permukaan bumi. Bersama Back-Azimuth, keduanya memberi petunjuk langsung jarak dan arah sumber gempa.',
      },
      {
        title: 'Analisis F–K & Vespagram',
        body: 'Transformasi frekuensi–bilangan gelombang (F–K) dan Vespagram memisahkan dua fase berbeda yang datang hampir bersamaan dari interior dalam bumi.',
      },
    ],
    indonesiaContext: {
      title: 'Deteksi Sinyal Jauh Beramplitudo Lemah',
      body: 'Metode array banyak diadopsi dalam jaringan pemantauan global (seperti IMS/CTBTO) guna menyingkap fase inti lemah dan memantau ledakan uji maupun gempa mikro regional.',
    },
    keyTakeaways: [
      'Penguatan SNR ideal array berisi N sensor adalah 10·log₁₀(N) dB (≈ 9,54 dB untuk 9 sensor).',
      'Jarak antar-elemen menentukan batas frekuensi maksimum sebelum muncul spatial aliasing.',
      'Kemudi beamforming yang meleset justru merusak amplitudo sinyal gempa.',
    ],
    practiceSteps: [
      {
        title: 'Amati Perbedaan Waktu Tiba pada 9 Sensor',
        instruction: 'Perhatikan muka gelombang bidang yang menyapu klaster 9 sensor konsentris pada model 3D "1. Array 9 Sensor".',
        observation: 'Sensor di sisi terdekat sumber menerima gelombang lebih dahulu dibanding sisi belakang.',
      },
      {
        title: 'Selaraskan Kemudi Back-Azimuth & Slowness',
        instruction: 'Geser Kemudi Back-Azimuth hingga sama dengan Arah Datang Sebenarnya.',
        observation: 'Koherensi mendekati 100%, penguatan SNR melampaui 9 dB, dan sinyal pada kanal Beamforming mencuat tajam.',
      },
    ],
    diagramType: 'array-beam',
  },
  {
    id: 10,
    labGroup: 5,
    shortTitle: 'Bab 10: Format Data',
    fullTitle: 'Format Data, Pertukaran & Pengarsipan',
    level: 'Lanjutan',
    nmsopRef: 'NMSOP-2 Ch. 10',
    subtitle: 'Standar internasional MiniSEED, StationXML, QuakeML, serta protokol telemetri SeedLink.',
    intro:
      'Agar data dari ribuan observatorium dunia dapat digabungkan dalam hitungan detik, seluruh rekaman gelombang, metadata respons sensor, dan katalog gempa menggunakan format pertukaran baku di bawah standar FDSN (Federation of Digital Seismograph Networks).',
    physicsPrinciples: [
      {
        title: 'MiniSEED (Data Deret Waktu)',
        body: 'Menyimpan sampel gelombang seismik terkompresi (algoritma Steim-1/Steim-2) beserta header ringkas berisi kode jaringan, stasiun, lokasi, kanal (mis. BHZ/HHZ), dan stempel waktu.',
      },
      {
        title: 'StationXML & QuakeML',
        body: 'StationXML mendokumentasikan koordinat presisi, orientasi, serta fungsi transfer instrumen (Poles & Zeros). QuakeML menjadi format standar katalog gempa, waktu tiba fase, dan solusi mekanisme fokus.',
      },
      {
        title: 'Streaming SeedLink & FDSN Web Services',
        body: 'Protokol SeedLink mengalirkan paket data secara real-time melalui satelit VSAT, radio, atau serat optik ke pusat pemrosesan dan arsip terbuka.',
      },
    ],
    indonesiaContext: {
      title: 'Integrasi Telemetri Multi-Jalur di Wilayah Kepulauan',
      body: 'Stasiun di pulau terpencil mengandalkan tautan satelit VSAT dan radio digital dengan buffer lokal sehingga rekaman tetap aman diunggah ulang bila transmisi terputus saat cuaca buruk.',
    },
    keyTakeaways: [
      'MiniSEED menyimpan bentuk gelombang; StationXML menyimpan informasi respons alat.',
      'Kode kanal standar (mis. HHZ) menandakan laju pencuplikan, jenis sensor, dan arah komponen.',
      'Pengarsipan permanen menjamin data gempa masa lalu tetap bisa diolah ulang dengan metode modern.',
    ],
    practiceSteps: [
      {
        title: 'Telusuri Alur Telemetri FDSN 3D',
        instruction: 'Amati model 3D "1. Telemetri FDSN" mulai dari stasiun lapangan, menara radio, satelit VSAT, hingga pusat arsip.',
        observation: 'Paket gelombang mengalir terus-menerus dalam struktur baku menuju server observatorium.',
      },
      {
        title: 'Bandingkan dengan Rantai Digitizer',
        instruction: 'Pindah ke mode 3D "2. Rantai Digital" untuk melihat titik pembentukan paket MiniSEED di digitizer.',
        observation: 'Penyatuan cap waktu GNSS dan sampel ADC menghasilkan rekaman siap kirim melalui SeedLink.',
      },
    ],
    diagramType: 'data-format',
  },
  {
    id: 11,
    labGroup: 6,
    shortTitle: 'Bab 11: Interpretasi',
    fullTitle: 'Analisis Data & Interpretasi Seismogram',
    level: 'Lanjutan',
    nmsopRef: 'NMSOP-2 Ch. 11 · IS 11.1',
    subtitle: 'Pembacaan onset P/S, bobot ketidakpastian, metode Wadati, dan triangulasi lokasi gempa.',
    intro:
      'Tugas harian analis observatorium adalah menerjemahkan jejak gelombang menjadi parameter gempa yang akurat. Melalui identifikasi fase P dan S pada minimal tiga stasiun, waktu asal (Origin Time) dan lokasi episenter ditentukan secara geometris maupun iteratif.',
    physicsPrinciples: [
      {
        title: 'Picking Onset Impulsif (i) vs Emergen (e)',
        body: 'Awal gelombang tajam diberi tanda "i" (ketidakpastian kecil, bobot tinggi), sedangkan awal landai di tengah derau diberi tanda "e". Polaritas awal P (+/−) turut dicatat untuk analisis Beachball.',
      },
      {
        title: 'Diagram Wadati & Triangulasi Jarak',
        body: 'Selisih waktu (tS − tP) bertambah sebanding dengan jarak episenter: Δ ≈ (tS − tP)·(Vp·Vs)/(Vp − Vs). Perpotongan lingkaran jarak dari ≥ 3 stasiun menentukan lokasi episenter.',
      },
      {
        title: 'Penentuan Kedalaman Hiposenter 3D',
        body: 'Jika fase pantul permukaan pP teramati, jeda pP − P mengunci kedalaman gempa secara sangat tajam melengkapi perpotongan bola jarak hiposentral 3D.',
      },
    ],
    indonesiaContext: {
      title: 'Studi Kasus Sumatra Utara (MNSI, LHMI, BKNI, BSI)',
      body: 'Latihan pada bab ini memakai konfigurasi stasiun regional representatif Sumatra Utara–Aceh untuk menentukan lokasi gempa lepas pantai barat Simeulue secara interaktif.',
    },
    keyTakeaways: [
      'Minimal dibutuhkan 3 stasiun tersebar untuk perpotongan lingkaran jarak yang unik.',
      'Gunakan fitur Zoom Horizontal agar pembacaan onset P dan S akurat hingga pecahan detik.',
      'Rasio kecepatan Vp/Vs kerak tipikal bernilai sekitar 1,73–1,75.',
    ],
    practiceSteps: [
      {
        title: 'Tandai P dan S pada 4 Stasiun Sumatra',
        instruction: 'Pilih alat Tandai P, klik onset pertama tiap kanal di konsol bawah, lalu ulangi dengan Tandai S pada gelombang besar kedua.',
        observation: 'Lingkaran jarak tiap stasiun langsung terbentuk dan berpotongan di peta 3D Sumatra Utara.',
      },
      {
        title: 'Tinjau Bola Jarak Hiposenter 3D',
        instruction: 'Beralih ke mode 3D "2. Ruang 3D & Wadati" untuk melihat empat bola jarak bertemu pada satu titik kedalaman.',
        observation: 'Kedalaman fokus tergambar jelas di bawah permukaan sebagai irisan bola ruang 3D.',
      },
    ],
    diagramType: 'triangulation',
  },
  {
    id: 12,
    labGroup: 8,
    shortTitle: 'Bab 12: Intensitas',
    fullTitle: 'Intensitas & Makroseismologi',
    level: 'Lanjutan',
    nmsopRef: 'NMSOP-2 Ch. 12 · IS 12.1',
    subtitle: 'Skala MMI & EMS-98, pemetaan isoseismal/ShakeMap, serta efek penguatan tanah lunak.',
    intro:
      'Berbeda dengan magnitudo yang hanya satu angka energi di sumber gempa, intensitas makroseismik mengukur seberapa kuat guncangan dirasakan manusia dan merusak bangunan di setiap lokasi. Informasi ini menjadi dasar peta ShakeMap pasca-gempa.',
    physicsPrinciples: [
      {
        title: 'Skala MMI (I–XII) & EMS-98',
        body: 'Mengklasifikasikan tingkat guncangan dari tidak terasa (I) hingga kerusakan total (XII), dengan EMS-98 mengelompokkan kerentanan bangunan (A–F) dan tingkat kerusakan struktural (Grade 1–5).',
      },
      {
        title: 'Amplifikasi Sedimen Lunak',
        body: 'Cekungan sedimen lunak memerangkap gelombang seismik dan memperlambat kecepatannya sehingga amplitudo guncangan dapat melonjak 1–2 tingkat MMI dibanding lereng batuan dasar keras.',
      },
      {
        title: 'Integrasi Laporan Masyarakat (DYFI)',
        body: 'Survei cepat warga dikombinasikan dengan nilai percepatan tanah puncak (PGA/PGV) untuk memetakan sebaran dampak nyata secara cepat.',
      },
    ],
    indonesiaContext: {
      title: 'Pembelajaran Cekungan Sedimen Yogyakarta 2006',
      body: 'Meski bermagnitudo moderat (Mw 6,3), gempa Yogyakarta 2006 menghasilkan kerusakan berat di Bantul akibat kombinasi kedalaman dangkal, kualitas bangunan rentan, dan amplifikasi endapan lunak.',
    },
    keyTakeaways: [
      'Batas awal kerusakan ringan plester bangunan dimulai sekitar MMI VI.',
      'Lokasi dengan jarak sama ke episenter bisa mengalami MMI berbeda akibat kondisi tanah lokal.',
      'Intensitas adalah panduan utama prioritas tanggap darurat pasca-gempa.',
    ],
    practiceSteps: [
      {
        title: 'Uji Pengaruh Jenis Tanah pada MMI',
        instruction: 'Atur Magnitudo ke 7,2 Mw dan Kedalaman 30 km, lalu ubah Jenis Tanah dari Batuan Keras ke Tanah Lunak.',
        observation: 'Nilai estimasi MMI pesisir, PGA (gal), serta warna ShakeMap 3D langsung meningkat tajam.',
      },
      {
        title: 'Bandingkan dengan Respon Gedung',
        instruction: 'Buka mode 3D "2. Resonansi H/V" untuk mengamati bagaimana tanah lunak memperbesar goyangan bangunan.',
        observation: 'Bangunan tertentu berayun jauh lebih besar saat frekuensi tanah cocok dengan tinggi gedung.',
      },
    ],
    diagramType: 'intensity-mmi',
  },
  {
    id: 13,
    labGroup: 8,
    shortTitle: 'Bab 13: Gunung Api',
    fullTitle: 'Seismologi Gunung Berapi',
    level: 'Ahli',
    nmsopRef: 'NMSOP-2 Ch. 13',
    subtitle: 'Klasifikasi sinyal VT, LP, Hybrid, Guguran, Tremor harmonik, dan pemantauan RSAM.',
    intro:
      'Di sekitar gunung berapi aktif, tekanan magma dan pergerakan fluida panas menghasilkan sinyal seismik khas yang sangat berbeda dengan gempa tektonik biasa. Pemantauan evolusi sinyal ini membantu mendeteksi peningkatan aktivitas menuju erupsi secara dini.',
    physicsPrinciples: [
      {
        title: 'Gempa VT (Volcano-Tectonic)',
        body: 'Berasal dari perekahan getas batuan padat akibat desakan kantong magma. Memiliki onset P/S tajam dan frekuensi tinggi (umumnya 3–10 Hz).',
      },
      {
        title: 'Gempa LP, Hybrid & Tremor Vulkanik',
        body: 'Pergerakan fluida gas atau magma di celah pipa memicu sinyal frekuensi rendah (LP, ~0,5–2 Hz) dan tremor menerus. Sinyal Hybrid menggabungkan perekahan awal frekuensi tinggi dengan ekor resonansi fluida.',
      },
      {
        title: 'Guguran (Rockfall) & RSAM',
        body: 'Runtuhan kubah lava menghasilkan selubung sinyal emergen menyerupai bentuk cerutu. Parameter RSAM melacak rata-rata amplitudo seismik real-time guna menilai tren eskalasi.',
      },
    ],
    indonesiaContext: {
      title: 'Lebih dari 120 Gunung Api Aktif Nusantara',
      body: 'Observatorium gunung api memadukan seismometer di lereng atas dengan pengamatan deformasi tanah dan gas SO₂ untuk menetapkan status aktivitas mulai dari Normal hingga Awas.',
    },
    keyTakeaways: [
      'Peralihan dari gempa VT menuju LP dan Tremor menerus menandakan fluida magma kian dekat ke permukaan.',
      'Bentuk sinyal guguran tidak memiliki onset P/S yang jelas seperti gempa tektonik.',
      'Kenaikan tajam nilai RSAM sering mendahului letusan eksplosif.',
    ],
    practiceSteps: [
      {
        title: 'Amati Evolusi Sinyal Vulkanik',
        instruction: 'Pindahkan pilihan Sinyal Aktivitas berurutan: Tenang → VT → LP → Hybrid → Guguran → Tremor.',
        observation: 'Lihat perubahan tajam spektrum dan bentuk gelombang pada kanal Pos Gunung Api di panel bawah.',
      },
      {
        title: 'Naikkan Kedalaman Magma 3D',
        instruction: 'Geser Kenaikan Magma mendekati 100% pada penampang potongan stratovolcano 3D.',
        observation: 'Dapur magma mengembang naik di sepanjang saluran pipa menuju kawah pijar.',
      },
    ],
    diagramType: 'volcano',
  },
  {
    id: 14,
    labGroup: 7,
    shortTitle: 'Bab 14: Sinyal',
    fullTitle: 'Pemrosesan Sinyal dalam Seismologi',
    level: 'Ahli',
    nmsopRef: 'NMSOP-2 Ch. 14 · IS 14.1',
    subtitle: 'Filter digital Butterworth, koreksi baseline, dekonvolusi instrumen, dan hodogram polarisasi 3D.',
    intro:
      'Sebelum mengukur waktu tiba atau memodelkan sumber gempa, sinyal digital perlu dibersihkan secara hati-hati tanpa menggeser fase maupun menciptakan artefak ringing. Pemrosesan 3 komponen juga menyingkap arah datang gelombang melalui pola polarisasi partikel.',
    physicsPrinciples: [
      {
        title: 'Filter Zero-Phase Bandpass / Lowpass / Highpass',
        body: 'Menyaring gangguan di luar pita energi gempa. Filter zero-phase (maju–mundur) menjaga ketepatan waktu tiba onset gelombang dibanding filter kausal satu arah.',
      },
      {
        title: 'Koreksi Baseline, Taper & Dekonvolusi',
        body: 'Penghapusan nilai rata-rata (mean), tren linear, serta tapering 2–5% wajib dilakukan sebelum FFT atau dekonvolusi water-level guna mengembalikan gerakan tanah murni.',
      },
      {
        title: 'Analisis Polarisasi & Hodogram 3D',
        body: 'Plot gerak partikel Z–N–E membedakan gelombang P yang bergerak lurus (rectilinear) dari gelombang S yang melintang serta Rayleigh yang membentuk lintasan elips.',
      },
    ],
    indonesiaContext: {
      title: 'Membersihkan Mikroseismik Pesisir pada Rekaman Regional',
      body: 'Penerapan filter bandpass 0,5–4,0 Hz secara rutin memotong derau gelombang laut frekuensi rendah sehingga kedatangan fase P regional di stasiun pantai tampak jernih.',
    },
    keyTakeaways: [
      'Selalu lakukan remove mean, detrend, dan taper sebelum memfilter sinyal.',
      'Hindari pita filter terlalu sempit agar energi gelombang gempa tidak terpotong.',
      'Hodogram membantu memastikan orientasi sensor dan jenis gelombang yang datang.',
    ],
    practiceSteps: [
      {
        title: 'Bedah Hodogram Polarisasi Partikel 3D',
        instruction: 'Amati kubus 3D "1. Hodogram 3D" untuk membandingkan lintasan lurus gelombang P terhadap ayunan transversal S.',
        observation: 'Jejak vektor partikel langsung mencerminkan karakteristik fisik setiap jenis gelombang.',
      },
      {
        title: 'Angkat Sinyal dengan Filter Bandpass',
        instruction: 'Pada panel Kontrol 3D, ganti mode filter dari RAW menjadi BANDPASS (0,6–2,5 Hz).',
        observation: 'Ayunan lambat derau laut dan gerigi kota menghilang pada konsol bawah sehingga fase P dan S tampak tajam.',
      },
    ],
    diagramType: 'signal-filter',
  },
  {
    id: 15,
    labGroup: 7,
    shortTitle: 'Bab 15: Tomografi',
    fullTitle: 'Pencitraan Kerak & Mantel Atas',
    level: 'Ahli',
    nmsopRef: 'NMSOP-2 Ch. 15',
    subtitle: 'Tomografi waktu tempuh, Receiver Function (konversi Ps), dan tomografi derau ambien.',
    intro:
      'Ribuan sinar gempa yang melintasi bumi dari berbagai sudut dapat digabung layaknya pemindai CT-scan medis. Teknik pencitraan seismik mengungkap kedalaman batas Moho, geometri lempeng subduksi dingin, serta kantong magma panas di bawah gunung api.',
    physicsPrinciples: [
      {
        title: 'Tomografi Waktu Tempuh P & S',
        body: 'Anomali kecepatan tinggi (biru) menandakan batuan dingin dan rapat seperti lempeng samudra yang menunjam. Anomali rendah (merah) berkaitan dengan suhu tinggi, fluida, atau magma parsial.',
      },
      {
        title: 'Receiver Functions (Konversi P-ke-S)',
        body: 'Gelombang P teleseismik yang mengenai batas Moho sebagian berubah menjadi gelombang S (fase Ps). Selisih waktu Ps − P secara langsung mengukur ketebalan kerak dan rasio Vp/Vs di bawah stasiun.',
      },
      {
        title: 'Ambient Noise Tomography & Anisotropi',
        body: 'Korelasi silang derau ambien antar-stasiun memetakan struktur kerak dangkal tanpa menunggu gempa, sementara pemisahan gelombang SKS mengungkap arah aliran mantel.',
      },
    ],
    indonesiaContext: {
      title: 'Citra Subduksi & Kantong Magma Busur Sunda',
      body: 'Tomografi seismik regional Sumatra–Jawa menampakkan lempeng Indo-Australia biru berkecepatan tinggi yang menukik ke mantel dengan anomali merah di bawah jajaran gunung berapi aktif.',
    },
    keyTakeaways: [
      'Residu waktu tiba negatif berarti gelombang melewati zona dingin lebih cepat dari model acuan.',
      'Receiver Function efektif memetakan kedalaman Moho bahkan dengan satu stasiun broadband.',
      'Tomografi derau ambien melengkapi kekurangan cakupan sinar di wilayah minim gempa.',
    ],
    practiceSteps: [
      {
        title: 'Amati Konversi Fase Ps pada Batas Moho',
        instruction: 'Perhatikan model 3D "1. Receiver Func." ketika gelombang P teleseismik menembus diskontinuitas Moho.',
        observation: 'Sebagian energi terkonversi menjadi fase S yang merambat miring lebih lambat menuju permukaan.',
      },
      {
        title: 'Uji Anomali Magma pada Sinar Tomografi',
        instruction: 'Pindah ke mode 3D "2. Beachball & Tomo" lalu naikkan kekuatan Anomali Kantong Magma ke 100%.',
        observation: 'Sinar yang melintasi zona magma mengalami perlambatan waktu tempuh dibanding jalur lempeng dingin.',
      },
    ],
    diagramType: 'tomography',
  },
  {
    id: 16,
    labGroup: 8,
    shortTitle: 'Bab 16: Bahaya',
    fullTitle: 'Bahaya Seismik, Risiko & Seismologi Teknik',
    level: 'Ahli & Terapan',
    nmsopRef: 'NMSOP-2 Ch. 16',
    subtitle: 'PSHA/DSHA, persamaan atenuasi GMPE, metode H/V Nakamura, dan resonansi bangunan.',
    intro:
      'Seismologi teknik menjembatani katalog gempa dan karakter tanah lokal dengan perencanaan kota tahan gempa. Penilaian bahaya menentukan besaran percepatan tanah rencana agar struktur bangunan mampu bertahan dari guncangan maksimum yang mungkin terjadi.',
    physicsPrinciples: [
      {
        title: 'PSHA vs DSHA',
        body: 'Pendekatan deterministik (DSHA) meninjau satu skenario sesar terburuk, sedangkan probabilistik (PSHA) mengintegrasikan seluruh sumber gempa dan ketidakpastian untuk kurva bahaya 50 tahun.',
      },
      {
        title: 'Metode Rasio Spektrum H/V (Nakamura)',
        body: 'Perbandingan spektrum horizontal terhadap vertikal dari rekaman mikrotremor mengungkap frekuensi dominan tanah (f₀) yang mengendalikan risiko resonansi bangunan.',
      },
      {
        title: 'Resonansi Gedung & Likuefaksi',
        body: 'Bangunan bertingkat tinggi bergetar pada periode panjang dan sangat rentan di atas cekungan sedimen dalam; tanah pasir jenuh air berisiko kehilangan kekuatan (likuefaksi) saat diguncang lama.',
      },
    ],
    indonesiaContext: {
      title: 'Mikrozonasi Kota & Standar Gempa Bangunan',
      body: 'Peta sumber dan bahaya gempa nasional menjadi dasar perhitungan gaya geser rencana pada gedung bertingkat, jembatan, bendungan, serta fasilitas vital di kawasan rawan gempa.',
    },
    keyTakeaways: [
      'Kurva bahaya umum merujuk pada peluang terlampaui 10% atau 2% dalam 50 tahun.',
      'Resonansi terjadi saat frekuensi alami bangunan berhimpit dengan frekuensi dominan tanah.',
      'Sedimen lunak memperpanjang durasi guncangan dibandingkan batuan dasar keras.',
    ],
    practiceSteps: [
      {
        title: 'Uji Resonansi 3 Gedung Berbeda Tinggi',
        instruction: 'Amati model 3D "1. Resonansi H/V", lalu ganti Jenis Tanah antara Batuan Keras, Sedimen, dan Tanah Lunak.',
        observation: 'Amplitudo goyangan tiap bangunan berubah mengikuti kekakuan lapisan tanah di bawahnya.',
      },
      {
        title: 'Ubah Magnitudo Gempa',
        instruction: 'Geser Magnitudo dari 5,0 Mw ke 8,2 Mw untuk melihat eskalasi respons spektral dan percepatan tanah.',
        observation: 'Estimasi PGA (gal) dan deformasi lateral gedung meningkat drastis.',
      },
    ],
    diagramType: 'hazard-hv',
  },
  {
    id: 17,
    labGroup: 8,
    shortTitle: 'Bab 17: EEWS & Tsunami',
    fullTitle: 'Operasional Observatorium, EEWS & Peringatan Tsunami',
    level: 'Ahli & Terapan',
    nmsopRef: 'NMSOP-2 Ch. 17',
    subtitle: 'Deteksi STA/LTA otomatis, peringatan dini berbasis gelombang P, dan mitigasi tsunami tektonik.',
    intro:
      'Puncak peran observatorium seismologi adalah operasi 24/7 yang menyelamatkan jiwa. Dengan mendeteksi detik-detik pertama gelombang P menggunakan algoritma otomatis STA/LTA, sistem EEWS memberi jeda sebelum gelombang S tiba, sementara pusat tsunami menerbitkan buletin dalam hitungan menit.',
    physicsPrinciples: [
      {
        title: 'Deteksi Otomatis STA/LTA & Asosiasi Fase',
        body: 'Perbandingan rata-rata jendela waktu pendek (STA) terhadap jendela panjang (LTA) memicu deteksi otomatis gelombang P secara real-time di jaringan stasiun padat.',
      },
      {
        title: 'Prinsip Jeda P terhadap S (EEWS)',
        body: 'Gelombang P bergerak hampir dua kali lebih cepat dari gelombang S yang merusak. Pengolahan cepat gelombang P di stasiun dekat sumber memberi waktu peringatan berharga bagi kota yang lebih jauh.',
      },
      {
        title: 'Tiga Kriteria Tsunami Tektonik',
        body: 'Potensi tsunami tinggi umumnya muncul ketika gempa berada di bawah laut, berkedalaman dangkal (< 70 km), bermagnitudo besar (≥ 7,0 Mw), dengan pergeseran vertikal dasar laut.',
      },
    ],
    indonesiaContext: {
      title: 'Kesiapsiagaan Pesisir Terhadap Waktu Tiba Tsunami Singkat',
      body: 'Karena zona subduksi berada sangat dekat dari pantai barat Sumatra dan selatan Jawa, gelombang tsunami dapat mencapai daratan dalam 20–30 menit sehingga standar diseminasi buletin harus di bawah 3–5 menit.',
    },
    keyTakeaways: [
      'Jeda waktu tiba (tS − tP) menentukan jendela peringatan efektif EEWS bagi suatu kota.',
      'Gempa dalam (> 100 km) atau sesar geser murni jarang mengangkat kolom air laut secara besar.',
      'Verifikasi sensor permukaan laut (buoy/tide gauge) memastikan pembaruan status peringatan.',
    ],
    practiceSteps: [
      {
        title: 'Simulasikan Peringatan Dini EEWS 3D',
        instruction: 'Amati model 3D "1. EEWS Cepat" saat cincin gelombang P biru mencapai stasiun pesisir lebih awal daripada gelombang S merah.',
        observation: 'Jalur peringatan mengaktifkan sirine kota selama jeda detik sebelum gelombang destruktif S tiba.',
      },
      {
        title: 'Picu Gelombang Tsunami Megathrust',
        instruction: 'Pindah ke mode "2. Gunung & Tsunami", atur Magnitudo ≥ 8,2 Mw dan Kedalaman ≤ 35 km, lalu tekan Picu Gelombang Tsunami.',
        observation: 'Status potensi berubah menjadi TINGGI dan gelombang tsunami merambat menuju wilayah pesisir.',
      },
    ],
    diagramType: 'eews-tsunami',
  },
];
