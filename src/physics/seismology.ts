import type {
  BedrockType,
  FilterMode,
  LabState,
  PsdCurve,
  SeismogramChannel,
  VolcanoActivity,
} from '../types';

/**
 * Modul matematika geofisika murni (standar NMSOP-2 / IASPEI disederhanakan)
 * Tanpa ketergantungan React atau Three.js agar kalkulasi cepat & mudah diuji.
 */

export const DEG_TO_RAD = Math.PI / 180;
export const RAD_TO_DEG = 180 / Math.PI;
export const EARTH_RADIUS_KM = 6371;

export interface PhaseArrival {
  name: string;
  timeSec: number;
  color: string;
  category: 'kerak' | 'mantel' | 'inti' | 'kedalaman' | 'permukaan';
}

export interface SumatraStation {
  id: string;
  name: string;
  region: string;
  xKm: number; // +X = Timur
  yKm: number; // +Y = Utara
  azimuthDeg: number;
  trueDistKm: number;
  trueTp: number;
  trueTs: number;
  trueTpP: number;
  maxAmpMm: number;
}

// Koordinat regional Sumatra Utara (studi kasus Bab 6)
// Pusat gempa sebenarnya terletak di lepas pantai barat Simeulue/Nias
export const SUMATRA_TRUE_EVENT = {
  xKm: -105,
  yKm: 18,
  depthKm: 28,
  originTimeSec: 6.0,
  trueMw: 6.4,
};

const RAW_SUMATRA_STATIONS: Array<{
  id: string;
  name: string;
  region: string;
  xKm: number;
  yKm: number;
}> = [
  { id: 'MNSI', name: 'MNSI', region: 'Aceh Singkil', xKm: -32, yKm: 92 },
  { id: 'LHMI', name: 'LHMI', region: 'Lhokseumawe', xKm: 75, yKm: 140 },
  { id: 'BKNI', name: 'BKNI', region: 'Bangkinang', xKm: 118, yKm: -76 },
  { id: 'BSI', name: 'BSI', region: 'Banda Aceh', xKm: -52, yKm: 165 },
];

export const SUMATRA_STATIONS: SumatraStation[] = RAW_SUMATRA_STATIONS.map((st) => {
  const dx = st.xKm - SUMATRA_TRUE_EVENT.xKm;
  const dy = st.yKm - SUMATRA_TRUE_EVENT.yKm;
  const epiDistKm = Math.hypot(dx, dy);
  const hypoDistKm = Math.hypot(epiDistKm, SUMATRA_TRUE_EVENT.depthKm);
  // Kecepatan kerak/mantel atas regional Sumatra: Vp ≈ 6.4 km/s, Vs ≈ 3.68 km/s
  const vp = 6.4;
  const vs = 3.68;
  const trueTp = SUMATRA_TRUE_EVENT.originTimeSec + hypoDistKm / vp;
  const trueTs = SUMATRA_TRUE_EVENT.originTimeSec + hypoDistKm / vs;
  // Fase kedalaman pP-P ≈ 2 * h * cos(i) / Vp_crust
  const trueTpP = trueTp + (2 * SUMATRA_TRUE_EVENT.depthKm * 0.85) / 6.0;
  // Amplitudo ML disimulasikan konsisten untuk Mw ~6.4
  const maxAmpMm = Number(
    (Math.pow(10, 6.28 - 1.11 * Math.log10(epiDistKm) - 0.00189 * epiDistKm - 2.09)).toFixed(2)
  );
  const azimuthDeg = (Math.atan2(dx, dy) * RAD_TO_DEG + 360) % 360;
  return {
    ...st,
    azimuthDeg: Number(azimuthDeg.toFixed(1)),
    trueDistKm: Number(epiDistKm.toFixed(1)),
    trueTp: Number(trueTp.toFixed(2)),
    trueTs: Number(trueTs.toFixed(2)),
    trueTpP: Number(trueTpP.toFixed(2)),
    maxAmpMm,
  };
});

/**
 * Kurva waktu tempuh IASPEI disederhanakan (dalam detik) untuk jarak episenter 0° - 180°.
 * Menghormati Zona Bayangan S (103° - 180°) dan Zona Bayangan P (103° - 142°).
 */
export function computeIaspeiArrivals(distanceDeg: number, depthKm = 33): PhaseArrival[] {
  const d = Math.max(0.5, Math.min(180, distanceDeg));
  const distKm = d * 111.195;
  const depthFactor = depthKm / 33;
  const arrivals: PhaseArrival[] = [];

  if (d <= 12) {
    arrivals.push({
      name: 'Pg',
      timeSec: distKm / 6.0 + depthKm * 0.05,
      color: '#38bdf8',
      category: 'kerak',
    });
    arrivals.push({
      name: 'Sg',
      timeSec: distKm / 3.5 + depthKm * 0.09,
      color: '#f43f5e',
      category: 'kerak',
    });
  }

  if (d >= 1.5 && d <= 16) {
    arrivals.push({
      name: 'Pn',
      timeSec: 6.5 + distKm / 8.05 - depthKm * 0.05,
      color: '#0ea5e9',
      category: 'kerak',
    });
    arrivals.push({
      name: 'Sn',
      timeSec: 11.2 + distKm / 4.55 - depthKm * 0.09,
      color: '#fb7185',
      category: 'kerak',
    });
  }

  // Fase mantel P dan S (terhenti pada batas inti-mantel ~103°)
  if (d <= 103) {
    const tP = 0.075 * distKm / Math.pow(1 + d * 0.0115, 0.72) + 2.5 * depthFactor;
    const tS = tP * 1.79;
    arrivals.push({ name: 'P', timeSec: tP, color: '#38bdf8', category: 'mantel' });
    if (d >= 10) {
      arrivals.push({
        name: 'pP',
        timeSec: tP + 0.25 * depthKm,
        color: '#7dd3fc',
        category: 'kedalaman',
      });
      arrivals.push({
        name: 'sP',
        timeSec: tP + 0.36 * depthKm,
        color: '#bae6fd',
        category: 'kedalaman',
      });
    }
    arrivals.push({ name: 'S', timeSec: tS, color: '#f43f5e', category: 'mantel' });
  }

  // Pantulan mantel PP dan SS
  if (d >= 30) {
    const halfP = 0.075 * (distKm / 2) / Math.pow(1 + (d / 2) * 0.0115, 0.72) + 2.5;
    arrivals.push({ name: 'PP', timeSec: halfP * 2.02, color: '#0284c7', category: 'mantel' });
    arrivals.push({ name: 'SS', timeSec: halfP * 3.62, color: '#e11d48', category: 'mantel' });
  }

  // Pantulan batas inti-mantel PcP & ScS
  if (d <= 95) {
    const chordCmb = Math.sqrt(
      Math.pow(2 * 6371, 2) * Math.sin((d * DEG_TO_RAD) / 2) ** 2 + Math.pow(2891, 2) * 4
    );
    arrivals.push({ name: 'PcP', timeSec: chordCmb / 10.6, color: '#a78bfa', category: 'inti' });
    arrivals.push({ name: 'ScS', timeSec: chordCmb / 5.75, color: '#c084fc', category: 'inti' });
  }

  // Fase inti luar cair & inti dalam padat (setelah zona bayangan P di >= 142°)
  if (d >= 110) {
    // PKIKP menembus inti dalam padat
    const tPKIKP = 1110 + (d - 110) * 1.65;
    arrivals.push({ name: 'PKIKP', timeSec: tPKIKP, color: '#f59e0b', category: 'inti' });
  }
  if (d >= 142) {
    const tPKP = 1170 + (d - 142) * 2.4;
    arrivals.push({ name: 'PKP', timeSec: tPKP, color: '#fbbf24', category: 'inti' });
  }
  // Gelombang S berubah menjadi P saat masuk inti luar cair lalu kembali menjadi S (SKS)
  if (d >= 82 && d <= 145) {
    const tSKS = 1360 + (d - 82) * 4.2;
    arrivals.push({ name: 'SKS', timeSec: tSKS, color: '#fb923c', category: 'inti' });
  }

  // Gelombang permukaan Love & Rayleigh (menjalar di permukaan)
  const tLove = distKm / 4.35;
  const tRayleigh = distKm / 3.9;
  arrivals.push({ name: 'Love (LQ)', timeSec: tLove, color: '#34d399', category: 'permukaan' });
  arrivals.push({ name: 'Rayleigh (LR)', timeSec: tRayleigh, color: '#10b981', category: 'permukaan' });

  return arrivals.sort((a, b) => a.timeSec - b.timeSec);
}

export function getShadowZoneStatus(distanceDeg: number): {
  zone: 'normal' | 'p_shadow' | 's_shadow_only' | 'core_focus';
  title: string;
  description: string;
} {
  if (distanceDeg > 103 && distanceDeg < 142) {
    return {
      zone: 'p_shadow',
      title: 'Zona Bayangan Gelombang P & S (103°–142°)',
      description:
        'Gelombang P langsung terbias kuat ke dalam inti luar cair, sementara gelombang S terhenti total karena zat cair tidak mampu menahan tegangan geser.',
    };
  }
  if (distanceDeg >= 142) {
    return {
      zone: 'core_focus',
      title: 'Zona Inti & Bayangan S (142°–180°)',
      description:
        'Fase inti PKP dan PKIKP muncul kembali dengan amplitudo kuat akibat fokus pembiasan inti luar cair dan inti dalam padat. Gelombang S langsung tetap tidak hadir.',
    };
  }
  return {
    zone: 'normal',
    title: 'Zona Penerimaan Langsung (0°–103°)',
    description:
      'Stasiun menerima gelombang badan langsung P dan S melalui mantel bumi, diikuti pantulan batas inti-mantel (PcP/ScS) dan gelombang permukaan (Love/Rayleigh).',
  };
}

/**
 * Kurva Model Derau Standar Peterson (1993) — disederhanakan dari tabel NMSOP-2 Ch. 4
 * Mengembalikan daya spektral percepatan dalam dB rel. (m/s^2)^2 / Hz.
 */
const NLNM_POINTS: Array<[number, number]> = [
  [0.1, -162],
  [0.2, -166],
  [0.5, -165],
  [1.0, -166],
  [2.5, -160],
  [4.0, -150],
  [6.0, -141],
  [8.0, -152],
  [14.0, -146],
  [20.0, -165],
  [40.0, -177],
  [100.0, -184],
  [300.0, -185],
  [1000.0, -180],
];

const NHNM_POINTS: Array<[number, number]> = [
  [0.1, -91],
  [0.2, -97],
  [0.5, -108],
  [1.0, -116],
  [2.5, -107],
  [4.0, -98],
  [6.0, -97],
  [8.0, -105],
  [14.0, -104],
  [20.0, -118],
  [40.0, -135],
  [100.0, -139],
  [300.0, -131],
  [1000.0, -120],
];

function interpLogPeriod(period: number, points: Array<[number, number]>): number {
  const lp = Math.log10(Math.max(points[0][0], Math.min(points[points.length - 1][0], period)));
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i][0];
    const p1 = points[i + 1][0];
    if (period >= p0 && period <= p1) {
      const t = (lp - Math.log10(p0)) / (Math.log10(p1) - Math.log10(p0));
      return points[i][1] + t * (points[i + 1][1] - points[i][1]);
    }
  }
  return points[points.length - 1][1];
}

export function computePetersonPsd(
  bedrock: BedrockType,
  coastDistanceKm: number,
  roadDistanceKm: number,
  vaultDepthM: number
): PsdCurve {
  const periods: number[] = [];
  const nlnmDb: number[] = [];
  const nhnmDb: number[] = [];
  const stationDb: number[] = [];

  const bedrockPenalty = bedrock === 'granit' ? 0 : bedrock === 'sedimen' ? 14 : 26;
  const vaultAttenuation = Math.min(28, vaultDepthM * 0.24);
  const coastBoost = 22 * Math.exp(-coastDistanceKm / 35);
  const roadBoost = 32 * Math.exp(-roadDistanceKm / 3.2);

  for (let i = 0; i <= 52; i++) {
    const period = Math.pow(10, -1 + (i / 52) * 4); // 0.1s .. 1000s
    const freq = 1 / period;
    const low = interpLogPeriod(period, NLNM_POINTS);
    const high = interpLogPeriod(period, NHNM_POINTS);

    // Puncak mikroseismik laut sekunder (~6s / 0.16Hz) dan primer (~14s)
    const marinePeak =
      coastBoost * Math.exp(-Math.pow((Math.log10(period) - Math.log10(6)) / 0.22, 2)) +
      0.45 * coastBoost * Math.exp(-Math.pow((Math.log10(period) - Math.log10(14)) / 0.22, 2));

    // Derau budaya / lalu lintas dominan di atas 1 Hz (period < 1s)
    const culturalWeight = freq > 0.6 ? Math.min(1, (freq - 0.6) / 3.5) : 0;
    const culturalNoise = roadBoost * culturalWeight * (bedrock === 'granit' ? 0.55 : 1.0);

    // Derau atmosfer / angin periode panjang (> 20s) berkurang drastis di dalam vault/borehole
    const longPeriodWeight = period > 20 ? Math.min(1, (Math.log10(period) - 1.3) / 1.1) : 0;
    const thermalNoise = Math.max(0, 22 - vaultAttenuation * 0.9) * longPeriodWeight;

    // Sedimen melunakkan kekakuan tanah dan menaikkan lantai derau
    const baseLevel =
      low +
      4 +
      bedrockPenalty * (period < 10 ? 0.75 : 0.45) -
      vaultAttenuation * (period < 2 ? 0.5 : 0.32);

    const val = Math.max(low + 1.5, Math.min(high + 8, baseLevel + marinePeak + culturalNoise + thermalNoise));

    periods.push(Number(period.toFixed(3)));
    nlnmDb.push(Number(low.toFixed(1)));
    nhnmDb.push(Number(high.toFixed(1)));
    stationDb.push(Number(val.toFixed(1)));
  }

  const label =
    bedrock === 'granit' && vaultDepthM >= 30 && roadDistanceKm >= 5
      ? 'Kualitas Observatorium Tinggi (Mendekati NLNM)'
      : bedrock === 'aluvial' || roadDistanceKm < 1.2
        ? 'Derau Tinggi (Mendekati / Melewati NHNM)'
        : 'Kualitas Menengah (Antara NLNM & NHNM)';

  return { periods, nlnmDb, nhnmDb, stationDb, label };
}

/**
 * Simulasi respons osilator harmonik teredam untuk seismometer (Bab 4)
 * Menunjukkan efek Kurang Teredam, Teredam Kritis (0.707), dan Terlalu Teredam,
 * serta distorsi aliasing saat Sampling Rate terlalu rendah dibanding sinyal input.
 */
export function simulateSeismometerResponse(
  dampingRatio: number,
  naturalFreqHz: number,
  samplingRateHz: number,
  includeCalibrationPulse: boolean,
  durationSec = 20
): {
  groundTrace: number[];
  sensorTrace: number[];
  sampledTrace: number[];
  nyquistHz: number;
  isAliased: boolean;
} {
  const dt = 0.02; // 50 Hz internal ground truth
  const steps = Math.floor(durationSec / dt);
  const groundTrace: number[] = [];
  const sensorTrace: number[] = [];
  const wn = 2 * Math.PI * naturalFreqHz;

  let x = 0; // relative mass displacement
  let v = 0;

  for (let i = 0; i < steps; i++) {
    const t = i * dt;
    // Gelombang input gabungan (frekuensi dominan 2.4 Hz + 6.5 Hz untuk memperjelas aliasing)
    let accGround = 0;
    if (includeCalibrationPulse) {
      // Sinyal step/pulsa kalibrasi pada t = 3s..7s
      if (t >= 3 && t < 3.6) accGround = 1.0;
      else if (t >= 8 && t < 8.6) accGround = -1.0;
      else if (t >= 12 && t < 18) accGround = 0.65 * Math.sin(2 * Math.PI * 1.2 * (t - 12));
    } else {
      const env = t > 2 ? Math.exp(-Math.pow((t - 6.5) / 2.2, 2)) : 0;
      const hfEnv = t > 4 ? Math.exp(-Math.pow((t - 10.5) / 1.8, 2)) : 0;
      accGround = env * Math.sin(2 * Math.PI * 1.8 * t) + 0.55 * hfEnv * Math.sin(2 * Math.PI * 6.5 * t);
    }

    // Persamaan gerak relatif: x'' + 2*zeta*wn*x' + wn^2*x = -accGround
    const aRel = -accGround - 2 * dampingRatio * wn * v - wn * wn * x;
    v += aRel * dt;
    x += v * dt;

    groundTrace.push(accGround);
    sensorTrace.push(Math.max(-2.0, Math.min(2.0, -x * (wn * wn) * 0.9)));
  }

  // Sampel ulang ke samplingRateHz untuk memperlihatkan efek Nyquist & Aliasing
  const sampleIntervalSteps = Math.max(1, Math.round(1 / (samplingRateHz * dt)));
  const sampledTrace: number[] = [];
  for (let i = 0; i < steps; i++) {
    const holdIdx = Math.floor(i / sampleIntervalSteps) * sampleIntervalSteps;
    sampledTrace.push(sensorTrace[holdIdx] ?? 0);
  }

  const nyquistHz = samplingRateHz / 2;
  const maxSignalFreq = includeCalibrationPulse ? 2.5 : 6.5;
  const isAliased = nyquistHz < maxSignalFreq;

  return { groundTrace, sensorTrace, sampledTrace, nyquistHz, isAliased };
}

/**
 * Kalkulasi Beamforming Array Seismik 9 Sensor (Bab 5)
 * Mengembalikan penguatan SNR (dB) berdasarkan selisih steering Back-Azimuth dan Slowness.
 */
export const ARRAY_SENSORS_KM: Array<{ id: string; x: number; y: number }> = [
  { id: 'A0', x: 0, y: 0 },
  { id: 'A1', x: 0.9, y: 0.0 },
  { id: 'A2', x: -0.45, y: 0.78 },
  { id: 'A3', x: -0.45, y: -0.78 },
  { id: 'A4', x: 1.9, y: 0.65 },
  { id: 'A5', x: 0.65, y: 1.9 },
  { id: 'A6', x: -1.6, y: 1.2 },
  { id: 'A7', x: -1.7, y: -1.1 },
  { id: 'A8', x: 0.9, y: -1.8 },
];

export function computeBeamformingMetrics(
  trueAzDeg: number,
  trueSlowness: number,
  steerAzDeg: number,
  steerSlowness: number
): {
  azimuthErrorDeg: number;
  slownessError: number;
  coherence: number; // 0 .. 1
  snrGainDb: number;
  delaysSec: number[];
} {
  const trueAz = trueAzDeg * DEG_TO_RAD;
  const steerAz = steerAzDeg * DEG_TO_RAD;
  const sxTrue = -trueSlowness * Math.sin(trueAz);
  const syTrue = -trueSlowness * Math.cos(trueAz);
  const sxSteer = -steerSlowness * Math.sin(steerAz);
  const sySteer = -steerSlowness * Math.cos(steerAz);

  const delaysSec = ARRAY_SENSORS_KM.map((s) => Number((s.x * sxSteer + s.y * sySteer).toFixed(3)));
  const dsx = sxTrue - sxSteer;
  const dsy = syTrue - sySteer;
  const refFreq = 1.6; // Hz

  let sumRe = 0;
  let sumIm = 0;
  for (const s of ARRAY_SENSORS_KM) {
    const phase = 2 * Math.PI * refFreq * (s.x * dsx + s.y * dsy);
    sumRe += Math.cos(phase);
    sumIm += Math.sin(phase);
  }
  const coherence = Math.hypot(sumRe, sumIm) / ARRAY_SENSORS_KM.length;
  const rawAzDiff = Math.abs(((trueAzDeg - steerAzDeg + 540) % 360) - 180);
  const slowErr = Math.abs(trueSlowness - steerSlowness);
  // Ideal array gain for N=9 is 10*log10(9) = 9.54 dB
  const snrGainDb = 10 * Math.log10(Math.max(1, 1 + 8 * coherence * coherence));

  return {
    azimuthErrorDeg: Number(rawAzDiff.toFixed(1)),
    slownessError: Number(slowErr.toFixed(3)),
    coherence: Number(coherence.toFixed(3)),
    snrGainDb: Number(snrGainDb.toFixed(2)),
    delaysSec,
  };
}

/**
 * Perhitungan Jarak Episentrum dari selisih tS - tP (Metode Wadati disederhanakan)
 * dan kalkulasi magnitudo standar IASPEI (ML, mb, Ms, Mw).
 */
export function estimateDistanceKmFromTsTp(dtSec: number, vp = 6.4, vs = 3.68): number {
  if (dtSec <= 0) return 0;
  const factor = (vp * vs) / (vp - vs);
  return Number((dtSec * factor).toFixed(1));
}

export function estimateDepthFromPpP(tPpMinusP: number, vpCrust = 6.0): number {
  if (tPpMinusP <= 0) return 0;
  return Number(((tPpMinusP * vpCrust) / (2 * 0.85)).toFixed(1));
}

export function computeMagnitudes(baseMw: number): {
  ml: number;
  mb: number;
  ms: number;
  mw: number;
  energyJoulesExp: number;
  note: string;
} {
  // Memperlihatkan saturasi realistis skala ML (>6.8), mb (>6.5), dan Ms (>8.2)
  const ml = baseMw <= 6.2 ? baseMw - 0.05 : 6.15 + Math.log10(1 + (baseMw - 6.2) * 2.1);
  const mb = baseMw <= 5.8 ? baseMw - 0.1 : 5.7 + Math.log10(1 + (baseMw - 5.8) * 1.45);
  const ms = baseMw <= 7.8 ? baseMw - 0.08 : 7.72 + Math.log10(1 + (baseMw - 7.8) * 1.8);
  const energyJoulesExp = 1.5 * baseMw + 4.8; // log10(E) Gutenberg-Richter

  let note = 'Skala magnitudo masih selaras dan belum jenuh.';
  if (baseMw >= 8.0) {
    note = 'ML, mb, dan Ms mengalami saturasi berat. Gunakan Mw (Magnitudo Momen) sebagai acuan utama.';
  } else if (baseMw >= 6.8) {
    note = 'Skala lokal ML dan mb mulai mengalami kejenuhan (saturasi) terhadap energi gempa besar.';
  }

  return {
    ml: Number(ml.toFixed(2)),
    mb: Number(mb.toFixed(2)),
    ms: Number(ms.toFixed(2)),
    mw: Number(baseMw.toFixed(2)),
    energyJoulesExp: Number(energyJoulesExp.toFixed(1)),
    note,
  };
}

/**
 * Proyeksi stereografis Mekanisme Fokus (Beachball / Double-Couple) berdasarkan
 * Strike, Dip, dan Rake (Aki & Richards, 1980).
 * Mengembalikan nilai radiasi gelombang P (>0 = Kompresi / '+', <0 = Dilatasi / '-').
 */
export function computeFocalPolarity(
  strikeDeg: number,
  dipDeg: number,
  rakeDeg: number,
  azimuthDeg: number,
  takeoffDeg: number
): number {
  const s = strikeDeg * DEG_TO_RAD;
  const d = dipDeg * DEG_TO_RAD;
  const l = rakeDeg * DEG_TO_RAD;
  const az = azimuthDeg * DEG_TO_RAD;
  const ih = takeoffDeg * DEG_TO_RAD;

  // Vektor normal bidang sesar (n) & vektor slip (u) dalam koordinat (N, E, D)
  const nN = -Math.sin(d) * Math.sin(s);
  const nE = Math.sin(d) * Math.cos(s);
  const nD = -Math.cos(d);

  const uN = Math.cos(l) * Math.cos(s) + Math.cos(d) * Math.sin(l) * Math.sin(s);
  const uE = Math.cos(l) * Math.sin(s) - Math.cos(d) * Math.sin(l) * Math.cos(s);
  const uD = -Math.sin(l) * Math.sin(d);

  // Vektor arah sinar keluar dari hiposenter (gamma) dalam (N, E, D)
  const gN = Math.sin(ih) * Math.cos(az);
  const gE = Math.sin(ih) * Math.sin(az);
  const gD = Math.cos(ih);

  const dotN = nN * gN + nE * gE + nD * gD;
  const dotU = uN * gN + uE * gE + uD * gD;

  // Polaritas gelombang P sebanding dengan 2 * (g·n) * (g·u)
  return 2 * dotN * dotU;
}

export function classifyFaultMechanism(rakeDeg: number): string {
  const r = ((rakeDeg + 180) % 360 + 360) % 360 - 180;
  if (r >= -30 && r <= 30) return 'Sesar Geser Mendatar Mengiri (Sinistral)';
  if (r >= 150 || r <= -150) return 'Sesar Geser Mendatar Menganan (Dekstral)';
  if (r > 30 && r < 150) return 'Sesar Naik / Anjak (Reverse / Thrust Fault)';
  return 'Sesar Turun (Normal Fault)';
}

/**
 * Model atenuasi intensitas guncangan makroseismik (MMI I–XII) dan evaluasi potensi Tsunami (Bab 8)
 */
export function computeMmiAndTsunami(
  mw: number,
  depthKm: number,
  epicenterDistKm: number,
  soil: 'batuan' | 'sedimen' | 'lunak'
): {
  mmi: number;
  mmiRoman: string;
  pgaGal: number;
  soilAmplification: number;
  tsunamiPotential: 'tidak' | 'waspada' | 'tinggi';
  tsunamiReason: string;
  waveHeightM: number;
} {
  const hypoKm = Math.max(8, Math.hypot(epicenterDistKm, depthKm));
  const soilAmp = soil === 'batuan' ? 0 : soil === 'sedimen' ? 0.9 : 1.7;
  // Atenuasi MMI empiris berbasis Mw & jarak hiposenter (disederhanakan untuk Indonesia)
  const rawMmi = 1.68 * mw - 3.62 * Math.log10(hypoKm) + 1.45 + soilAmp;
  const mmi = Math.max(1, Math.min(12, Math.round(rawMmi)));
  const romans = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];
  const pgaGal = Math.min(1600, Math.pow(10, (rawMmi - 1.5) * 0.31) * 1.4);

  let tsunamiPotential: 'tidak' | 'waspada' | 'tinggi' = 'tidak';
  let tsunamiReason = 'Magnitudo belum mencukupi (< 6.5 Mw) atau pusat gempa terlalu dalam untuk menggeser kolom air laut secara signifikan.';
  let waveHeightM = 0;

  if (mw >= 7.5 && depthKm <= 70) {
    tsunamiPotential = 'tinggi';
    waveHeightM = Number((0.4 + Math.pow(mw - 7.0, 2.3) * 2.2 * (70 / Math.max(15, depthKm)) ** 0.35).toFixed(1));
    tsunamiReason =
      'Memenuhi kriteria utama tsunami tektonik: gempa bawah laut dangkal (< 70 km) dan magnitudo besar (≥ 7.5 Mw) yang mengangkat kolom air laut.';
  } else if (mw >= 6.8 && depthKm <= 90) {
    tsunamiPotential = 'waspada';
    waveHeightM = Number((0.2 + (mw - 6.7) * 1.2).toFixed(1));
    tsunamiReason =
      'Berpotensi menimbulkan tsunami lokal berskala kecil–menengah di pesisir dekat zona subduksi.';
  }

  return {
    mmi,
    mmiRoman: romans[mmi - 1],
    pgaGal: Number(pgaGal.toFixed(1)),
    soilAmplification: soilAmp,
    tsunamiPotential,
    tsunamiReason,
    waveHeightM,
  };
}

/**
 * Filter sinyal digital sederhana (moving-average lowpass / highpass / bandpass)
 * untuk demonstrasi Bab 7 pada seismogram tanpa lag.
 */
export function applySimpleFilter(
  samples: number[],
  sampleRateHz: number,
  mode: FilterMode,
  lowHz: number,
  highHz: number
): number[] {
  if (mode === 'raw' || samples.length < 4) return samples;

  const movingAvg = (arr: number[], cutoffHz: number): number[] => {
    const win = Math.max(1, Math.min(35, Math.round(sampleRateHz / Math.max(0.15, cutoffHz) / 2)));
    const out = new Array<number>(arr.length).fill(0);
    let running = 0;
    for (let i = 0; i < arr.length; i++) {
      running += arr[i];
      if (i >= win) running -= arr[i - win];
      out[i] = running / Math.min(i + 1, win);
    }
    return out;
  };

  if (mode === 'lowpass') {
    return movingAvg(samples, highHz);
  }
  if (mode === 'highpass') {
    const lp = movingAvg(samples, lowHz);
    return samples.map((v, i) => v - lp[i]);
  }
  // bandpass = highpass(lowHz) -> lowpass(highHz)
  const lpLow = movingAvg(samples, lowHz);
  const hp = samples.map((v, i) => v - lpLow[i]);
  return movingAvg(hp, highHz);
}

/**
 * Deterministik PRNG untuk derau seismogram yang stabil per render (tidak berkedip-kedip)
 */
function pseudoNoise(seed: number, i: number): number {
  const x = Math.sin(seed * 12.9898 + i * 78.233) * 43758.5453;
  return (x - Math.floor(x)) * 2 - 1;
}

function rickerPacket(t: number, t0: number, freq: number, amp: number, decay = 0.6): number {
  if (t < t0 - 0.5) return 0;
  const dt = t - t0;
  const env = dt >= 0 ? Math.exp(-dt * decay) * (1 - Math.exp(-dt * 8)) : 0;
  return amp * env * Math.sin(2 * Math.PI * freq * dt);
}

/**
 * Membangkitkan kanal seismogram sintetis real-time (0–60 detik) sesuai bab aktif
 */
export function buildChapterSeismograms(
  chapter: number,
  state: LabState
): { channels: SeismogramChannel[]; durationSec: number; sampleRateHz: number } {
  const durationSec = 60;
  const sampleRateHz = chapter === 4 ? 50 : 12;
  const n = durationSec * sampleRateHz;
  const dt = 1 / sampleRateHz;

  if (chapter === 2) {
    // Tiga komponen Z, N-S, E-W sesuai jarak episenter 0° - 180°
    const arrivals = computeIaspeiArrivals(state.stationDistanceDeg, 33);
    const windowScale = Math.max(1, (arrivals[arrivals.length - 1]?.timeSec ?? 60) / 52);
    const mapT = (tReal: number) => tReal / windowScale;

    const zSamples: number[] = [];
    const nSamples: number[] = [];
    const eSamples: number[] = [];

    for (let i = 0; i < n; i++) {
      const t = i * dt;
      let z = 0.03 * pseudoNoise(21, i);
      let ns = 0.03 * pseudoNoise(22, i);
      let ew = 0.03 * pseudoNoise(23, i);

      for (const ph of arrivals) {
        const tm = mapT(ph.timeSec);
        if (ph.name === 'P' || ph.name === 'Pg' || ph.name === 'Pn' || ph.name === 'PP' || ph.name === 'PcP' || ph.name === 'PKP' || ph.name === 'PKIKP') {
          z += rickerPacket(t, tm, 1.4, ph.category === 'inti' ? 0.65 : 0.78, 0.7);
          ns += rickerPacket(t, tm, 1.3, 0.24, 0.75);
        } else if (ph.name === 'S' || ph.name === 'Sg' || ph.name === 'Sn' || ph.name === 'SS' || ph.name === 'ScS' || ph.name === 'SKS') {
          ns += rickerPacket(t, tm, 0.85, 0.85, 0.45);
          ew += rickerPacket(t, tm, 0.85, 0.72, 0.45);
          z += rickerPacket(t, tm, 0.9, 0.18, 0.5);
        } else if (ph.name.includes('Love') && state.showSurfaceWaves) {
          ew += rickerPacket(t, tm, 0.35, 1.0, 0.25);
        } else if (ph.name.includes('Rayleigh') && state.showSurfaceWaves) {
          z += rickerPacket(t, tm, 0.32, 0.95, 0.22);
          ns += rickerPacket(t, tm, 0.32, 0.7, 0.22);
        }
      }

      zSamples.push(z);
      nSamples.push(ns);
      eSamples.push(ew);
    }

    const markers = arrivals
      .filter((a) => (state.showCorePhases || a.category !== 'inti') && (state.showSurfaceWaves || a.category !== 'permukaan'))
      .slice(0, 7)
      .map((a) => ({
        time: Number(mapT(a.timeSec).toFixed(2)),
        label: a.name.split(' ')[0],
        color: a.color,
      }));

    return {
      durationSec,
      sampleRateHz,
      channels: [
        { id: 'BHZ', label: 'BHZ (Vertikal)', sublabel: `Δ=${state.stationDistanceDeg}°`, color: '#38bdf8', samples: zSamples, markers },
        { id: 'BHN', label: 'BHN (Utara–Selatan)', color: '#f43f5e', samples: nSamples },
        { id: 'BHE', label: 'BHE (Timur–Barat)', color: '#34d399', samples: eSamples },
      ],
    };
  }

  if (chapter === 3) {
    // Derau stasiun berdasarkan kondisi batuan dasar, pantai, jalan raya, dan kedalaman vault
    const ampMarine = 0.75 * Math.exp(-state.coastDistanceKm / 35);
    const ampRoad = 1.05 * Math.exp(-state.roadDistanceKm / 3.2) * (state.bedrockType === 'granit' ? 0.4 : 1.0);
    const ampBed = state.bedrockType === 'granit' ? 0.08 : state.bedrockType === 'sedimen' ? 0.26 : 0.55;
    const damp = Math.max(0.28, 1 - state.vaultDepthM / 150);

    const zSurface: number[] = [];
    const zVault: number[] = [];
    for (let i = 0; i < n; i++) {
      const t = i * dt;
      const marine = ampMarine * Math.sin(2 * Math.PI * 0.17 * t + Math.sin(t * 0.3));
      const traffic = ampRoad * (0.6 * Math.sin(2 * Math.PI * 3.1 * t) + 0.4 * pseudoNoise(33, i));
      const ambient = ampBed * pseudoNoise(31, i);
      const smallEvent = rickerPacket(t, 28, 1.8, 0.75, 0.55); // gempa lemah M3.2 tersembunyi

      zSurface.push(marine + traffic + ambient + smallEvent);
      zVault.push((marine * 0.85 + traffic * 0.18 + ambient * 0.3) * damp + smallEvent);
    }

    return {
      durationSec,
      sampleRateHz,
      channels: [
        { id: 'SURF', label: 'Permukaan (Kota/Pesisir)', sublabel: 'Kontrol', color: '#f43f5e', samples: zSurface },
        {
          id: 'VAULT',
          label: `Vault (${state.bedrockType}, -${state.vaultDepthM} m)`,
          sublabel: 'Stasiun Aktif',
          color: '#38bdf8',
          samples: zVault,
          markers: [{ time: 28, label: 'Gempa Lemah', color: '#f59e0b' }],
        },
      ],
    };
  }

  if (chapter === 4) {
    // Respons seismometer, redaman kritis, kalibrasi, & aliasing
    const sim = simulateSeismometerResponse(
      state.dampingRatio,
      state.naturalFreqHz,
      state.samplingRateHz,
      state.calibrationPulseActive,
      20
    );
    return {
      durationSec: 20,
      sampleRateHz: 50,
      channels: [
        { id: 'GND', label: 'Gerakan Tanah Asli', sublabel: 'Referensi', color: '#94a3b8', samples: sim.groundTrace },
        { id: 'ANA', label: `Respons Analog (ζ=${state.dampingRatio.toFixed(2)})`, color: '#38bdf8', samples: sim.sensorTrace },
        {
          id: 'DIG',
          label: `Sinyal Digital (${state.samplingRateHz} Hz)`,
          sublabel: sim.isAliased ? 'Aliasing Terdeteksi' : 'Nyquist Aman',
          color: sim.isAliased ? '#f43f5e' : '#34d399',
          samples: sim.sampledTrace,
        },
      ],
    };
  }

  if (chapter === 5) {
    // Array Seismik 9 Sensor + Kanal Hasil Beamforming
    const beam = computeBeamformingMetrics(
      state.arrayBackAzimuthDeg,
      state.arraySlowness,
      state.beamAzimuthDeg,
      state.beamSlowness
    );
    const chA1: number[] = [];
    const chA5: number[] = [];
    const chBeam: number[] = [];
    const tArr0 = 24;
    const trueAz = state.arrayBackAzimuthDeg * DEG_TO_RAD;
    const sx = -state.arraySlowness * Math.sin(trueAz);
    const sy = -state.arraySlowness * Math.cos(trueAz);

    for (let i = 0; i < n; i++) {
      const t = i * dt;
      const noise1 = state.arrayNoiseLevel * 0.45 * pseudoNoise(51, i);
      const noise5 = state.arrayNoiseLevel * 0.45 * pseudoNoise(55, i);
      const s1 = rickerPacket(t, tArr0 + ARRAY_SENSORS_KM[1].x * sx + ARRAY_SENSORS_KM[1].y * sy, 1.4, 0.52, 0.45);
      const s5 = rickerPacket(t, tArr0 + ARRAY_SENSORS_KM[5].x * sx + ARRAY_SENSORS_KM[5].y * sy, 1.4, 0.52, 0.45);

      let sum = 0;
      for (let k = 0; k < ARRAY_SENSORS_KM.length; k++) {
        const s = ARRAY_SENSORS_KM[k];
        const trueLag = s.x * sx + s.y * sy;
        const steerLag = beam.delaysSec[k];
        sum += rickerPacket(t - (steerLag - trueLag), tArr0, 1.4, 0.58, 0.45);
        sum += (state.arrayNoiseLevel * 0.42 * pseudoNoise(50 + k, i)) * 0.35;
      }

      chA1.push(s1 + noise1);
      chA5.push(s5 + noise5);
      chBeam.push(sum / ARRAY_SENSORS_KM.length * 1.4);
    }

    return {
      durationSec,
      sampleRateHz,
      channels: [
        { id: 'A1', label: 'Sensor A1 (Tunggal)', sublabel: 'Derau tinggi', color: '#94a3b8', samples: chA1 },
        { id: 'A5', label: 'Sensor A5 (Tunggal)', color: '#64748b', samples: chA5 },
        {
          id: 'BEAM',
          label: 'Hasil Beamforming (9 Sensor)',
          sublabel: `SNR +${beam.snrGainDb.toFixed(1)} dB`,
          color: '#f59e0b',
          samples: chBeam,
          markers: [{ time: tArr0, label: 'Puncak Beam', color: '#f59e0b' }],
        },
      ],
    };
  }

  if (chapter === 6) {
    // 4 Stasiun Regional Sumatra Utara untuk Picking P & S dan Triangulasi
    const channels: SeismogramChannel[] = SUMATRA_STATIONS.map((st, idx) => {
      const samples: number[] = [];
      for (let i = 0; i < n; i++) {
        const t = i * dt;
        const pWave = rickerPacket(t, st.trueTp, 1.9, 0.58, 0.65);
        const pPWave = rickerPacket(t, st.trueTpP, 1.6, 0.24, 0.8);
        const sWave = rickerPacket(t, st.trueTs, 1.05, 0.98, 0.32);
        const coda = t > st.trueTs + 4 ? Math.exp(-(t - st.trueTs - 4) / 9) * 0.22 * pseudoNoise(60 + idx, i) : 0;
        const noise = 0.045 * pseudoNoise(70 + idx, i);
        samples.push(pWave + pPWave + sWave + coda + noise);
      }

      const userPick = state.picks[st.id];
      const markers: SeismogramChannel['markers'] = [];
      if (userPick?.pTime != null) {
        markers.push({ time: userPick.pTime, label: 'P', color: '#38bdf8', userPick: true });
      }
      if (userPick?.sTime != null) {
        markers.push({ time: userPick.sTime, label: 'S', color: '#f43f5e', userPick: true });
      }
      if (state.showTriangulationHint) {
        markers.push({ time: st.trueTp, label: 'P*', color: '#0ea5e9' });
        markers.push({ time: st.trueTs, label: 'S*', color: '#fb7185' });
      }

      return {
        id: st.id,
        label: `${st.id} · ${st.region}`,
        sublabel: `Δ=${st.trueDistKm.toFixed(0)} km`,
        color: idx % 2 === 0 ? '#38bdf8' : '#34d399',
        samples,
        markers,
      };
    });

    return { durationSec, sampleRateHz, channels };
  }

  if (chapter === 7) {
    // Penyaringan Frekuensi: sinyal gempa terkubur derau laut (0.14 Hz) & derau kota (4.8 Hz)
    const raw: number[] = [];
    for (let i = 0; i < n; i++) {
      const t = i * dt;
      const marine = 0.55 * Math.sin(2 * Math.PI * 0.14 * t);
      const cultural = 0.45 * Math.sin(2 * Math.PI * 4.8 * t + 0.4);
      const targetP = rickerPacket(t, 18, 1.4, 0.55, 0.6);
      const targetS = rickerPacket(t, 31, 0.9, 0.72, 0.35);
      raw.push(marine + cultural + targetP + targetS + 0.08 * pseudoNoise(71, i));
    }
    const filtered = applySimpleFilter(raw, sampleRateHz, state.filterMode, state.filterLowHz, state.filterHighHz);

    return {
      durationSec,
      sampleRateHz,
      channels: [
        { id: 'RAW', label: 'Sinyal Mentah (Raw)', sublabel: 'Derau laut + kota', color: '#94a3b8', samples: raw },
        {
          id: 'FLT',
          label: `Sinyal Terfilter (${state.filterMode.toUpperCase()})`,
          sublabel: `${state.filterLowHz.toFixed(1)}–${state.filterHighHz.toFixed(1)} Hz`,
          color: '#f59e0b',
          samples: filtered,
          markers: [
            { time: 18, label: 'P', color: '#38bdf8' },
            { time: 31, label: 'S', color: '#f43f5e' },
          ],
        },
      ],
    };
  }

  // Bab 8: Gunung Berapi (VT, LP, Hybrid, Guguran, Tremor) + Efek Tanah Lunak
  const activity: VolcanoActivity = state.volcanoActivity;
  const rockSamples: number[] = [];
  const soilSamples: number[] = [];
  const ampScale = 0.5 + (state.quakeMagnitudeMw - 4.0) * 0.18;

  for (let i = 0; i < n; i++) {
    const t = i * dt;
    let sig = 0.04 * pseudoNoise(81, i);
    if (activity === 'tenang') {
      sig += 0.05 * Math.sin(2 * Math.PI * 0.2 * t);
    } else if (activity === 'vt') {
      sig += rickerPacket(t, 12, 4.2, 0.85, 0.9) + rickerPacket(t, 34, 4.5, 0.72, 0.85);
    } else if (activity === 'lp') {
      sig += rickerPacket(t, 15, 0.9, 0.92, 0.28) + rickerPacket(t, 38, 1.1, 0.78, 0.3);
    } else if (activity === 'hybrid') {
      sig += rickerPacket(t, 16, 4.5, 0.75, 1.4) + rickerPacket(t, 17, 0.85, 0.65, 0.25);
    } else if (activity === 'guguran') {
      const env = Math.sin(Math.max(0, Math.min(Math.PI, ((t - 10) / 30) * Math.PI)));
      sig += env * 0.68 * pseudoNoise(82, i);
    } else {
      // Tremor vulkanik menerus harmonik
      sig += (0.55 + 0.35 * Math.sin(0.25 * t)) * Math.sin(2 * Math.PI * 1.45 * t) + 0.15 * pseudoNoise(83, i);
    }

    rockSamples.push(sig * ampScale * 0.7);
    const soilFactor = state.basinSoil === 'lunak' ? 1.85 : state.basinSoil === 'sedimen' ? 1.35 : 0.85;
    soilSamples.push(sig * ampScale * soilFactor);
  }

  return {
    durationSec,
    sampleRateHz,
    channels: [
      { id: 'VOLC', label: `Pos Gunung Api (${activity.toUpperCase()})`, color: '#f59e0b', samples: rockSamples },
      {
        id: 'COAST',
        label: `Pos Pesisir (${state.basinSoil})`,
        sublabel: `Mw ${state.quakeMagnitudeMw.toFixed(1)}`,
        color: '#f43f5e',
        samples: soilSamples,
      },
    ],
  };
}
