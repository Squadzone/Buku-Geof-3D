export type LabGroupId = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;

export type ChapterId =
  | 1
  | 2
  | 3
  | 4
  | 5
  | 6
  | 7
  | 8
  | 9
  | 10
  | 11
  | 12
  | 13
  | 14
  | 15
  | 16
  | 17;

export type BookTab = 'konsep' | 'eksperimen' | 'praktik';

export type CameraPreset = 'isometrik' | 'samping' | 'atas' | 'detail';

export type FaultType = 'normal' | 'reverse' | 'strike-left' | 'strike-right' | 'oblique';

export type WaveParticleMode = 'P' | 'S' | 'Rayleigh' | 'Love';

export type BedrockType = 'granit' | 'sedimen' | 'aluvial';

export type FilterMode = 'raw' | 'bandpass' | 'lowpass' | 'highpass';

export type VolcanoActivity = 'tenang' | 'vt' | 'lp' | 'hybrid' | 'guguran' | 'tremor';

export type PickingTool = 'none' | 'P' | 'S';

export interface StationPick {
  stationId: string;
  pTime: number | null;
  sTime: number | null;
}

export interface Point3DGuess {
  x: number;
  y: number;
  z: number;
  depthKm: number;
}

export interface LabState {
  // Bab 1: Tektonik & Mekanika Sesar
  faultType: FaultType;
  stressLevel: number; // 0 - 100 %
  hypocenterDepthKm: number; // 5 - 50 km
  ruptureTriggered: boolean;
  ruptureTime: number;
  guessMode: 'off' | 'hiposenter' | 'episenter';
  hypocenterGuess: Point3DGuess | null;
  epicenterGuess: Point3DGuess | null;

  // Bab 2: Gelombang, Interior Bumi & Fase IASPEI
  stationDistanceDeg: number; // 0 - 180 deg
  particleMode: WaveParticleMode;
  showCorePhases: boolean;
  showSurfaceWaves: boolean;

  // Bab 3: Derau Seismik & Lokasi Stasiun
  bedrockType: BedrockType;
  coastDistanceKm: number; // 1 - 120 km
  roadDistanceKm: number; // 0.1 - 30 km
  vaultDepthM: number; // 0 - 120 m (0 = permukaan, >0 = vault/borehole)

  // Bab 4: Seismometer, Kalibrasi & Digitalisasi
  dampingRatio: number; // 0.1 - 2.0 (0.707 = kritis)
  naturalFreqHz: number; // 0.05 - 2.0 Hz
  samplingRateHz: number; // 5 - 100 Hz
  calibrationPulseActive: boolean;

  // Bab 5: Jaringan, Array Seismik & Telemetri
  arrayBackAzimuthDeg: number; // 0 - 360 deg
  arraySlowness: number; // s/km (0.06 - 0.25)
  beamAzimuthDeg: number; // user steer 0 - 360 deg
  beamSlowness: number; // user steer s/km
  arrayNoiseLevel: number; // 0.2 - 1.5

  // Bab 6: Seismogram, Triangulasi & Magnitudo
  pickingTool: PickingTool;
  activePickStation: string;
  picks: Record<string, StationPick>;
  showTriangulationHint: boolean;

  // Bab 7: Beachball, Filter & Tomografi
  filterMode: FilterMode;
  filterLowHz: number;
  filterHighHz: number;
  strikeDeg: number; // 0 - 360
  dipDeg: number; // 5 - 90
  rakeDeg: number; // -180 - 180
  showTomographyRays: boolean;
  magmaAnomalyStrength: number; // 0 - 100 %

  // Bab 8: Gunung Berapi, MMI & Tsunami
  volcanoActivity: VolcanoActivity;
  magmaLevel: number; // 0 - 100 %
  quakeMagnitudeMw: number; // 4.0 - 9.0
  quakeDepthKm: number; // 10 - 150
  basinSoil: 'batuan' | 'sedimen' | 'lunak';
  tsunamiTriggered: boolean;
}

export interface Label3DItem {
  id: string;
  text: string;
  subtext?: string;
  x: number;
  y: number;
  visible: boolean;
  color?: string;
}

export interface SeismogramChannel {
  id: string;
  label: string;
  sublabel?: string;
  color: string;
  samples: number[];
  markers?: Array<{
    time: number;
    label: string;
    color: string;
    userPick?: boolean;
  }>;
  maxAmp?: number;
}

export interface PsdCurve {
  periods: number[]; // seconds (0.05 to 1000)
  stationDb: number[];
  nlnmDb: number[];
  nhnmDb: number[];
  label: string;
}
