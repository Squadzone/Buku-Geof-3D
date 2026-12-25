import type { Language } from './LanguageContext';

/**
 * Kamus terjemahan langsung untuk anotasi 3D, label kanal seismogram, dan
 * pesan dinamis dari kalkulator fisika agar modul matematika tetap murni.
 */
const LABEL_3D_MAP: Record<string, string> = {
  // Bab 1: Blok sesar & batas lempeng
  'Episenter': 'Epicenter',
  'Permukaan': 'Surface',
  'Hiposenter': 'Hypocenter',
  'Fokus gempa': 'Earthquake focus',
  'Footwall': 'Footwall',
  'Hanging Wall': 'Hanging Wall',
  'Sedimen 0–3 km': 'Sediment 0–3 km',
  'Kerak Atas 3–15 km': 'Upper Crust 3–15 km',
  'Kerak Bawah 15–35 km': 'Lower Crust 15–35 km',
  'Parit & Busur Gunung Api': 'Trench & Volcanic Arc',
  'Kerak Baru & Magma Naik': 'New Crust & Rising Magma',
  'Slip Horizontal Lateral': 'Lateral Horizontal Slip',
  'Laju Pergeseran Interseismik': 'Interseismic Slip Rate',
  'Akumulasi Tegangan Puncak': 'Peak Stress Accumulation',

  // Bab 2: Bumi & IASPEI
  'Sumber Gempa (0°)': 'Earthquake Source (0°)',
  'Sumber Gempa': 'Earthquake Source',
  'Stasiun Pengamat': 'Observer Station',
  'Mantel Bumi (AK135)': 'Earth Mantle (AK135)',
  'Inti Luar Cair (CMB)': 'Liquid Outer Core (CMB)',
  'Inti Dalam Padat': 'Solid Inner Core',
  'Mikroskop Partikel 6×6×6': 'Particle Microscope 6×6×6',
  'Pn Tiba Lebih Dulu': 'Pn Arrives First',
  'Head Wave Cepat': 'Fast Head Wave',
  'Arah Rambat →': 'Propagation →',
  'Atenuasi Eksponensial terhadap Kedalaman': 'Exponential Decay with Depth',

  // Bab 3: Derau & Vault
  'Gelombang Laut': 'Ocean Waves',
  'Mikroseismik 0,05–0,3 Hz': 'Microseisms 0.05–0.3 Hz',
  'Lalu Lintas & Kota': 'Traffic & City',
  'Derau Budaya > 2 Hz': 'Cultural Noise > 2 Hz',
  'Stasiun Permukaan': 'Surface Station',
  'Vault / Lubang Bor': 'Vault / Borehole',
  'Batuan Dasar Terisolasi': 'Isolated Bedrock',
  'Derau Angin Minimum': 'Minimal Wind Noise',
  'Derau Tilt Periode Panjang': 'Long-Period Tilt Noise',
  'Tinggi Derau Miring': 'High Tilt Noise',
  'Langsung di Batuan Granit': 'Directly on Granite Bedrock',

  // Bab 4: Sensor & Digitalisasi
  'Massa Inersia (Proof Mass)': 'Proof Mass (Inertial)',
  'Pegas Suspensi': 'Suspension Spring',
  'Kumparan Force-Balance': 'Force-Balance Coil',
  'Rangka & Tanah Bergerak': 'Frame & Moving Ground',
  'BHZ / HHZ (+Atas)': 'BHZ / HHZ (+Up)',
  'BHN / HHN (+Utara)': 'BHN / HHN (+North)',
  'BHE / HHE (+Timur)': 'BHE / HHE (+East)',
  '1. Sinyal Analog (V)': '1. Analog Signal (V)',
  '2. Filter Anti-Aliasing FIR': '2. FIR Anti-Aliasing Filter',
  '4. Arsip MiniSEED': '4. MiniSEED Archive',
  'Digitizer & Baterai GNSS': 'Digitizer & GNSS Battery',
  'Akurasi < 1 ms UTC': 'Accuracy < 1 ms UTC',
  'MiniSEED 512 byte': 'MiniSEED 512-byte',
  'Rentang Dinamis ≈ 144 dB': 'Dynamic Range ≈ 144 dB',

  // Bab 5: Array, Jaringan & Telemetri
  'Hub A0 (Pusat Array)': 'Hub A0 (Array Center)',
  'Telemetri SeedLink / MiniSEED': 'SeedLink / MiniSEED Telemetry',
  'Muka Gelombang Datang': 'Incoming Wavefront',
  'Arah Kemudi Beam': 'Beam Steering Direction',
  'Episenter & Elips Error': 'Epicenter & Error Ellipse',
  'Geser Beam Azimut untuk Menguji Gap': 'Adjust Beam Azimuth to Test Gap',
  'Celah Azimut (Azimuthal Gap)': 'Azimuthal Gap',
  'Streaming SeedLink': 'SeedLink Streaming',
  'StationXML & QuakeML': 'StationXML & QuakeML',

  // Bab 6: Triangulasi & Magnitudo
  'Episenter Terlokasi': 'Located Epicenter',
  'Permukaan Bumi (4 Stasiun)': 'Earth Surface (4 Stations)',
  'Mw 5,0': 'Mw 5.0',
  'Patahan ~3×2 km': 'Rupture ~3×2 km',
  'Mw 7,0 (1.000× Energi)': 'Mw 7.0 (1,000× Energy)',
  'Patahan ~45×20 km': 'Rupture ~45×20 km',
  'Mw 8,5+ (Megathrust)': 'Mw 8.5+ (Megathrust)',
  'Ratusan km · ML/mb Jenuh': 'Hundreds of km · ML/mb Saturated',

  // Bab 7: Beachball, Hodogram & Tomografi
  'Bola Fokus 3D (Beachball)': '3D Focal Sphere (Beachball)',
  'Merah = Kompresi (+)': 'Red = Compression (+)',
  'Lempeng Subduksi Dingin': 'Cold Subducting Slab',
  'Anomali Vp Cepat (+)': 'Fast Vp Anomaly (+)',
  'Kantong Magma Panas': 'Hot Magma Chamber',
  'Anomali Vp Lambat (−)': 'Slow Vp Anomaly (−)',
  'Z (Vertikal)': 'Z (Vertical)',
  'N–S (Utara)': 'N–S (North)',
  'E–W (Timur)': 'E–W (East)',
  'Hodogram P (Biru Linear) vs S (Merah)': 'Hodogram P (Blue Linear) vs S (Red)',
  'Tentukan Sudut Datang & Polarisasi': 'Determine Incidence & Polarization',
  'Akar Pegunungan (Moho Dalam)': 'Mountain Root (Deep Moho)',
  'Tebal Kerak ≈ 40–55 km': 'Crust Thickness ≈ 40–55 km',
  'Konversi Fase P→S': 'P→S Phase Conversion',
  'Konversi P → Ps': 'P → Ps Conversion',
  'Jeda tPs − tP = Ketebalan Kerak': 'Delay tPs − tP = Crustal Thickness',

  // Bab 8: Gunung Berapi, H/V & EEWS
  'Sumber Megathrust': 'Megathrust Source',
  'Cekungan Pesisir (ShakeMap)': 'Coastal Basin (ShakeMap)',
  'Stratovolcano Aktif': 'Active Stratovolcano',
  'Gedung Rendah (2 Lt)': 'Low-Rise Building (2 Fl)',
  'f₀ Tinggi (~4–6 Hz)': 'High f₀ (~4–6 Hz)',
  'Gedung Sedang (6 Lt)': 'Mid-Rise Building (6 Fl)',
  'f₀ Sedang (~1,5 Hz)': 'Mid f₀ (~1.5 Hz)',
  'Gedung Tinggi (12 Lt)': 'High-Rise Building (12 Fl)',
  'f₀ Rendah (~0,6 Hz)': 'Low f₀ (~0.6 Hz)',
  'Sensor Pesisir EEWS': 'Coastal EEWS Sensor',
  'Deteksi Onset Gelombang P': 'P-Wave Onset Detection',
  'Sirine & Kota': 'Siren & City',
  'Menunggu Waktu Jeda P–S': 'Waiting for P–S Lead Time',
  'RESONANSI KUAT di Tanah Lunak!': 'STRONG RESONANCE in Soft Soil!',
  'GELOMBANG S TIBA!': 'S-WAVE ARRIVING!',
  'PERINGATAN DINI AKTIF (P Terdeteksi)': 'EARLY WARNING ACTIVE (P Detected)',
  'Siaga Normal': 'Normal Standby',

  // Label tambahan extraScenesA & extraScenesB
  'Konvergen (Subduksi)': 'Convergent (Subduction)',
  'Divergen (MOR)': 'Divergent (MOR)',
  'Transform (Geser)': 'Transform (Strike-Slip)',
  'Zona Asperity Terkunci': 'Locked Asperity Zone',
  'Stasiun GPS Deformasi': 'GPS Deformation Station',
  'Batas Moho (~35 km)': 'Moho Boundary (~35 km)',
  'Vp 6,0 → 8,0 km/s': 'Vp 6.0 → 8.0 km/s',
  'Refraksi Kritis (Pn)': 'Critical Refraction (Pn)',
  'Stasiun Jauh': 'Distant Station',
  'Gelombang Permukaan': 'Surface Waves',
  'Gelombang Love (LQ)': 'Love Wave (LQ)',
  'Gelombang Rayleigh (LR)': 'Rayleigh Wave (LR)',
  'Gerak Geser Horizontal Tegak Lurus Rambat': 'Horizontal Shear Perpendicular to Propagation',
  'Gerak Elips Mundur (Retrograde) Bidang Vertikal': 'Retrograde Elliptical Vertical Motion',
  'Pier Beton Terpisah': 'Decoupled Concrete Pier',
  'Isolasi Termal & Barometrik': 'Thermal & Barometric Insulation',
  'Goyangan Pohon & Angin': 'Tree Sway & Wind',
  'Sensor Permukaan Terbuka': 'Exposed Surface Sensor',
  'Lokasi Terlindung / Borehole': 'Sheltered / Borehole Site',
  'Sinkronisasi GNSS/GPS': 'GNSS/GPS Time Sync',
  'Stasiun Terpencil': 'Remote Station',
  'Satelit VSAT / Telemetri': 'VSAT Satellite / Telemetry',
  'Pusat Data FDSN': 'FDSN Data Center',
  'Hiposenter 3D (Fokus)': '3D Hypocenter (Focus)',
};

export function translateLabel3D(text: string, lang: Language): string {
  if (lang === 'id' || !text) return text;
  if (LABEL_3D_MAP[text]) return LABEL_3D_MAP[text];

  // Pola dinamis berparameter
  if (text.startsWith('Kedalaman ')) {
    return text.replace('Kedalaman ', 'Depth ');
  }
  if (text.startsWith('Jarak Δ = ')) {
    return text.replace('Jarak Δ = ', 'Distance Δ = ');
  }
  if (text.startsWith('Mode: Gelombang ')) {
    const mode = text.replace('Mode: Gelombang ', '').trim();
    return `Mode: ${mode} Wave`;
  }
  if (text.startsWith('Redaman ζ = ')) {
    return text.replace('Redaman ζ = ', 'Damping ζ = ');
  }
  if (text.startsWith('Tegangan ')) {
    return text
      .replace('Tegangan ', 'Stress ')
      .replace('Hampir Patah!', 'Near Rupture!')
      .replace('Terkunci', 'Locked');
  }
  if (text.startsWith('Gap ≈ ')) {
    return text
      .replace('Timpang (Error Besar)', 'Poor (Large Error)')
      .replace('Baik (Terkendali)', 'Good (Constrained)');
  }
  if (text.includes(' · Kedalaman ')) {
    return text
      .replace('GRANIT', 'GRANITE')
      .replace('SEDIMEN', 'SEDIMENT')
      .replace('ALUVIAL', 'ALLUVIAL')
      .replace('Kedalaman ', 'Depth ');
  }
  if (text.startsWith('MMI ')) {
    return text
      .replace('(granit)', '(granite)')
      .replace('(sedimen)', '(sediment)')
      .replace('(aluvial)', '(alluvial)')
      .replace('(batuan)', '(bedrock)')
      .replace('(lunak)', '(soft soil)');
  }
  if (text.startsWith('Stabilitas < ')) {
    return text.replace('Stabilitas < ', 'Stability < ').replace('/hari', '/day').replace(',', '.');
  }
  if (text.startsWith('Bidang Sesar')) {
    return text.replace('Bidang Sesar (Slip)', 'Fault Plane (Slip)').replace('Bidang Sesar', 'Fault Plane');
  }
  return text
    .replaceAll('Stasiun ', 'Station ')
    .replaceAll('Patahan ', 'Rupture ')
    .replaceAll('Gelombang ', 'Wave ')
    .replaceAll('Lempeng ', 'Plate ')
    .replaceAll('dtk', 's')
    .replaceAll('Lt)', 'Fl)');
}

export function translateSeismoLabel(text: string, lang: Language): string {
  if (lang === 'id' || !text) return text;

  const exact: Record<string, string> = {
    'BHZ (Vertikal)': 'BHZ (Vertical)',
    'BHN (Utara–Selatan)': 'BHN (North–South)',
    'BHE (Timur–Barat)': 'BHE (East–West)',
    'Permukaan (Kota/Pesisir)': 'Surface (City/Coast)',
    'Kontrol': 'Control',
    'Stasiun Aktif': 'Active Station',
    'Gempa Lemah': 'Weak Quake',
    'Gerakan Tanah Asli': 'True Ground Motion',
    'Referensi': 'Reference',
    'Aliasing Terdeteksi': 'Aliasing Detected',
    'Nyquist Aman': 'Nyquist Safe',
    'Sensor A1 (Tunggal)': 'Sensor A1 (Single)',
    'Sensor A5 (Tunggal)': 'Sensor A5 (Single)',
    'Derau tinggi': 'High noise',
    'Hasil Beamforming (9 Sensor)': 'Beamforming Output (9 Sensors)',
    'Puncak Beam': 'Beam Peak',
    'Sinyal Mentah (Raw)': 'Raw Signal',
    'Derau laut + kota': 'Ocean + city noise',
    'Stasiun Barat (NET-W)': 'West Station (NET-W)',
    'Stasiun Utara (NET-N)': 'North Station (NET-N)',
    'Stasiun Timur (NET-E)': 'East Station (NET-E)',
    'Timpang': 'Skewed',
    'Baik': 'Good',
    'Error Besar': 'Large Error',
    'Terkendali': 'Constrained',
    'Gelombang Permukaan': 'Surface Waves',
    'Batuan Keras (Referensi)': 'Hard Rock (Reference)',
    'Pos Lereng (EHZ)': 'Slope Station (EHZ)',
    'Atenuasi jarak': 'Distance attenuation',
    'Lempeng Dingin (+Vp)': 'Cold Slab (+Vp)',
    'Tiba lebih cepat': 'Faster arrival',
    'P Cepat': 'Fast P',
    'Kantong Magma (−Vp)': 'Magma Chamber (−Vp)',
    'P Lambat': 'Slow P',
    'Konversi Moho': 'Moho Conversion',
    'Batuan Dasar (4–6 Hz)': 'Bedrock (4–6 Hz)',
    'Gedung Rendah': 'Low-Rise Bldg',
    'Sensor Pesisir (Det. P)': 'Coastal Sensor (P)',
    'Sirine @ t=8 dtk': 'Siren @ t=8 s',
    'P · Sirine': 'P · Siren',
    'Kota Pesisir (Tiba S)': 'Coastal City (S Arrival)',
    'Gelombang Tsunami': 'Tsunami Wave',
    'Jeda P–S 12 dtk': '12 s P–S Lead Time',
    'S Tiba': 'S Arrives',
  };
  if (exact[text]) return exact[text];

  return text
    .replace('Respons Analog', 'Analog Response')
    .replace('Sinyal Digital', 'Digital Signal')
    .replace('Sinyal Terfilter', 'Filtered Signal')
    .replace('Kawah Puncak', 'Summit Crater')
    .replace('Pos Gunung Api', 'Volcano Station')
    .replace('Pos Pesisir', 'Coastal Station')
    .replace('Cekungan', 'Basin')
    .replace('Resonansi', 'Resonance')
    .replace('Kompresi +', 'Compression +')
    .replace('Dilatasi −', 'Dilation −')
    .replace('Tunda ', 'Delay ')
    .replace('dtk', 's')
    .replace('granit', 'granite')
    .replace('sedimen', 'sediment')
    .replace('aluvial', 'alluvial')
    .replace('batuan', 'bedrock')
    .replace('lunak', 'soft soil')
    .replace('tenang', 'quiet')
    .replace('guguran', 'rockfall');
}

export function translateShadowStatus(
  status: { zone: string; title: string; description: string },
  lang: Language
): { title: string; description: string } {
  if (lang === 'id') return { title: status.title, description: status.description };
  if (status.zone === 'p_shadow') {
    return {
      title: 'P & S Wave Shadow Zone (103°–142°)',
      description:
        'Direct P waves refract sharply into the liquid outer core, while S waves stop completely because liquids cannot sustain shear stress.',
    };
  }
  if (status.zone === 'core_focus') {
    return {
      title: 'Core Focus & S Shadow Zone (142°–180°)',
      description:
        'PKP and PKIKP core phases reappear strongly due to refractive focusing through the liquid outer core and solid inner core. Direct S waves remain absent.',
    };
  }
  return {
    title: 'Direct Arrival Zone (0°–103°)',
    description:
      'Stations receive direct P and S body waves through the mantle, followed by core–mantle reflections (PcP/ScS) and surface waves (Love/Rayleigh).',
  };
}

export function translatePsdLabel(label: string, lang: Language): string {
  if (lang === 'id') return label;
  if (label.includes('Tinggi (Mendekati NLNM)')) return 'High Observatory Quality (Near NLNM)';
  if (label.includes('Derau Tinggi')) return 'High Noise (Near / Exceeding NHNM)';
  return 'Moderate Quality (Between NLNM & NHNM)';
}

export function translateMagnitudeNote(baseMw: number, noteId: string, lang: Language): string {
  if (lang === 'id') return noteId;
  if (baseMw >= 8.0) {
    return 'ML, mb, and Ms suffer severe saturation. Use Moment Magnitude (Mw) as the primary reference.';
  }
  if (baseMw >= 6.8) {
    return 'Local scale ML and body-wave scale mb begin saturating for large earthquake energy.';
  }
  return 'Magnitude scales remain aligned and unsaturated.';
}

export function translateFaultMechanism(rakeDeg: number, idLabel: string, lang: Language): string {
  if (lang === 'id') return idLabel;
  const r = (((rakeDeg + 180) % 360) + 360) % 360 - 180;
  if (r >= -30 && r <= 30) return 'Left-Lateral Strike-Slip (Sinistral)';
  if (r >= 150 || r <= -150) return 'Right-Lateral Strike-Slip (Dextral)';
  if (r > 30 && r < 150) return 'Reverse / Thrust Fault';
  return 'Normal Fault';
}

export function translateTsunamiReason(potential: 'tidak' | 'waspada' | 'tinggi', idReason: string, lang: Language): string {
  if (lang === 'id') return idReason;
  if (potential === 'tinggi') {
    return 'Meets primary tectonic tsunami criteria: shallow submarine earthquake (< 70 km) and large magnitude (≥ 7.5 Mw) displacing the water column.';
  }
  if (potential === 'waspada') {
    return 'Capable of generating a small-to-moderate local tsunami along nearby subduction coastlines.';
  }
  return 'Magnitude is insufficient (< 6.5 Mw) or focal depth is too deep to significantly displace the ocean water column.';
}
