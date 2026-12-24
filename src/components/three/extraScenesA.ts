import * as THREE from 'three';
import type { ChapterSceneHandle, SceneLabelAnchor } from './sceneBuilders';
import {
  makeBrushedMetalBump,
  makeDetailedStrataTexture,
  makeOceanRippleTexture,
  makeRockBumpTexture,
  makeTerrainTopTexture,
} from './proceduralTextures';

function makeMiniStation(colorHex = 0x38bdf8, scale = 0.72): THREE.Group {
  const g = new THREE.Group();
  const baseMat = new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.85 });
  const whiteMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.35, metalness: 0.25 });
  const accentMat = new THREE.MeshStandardMaterial({
    color: colorHex,
    emissive: colorHex,
    emissiveIntensity: 0.5,
    metalness: 0.6,
    roughness: 0.2,
  });
  const pad = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.5, 0.16, 6), baseMat);
  pad.position.y = 0.08;
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.29, 0.32, 12), whiteMat);
  body.position.y = 0.32;
  const cap = new THREE.Mesh(new THREE.SphereGeometry(0.23, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), accentMat);
  cap.position.y = 0.48;
  const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.03, 0.85, 8), new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.85, roughness: 0.3 }));
  mast.position.set(0.3, 0.52, 0);
  const solar = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.03, 0.28), new THREE.MeshStandardMaterial({ color: 0x1e40af, metalness: 0.82, roughness: 0.18 }));
  solar.position.set(0.3, 0.66, 0.02);
  solar.rotation.x = 0.45;
  g.add(pad, body, cap, mast, solar);
  g.scale.setScalar(scale);
  return g;
}

function makeTubeRay(points: THREE.Vector3[], radius: number, colorHex: number, emissiveIntensity = 0.45): THREE.Mesh {
  const curve = new THREE.CatmullRomCurve3(points);
  const geo = new THREE.TubeGeometry(curve, Math.max(20, points.length * 10), radius, 8, false);
  const mat = new THREE.MeshStandardMaterial({
    color: colorHex,
    emissive: colorHex,
    emissiveIntensity,
    roughness: 0.28,
    metalness: 0.1,
  });
  return new THREE.Mesh(geo, mat);
}

function makeGlowSphere(radius: number, colorHex: number, emissiveIntensity = 0.85): THREE.Mesh {
  return new THREE.Mesh(
    new THREE.SphereGeometry(radius, 18, 14),
    new THREE.MeshStandardMaterial({
      color: colorHex,
      emissive: colorHex,
      emissiveIntensity,
      roughness: 0.25,
    })
  );
}

/**
 * BAB 1B: Tiga Tipe Batas Lempeng Global (Konvergen/Subduksi, Divergen/MOR, Transform)
 */
export function buildChapter1PlatesScene(): ChapterSceneHandle {
  const group = new THREE.Group();
  const rockBump = makeRockBumpTexture(19, 2, 2);
  const oceanTex = makeOceanRippleTexture();

  // Mantel astenosfer dasar hangat
  const mantle = new THREE.Mesh(
    new THREE.BoxGeometry(11.6, 1.5, 6.2),
    new THREE.MeshStandardMaterial({ color: 0x7c2d12, emissive: 0x9a3412, emissiveIntensity: 0.3, bumpMap: rockBump, bumpScale: 0.05, roughness: 0.92 })
  );
  mantle.position.y = -2.0;
  group.add(mantle);

  // KIRI: Batas Konvergen (Subduksi samudra di bawah benua)
  const oceanicLeft = new THREE.Mesh(
    new THREE.BoxGeometry(2.6, 0.72, 5.8),
    new THREE.MeshStandardMaterial({ color: 0x334155, bumpMap: rockBump, bumpScale: 0.05, roughness: 0.9 })
  );
  oceanicLeft.position.set(-4.3, -0.75, 0);
  group.add(oceanicLeft);

  const seaLeft = new THREE.Mesh(
    new THREE.BoxGeometry(2.75, 0.28, 5.8),
    new THREE.MeshStandardMaterial({ map: oceanTex, color: 0x0ea5e9, transparent: true, opacity: 0.85, roughness: 0.18 })
  );
  seaLeft.position.set(-4.22, -0.25, 0);
  group.add(seaLeft);

  const slab = new THREE.Mesh(
    new THREE.BoxGeometry(2.8, 0.48, 5.4),
    new THREE.MeshStandardMaterial({ color: 0x1e3a5f, bumpMap: rockBump, bumpScale: 0.05, roughness: 0.85 })
  );
  slab.position.set(-2.25, -1.55, 0);
  slab.rotation.z = -0.58;
  group.add(slab);

  const continentLeft = new THREE.Mesh(
    new THREE.BoxGeometry(2.5, 1.15, 5.8),
    new THREE.MeshStandardMaterial({ color: 0x57534e, bumpMap: rockBump, bumpScale: 0.06, roughness: 0.9 })
  );
  continentLeft.position.set(-1.75, -0.45, 0);
  group.add(continentLeft);

  const volcCone = new THREE.Mesh(
    new THREE.ConeGeometry(0.68, 1.05, 16),
    new THREE.MeshStandardMaterial({ color: 0x4b5563, bumpMap: rockBump, bumpScale: 0.06, roughness: 0.92 })
  );
  volcCone.position.set(-1.45, 0.62, -0.7);
  group.add(volcCone);

  const magPlume = makeGlowSphere(0.18, 0xf97316, 0.95);
  magPlume.position.set(-1.45, 1.25, -0.7);
  group.add(magPlume);

  // TENGAH: Batas Divergen (Punggung Tengah Samudra / MOR)
  const morLeft = new THREE.Mesh(
    new THREE.BoxGeometry(1.5, 0.68, 5.8),
    new THREE.MeshStandardMaterial({ color: 0x3b4858, bumpMap: rockBump, bumpScale: 0.04, roughness: 0.88 })
  );
  morLeft.position.set(0.75, -0.72, 0);
  const morRight = morLeft.clone();
  morRight.position.set(2.55, -0.72, 0);
  group.add(morLeft, morRight);

  const ridgeMagma = new THREE.Mesh(
    new THREE.BoxGeometry(0.55, 1.55, 5.6),
    new THREE.MeshStandardMaterial({ color: 0xdc2626, emissive: 0xf97316, emissiveIntensity: 0.85, roughness: 0.3 })
  );
  ridgeMagma.position.set(1.65, -1.1, 0);
  group.add(ridgeMagma);

  const ridgeSea = new THREE.Mesh(
    new THREE.BoxGeometry(3.4, 0.25, 5.8),
    new THREE.MeshStandardMaterial({ map: oceanTex, color: 0x0284c7, transparent: true, opacity: 0.78, roughness: 0.16 })
  );
  ridgeSea.position.set(1.65, -0.25, 0);
  group.add(ridgeSea);

  // KANAN: Batas Transform (Sesar geser mendatar)
  const trA = new THREE.Mesh(
    new THREE.BoxGeometry(1.05, 1.0, 5.8),
    new THREE.MeshStandardMaterial({ color: 0x4b5563, bumpMap: rockBump, bumpScale: 0.06, roughness: 0.9 })
  );
  trA.position.set(4.05, -0.58, 0);
  const trB = new THREE.Mesh(
    new THREE.BoxGeometry(1.05, 1.0, 5.8),
    new THREE.MeshStandardMaterial({ color: 0x64748b, bumpMap: rockBump, bumpScale: 0.06, roughness: 0.9 })
  );
  trB.position.set(5.22, -0.58, 0);
  group.add(trA, trB);

  const arrowsLeft = new THREE.ArrowHelper(new THREE.Vector3(1, 0, 0), new THREE.Vector3(-4.9, 0.15, 1.4), 1.35, 0xfbbf24, 0.3, 0.22);
  const arrMorL = new THREE.ArrowHelper(new THREE.Vector3(-1, 0, 0), new THREE.Vector3(1.4, 0.15, 1.4), 0.95, 0x38bdf8, 0.25, 0.18);
  const arrMorR = new THREE.ArrowHelper(new THREE.Vector3(1, 0, 0), new THREE.Vector3(1.9, 0.15, 1.4), 0.95, 0x38bdf8, 0.25, 0.18);
  const arrTrA = new THREE.ArrowHelper(new THREE.Vector3(0, 0, -1), new THREE.Vector3(4.05, 0.15, 1.0), 1.8, 0x34d399, 0.3, 0.22);
  const arrTrB = new THREE.ArrowHelper(new THREE.Vector3(0, 0, 1), new THREE.Vector3(5.22, 0.15, -1.0), 1.8, 0x34d399, 0.3, 0.22);
  group.add(arrowsLeft, arrMorL, arrMorR, arrTrA, arrTrB);

  const labels: SceneLabelAnchor[] = [
    { id: 'conv', text: 'Konvergen (Subduksi)', subtext: 'Parit & Busur Gunung Api', position: new THREE.Vector3(-2.7, 1.65, -0.6), color: '#fbbf24' },
    { id: 'div', text: 'Divergen (MOR)', subtext: 'Kerak Baru & Magma Naik', position: new THREE.Vector3(1.65, 0.95, 0), color: '#38bdf8' },
    { id: 'trans', text: 'Transform (Geser)', subtext: 'Slip Horizontal Lateral', position: new THREE.Vector3(4.65, 0.95, 0), color: '#34d399' },
  ];

  return {
    group,
    labels,
    clickTargets: [],
    update: (_state, _simT, wallT) => {
      oceanTex.offset.x = (wallT * 0.15) % 1;
      const pulse = Math.sin(wallT * 2.2);
      magPlume.scale.setScalar(0.8 + Math.max(0, pulse) * 0.35);
      trA.position.z = Math.sin(wallT * 1.1) * 0.45;
      trB.position.z = -Math.sin(wallT * 1.1) * 0.45;
      const spread = (wallT * 0.22) % 0.32;
      morLeft.position.x = 0.85 - spread;
      morRight.position.x = 2.45 + spread;
    },
    dispose: () => {
      rockBump.dispose();
      oceanTex.dispose();
    },
  };
}

/**
 * BAB 1C: Siklus Gempa & Zona Asperity Terkunci pada Bidang Sesar
 */
export function buildChapter1AsperityScene(): ChapterSceneHandle {
  const group = new THREE.Group();
  const topTex = makeTerrainTopTexture();
  const strataTex = makeDetailedStrataTexture();
  const rockBump = makeRockBumpTexture(29, 2, 2);

  const sideMat = new THREE.MeshStandardMaterial({ map: strataTex, bumpMap: rockBump, bumpScale: 0.05, roughness: 0.9 });
  const topMat = new THREE.MeshStandardMaterial({ map: topTex, bumpMap: rockBump, bumpScale: 0.04, roughness: 0.85 });

  // Dua blok sesar geser terbuka sedikit di tengah untuk memperlihatkan zona asperity
  const leftBlock = new THREE.Mesh(new THREE.BoxGeometry(4.2, 3.0, 5.2), [sideMat, sideMat, topMat, sideMat, sideMat, sideMat]);
  leftBlock.position.set(-2.45, -1.0, 0);
  const rightBlock = new THREE.Mesh(new THREE.BoxGeometry(4.2, 3.0, 5.2), [sideMat, sideMat, topMat, sideMat, sideMat, sideMat]);
  rightBlock.position.set(2.45, -1.0, 0);
  group.add(leftBlock, rightBlock);

  // Zona bidang sesar semi-transparan di celah tengah
  const faultPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(5.1, 2.9),
    new THREE.MeshStandardMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.16, side: THREE.DoubleSide })
  );
  faultPlane.rotation.y = Math.PI / 2;
  faultPlane.position.set(0, -1.0, 0);
  group.add(faultPlane);

  // 3 kantong Asperity (area terkunci tempat tegangan memuncak)
  const aspMat1 = new THREE.MeshStandardMaterial({ color: 0xf59e0b, emissive: 0xea580c, emissiveIntensity: 0.55, roughness: 0.35 });
  const aspMat2 = aspMat1.clone();
  const aspMat3 = aspMat1.clone();
  const asp1 = new THREE.Mesh(new THREE.SphereGeometry(0.62, 18, 14), aspMat1);
  asp1.scale.set(0.32, 0.8, 1.15);
  asp1.position.set(0, -0.75, -1.0);
  const asp2 = new THREE.Mesh(new THREE.SphereGeometry(0.75, 18, 14), aspMat2);
  asp2.scale.set(0.34, 0.9, 1.25);
  asp2.position.set(0, -1.2, 0.65);
  const asp3 = new THREE.Mesh(new THREE.SphereGeometry(0.45, 16, 12), aspMat3);
  asp3.scale.set(0.28, 0.65, 0.9);
  asp3.position.set(0, -0.45, 1.85);
  group.add(asp1, asp2, asp3);

  // 4 patok GPS di permukaan untuk mengamati akumulasi regangan (creep vs locking)
  const gpsPins: THREE.Mesh[] = [];
  [-1.6, -0.9, 0.9, 1.6].forEach((gx) => {
    const pin = new THREE.Mesh(
      new THREE.CylinderGeometry(0.08, 0.08, 0.65, 10),
      new THREE.MeshStandardMaterial({ color: 0xfbbf24, emissive: 0xf59e0b, emissiveIntensity: 0.4 })
    );
    pin.position.set(gx, 0.82, 0.6);
    group.add(pin);
    gpsPins.push(pin);
  });

  const labels: SceneLabelAnchor[] = [
    { id: 'asp', text: 'Zona Asperity Terkunci', subtext: 'Akumulasi Tegangan Puncak', position: new THREE.Vector3(0, 0.45, 0.65), color: '#f97316' },
    { id: 'gps', text: 'Stasiun GPS Deformasi', subtext: 'Laju Pergeseran Interseismik', position: new THREE.Vector3(-1.6, 1.6, 0.6), color: '#fbbf24' },
    { id: 'creep', text: 'Bidang Sesar (Slip)', position: new THREE.Vector3(2.2, 0.8, -1.2), color: '#38bdf8' },
  ];

  return {
    group,
    labels,
    clickTargets: [],
    update: (state, _simT, wallT) => {
      const stressFrac = state.stressLevel / 100;
      const cycle = state.ruptureTriggered ? Math.max(0, Math.sin(wallT * 3)) : stressFrac;
      const slipZ = state.ruptureTriggered ? Math.sin(wallT * 1.6) * 0.55 : stressFrac * 0.42;
      leftBlock.position.z = -slipZ;
      rightBlock.position.z = slipZ;
      gpsPins[0].position.z = 0.6 - slipZ;
      gpsPins[1].position.z = 0.6 - slipZ * 0.55;
      gpsPins[2].position.z = 0.6 + slipZ * 0.55;
      gpsPins[3].position.z = 0.6 + slipZ;

      const glowColor = cycle > 0.72 ? 0xef4444 : cycle > 0.45 ? 0xf97316 : 0xfbbf24;
      [aspMat1, aspMat2, aspMat3].forEach((m) => {
        m.color.setHex(glowColor);
        m.emissive.setHex(glowColor);
        m.emissiveIntensity = 0.3 + cycle * 0.95;
      });
      labels[0].subtext = `Tegangan ${state.stressLevel}% · ${stressFrac > 0.75 ? 'Hampir Patah!' : 'Terkunci'}`;
    },
    dispose: () => {
      topTex.dispose();
      strataTex.dispose();
      rockBump.dispose();
    },
  };
}

/**
 * BAB 2B: Hukum Snellius, Refleksi Pp, Refraksi Kritis Pn & Konversi P→S di Batas Moho
 */
export function buildChapter2SnellScene(): ChapterSceneHandle {
  const group = new THREE.Group();
  const rockBump = makeRockBumpTexture(37, 2, 2);

  // Lapisan Kerak (atas, Vp lebih lambat ~6.0 km/s)
  const crust = new THREE.Mesh(
    new THREE.BoxGeometry(11.0, 2.2, 4.6),
    new THREE.MeshStandardMaterial({ color: 0x475569, bumpMap: rockBump, bumpScale: 0.05, transparent: true, opacity: 0.52, roughness: 0.88 })
  );
  crust.position.set(0, 0.25, 0);
  group.add(crust);

  // Lapisan Mantel Atas (bawah, Vp lebih cepat ~8.0 km/s)
  const mantle = new THREE.Mesh(
    new THREE.BoxGeometry(11.0, 2.1, 4.6),
    new THREE.MeshStandardMaterial({ color: 0x92400e, bumpMap: rockBump, bumpScale: 0.06, transparent: true, opacity: 0.62, roughness: 0.9 })
  );
  mantle.position.set(0, -1.9, 0);
  group.add(mantle);

  // Bidang Diskontinuitas Moho glowing emas
  const moho = new THREE.Mesh(
    new THREE.BoxGeometry(11.1, 0.09, 4.7),
    new THREE.MeshStandardMaterial({ color: 0xfbbf24, emissive: 0xd97706, emissiveIntensity: 0.55 })
  );
  moho.position.set(0, -0.85, 0);
  group.add(moho);

  const src = makeGlowSphere(0.24, 0xf43f5e, 0.95);
  src.position.set(-4.3, 1.35, 0.2);
  group.add(src);

  const st1 = makeMiniStation(0x38bdf8, 0.65);
  st1.position.set(0.9, 1.36, 0.2);
  const st2 = makeMiniStation(0x34d399, 0.65);
  st2.position.set(4.1, 1.36, 0.2);
  group.add(st1, st2);

  // Sinar P langsung (Pg)
  group.add(makeTubeRay([new THREE.Vector3(-4.3, 1.35, 0.2), new THREE.Vector3(-1.7, 1.32, 0.2), new THREE.Vector3(0.9, 1.35, 0.2)], 0.04, 0x38bdf8));

  // Sinar pantul Pp (Refleksi di Moho)
  group.add(makeTubeRay([new THREE.Vector3(-4.3, 1.35, 0.2), new THREE.Vector3(-1.7, -0.82, 0.2), new THREE.Vector3(0.9, 1.35, 0.2)], 0.045, 0x60a5fa));

  // Sinar konversi P→S di Moho (merah)
  group.add(makeTubeRay([new THREE.Vector3(-1.7, -0.82, 0.2), new THREE.Vector3(-0.35, 0.3, 0.2), new THREE.Vector3(0.9, 1.35, 0.2)], 0.042, 0xf43f5e));

  // Sinar refraksi kritis / Head Wave (Pn) menyusuri Moho
  group.add(
    makeTubeRay(
      [
        new THREE.Vector3(-4.3, 1.35, 0.2),
        new THREE.Vector3(-2.6, -0.85, 0.2),
        new THREE.Vector3(2.4, -0.85, 0.2),
        new THREE.Vector3(4.1, 1.35, 0.2),
      ],
      0.055,
      0xfbbf24,
      0.6
    )
  );

  // Pulsa titik bergerak di sepanjang sinar Pn & Pp
  const pulsePn = makeGlowSphere(0.14, 0xfef08a, 1.1);
  const pulsePg = makeGlowSphere(0.12, 0x7dd3fc, 1.1);
  group.add(pulsePn, pulsePg);

  const labels: SceneLabelAnchor[] = [
    { id: 'src', text: 'Sumber Gempa', position: new THREE.Vector3(-4.3, 1.9, 0.2), color: '#f43f5e' },
    { id: 'moho', text: 'Batas Moho (~35 km)', subtext: 'Vp 6,0 → 8,0 km/s', position: new THREE.Vector3(-3.3, -1.25, 1.6), color: '#fbbf24' },
    { id: 'pn', text: 'Refraksi Kritis (Pn)', subtext: 'Head Wave Cepat', position: new THREE.Vector3(2.2, -0.45, 0.2), color: '#fbbf24' },
    { id: 'conv', text: 'Konversi Fase P→S', position: new THREE.Vector3(-0.2, 0.55, 0.2), color: '#f43f5e' },
    { id: 'st', text: 'Stasiun Jauh', subtext: 'Pn Tiba Lebih Dulu', position: new THREE.Vector3(4.1, 2.25, 0.2), color: '#34d399' },
  ];

  const pnPath = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-4.3, 1.35, 0.2),
    new THREE.Vector3(-2.6, -0.85, 0.2),
    new THREE.Vector3(2.4, -0.85, 0.2),
    new THREE.Vector3(4.1, 1.35, 0.2),
  ]);

  return {
    group,
    labels,
    clickTargets: [],
    update: (_state, _simT, wallT) => {
      const t = (wallT * 0.36) % 1;
      pulsePn.position.copy(pnPath.getPointAt(t));
      pulsePg.position.set(-4.3 + t * 5.2, 1.35, 0.2);
    },
    dispose: () => {
      rockBump.dispose();
    },
  };
}

/**
 * BAB 2C: Dispersi & Propagasi Gelombang Permukaan (Rayleigh Elips vs Love Geser)
 */
export function buildChapter2SurfaceWavesScene(): ChapterSceneHandle {
  const group = new THREE.Group();
  const cols = 14;
  const rows = 5;
  const depthCols = 5;
  const count = cols * rows * depthCols;

  const geo = new THREE.BoxGeometry(0.32, 0.32, 0.32);
  const mat = new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.32, metalness: 0.2 });
  const cubes = new THREE.InstancedMesh(geo, mat, count);
  group.add(cubes);

  // Pelat dasar statis referensi kedalaman
  const basePlate = new THREE.Mesh(
    new THREE.BoxGeometry(10.6, 0.25, 4.2),
    new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.9 })
  );
  basePlate.position.set(0, -2.55, 0);
  group.add(basePlate);

  const colorTop = new THREE.Color(0xfbbf24);
  const colorMid = new THREE.Color(0x38bdf8);
  const colorBot = new THREE.Color(0x334155);
  const dummy = new THREE.Object3D();

  const labels: SceneLabelAnchor[] = [
    { id: 'mode', text: 'Gelombang Permukaan', subtext: 'Atenuasi Eksponensial terhadap Kedalaman', position: new THREE.Vector3(0, 2.15, 0), color: '#fbbf24' },
    { id: 'dir', text: 'Arah Rambat →', position: new THREE.Vector3(3.8, -0.5, 1.9), color: '#38bdf8' },
  ];

  return {
    group,
    labels,
    clickTargets: [],
    update: (state, _simT, wallT) => {
      const isLove = state.particleMode === 'Love';
      let i = 0;
      for (let ix = 0; ix < cols; ix++) {
        const bx = (ix - (cols - 1) / 2) * 0.72;
        for (let iy = 0; iy < rows; iy++) {
          const frac = iy / (rows - 1); // 0 bottom, 1 top
          const by = -1.9 + iy * 0.72;
          const amp = Math.exp(-(1 - frac) * 2.1);
          const col = frac > 0.7 ? colorTop : frac > 0.3 ? colorMid : colorBot;
          for (let iz = 0; iz < depthCols; iz++) {
            const bz = (iz - (depthCols - 1) / 2) * 0.72;
            const phase = bx * 0.85 - wallT * 3.8;
            let dx = 0;
            let dy = 0;
            let dz = 0;
            if (isLove) {
              dz = 0.65 * amp * Math.sin(phase);
            } else {
              // Retrograde elliptical Rayleigh motion
              dx = -0.35 * amp * Math.sin(phase);
              dy = 0.58 * amp * Math.cos(phase);
            }
            dummy.position.set(bx + dx, by + dy, bz + dz);
            dummy.updateMatrix();
            cubes.setMatrixAt(i, dummy.matrix);
            cubes.setColorAt(i, col);
            i++;
          }
        }
      }
      cubes.instanceMatrix.needsUpdate = true;
      if (cubes.instanceColor) cubes.instanceColor.needsUpdate = true;
      labels[0].text = isLove ? 'Gelombang Love (LQ)' : 'Gelombang Rayleigh (LR)';
      labels[0].subtext = isLove ? 'Gerak Geser Horizontal Tegak Lurus Rambat' : 'Gerak Elips Mundur (Retrograde) Bidang Vertikal';
    },
    dispose: () => {
      geo.dispose();
    },
  };
}

/**
 * BAB 3B: Anatomi Arsitektural Ruang Vault Seismometer Permanen (NMSOP-2 IS 7.1)
 */
export function buildChapter3VaultScene(): ChapterSceneHandle {
  const group = new THREE.Group();
  const rockBump = makeRockBumpTexture(43, 2, 2);

  // Batuan dasar granit segar di bagian bawah
  const bedrock = new THREE.Mesh(
    new THREE.BoxGeometry(8.6, 1.5, 6.4),
    new THREE.MeshStandardMaterial({ color: 0x334155, bumpMap: rockBump, bumpScale: 0.08, roughness: 0.94 })
  );
  bedrock.position.set(0, -1.6, 0);
  group.add(bedrock);

  // Lantai ruang vault (terpisah celah dari pier agar tidak menyalurkan derau dinding!)
  const vaultMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.88 });
  const backWall = new THREE.Mesh(new THREE.BoxGeometry(7.2, 3.2, 0.35), vaultMat);
  backWall.position.set(0, 0.75, -2.55);
  const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.35, 3.2, 5.2), vaultMat);
  leftWall.position.set(-3.45, 0.75, -0.1);
  const rightWall = new THREE.Mesh(new THREE.BoxGeometry(0.35, 3.2, 2.5), vaultMat);
  rightWall.position.set(3.45, 0.75, -1.45);
  const floorSlab = new THREE.Mesh(new THREE.BoxGeometry(7.2, 0.25, 5.2), new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.92 }));
  floorSlab.position.set(0, -0.75, -0.1);
  group.add(backWall, leftWall, rightWall, floorSlab);

  // Pier beton bertulang menancap langsung ke batuan dasar granit
  const pier = new THREE.Mesh(
    new THREE.CylinderGeometry(1.15, 1.25, 1.65, 24),
    new THREE.MeshStandardMaterial({ color: 0x94a3b8, bumpMap: rockBump, bumpScale: 0.04, roughness: 0.86 })
  );
  pier.position.set(-0.35, -0.2, 0.1);
  group.add(pier);

  // Seismometer di atas pier
  const sensor = new THREE.Mesh(
    new THREE.CylinderGeometry(0.45, 0.48, 0.65, 24),
    new THREE.MeshStandardMaterial({ color: 0xd97706, metalness: 0.85, roughness: 0.22 })
  );
  sensor.position.set(-0.35, 0.95, 0.1);
  group.add(sensor);

  // Penutup isolasi termal (styrofoam / mineral wool kuning transparan cutaway)
  const thermalBox = new THREE.Mesh(
    new THREE.BoxGeometry(1.75, 1.3, 1.75),
    new THREE.MeshStandardMaterial({ color: 0xfacc15, transparent: true, opacity: 0.34, roughness: 0.92, depthWrite: false })
  );
  thermalBox.position.set(-0.35, 1.25, 0.1);
  group.add(thermalBox);

  // Rak Datalogger / Digitizer & baterai di sisi kanan
  const rack = new THREE.Mesh(
    new THREE.BoxGeometry(0.95, 1.85, 0.72),
    new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.7, roughness: 0.3 })
  );
  rack.position.set(2.15, 0.28, -1.65);
  group.add(rack);
  const led = makeGlowSphere(0.08, 0x34d399, 1.0);
  led.position.set(2.15, 0.85, -1.25);
  group.add(led);

  // Celah isolasi melingkar di sekeliling pier
  const gapRing = new THREE.Mesh(
    new THREE.RingGeometry(1.22, 1.42, 32),
    new THREE.MeshBasicMaterial({ color: 0x38bdf8, side: THREE.DoubleSide })
  );
  gapRing.rotation.x = -Math.PI / 2;
  gapRing.position.set(-0.35, -0.61, 0.1);
  group.add(gapRing);

  const labels: SceneLabelAnchor[] = [
    { id: 'pier', text: 'Pier Beton Terpisah', subtext: 'Langsung di Batuan Granit', position: new THREE.Vector3(-0.35, 0.05, 1.4), color: '#cbd5e1' },
    { id: 'therm', text: 'Isolasi Termal & Barometrik', subtext: 'Stabilitas < 0,5 °C/hari', position: new THREE.Vector3(-0.35, 2.25, 0.1), color: '#facc15' },
    { id: 'rack', text: 'Digitizer & Baterai GNSS', position: new THREE.Vector3(2.15, 1.65, -1.5), color: '#34d399' },
  ];

  return {
    group,
    labels,
    clickTargets: [],
    update: (_state, _simT, wallT) => {
      led.visible = Math.floor(wallT * 2.5) % 2 === 0;
    },
    dispose: () => {
      rockBump.dispose();
    },
  };
}

/**
 * BAB 3C: Gangguan Angin, Pohon (Tilt Noise) & Gelombang Tekanan Barometrik
 */
export function buildChapter3WindScene(): ChapterSceneHandle {
  const group = new THREE.Group();
  const topTex = makeTerrainTopTexture();
  const rockBump = makeRockBumpTexture(51, 2, 2);

  const ground = new THREE.Mesh(
    new THREE.BoxGeometry(10.8, 2.4, 6.2),
    new THREE.MeshStandardMaterial({ map: topTex, bumpMap: rockBump, bumpScale: 0.05, roughness: 0.9 })
  );
  ground.position.y = -1.2;
  group.add(ground);

  // Dua pohon besar di kiri & tengah yang bergoyang diterpa angin
  const trunkMat = new THREE.MeshStandardMaterial({ color: 0x5c4033, roughness: 0.95 });
  const leafMat = new THREE.MeshStandardMaterial({ color: 0x2d6a4f, roughness: 0.88 });
  const trees: THREE.Group[] = [];
  [
    [-3.1, 0, -0.4],
    [-1.4, 0, 1.1],
    [-2.1, 0, -1.6],
  ].forEach(([tx, ty, tz]) => {
    const t = new THREE.Group();
    const tr = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.22, 1.8, 8), trunkMat);
    tr.position.y = 0.9;
    const crown = new THREE.Mesh(new THREE.ConeGeometry(0.85, 2.4, 9), leafMat);
    crown.position.y = 2.45;
    t.add(tr, crown);
    t.position.set(tx, ty, tz);
    group.add(t);
    trees.push(t);
  });

  // Stasiun dekat pohon (terkena derau tilt)
  const badSt = makeMiniStation(0xf43f5e, 0.82);
  badSt.position.set(-0.25, 0, 0.2);
  group.add(badSt);

  // Stasiun terisolasi dalam lubang bor jauh dari pohon
  const goodSt = makeMiniStation(0x34d399, 0.82);
  goodSt.position.set(3.55, 0, 0.2);
  group.add(goodSt);

  // Aliran angin (tabung melayang bergerak horizontal)
  const windStreaks = [0, 1, 2, 3].map((idx) => {
    const s = new THREE.Mesh(
      new THREE.CylinderGeometry(0.03, 0.03, 1.8, 8),
      new THREE.MeshBasicMaterial({ color: 0xbae6fd, transparent: true, opacity: 0.55 })
    );
    s.rotation.z = Math.PI / 2;
    s.position.set(-4 + idx * 2.2, 1.9 + (idx % 2) * 0.7, (idx - 1.5) * 0.9);
    group.add(s);
    return s;
  });

  // Cincin tilt noise dari akar pohon
  const tiltRing = new THREE.Mesh(
    new THREE.RingGeometry(0.35, 0.48, 28),
    new THREE.MeshBasicMaterial({ color: 0xf43f5e, transparent: true, opacity: 0.75, side: THREE.DoubleSide })
  );
  tiltRing.rotation.x = -Math.PI / 2;
  tiltRing.position.set(-1.4, 0.05, 1.1);
  group.add(tiltRing);

  const labels: SceneLabelAnchor[] = [
    { id: 'tree', text: 'Goyangan Pohon & Angin', subtext: 'Derau Tilt Periode Panjang', position: new THREE.Vector3(-2.6, 3.8, -0.3), color: '#bae6fd' },
    { id: 'bad', text: 'Sensor Permukaan Terbuka', subtext: 'Tinggi Derau Miring', position: new THREE.Vector3(-0.25, 1.3, 0.2), color: '#f43f5e' },
    { id: 'good', text: 'Lokasi Terlindung / Borehole', subtext: 'Derau Angin Minimum', position: new THREE.Vector3(3.55, 1.3, 0.2), color: '#34d399' },
  ];

  return {
    group,
    labels,
    clickTargets: [],
    update: (_state, _simT, wallT) => {
      trees.forEach((t, idx) => {
        t.rotation.z = Math.sin(wallT * 2.2 + idx * 0.9) * 0.12 - 0.08;
      });
      windStreaks.forEach((s, idx) => {
        s.position.x = -5.5 + ((wallT * 4.5 + idx * 2.8) % 11.2);
      });
      const rScale = 0.6 + ((wallT * 1.1) % 2.2);
      tiltRing.scale.setScalar(rScale);
      (tiltRing.material as THREE.MeshBasicMaterial).opacity = Math.max(0, 0.85 - rScale / 2.6);
    },
    dispose: () => {
      topTex.dispose();
      rockBump.dispose();
    },
  };
}

/**
 * BAB 4B: Susunan 3 Komponen Ortogonal (Z, N–S, E–W) & Konvensi Orientasi SEED
 */
export function buildChapter4ComponentsScene(): ChapterSceneHandle {
  const group = new THREE.Group();
  const metalBump = makeBrushedMetalBump();

  // Pelat bundar kalibrasi
  const table = new THREE.Mesh(
    new THREE.CylinderGeometry(3.2, 3.4, 0.35, 36),
    new THREE.MeshStandardMaterial({ color: 0x334155, bumpMap: metalBump, bumpScale: 0.02, metalness: 0.72, roughness: 0.32 })
  );
  table.position.y = -0.18;
  group.add(table);

  // 3 silinder sensor ortogonal (Z vertikal, N-S, E-W)
  const zSens = new THREE.Mesh(
    new THREE.CylinderGeometry(0.45, 0.45, 1.45, 24),
    new THREE.MeshStandardMaterial({ color: 0x38bdf8, metalness: 0.65, roughness: 0.25 })
  );
  zSens.position.set(0, 0.75, 0);

  const nSens = new THREE.Mesh(
    new THREE.CylinderGeometry(0.42, 0.42, 1.35, 24),
    new THREE.MeshStandardMaterial({ color: 0xf43f5e, metalness: 0.65, roughness: 0.25 })
  );
  nSens.rotation.x = Math.PI / 2;
  nSens.position.set(0, 0.52, -1.25);

  const eSens = new THREE.Mesh(
    new THREE.CylinderGeometry(0.42, 0.42, 1.35, 24),
    new THREE.MeshStandardMaterial({ color: 0x34d399, metalness: 0.65, roughness: 0.25 })
  );
  eSens.rotation.z = Math.PI / 2;
  eSens.position.set(1.25, 0.52, 0);
  group.add(zSens, nSens, eSens);

  // Panah vektor positif SEED
  group.add(new THREE.ArrowHelper(new THREE.Vector3(0, 1, 0), new THREE.Vector3(0, 0.5, 0), 2.75, 0x38bdf8, 0.38, 0.24));
  group.add(new THREE.ArrowHelper(new THREE.Vector3(0, 0, -1), new THREE.Vector3(0, 0.5, 0), 2.75, 0xf43f5e, 0.38, 0.24));
  group.add(new THREE.ArrowHelper(new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, 0.5, 0), 2.75, 0x34d399, 0.38, 0.24));

  // Bola vektor partikel 3D datang berosilasi
  const motionBall = makeGlowSphere(0.24, 0xfbbf24, 0.9);
  motionBall.position.set(0, 2.0, 0);
  group.add(motionBall);

  const labels: SceneLabelAnchor[] = [
    { id: 'z', text: 'BHZ / HHZ (+Atas)', position: new THREE.Vector3(0, 3.45, 0), color: '#38bdf8' },
    { id: 'n', text: 'BHN / HHN (+Utara)', position: new THREE.Vector3(0, 0.95, -2.9), color: '#f43f5e' },
    { id: 'e', text: 'BHE / HHE (+Timur)', position: new THREE.Vector3(2.95, 0.95, 0), color: '#34d399' },
  ];

  return {
    group,
    labels,
    clickTargets: [],
    update: (_state, _simT, wallT) => {
      const s = Math.sin(wallT * 2.8);
      motionBall.position.set(1.0 + s * 0.65, 1.35 + s * 0.75, -0.8 - s * 0.6);
    },
    dispose: () => {
      metalBump.dispose();
    },
  };
}

/**
 * BAB 4C: Rantai Digitalisasi Laboratorium (Analog → Pre-Amp → Filter FIR → ADC 24-bit + GNSS → MiniSEED)
 */
export function buildChapter4DigitizerScene(): ChapterSceneHandle {
  const group = new THREE.Group();
  const metalBump = makeBrushedMetalBump();

  const bench = new THREE.Mesh(
    new THREE.BoxGeometry(11.2, 0.45, 4.6),
    new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.85 })
  );
  bench.position.y = -0.22;
  group.add(bench);

  const boxMat = new THREE.MeshStandardMaterial({ color: 0x334155, bumpMap: metalBump, bumpScale: 0.015, metalness: 0.78, roughness: 0.3 });
  const modules: Array<{ x: number; c: number; h: number }> = [
    { x: -4.1, c: 0xd97706, h: 1.3 }, // Sensor Analog
    { x: -1.45, c: 0x38bdf8, h: 1.05 }, // Pre-Amp & Filter Anti-Alias FIR
    { x: 1.35, c: 0xa855f7, h: 1.25 }, // ADC 24-bit Sigma-Delta
    { x: 4.1, c: 0x34d399, h: 1.15 }, // MiniSEED / Ring Buffer
  ];

  modules.forEach((m) => {
    const ch = new THREE.Mesh(new THREE.BoxGeometry(1.85, m.h, 1.9), boxMat);
    ch.position.set(m.x, m.h / 2, 0);
    const bar = new THREE.Mesh(
      new THREE.BoxGeometry(1.45, 0.2, 0.08),
      new THREE.MeshStandardMaterial({ color: m.c, emissive: m.c, emissiveIntensity: 0.75 })
    );
    bar.position.set(m.x, m.h * 0.65, 0.96);
    group.add(ch, bar);
  });

  // Kabel penghubung + paket pulsa data bergerak
  group.add(makeTubeRay([new THREE.Vector3(-3.2, 0.65, 0), new THREE.Vector3(3.2, 0.65, 0)], 0.06, 0x64748b, 0.1));
  const packets = [0, 1, 2, 3].map(() => {
    const pk = makeGlowSphere(0.14, 0x38bdf8, 1.0);
    group.add(pk);
    return pk;
  });

  // Satelit GNSS / GPS di atas modul ADC (sinkronisasi waktu < 1 ms)
  const sat = new THREE.Group();
  sat.add(new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.45, 0.45), new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.8, roughness: 0.25 })));
  const wingMat = new THREE.MeshStandardMaterial({ color: 0x2563eb, metalness: 0.85, roughness: 0.18 });
  const wL = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.06, 0.55), wingMat);
  wL.position.x = -0.95;
  const wR = wL.clone();
  wR.position.x = 0.95;
  sat.add(wL, wR);
  sat.position.set(1.35, 3.65, 0);
  group.add(sat);

  group.add(makeTubeRay([new THREE.Vector3(1.35, 3.35, 0), new THREE.Vector3(1.35, 1.3, 0)], 0.03, 0xfbbf24, 0.7));

  const labels: SceneLabelAnchor[] = [
    { id: 'm1', text: '1. Sinyal Analog (V)', position: new THREE.Vector3(-4.1, 1.7, 0), color: '#fbbf24' },
    { id: 'm2', text: '2. Filter Anti-Aliasing FIR', position: new THREE.Vector3(-1.45, 1.45, 0), color: '#38bdf8' },
    { id: 'm3', text: '3. ADC 24-bit', subtext: 'Rentang Dinamis ≈ 144 dB', position: new THREE.Vector3(1.35, 1.65, 0), color: '#c084fc' },
    { id: 'm4', text: '4. Arsip MiniSEED', position: new THREE.Vector3(4.1, 1.55, 0), color: '#34d399' },
    { id: 'gps', text: 'Sinkronisasi GNSS/GPS', subtext: 'Akurasi < 1 ms UTC', position: new THREE.Vector3(1.35, 4.3, 0), color: '#fbbf24' },
  ];

  return {
    group,
    labels,
    clickTargets: [],
    update: (state, _simT, wallT) => {
      const rate = Math.max(0.4, state.samplingRateHz / 40);
      packets.forEach((pk, idx) => {
        const f = ((wallT * 0.45 * rate + idx * 0.25) % 1);
        pk.position.set(-3.2 + f * 6.4, 0.65, 0.05);
        const col = f < 0.35 ? 0xfbbf24 : f < 0.7 ? 0x38bdf8 : 0x34d399;
        (pk.material as THREE.MeshStandardMaterial).color.setHex(col);
        (pk.material as THREE.MeshStandardMaterial).emissive.setHex(col);
      });
      sat.position.x = 1.35 + Math.sin(wallT * 0.8) * 0.45;
      labels[2].subtext = `Sampling ${state.samplingRateHz} Hz (fN=${(state.samplingRateHz / 2).toFixed(1)} Hz)`;
    },
    dispose: () => {
      metalBump.dispose();
    },
  };
}
