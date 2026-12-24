import * as THREE from 'three';
import type { ChapterSceneHandle, SceneLabelAnchor } from './sceneBuilders';
import { makeRockBumpTexture, makeTerrainTopTexture } from './proceduralTextures';
import { SUMATRA_STATIONS, SUMATRA_TRUE_EVENT } from '../../physics/seismology';

function makeMiniStation(colorHex = 0x38bdf8, scale = 0.68): THREE.Group {
  const g = new THREE.Group();
  const baseMat = new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.85 });
  const whiteMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.35, metalness: 0.25 });
  const accentMat = new THREE.MeshStandardMaterial({
    color: colorHex,
    emissive: colorHex,
    emissiveIntensity: 0.55,
    metalness: 0.6,
    roughness: 0.2,
  });
  const pad = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.48, 0.15, 6), baseMat);
  pad.position.y = 0.08;
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.27, 0.3, 12), whiteMat);
  body.position.y = 0.3;
  const cap = new THREE.Mesh(new THREE.SphereGeometry(0.21, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), accentMat);
  cap.position.y = 0.45;
  const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.028, 0.78, 8), new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.85 }));
  mast.position.set(0.28, 0.48, 0);
  g.add(pad, body, cap, mast);
  g.scale.setScalar(scale);
  return g;
}

function makeTubeRay(points: THREE.Vector3[], radius: number, colorHex: number, emissiveIntensity = 0.45): THREE.Mesh {
  const curve = new THREE.CatmullRomCurve3(points);
  const geo = new THREE.TubeGeometry(curve, Math.max(20, points.length * 10), radius, 8, false);
  const mat = new THREE.MeshStandardMaterial({ color: colorHex, emissive: colorHex, emissiveIntensity, roughness: 0.28 });
  return new THREE.Mesh(geo, mat);
}

function makeGlowSphere(radius: number, colorHex: number, emissiveIntensity = 0.85): THREE.Mesh {
  return new THREE.Mesh(
    new THREE.SphereGeometry(radius, 18, 14),
    new THREE.MeshStandardMaterial({ color: colorHex, emissive: colorHex, emissiveIntensity, roughness: 0.25 })
  );
}

/**
 * BAB 5B: Celah Azimut (Azimuthal Gap) & Elips Ketidakpastian Lokasi
 */
export function buildChapter5AzimuthGapScene(): ChapterSceneHandle {
  const group = new THREE.Group();
  const topTex = makeTerrainTopTexture();
  const disk = new THREE.Mesh(
    new THREE.CylinderGeometry(5.3, 5.5, 0.35, 48),
    new THREE.MeshStandardMaterial({ map: topTex, color: 0x334155, roughness: 0.88 })
  );
  disk.position.y = -0.18;
  group.add(disk);

  const epi = makeGlowSphere(0.26, 0xf59e0b, 1.0);
  epi.position.set(0, 0.25, 0);
  group.add(epi);

  // Elips kesalahan (membesar drastis bila stasiun timpang / beam steering melenceng)
  const errEllipse = new THREE.Mesh(
    new THREE.CylinderGeometry(1.0, 1.0, 0.08, 36),
    new THREE.MeshStandardMaterial({ color: 0xf43f5e, emissive: 0xe11d48, emissiveIntensity: 0.55, transparent: true, opacity: 0.42 })
  );
  errEllipse.position.set(0, 0.05, 0);
  group.add(errEllipse);

  const stations = [0, 1, 2, 3, 4, 5].map(() => {
    const st = makeMiniStation(0x38bdf8, 0.65);
    group.add(st);
    return st;
  });

  const labels: SceneLabelAnchor[] = [
    { id: 'epi', text: 'Episenter & Elips Error', subtext: 'Geser Beam Azimut untuk Menguji Gap', position: new THREE.Vector3(0, 1.25, 0), color: '#f59e0b' },
    { id: 'gap', text: 'Celah Azimut (Azimuthal Gap)', position: new THREE.Vector3(-2.6, 0.85, -2.6), color: '#f43f5e' },
  ];

  return {
    group,
    labels,
    clickTargets: [],
    update: (state) => {
      // Gunakan selisih sudut beam sebagai indikator seberapa terkumpul stasiun (demonstrasi interaktif)
      const spreadDeg = Math.max(45, Math.min(360, Math.abs(state.beamAzimuthDeg - state.arrayBackAzimuthDeg) * 2.2 + 90));
      const azGap = Math.round(360 - spreadDeg * 0.82);
      const r = 3.9;
      stations.forEach((st, idx) => {
        const frac = idx / 5;
        const angle = ((frac * spreadDeg) * Math.PI) / 180;
        st.position.set(Math.sin(angle) * r, 0, -Math.cos(angle) * r);
      });
      const stretch = 0.65 + (azGap / 260) * 2.2;
      errEllipse.scale.set(stretch, 1, 0.65 + (azGap / 260) * 0.9);
      errEllipse.rotation.y = (spreadDeg * Math.PI) / 360;
      labels[1].subtext = `Gap ≈ ${azGap}° · ${azGap > 180 ? 'Timpang (Error Besar)' : 'Baik (Terkendali)'}`;
    },
    dispose: () => {
      topTex.dispose();
    },
  };
}

/**
 * BAB 5C: Arsitektur Telemetri (Stasiun → Radio → Satelit VSAT → Pusat Data FDSN)
 */
export function buildChapter5TelemetryScene(): ChapterSceneHandle {
  const group = new THREE.Group();
  const topTex = makeTerrainTopTexture();
  const base = new THREE.Mesh(
    new THREE.BoxGeometry(11.4, 0.45, 5.2),
    new THREE.MeshStandardMaterial({ map: topTex, color: 0x334155, roughness: 0.9 })
  );
  base.position.y = -0.22;
  group.add(base);

  const st1 = makeMiniStation(0x38bdf8, 0.82);
  st1.position.set(-4.4, 0, 0.5);
  const st2 = makeMiniStation(0x38bdf8, 0.72);
  st2.position.set(-2.9, 0, -1.2);
  group.add(st1, st2);

  // Gunung kecil pemisah radio
  const hill = new THREE.Mesh(
    new THREE.ConeGeometry(1.5, 2.2, 12),
    new THREE.MeshStandardMaterial({ color: 0x3b4d3f, roughness: 0.92 })
  );
  hill.position.set(-0.6, 1.0, -0.3);
  group.add(hill);

  // Satelit VSAT mengorbit tinggi di tengah
  const sat = new THREE.Group();
  sat.add(new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.45, 0.45), new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.82, roughness: 0.25 })));
  const wing = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.06, 0.55), new THREE.MeshStandardMaterial({ color: 0x1d4ed8, metalness: 0.85, roughness: 0.2 }));
  wing.position.x = -1.1;
  const wingR = wing.clone();
  wingR.position.x = 1.1;
  sat.add(wing, wingR);
  sat.position.set(0.2, 4.1, 0);
  group.add(sat);

  // Gedung Pusat Data Observatorium (kanan)
  const hub = new THREE.Mesh(
    new THREE.BoxGeometry(2.1, 1.75, 2.1),
    new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.65, roughness: 0.35 })
  );
  hub.position.set(4.1, 0.88, 0);
  const dish = new THREE.Mesh(
    new THREE.CylinderGeometry(0.55, 0.1, 0.32, 18),
    new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.3 })
  );
  dish.position.set(3.45, 1.98, 0.4);
  dish.rotation.z = 0.65;
  group.add(hub, dish);

  // Jalur uplink / downlink melengkung
  const uplink = new THREE.CatmullRomCurve3([new THREE.Vector3(-4.1, 0.9, 0.5), new THREE.Vector3(-2.1, 3.0, 0.2), new THREE.Vector3(0.2, 3.9, 0)]);
  const downlink = new THREE.CatmullRomCurve3([new THREE.Vector3(0.2, 3.9, 0), new THREE.Vector3(2.2, 3.2, 0.2), new THREE.Vector3(3.45, 2.05, 0.4)]);
  group.add(makeTubeRay(uplink.getPoints(16), 0.035, 0x38bdf8, 0.55));
  group.add(makeTubeRay(downlink.getPoints(16), 0.035, 0x34d399, 0.55));

  const pkUp = makeGlowSphere(0.14, 0x7dd3fc, 1.1);
  const pkDown = makeGlowSphere(0.14, 0x6ee7b7, 1.1);
  group.add(pkUp, pkDown);

  const labels: SceneLabelAnchor[] = [
    { id: 'st', text: 'Stasiun Terpencil', subtext: 'MiniSEED 512 byte', position: new THREE.Vector3(-4.1, 1.5, 0.5), color: '#38bdf8' },
    { id: 'sat', text: 'Satelit VSAT / Telemetri', subtext: 'Streaming SeedLink', position: new THREE.Vector3(0.2, 4.85, 0), color: '#fbbf24' },
    { id: 'hub', text: 'Pusat Data FDSN', subtext: 'StationXML & QuakeML', position: new THREE.Vector3(4.1, 2.55, 0), color: '#34d399' },
  ];

  return {
    group,
    labels,
    clickTargets: [],
    update: (_state, _simT, wallT) => {
      const f1 = (wallT * 0.55) % 1;
      const f2 = (wallT * 0.55 + 0.5) % 1;
      pkUp.position.copy(uplink.getPointAt(f1));
      pkDown.position.copy(downlink.getPointAt(f2));
    },
    dispose: () => {
      topTex.dispose();
    },
  };
}

/**
 * BAB 6B: Perpotongan Bola Jarak Hiposenter 3D (Geometri Fokus & Kedalaman)
 */
export function buildChapter6HypocenterSpheresScene(): ChapterSceneHandle {
  const group = new THREE.Group();
  const topTex = makeTerrainTopTexture();
  const surf = new THREE.Mesh(
    new THREE.BoxGeometry(10.6, 0.16, 10.0),
    new THREE.MeshStandardMaterial({ map: topTex, transparent: true, opacity: 0.45, roughness: 0.85 })
  );
  surf.position.y = 1.25;
  group.add(surf);

  const hypoPos = new THREE.Vector3(0.0, -1.35, 0.0);
  const hypo = makeGlowSphere(0.32, 0xf59e0b, 1.1);
  hypo.position.copy(hypoPos);
  group.add(hypo);

  const colors = [0x38bdf8, 0x34d399, 0xa855f7, 0xf43f5e];
  const scale = 0.024;
  SUMATRA_STATIONS.forEach((st, idx) => {
    const px = st.xKm * scale * 0.9;
    const pz = -st.yKm * scale * 0.9;
    const sPos = new THREE.Vector3(px, 1.32, pz);
    const stMesh = makeMiniStation(colors[idx], 0.62);
    stMesh.position.copy(sPos);
    group.add(stMesh);

    const radius = sPos.distanceTo(hypoPos);
    const shell = new THREE.Mesh(
      new THREE.SphereGeometry(radius, 24, 18),
      new THREE.MeshStandardMaterial({
        color: colors[idx],
        transparent: true,
        opacity: 0.14,
        depthWrite: false,
        roughness: 0.25,
      })
    );
    shell.position.copy(sPos);
    group.add(shell);

    group.add(makeTubeRay([sPos, hypoPos], 0.032, colors[idx], 0.55));
  });

  const labels: SceneLabelAnchor[] = [
    { id: 'hypo', text: 'Hiposenter 3D (Fokus)', subtext: `Kedalaman ${SUMATRA_TRUE_EVENT.depthKm} km`, position: new THREE.Vector3(0, -1.9, 0), color: '#fbbf24' },
    { id: 'surf', text: 'Permukaan Bumi (4 Stasiun)', position: new THREE.Vector3(-2.6, 2.1, -2.0), color: '#38bdf8' },
  ];

  return {
    group,
    labels,
    clickTargets: [],
    update: (_state, _simT, wallT) => {
      hypo.scale.setScalar(0.9 + Math.sin(wallT * 3.0) * 0.15);
    },
    dispose: () => {
      topTex.dispose();
    },
  };
}

/**
 * BAB 6C: Skala Logaritmik Luas Bidang Patahan & Energi Seismik (Mw 5, Mw 7, Mw 8.5+)
 */
export function buildChapter6MagnitudeScaleScene(): ChapterSceneHandle {
  const group = new THREE.Group();
  const floor = new THREE.Mesh(
    new THREE.BoxGeometry(11.4, 0.25, 5.2),
    new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.9 })
  );
  floor.position.y = -2.25;
  group.add(floor);

  const mw5 = makeGlowSphere(0.28, 0x34d399, 0.8);
  mw5.position.set(-4.2, -1.65, 0);
  const mw7 = makeGlowSphere(0.88, 0xfbbf24, 0.7);
  mw7.position.set(-1.3, -1.05, 0);
  const mw85 = makeGlowSphere(1.95, 0xf43f5e, 0.58);
  mw85.position.set(2.9, 0.05, 0);

  // Pelat luas patahan perbandingan di belakang bola
  const p5 = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.35, 0.08), new THREE.MeshStandardMaterial({ color: 0x34d399 }));
  p5.position.set(-4.2, -1.65, -2.1);
  const p7 = new THREE.Mesh(new THREE.BoxGeometry(1.85, 1.15, 0.08), new THREE.MeshStandardMaterial({ color: 0xfbbf24 }));
  p7.position.set(-1.3, -1.0, -2.1);
  const p85 = new THREE.Mesh(new THREE.BoxGeometry(4.6, 2.7, 0.08), new THREE.MeshStandardMaterial({ color: 0xf43f5e }));
  p85.position.set(2.9, -0.2, -2.1);

  group.add(mw5, mw7, mw85, p5, p7, p85);

  const labels: SceneLabelAnchor[] = [
    { id: 'm5', text: 'Mw 5,0', subtext: 'Patahan ~3×2 km', position: new THREE.Vector3(-4.2, -0.8, 0), color: '#34d399' },
    { id: 'm7', text: 'Mw 7,0 (1.000× Energi)', subtext: 'Patahan ~45×20 km', position: new THREE.Vector3(-1.3, 0.35, 0), color: '#fbbf24' },
    { id: 'm85', text: 'Mw 8,5+ (Megathrust)', subtext: 'Ratusan km · ML/mb Jenuh', position: new THREE.Vector3(2.9, 2.45, 0), color: '#f43f5e' },
  ];

  return {
    group,
    labels,
    clickTargets: [],
    update: (_state, _simT, wallT) => {
      const p = 1 + Math.sin(wallT * 2.0) * 0.04;
      mw5.scale.setScalar(p);
      mw7.scale.setScalar(p);
      mw85.scale.setScalar(p);
    },
    dispose: () => {},
  };
}

/**
 * BAB 7B: Hodogram Polarisasi Partikel 3D dalam Kubus Z–N–E
 */
export function buildChapter7HodogramScene(): ChapterSceneHandle {
  const group = new THREE.Group();

  // Kerangka kubus koordinat 3D
  const frame = new THREE.LineSegments(
    new THREE.EdgesGeometry(new THREE.BoxGeometry(4.8, 4.8, 4.8)),
    new THREE.LineBasicMaterial({ color: 0x334155 })
  );
  group.add(frame);

  // Sumbu Z, N, E
  group.add(new THREE.ArrowHelper(new THREE.Vector3(0, 1, 0), new THREE.Vector3(0, -2.2, 0), 4.6, 0x38bdf8, 0.32, 0.2));
  group.add(new THREE.ArrowHelper(new THREE.Vector3(0, 0, -1), new THREE.Vector3(0, 0, 2.2), 4.6, 0xf43f5e, 0.32, 0.2));
  group.add(new THREE.ArrowHelper(new THREE.Vector3(1, 0, 0), new THREE.Vector3(-2.2, 0, 0), 4.6, 0x34d399, 0.32, 0.2));

  // Lintasan 3D P (linear) vs S/Rayleigh (elips)
  const pPts: THREE.Vector3[] = [];
  const sPts: THREE.Vector3[] = [];
  for (let i = 0; i <= 40; i++) {
    const a = (i / 40) * Math.PI * 2;
    pPts.push(new THREE.Vector3(Math.sin(a) * 1.45, Math.sin(a) * 1.35, -Math.sin(a) * 1.0));
    sPts.push(new THREE.Vector3(Math.cos(a) * 1.65, Math.sin(a) * 1.15, Math.sin(a * 2) * 0.65));
  }
  const pTrace = makeTubeRay(pPts, 0.055, 0x38bdf8, 0.65);
  const sTrace = makeTubeRay(sPts, 0.055, 0xf43f5e, 0.65);
  group.add(pTrace, sTrace);

  const particleP = makeGlowSphere(0.18, 0x7dd3fc, 1.1);
  const particleS = makeGlowSphere(0.18, 0xfda4af, 1.1);
  group.add(particleP, particleS);

  const labels: SceneLabelAnchor[] = [
    { id: 'z', text: 'Z (Vertikal)', position: new THREE.Vector3(0, 2.75, 0), color: '#38bdf8' },
    { id: 'n', text: 'N–S (Utara)', position: new THREE.Vector3(0, 0.2, -2.85), color: '#f43f5e' },
    { id: 'e', text: 'E–W (Timur)', position: new THREE.Vector3(2.85, 0.2, 0), color: '#34d399' },
    { id: 'info', text: 'Hodogram P (Biru Linear) vs S (Merah)', subtext: 'Tentukan Sudut Datang & Polarisasi', position: new THREE.Vector3(0, -2.75, 0), color: '#fbbf24' },
  ];

  return {
    group,
    labels,
    clickTargets: [],
    update: (_state, _simT, wallT) => {
      const a = wallT * 2.1;
      particleP.position.set(Math.sin(a) * 1.45, Math.sin(a) * 1.35, -Math.sin(a) * 1.0);
      particleS.position.set(Math.cos(a) * 1.65, Math.sin(a) * 1.15, Math.sin(a * 2) * 0.65);
    },
    dispose: () => {},
  };
}

/**
 * BAB 7C: Pencitraan Kerak, Receiver Function (Konversi Ps) & Kedalaman Moho
 */
export function buildChapter7ReceiverFuncScene(): ChapterSceneHandle {
  const group = new THREE.Group();
  const rockBump = makeRockBumpTexture(61, 2, 2);

  // Permukaan kerak
  const crust = new THREE.Mesh(
    new THREE.BoxGeometry(10.6, 2.2, 4.4),
    new THREE.MeshStandardMaterial({ color: 0x475569, bumpMap: rockBump, bumpScale: 0.05, transparent: true, opacity: 0.45 })
  );
  crust.position.set(0, 0.4, 0);
  group.add(crust);

  // Batas Moho miring / bergelombang (menebal di bawah pegunungan)
  const mohoPts = [
    new THREE.Vector3(-5.2, -0.45, 0),
    new THREE.Vector3(-2.0, -0.65, 0),
    new THREE.Vector3(0.5, -1.45, 0),
    new THREE.Vector3(2.8, -1.0, 0),
    new THREE.Vector3(5.2, -0.55, 0),
  ];
  group.add(makeTubeRay(mohoPts, 0.14, 0xfbbf24, 0.6));

  // Pegunungan di atas kerak tebal
  const mtn = new THREE.Mesh(
    new THREE.ConeGeometry(1.5, 1.35, 12),
    new THREE.MeshStandardMaterial({ color: 0x3b4d3f, bumpMap: rockBump, bumpScale: 0.06, roughness: 0.92 })
  );
  mtn.position.set(0.5, 2.15, 0);
  group.add(mtn);

  // 3 Stasiun Receiver Function + sinar P teleseismik datang dari bawah & konversi Ps di Moho
  [-3.2, 0.5, 3.6].forEach((sx, idx) => {
    const stY = idx === 1 ? 2.6 : 1.52;
    const st = makeMiniStation(0x38bdf8, 0.62);
    st.position.set(sx, stY, 0);
    group.add(st);

    const mohoY = idx === 1 ? -1.42 : -0.6;
    group.add(makeTubeRay([new THREE.Vector3(sx - 1.1, -2.9, 0), new THREE.Vector3(sx - 0.35, mohoY, 0), new THREE.Vector3(sx, stY, 0)], 0.04, 0x38bdf8));
    group.add(makeTubeRay([new THREE.Vector3(sx - 0.35, mohoY, 0), new THREE.Vector3(sx + 0.18, (mohoY + stY) / 2, 0), new THREE.Vector3(sx, stY, 0)], 0.04, 0xf43f5e));
  });

  const labels: SceneLabelAnchor[] = [
    { id: 'moho', text: 'Akar Pegunungan (Moho Dalam)', subtext: 'Tebal Kerak ≈ 40–55 km', position: new THREE.Vector3(0.5, -1.9, 0.5), color: '#fbbf24' },
    { id: 'ps', text: 'Konversi P → Ps', subtext: 'Jeda tPs − tP = Ketebalan Kerak', position: new THREE.Vector3(-2.6, 0.45, 0.3), color: '#f43f5e' },
  ];

  return {
    group,
    labels,
    clickTargets: [],
    update: () => {},
    dispose: () => {
      rockBump.dispose();
    },
  };
}

/**
 * BAB 8B: Resonansi Bangunan & Amplifikasi Tanah Lunak (Metode H/V Nakamura)
 */
export function buildChapter8ResonanceScene(): ChapterSceneHandle {
  const group = new THREE.Group();
  const rockBump = makeRockBumpTexture(73, 2, 2);

  // Blok tanah sedimen lunak di bawah 3 gedung
  const soil = new THREE.Mesh(
    new THREE.BoxGeometry(10.8, 1.35, 5.2),
    new THREE.MeshStandardMaterial({ color: 0x7c5c3e, bumpMap: rockBump, bumpScale: 0.06, roughness: 0.92 })
  );
  soil.position.set(0, -1.25, 0);
  group.add(soil);

  // 3 Gedung berbeda ketinggian: 2 Lantai (Pendek), 6 Lantai (Sedang), 12 Lantai (Tinggi)
  const glassMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.2, metalness: 0.65 });
  const trimMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.7 });
  const makeBuilding = (h: number, floors: number, colorHex: number, x: number) => {
    const pivot = new THREE.Group();
    pivot.position.set(x, -0.58, 0);
    const body = new THREE.Mesh(
      new THREE.BoxGeometry(1.45, h, 1.45),
      new THREE.MeshStandardMaterial({ color: colorHex, metalness: 0.35, roughness: 0.42 })
    );
    body.position.y = h / 2;
    pivot.add(body);

    // Garis lantai & pita kaca gelap
    for (let f = 1; f <= floors; f++) {
      const fy = (f / (floors + 0.5)) * h;
      const winBand = new THREE.Mesh(new THREE.BoxGeometry(1.49, (h / floors) * 0.42, 1.49), glassMat);
      winBand.position.y = fy - (h / floors) * 0.32;
      pivot.add(winBand);
    }

    // Parapet atap tipis
    const roof = new THREE.Mesh(new THREE.BoxGeometry(1.52, 0.1, 1.52), trimMat);
    roof.position.y = h + 0.05;
    pivot.add(roof);

    group.add(pivot);
    return pivot;
  };

  const bLow = makeBuilding(1.15, 2, 0x10b981, -3.2);
  const bMid = makeBuilding(2.45, 6, 0xd97706, 0.0);
  const bHigh = makeBuilding(4.05, 11, 0xe11d48, 3.2);

  const labels: SceneLabelAnchor[] = [
    { id: 'b1', text: 'Gedung Rendah (2 Lt)', subtext: 'f₀ Tinggi (~4–6 Hz)', position: new THREE.Vector3(-3.2, 1.15, 0), color: '#34d399' },
    { id: 'b2', text: 'Gedung Sedang (6 Lt)', subtext: 'f₀ Sedang (~1,5 Hz)', position: new THREE.Vector3(0, 2.45, 0), color: '#fbbf24' },
    { id: 'b3', text: 'Gedung Tinggi (12 Lt)', subtext: 'f₀ Rendah (~0,6 Hz)', position: new THREE.Vector3(3.2, 4.0, 0), color: '#f43f5e' },
  ];

  return {
    group,
    labels,
    clickTargets: [],
    update: (state, _simT, wallT) => {
      // Tanah lunak menurunkan frekuensi dominan → gedung tinggi beresonansi paling kuat!
      const isSoft = state.basinSoil === 'lunak';
      const isRock = state.basinSoil === 'batuan';
      const driveFreq = isSoft ? 0.95 : isRock ? 4.2 : 2.1;
      const quakeAmp = (state.quakeMagnitudeMw - 4.0) * 0.032;

      soil.position.x = Math.sin(wallT * driveFreq * 3.0) * quakeAmp * 1.4;
      bLow.rotation.z = Math.sin(wallT * driveFreq * 3.0) * quakeAmp * (isRock ? 1.8 : 0.35);
      bMid.rotation.z = Math.sin(wallT * driveFreq * 3.0 - 0.5) * quakeAmp * (!isRock && !isSoft ? 1.65 : 0.55);
      bHigh.rotation.z = Math.sin(wallT * driveFreq * 3.0 - 0.9) * quakeAmp * (isSoft ? 2.1 : 0.45);
      labels[2].subtext = isSoft ? 'RESONANSI KUAT di Tanah Lunak!' : 'f₀ Rendah (~0,6 Hz)';
    },
    dispose: () => {
      rockBump.dispose();
    },
  };
}

/**
 * BAB 8C: Sistem Peringatan Dini Gempa Bumi (EEWS — Gelombang P Cepat vs S Merusak)
 */
export function buildChapter8EewsScene(): ChapterSceneHandle {
  const group = new THREE.Group();
  const topTex = makeTerrainTopTexture();

  const ground = new THREE.Mesh(
    new THREE.BoxGeometry(11.6, 0.5, 6.2),
    new THREE.MeshStandardMaterial({ map: topTex, color: 0x334155, roughness: 0.9 })
  );
  ground.position.y = -0.25;
  group.add(ground);

  const src = makeGlowSphere(0.32, 0xf59e0b, 1.0);
  src.position.set(-4.6, 0.15, 0);
  group.add(src);

  const coastalSensor = makeMiniStation(0x38bdf8, 0.8);
  coastalSensor.position.set(-2.1, 0, 0);
  group.add(coastalSensor);

  // Kota metropolitan di kanan (menunggu peringatan dini sebelum gelombang S tiba)
  const cityMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.6, metalness: 0.3 });
  [
    [3.1, 0.6, -1.0, 0.65, 1.2, 0.65],
    [3.9, 0.95, 0.1, 0.72, 1.9, 0.72],
    [4.6, 0.7, 1.1, 0.6, 1.4, 0.6],
  ].forEach(([x, y, z, w, h, d]) => {
    const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), cityMat);
    b.position.set(x, y, z);
    group.add(b);
  });

  // Menara peringatan dini (menyala hijau → merah saat gelombang P terdeteksi)
  const sirenMat = new THREE.MeshStandardMaterial({ color: 0x34d399, emissive: 0x10b981, emissiveIntensity: 0.65 });
  const sirenTower = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.22, 2.25, 12), sirenMat);
  sirenTower.position.set(2.55, 1.12, 1.4);
  group.add(sirenTower);

  // Kubah gelombang P (biru cepat) & S (merah merusak)
  const pRing = new THREE.Mesh(
    new THREE.TorusGeometry(1.0, 0.06, 10, 40),
    new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.9 })
  );
  pRing.rotation.x = Math.PI / 2;
  pRing.position.set(-4.6, 0.18, 0);

  const sRing = new THREE.Mesh(
    new THREE.TorusGeometry(1.0, 0.09, 10, 40),
    new THREE.MeshBasicMaterial({ color: 0xf43f5e, transparent: true, opacity: 0.92 })
  );
  sRing.rotation.x = Math.PI / 2;
  sRing.position.set(-4.6, 0.14, 0);
  group.add(pRing, sRing);

  const labels: SceneLabelAnchor[] = [
    { id: 'src', text: 'Episenter', position: new THREE.Vector3(-4.6, 0.95, 0), color: '#f59e0b' },
    { id: 'sens', text: 'Sensor Pesisir EEWS', subtext: 'Deteksi Onset Gelombang P', position: new THREE.Vector3(-2.1, 1.4, 0), color: '#38bdf8' },
    { id: 'city', text: 'Sirine & Kota', subtext: 'Menunggu Waktu Jeda P–S', position: new THREE.Vector3(3.6, 2.75, 0.5), color: '#34d399' },
  ];

  return {
    group,
    labels,
    clickTargets: [],
    update: (_state, _simT, wallT) => {
      const cycle = wallT % 6.0;
      const rP = 0.25 + cycle * 2.15; // Gelombang P cepat
      const rS = 0.15 + cycle * 1.18; // Gelombang S ~55% kecepatan P
      pRing.scale.setScalar(rP);
      sRing.scale.setScalar(rS);
      (pRing.material as THREE.MeshBasicMaterial).opacity = Math.max(0, 0.95 - rP / 12);
      (sRing.material as THREE.MeshBasicMaterial).opacity = Math.max(0, 0.95 - rS / 10);

      const pHitSensor = rP >= 2.5;
      const sHitCity = rS >= 7.7;
      if (sHitCity) {
        sirenMat.color.setHex(0xef4444);
        sirenMat.emissive.setHex(0xdc2626);
        labels[2].subtext = 'GELOMBANG S TIBA!';
      } else if (pHitSensor) {
        sirenMat.color.setHex(0xfbbf24);
        sirenMat.emissive.setHex(0xf59e0b);
        labels[2].subtext = 'PERINGATAN DINI AKTIF (P Terdeteksi)';
      } else {
        sirenMat.color.setHex(0x34d399);
        sirenMat.emissive.setHex(0x10b981);
        labels[2].subtext = 'Siaga Normal';
      }
    },
    dispose: () => {
      topTex.dispose();
    },
  };
}
