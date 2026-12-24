import test from 'node:test';
import assert from 'node:assert/strict';
import {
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
