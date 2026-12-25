import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildChapterSeismograms,
  computeBeamformingMetrics,
  computeFocalPolarity,
  computeIaspeiArrivals,
  computeMagnitudes,
  computeMmiAndTsunami,
  computePetersonPsd,
  estimateDistanceKmFromTsTp,
  getShadowZoneStatus,
  simulateSeismometerResponse,
  SUMATRA_STATIONS,
} from './seismology';
import type { LabState } from '../types';

const TEST_LAB_STATE: LabState = {
  faultType: 'reverse',
  stressLevel: 45,
  hypocenterDepthKm: 20,
  ruptureTriggered: false,
  ruptureTime: 0,
  guessMode: 'off',
  hypocenterGuess: null,
  epicenterGuess: null,
  stationDistanceDeg: 65,
  particleMode: 'P',
  showCorePhases: true,
  showSurfaceWaves: true,
  bedrockType: 'granit',
  coastDistanceKm: 40,
  roadDistanceKm: 6,
  vaultDepthM: 45,
  dampingRatio: 0.707,
  naturalFreqHz: 0.5,
  samplingRateHz: 50,
  calibrationPulseActive: false,
  arrayBackAzimuthDeg: 225,
  arraySlowness: 0.14,
  beamAzimuthDeg: 185,
  beamSlowness: 0.14,
  arrayNoiseLevel: 0.8,
  pickingTool: 'P',
  activePickStation: 'MNSI',
  picks: {
    MNSI: { stationId: 'MNSI', pTime: null, sTime: null },
    LHMI: { stationId: 'LHMI', pTime: null, sTime: null },
    BKNI: { stationId: 'BKNI', pTime: null, sTime: null },
    BSI: { stationId: 'BSI', pTime: null, sTime: null },
  },
  showTriangulationHint: false,
  filterMode: 'bandpass',
  filterLowHz: 0.6,
  filterHighHz: 2.5,
  strikeDeg: 315,
  dipDeg: 35,
  rakeDeg: 90,
  showTomographyRays: true,
  magmaAnomalyStrength: 65,
  volcanoActivity: 'vt',
  magmaLevel: 40,
  quakeMagnitudeMw: 7.4,
  quakeDepthKm: 30,
  basinSoil: 'sedimen',
  tsunamiTriggered: false,
};

test('IASPEI travel-time curves respect P and S shadow zones', () => {
  const near = computeIaspeiArrivals(40, 33);
  assert.ok(near.some((p) => p.name === 'P'));
  assert.ok(near.some((p) => p.name === 'S'));

  const shadow = computeIaspeiArrivals(120, 33);
  assert.equal(shadow.some((p) => p.name === 'P'), false);
  assert.equal(shadow.some((p) => p.name === 'S'), false);
  assert.equal(getShadowZoneStatus(120).zone, 'p_shadow');

  const coreFocus = computeIaspeiArrivals(155, 33);
  assert.ok(coreFocus.some((p) => p.name === 'PKP'));
  assert.ok(coreFocus.some((p) => p.name === 'PKIKP'));
  assert.equal(coreFocus.some((p) => p.name === 'S'), false);
});

test('Peterson PSD noise curve is lower for deep granite vault than coastal alluvial surface', () => {
  const quiet = computePetersonPsd('granit', 80, 20, 90);
  const noisy = computePetersonPsd('aluvial', 2, 0.3, 0);
  const midIdx = 12; // short-to-mid period
  assert.ok(quiet.stationDb[midIdx] < noisy.stationDb[midIdx]);
  assert.ok(quiet.nlnmDb[midIdx] < quiet.nhnmDb[midIdx]);
});

test('Seismometer Nyquist aliasing activates when sampling rate is too low', () => {
  const aliased = simulateSeismometerResponse(0.707, 0.5, 8, false, 10);
  assert.equal(aliased.isAliased, true);
  assert.equal(aliased.nyquistHz, 4);

  const safe = simulateSeismometerResponse(0.707, 0.5, 40, false, 10);
  assert.equal(safe.isAliased, false);
  assert.equal(safe.nyquistHz, 20);
});

test('Array beamforming peaks when steering matches true back-azimuth and slowness', () => {
  const matched = computeBeamformingMetrics(225, 0.14, 225, 0.14);
  const mismatched = computeBeamformingMetrics(225, 0.14, 45, 0.22);
  assert.ok(matched.coherence > 0.99);
  assert.ok(matched.snrGainDb > 9.0);
  assert.ok(matched.snrGainDb > mismatched.snrGainDb);
});

test('Wadati distance estimate and Sumatra stations geometry are consistent', () => {
  const st = SUMATRA_STATIONS[0];
  const dt = st.trueTs - st.trueTp;
  const estKm = estimateDistanceKmFromTsTp(dt);
  assert.ok(Math.abs(estKm - st.trueDistKm) < 10);

  const mag8 = computeMagnitudes(8.6);
  assert.ok(mag8.mw > mag8.ml);
  assert.ok(mag8.mw > mag8.mb);
  assert.ok(mag8.mw > mag8.ms);
});

test('Focal mechanism polarity flips sign across nodal plane', () => {
  // Pure vertical strike-slip fault (strike=0, dip=90, rake=0)
  const qNE = computeFocalPolarity(0, 90, 0, 45, 60);
  const qNW = computeFocalPolarity(0, 90, 0, 315, 60);
  assert.ok(qNE * qNW < 0);
});

test('MMI intensity increases on soft soil and triggers tsunami alert for shallow megathrust', () => {
  const rock = computeMmiAndTsunami(8.2, 25, 80, 'batuan');
  const soft = computeMmiAndTsunami(8.2, 25, 80, 'lunak');
  assert.ok(soft.mmi >= rock.mmi);
  assert.equal(rock.tsunamiPotential, 'tinggi');

  const deepSmall = computeMmiAndTsunami(5.5, 140, 80, 'batuan');
  assert.equal(deepSmall.tsunamiPotential, 'tidak');
});

test('buildChapterSeismograms produces distinct chapter-aligned channels for chapters 2–17', () => {
  const expectedIds: Record<number, string[]> = {
    2: ['BHZ', 'BHN', 'BHE'],
    3: ['STA-NE', 'STA-NW'],
    4: ['SURF', 'VAULT'],
    5: ['GND', 'ANA', 'DIG'],
    6: ['GND', 'ANA', 'DIG'],
    7: ['SURF', 'VAULT'],
    8: ['NET-W', 'NET-N', 'NET-E'],
    9: ['A1', 'A5', 'BEAM'],
    10: ['HHZ', 'BHZ', 'LHZ'],
    11: ['MNSI', 'LHMI', 'BKNI', 'BSI'],
    12: ['ROCK', 'BASIN'],
    13: ['KAWAH', 'LERENG'],
    14: ['RAW', 'FLT'],
    15: ['SLAB', 'MAGMA', 'RF-PS'],
    16: ['HARD', 'HV-RES'],
    17: ['EEWS-P', 'CITY-S'],
  };

  for (const [chStr, ids] of Object.entries(expectedIds)) {
    const chNum = Number(chStr);
    const out = buildChapterSeismograms(chNum, TEST_LAB_STATE);
    assert.deepEqual(
      out.channels.map((c) => c.id),
      ids,
      `Chapter ${chNum} channels mismatch`
    );
    assert.equal(out.durationSec, chNum === 5 || chNum === 6 ? 20 : 60);
    for (const c of out.channels) {
      assert.equal(c.samples.length, out.durationSec * out.sampleRateHz);
    }
  }
});
