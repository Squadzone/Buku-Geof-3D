import * as THREE from 'three';
import {
  ARRAY_SENSORS_KM,
  computeFocalPolarity,
  computeMmiAndTsunami,
  DEG_TO_RAD,
  estimateDistanceKmFromTsTp,
  SUMATRA_STATIONS,
  SUMATRA_TRUE_EVENT,
} from '../../physics/seismology';
import type { FaultType, LabGroupId, LabState } from '../../types';
import {
  makeBrushedMetalBump,
  makeDetailedStrataTexture,
  makeEarthInteriorTexture,
  makeEarthSurfaceTexture,
  makeOceanRippleTexture,
  makeRockBumpTexture,
  makeSumatraBathymetryTexture,
  makeTerrainTopTexture,
} from './proceduralTextures';
import {
  buildChapter1AsperityScene,
  buildChapter1PlatesScene,
  buildChapter2SnellScene,
  buildChapter2SurfaceWavesScene,
  buildChapter3VaultScene,
  buildChapter3WindScene,
  buildChapter4ComponentsScene,
  buildChapter4DigitizerScene,
} from './extraScenesA';
import {
  buildChapter5AzimuthGapScene,
  buildChapter5TelemetryScene,
  buildChapter6HypocenterSpheresScene,
  buildChapter6MagnitudeScaleScene,
  buildChapter7HodogramScene,
  buildChapter7ReceiverFuncScene,
  buildChapter8EewsScene,
  buildChapter8ResonanceScene,
} from './extraScenesB';
import type { SceneVariantIndex } from '../../data/sceneCatalog';

export interface SceneLabelAnchor {
  id: string;
  text: string;
  subtext?: string;
  position: THREE.Vector3;
  color?: string;
}

export interface ChapterSceneHandle {
  group: THREE.Group;
  labels: SceneLabelAnchor[];
  clickTargets: THREE.Object3D[];
  update: (state: LabState, simTimeSec: number, wallTimeSec: number) => void;
  dispose: () => void;
}

function makeFocalSphereTexture(strikeDeg: number, dipDeg: number, rakeDeg: number): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 256;
  const ctx = c.getContext('2d')!;
  const img = ctx.createImageData(c.width, c.height);

  for (let py = 0; py < c.height; py++) {
    const theta = (py / (c.height - 1)) * Math.PI;
    const takeoffDeg = 180 - (theta * 180) / Math.PI;
    for (let px = 0; px < c.width; px++) {
      const azDeg = (px / c.width) * 360;
      const pol = computeFocalPolarity(strikeDeg, dipDeg, rakeDeg, azDeg, takeoffDeg);
      const idx = (py * c.width + px) * 4;
      if (Math.abs(pol) < 0.024) {
        img.data[idx] = 15;
        img.data[idx + 1] = 23;
        img.data[idx + 2] = 42;
      } else if (pol >= 0) {
        img.data[idx] = 212;
        img.data[idx + 1] = 44;
        img.data[idx + 2] = 64;
      } else {
        img.data[idx] = 232;
        img.data[idx + 1] = 237;
        img.data[idx + 2] = 244;
      }
      img.data[idx + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return c;
}

/**
 * Model stasiun seismik komposit (pondasi beton + kubah sensor + tiang antena + panel surya + pagar pelindung)
 */
function buildCompositeStation(colorHex = 0x38bdf8, scale = 1): THREE.Group {
  const g = new THREE.Group();
  const baseMat = new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.85, metalness: 0.1 });
  const housingMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.3, metalness: 0.28 });
  const accentMat = new THREE.MeshStandardMaterial({
    color: colorHex,
    emissive: colorHex,
    emissiveIntensity: 0.5,
    roughness: 0.2,
    metalness: 0.65,
  });
  const solarMat = new THREE.MeshStandardMaterial({ color: 0x1e40af, roughness: 0.16, metalness: 0.82 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.3, metalness: 0.85 });

  // 1. Pondasi beton heksagonal
  const pad = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.54, 0.18, 6), baseMat);
  pad.position.y = 0.09;
  g.add(pad);

  // 2. Rumah sensor silindris
  const dome = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.31, 0.34, 12), housingMat);
  dome.position.y = 0.35;
  g.add(dome);

  // 3. Kubah aksen sensor atas
  const cap = new THREE.Mesh(new THREE.SphereGeometry(0.24, 14, 10, 0, Math.PI * 2, 0, Math.PI / 2), accentMat);
  cap.position.y = 0.51;
  g.add(cap);

  // 4. Tiang telemetri & antena GPS
  const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.032, 0.9, 8), steelMat);
  mast.position.set(0.32, 0.55, 0);
  g.add(mast);

  const gpsDisc = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.06, 0.04, 12), housingMat);
  gpsDisc.position.set(0.32, 1.0, 0);
  g.add(gpsDisc);

  // 5. Panel surya miring + braket
  const panel = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.03, 0.3), solarMat);
  panel.position.set(0.32, 0.68, 0.02);
  panel.rotation.x = 0.45;
  g.add(panel);

  g.scale.setScalar(scale);
  return g;
}

function makeCircleRing(radius: number, tubeRadius: number, colorHex: number, y: number): THREE.Mesh {
  const geo = new THREE.TorusGeometry(radius, tubeRadius, 8, 64);
  geo.rotateX(Math.PI / 2);
  const mat = new THREE.MeshStandardMaterial({
    color: colorHex,
    emissive: colorHex,
    emissiveIntensity: 0.45,
    roughness: 0.35,
    transparent: true,
    opacity: 0.9,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.y = y;
  return mesh;
}

function buildMiniTrees(count: number, boundsX: [number, number], boundsZ: [number, number], yBase: number, seed = 1): THREE.InstancedMesh {
  const geo = new THREE.ConeGeometry(0.11, 0.36, 7);
  const mat = new THREE.MeshStandardMaterial({ color: 0x2d6a4f, roughness: 0.92, metalness: 0.02 });
  const mesh = new THREE.InstancedMesh(geo, mat, count);
  const dummy = new THREE.Object3D();
  const color = new THREE.Color();

  for (let i = 0; i < count; i++) {
    const r1 = Math.sin(i * 12.989 + seed * 7.1) * 43758.54;
    const r2 = Math.sin(i * 78.233 + seed * 13.7) * 43758.54;
    const fx = r1 - Math.floor(r1);
    const fz = r2 - Math.floor(r2);
    const x = boundsX[0] + fx * (boundsX[1] - boundsX[0]);
    const z = boundsZ[0] + fz * (boundsZ[1] - boundsZ[0]);
    const s = 0.78 + ((i * 17) % 10) * 0.045;
    dummy.position.set(x, yBase + 0.16 * s, z);
    dummy.scale.set(s, s * 1.15, s);
    dummy.rotation.y = i * 1.2;
    dummy.updateMatrix();
    mesh.setMatrixAt(i, dummy.matrix);
    color.setHSL(0.36 + (fx - 0.5) * 0.05, 0.36, 0.25 + fz * 0.12);
    mesh.setColorAt(i, color);
  }
  mesh.instanceMatrix.needsUpdate = true;
  if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  mesh.computeBoundingSphere();
  return mesh;
}

/**
 * BAB 1: Blok Kerak Bumi Berlapis Bertekstur Realistis, Pohon Skala, Bangunan & Gelombang P/S
 */
function buildChapter1Scene(): ChapterSceneHandle {
  const group = new THREE.Group();
  const strataTex = makeDetailedStrataTexture();
  const rockBump = makeRockBumpTexture(11, 2, 2);
  const topTex = makeTerrainTopTexture();

  const sideMat = new THREE.MeshStandardMaterial({
    map: strataTex,
    bumpMap: rockBump,
    bumpScale: 0.06,
    roughness: 0.88,
    metalness: 0.04,
  });
  const topMat = new THREE.MeshStandardMaterial({
    map: topTex,
    bumpMap: rockBump,
    bumpScale: 0.04,
    roughness: 0.8,
    metalness: 0.05,
  });
  const bottomMat = new THREE.MeshStandardMaterial({ color: 0x16121b, roughness: 0.94 });

  const blockMaterials = [sideMat, sideMat, topMat, bottomMat, sideMat, sideMat];

  // Footwall dengan grup agar pohon & stasiun bergerak bersama blok
  const fwGroup = new THREE.Group();
  const footwall = new THREE.Mesh(new THREE.BoxGeometry(5.5, 4.3, 5.2), blockMaterials);
  footwall.position.set(0, -2.15, 0);
  footwall.receiveShadow = true;
  footwall.castShadow = true;
  fwGroup.add(footwall);
  fwGroup.add(buildMiniTrees(18, [-2.4, -0.5], [-2.2, 2.2], 0, 3));
  const fwStation = buildCompositeStation(0x38bdf8, 0.42);
  fwStation.position.set(-1.35, 0, -0.9);
  fwGroup.add(fwStation);
  fwGroup.position.set(-2.8, 0, 0);
  group.add(fwGroup);

  // Hanging Wall dengan grup pohon & desa mini agar terlihat nyata
  const hwGroup = new THREE.Group();
  const hangingWall = new THREE.Mesh(new THREE.BoxGeometry(5.5, 4.3, 5.2), blockMaterials);
  hangingWall.position.set(0, -2.15, 0);
  hangingWall.receiveShadow = true;
  hangingWall.castShadow = true;
  hwGroup.add(hangingWall);
  hwGroup.add(buildMiniTrees(22, [0.4, 2.4], [-2.2, 2.2], 0, 8));
  const hwStation = buildCompositeStation(0xf59e0b, 0.42);
  hwStation.position.set(1.4, 0, 0.85);
  hwGroup.add(hwStation);
  // 2 bangunan observatorium kecil sebagai pembanding skala
  const bldgMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.65 });
  const roofMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.5 });
  const b1 = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.25, 0.36), bldgMat);
  b1.position.set(0.85, 0.125, -1.35);
  const r1 = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.06, 0.42), roofMat);
  r1.position.set(0.85, 0.27, -1.35);
  hwGroup.add(b1, r1);
  hwGroup.position.set(2.8, 0, 0);
  group.add(hwGroup);

  // Bidang sesar amber terbungkus rapi di dalam blok kerak
  const faultPlaneMat = new THREE.MeshStandardMaterial({
    color: 0xf59e0b,
    emissive: 0xd97706,
    emissiveIntensity: 0.32,
    transparent: true,
    opacity: 0.36,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const faultPlane = new THREE.Mesh(new THREE.PlaneGeometry(5.1, 4.25), faultPlaneMat);
  faultPlane.position.set(0, -2.15, 0);
  faultPlane.rotation.y = Math.PI / 2;
  group.add(faultPlane);

  // Panah arah gerak slip relatif pada Hanging Wall
  const slipArrow = new THREE.ArrowHelper(new THREE.Vector3(0, 1, 0), new THREE.Vector3(1.1, -0.5, 2.75), 1.35, 0xfbbf24, 0.35, 0.22);
  group.add(slipArrow);

  // Garis grid pelentingan elastis permukaan
  const linePtsCount = 25;
  const elasticLines: THREE.Line[] = [];
  const elasticMat = new THREE.LineBasicMaterial({ color: 0xfbbf24 });
  for (let row = -2; row <= 2; row++) {
    const arr = new Float32Array(linePtsCount * 3);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(arr, 3));
    const line = new THREE.Line(geo, elasticMat);
    line.userData.rowZ = row * 1.05;
    elasticLines.push(line);
    group.add(line);
  }

  // Penanda Hiposenter (bercahaya) & Episenter
  const hypoMesh = new THREE.Mesh(
    new THREE.SphereGeometry(0.28, 22, 22),
    new THREE.MeshStandardMaterial({ color: 0xf43f5e, emissive: 0xf43f5e, emissiveIntensity: 1.0, roughness: 0.2 })
  );
  group.add(hypoMesh);

  const epiMesh = new THREE.Group();
  const epiPin = new THREE.Mesh(
    new THREE.ConeGeometry(0.2, 0.52, 8),
    new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 0.7 })
  );
  epiPin.rotation.x = Math.PI;
  epiPin.position.y = 0.28;
  epiMesh.add(epiPin);
  epiMesh.add(makeCircleRing(0.45, 0.025, 0x38bdf8, 0.05));
  group.add(epiMesh);

  const depthLineGeo = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3(0, -2, 0)]);
  const depthLine = new THREE.Line(
    depthLineGeo,
    new THREE.LineDashedMaterial({ color: 0xfbbf24, dashSize: 0.16, gapSize: 0.1 })
  );
  group.add(depthLine);

  // Gelombang P & S realistis (lapisan shell transparan + wireframe)
  const pWaveShell = new THREE.Mesh(
    new THREE.SphereGeometry(1, 28, 20),
    new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.0, depthWrite: false, wireframe: true })
  );
  const sWaveShell = new THREE.Mesh(
    new THREE.SphereGeometry(1, 22, 16),
    new THREE.MeshBasicMaterial({ color: 0xf43f5e, transparent: true, opacity: 0.0, depthWrite: false, wireframe: true })
  );
  group.add(pWaveShell, sWaveShell);

  const epiGuessMarker = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.24),
    new THREE.MeshStandardMaterial({ color: 0x34d399, emissive: 0x10b981, emissiveIntensity: 0.8 })
  );
  epiGuessMarker.visible = false;
  const hypoGuessMarker = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.24),
    new THREE.MeshStandardMaterial({ color: 0xfacc15, emissive: 0xeab308, emissiveIntensity: 0.8 })
  );
  hypoGuessMarker.visible = false;
  group.add(epiGuessMarker, hypoGuessMarker);

  // Plinth meja laboratorium observatorium gelap
  const plinth = new THREE.Mesh(
    new THREE.BoxGeometry(13.4, 0.24, 6.8),
    new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.78, metalness: 0.35 })
  );
  plinth.position.set(0, -4.45, 0);
  group.add(plinth);

  const labels: SceneLabelAnchor[] = [
    { id: 'epi', text: 'Episenter', subtext: 'Permukaan', position: new THREE.Vector3(0, 0.82, 0), color: '#38bdf8' },
    { id: 'hypo', text: 'Hiposenter', subtext: 'Fokus gempa', position: new THREE.Vector3(0.35, -1.8, 0.5), color: '#f43f5e' },
    { id: 'fw', text: 'Footwall', position: new THREE.Vector3(-3.3, 0.45, -1.7), color: '#cbd5e1' },
    { id: 'hw', text: 'Hanging Wall', position: new THREE.Vector3(3.3, 0.45, -1.7), color: '#cbd5e1' },
    { id: 'sed', text: 'Sedimen 0–3 km', position: new THREE.Vector3(-4.15, -0.32, 2.75), color: '#fbbf24' },
    { id: 'uc', text: 'Kerak Atas 3–15 km', position: new THREE.Vector3(-4.15, -1.45, 2.75), color: '#cbd5e1' },
    { id: 'lc', text: 'Kerak Bawah 15–35 km', position: new THREE.Vector3(-4.15, -3.15, 2.75), color: '#94a3b8' },
  ];

  const getFaultOffset = (ft: FaultType, amount: number): [number, number, number] => {
    switch (ft) {
      case 'normal':
        return [0.42 * amount, -0.88 * amount, 0];
      case 'reverse':
        return [-0.36 * amount, 0.88 * amount, 0];
      case 'strike-left':
        return [0, 0, -1.25 * amount];
      case 'strike-right':
        return [0, 0, 1.25 * amount];
      case 'oblique':
        return [-0.24 * amount, 0.65 * amount, 0.95 * amount];
    }
  };

  let trackedRuptureToken = -1;
  let ruptureStartWallT = 0;

  return {
    group,
    labels,
    clickTargets: [footwall, hangingWall],
    update: (state, _simT, wallT) => {
      if (state.ruptureTriggered) {
        if (trackedRuptureToken !== state.ruptureTime) {
          trackedRuptureToken = state.ruptureTime;
          ruptureStartWallT = wallT;
        }
      } else {
        trackedRuptureToken = -1;
      }

      const stressFrac = state.stressLevel / 100;
      const depthY = -0.35 - ((state.hypocenterDepthKm - 5) / 45) * 3.35;
      hypoMesh.position.set(0, depthY, 0);
      epiMesh.position.set(0, 0.04, 0);

      const dAttr = depthLine.geometry.getAttribute('position') as THREE.BufferAttribute;
      dAttr.setXYZ(0, 0, 0.05, 0);
      dAttr.setXYZ(1, 0, depthY, 0);
      dAttr.needsUpdate = true;
      depthLine.computeLineDistances();

      labels[1].position.set(0.35, depthY, 0.5);
      labels[1].subtext = `Kedalaman ${state.hypocenterDepthKm} km`;

      const tilt =
        state.faultType === 'strike-left' || state.faultType === 'strike-right'
          ? 0
          : state.faultType === 'normal'
            ? 0.25
            : -0.28;
      faultPlane.rotation.z = tilt;

      const [dirX, dirY, dirZ] = getFaultOffset(state.faultType, 1);
      slipArrow.setDirection(new THREE.Vector3(dirX, dirY, dirZ).normalize());
      slipArrow.position.set(0.95, -1.0, 2.78);

      const ruptureAge = state.ruptureTriggered ? Math.max(0, wallT - ruptureStartWallT) : 0;
      const slipEase = state.ruptureTriggered ? Math.min(1, ruptureAge / 0.85) : 0;
      const [ox, oy, oz] = getFaultOffset(state.faultType, slipEase);
      hwGroup.position.set(2.8 + ox, oy, oz);
      fwGroup.position.set(-2.8 - ox * 0.12, -oy * 0.08, -oz * 0.12);

      const bendSign = state.faultType === 'strike-left' ? -1 : 1;
      const bendAmp = stressFrac * (1 - slipEase * 0.85) * 0.82;
      for (const line of elasticLines) {
        const zBase = line.userData.rowZ as number;
        const pos = line.geometry.getAttribute('position') as THREE.BufferAttribute;
        for (let i = 0; i < linePtsCount; i++) {
          const u = (i / (linePtsCount - 1)) * 2 - 1;
          const x = u * 5.2;
          const yOffset = x >= 0 ? oy : -oy * 0.08;
          const zFlex = state.faultType.startsWith('strike')
            ? Math.tanh(u * 2.2) * bendAmp * bendSign
            : Math.sin(u * Math.PI) * bendAmp * 0.25;
          pos.setXYZ(i, x, Math.max(0.06, 0.06 + yOffset), zBase + zFlex);
        }
        pos.needsUpdate = true;
      }

      if (state.ruptureTriggered && ruptureAge > 0 && ruptureAge < 6) {
        pWaveShell.position.copy(hypoMesh.position);
        sWaveShell.position.copy(hypoMesh.position);
        pWaveShell.scale.setScalar(Math.max(0.01, ruptureAge * 2.4));
        sWaveShell.scale.setScalar(Math.max(0.01, ruptureAge * 1.4));
        (pWaveShell.material as THREE.MeshBasicMaterial).opacity = Math.max(0, 0.56 - ruptureAge * 0.095);
        (sWaveShell.material as THREE.MeshBasicMaterial).opacity = Math.max(0, 0.68 - ruptureAge * 0.115);
      } else {
        (pWaveShell.material as THREE.MeshBasicMaterial).opacity = 0;
        (sWaveShell.material as THREE.MeshBasicMaterial).opacity = 0;
      }

      epiGuessMarker.visible = Boolean(state.epicenterGuess);
      if (state.epicenterGuess) {
        epiGuessMarker.position.set(state.epicenterGuess.x, 0.22, state.epicenterGuess.z);
      }
      hypoGuessMarker.visible = Boolean(state.hypocenterGuess);
      if (state.hypocenterGuess) {
        hypoGuessMarker.position.set(state.hypocenterGuess.x, state.hypocenterGuess.y, state.hypocenterGuess.z);
      }
    },
    dispose: () => {
      strataTex.dispose();
      rockBump.dispose();
      topTex.dispose();
    },
  };
}

/**
 * BAB 2: Bola Bumi Bertekstur Benua + Penampang PREM + Tabung Sinar IASPEI 3D + Mikroskop Partikel
 */
function buildChapter2Scene(): ChapterSceneHandle {
  const group = new THREE.Group();
  const R = 3.8;
  const earthSurfTex = makeEarthSurfaceTexture();
  const earthIntTex = makeEarthInteriorTexture();

  // Belahan Bumi belakang bertekstur samudra & benua
  const backGlobe = new THREE.Mesh(
    new THREE.SphereGeometry(R, 44, 32, Math.PI, Math.PI),
    new THREE.MeshStandardMaterial({ map: earthSurfTex, roughness: 0.65, metalness: 0.12, side: THREE.DoubleSide })
  );
  group.add(backGlobe);

  // Penampang interior Bumi (PREM) di bidang z = 0
  const crossDisc = new THREE.Mesh(
    new THREE.CircleGeometry(R - 0.01, 72),
    new THREE.MeshStandardMaterial({ map: earthIntTex, roughness: 0.55, metalness: 0.12 })
  );
  crossDisc.position.z = 0.0;
  group.add(crossDisc);

  // Rim kerak biru 3D berbingkai
  const crustRim = new THREE.Mesh(
    new THREE.TorusGeometry(R, 0.045, 10, 72),
    new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.4, metalness: 0.4 })
  );
  crustRim.position.z = 0.03;
  group.add(crustRim);

  const rOuter = R * 0.546;
  const rInner = R * 0.192;

  // Sumber gempa (kutub atas)
  const sourceMesh = new THREE.Mesh(
    new THREE.SphereGeometry(0.18, 16, 16),
    new THREE.MeshStandardMaterial({ color: 0xf43f5e, emissive: 0xf43f5e, emissiveIntensity: 1.0 })
  );
  sourceMesh.position.set(0, R + 0.02, 0.08);
  group.add(sourceMesh);

  const stationObj = buildCompositeStation(0x38bdf8, 0.54);
  group.add(stationObj);

  const rayGroup = new THREE.Group();
  group.add(rayGroup);

  const addTubeRay = (pts: THREE.Vector3[], colorHex: number, radius = 0.035) => {
    const curve = new THREE.CatmullRomCurve3(pts);
    const geo = new THREE.TubeGeometry(curve, 36, radius, 8, false);
    const mat = new THREE.MeshStandardMaterial({
      color: colorHex,
      emissive: colorHex,
      emissiveIntensity: 0.45,
      roughness: 0.25,
    });
    rayGroup.add(new THREE.Mesh(geo, mat));
  };

  const rebuildRays = (distDeg: number, showCore: boolean, showSurf: boolean) => {
    while (rayGroup.children.length > 0) {
      const m = rayGroup.children.pop() as THREE.Mesh;
      m.geometry.dispose();
    }
    const pStart = new THREE.Vector3(0, R, 0.1);
    const rad = distDeg * DEG_TO_RAD;
    const pEnd = new THREE.Vector3(Math.sin(rad) * R, Math.cos(rad) * R, 0.1);

    if (distDeg <= 103) {
      const midA = rad / 2;
      const sag = Math.max(rOuter + 0.18, R * (1 - (distDeg / 135) * 0.52));
      addTubeRay([pStart, new THREE.Vector3(Math.sin(midA) * sag, Math.cos(midA) * sag, 0.11), pEnd], 0x38bdf8, 0.036);
      addTubeRay([pStart, new THREE.Vector3(Math.sin(midA) * (sag + 0.18), Math.cos(midA) * (sag + 0.18), 0.12), pEnd], 0xf43f5e, 0.03);
    }

    if (distDeg >= 30) {
      const half = rad / 2;
      const pMid = new THREE.Vector3(Math.sin(half) * R, Math.cos(half) * R, 0.1);
      addTubeRay(
        [
          pStart,
          new THREE.Vector3(Math.sin(half * 0.5) * R * 0.72, Math.cos(half * 0.5) * R * 0.72, 0.1),
          pMid,
          new THREE.Vector3(Math.sin(half * 1.5) * R * 0.72, Math.cos(half * 1.5) * R * 0.72, 0.1),
          pEnd,
        ],
        0x0284c7,
        0.024
      );
    }

    if (showCore) {
      if (distDeg <= 95) {
        const midA = rad / 2;
        addTubeRay([pStart, new THREE.Vector3(Math.sin(midA) * rOuter, Math.cos(midA) * rOuter, 0.12), pEnd], 0xa78bfa, 0.026);
      }
      if (distDeg >= 110) {
        addTubeRay(
          [
            pStart,
            new THREE.Vector3(Math.sin(rad * 0.25) * rOuter, Math.cos(rad * 0.25) * rOuter, 0.12),
            new THREE.Vector3(Math.sin(rad * 0.5) * rInner * 0.25, Math.cos(rad * 0.5) * rInner * 0.25, 0.13),
            new THREE.Vector3(Math.sin(rad * 0.75) * rOuter, Math.cos(rad * 0.75) * rOuter, 0.12),
            pEnd,
          ],
          0xf59e0b,
          0.034
        );
      }
      if (distDeg >= 142) {
        addTubeRay(
          [
            pStart,
            new THREE.Vector3(Math.sin(rad * 0.28) * rOuter, Math.cos(rad * 0.28) * rOuter, 0.13),
            new THREE.Vector3(Math.sin(rad * 0.5) * rOuter * 0.58, Math.cos(rad * 0.5) * rOuter * 0.58, 0.13),
            new THREE.Vector3(Math.sin(rad * 0.72) * rOuter, Math.cos(rad * 0.72) * rOuter, 0.13),
            pEnd,
          ],
          0xfef08a,
          0.03
        );
      }
    }

    if (showSurf) {
      const arcPts: THREE.Vector3[] = [];
      for (let i = 0; i <= 28; i++) {
        const a = (i / 28) * rad;
        arcPts.push(new THREE.Vector3(Math.sin(a) * (R + 0.09), Math.cos(a) * (R + 0.09), 0.12));
      }
      addTubeRay(arcPts, 0x34d399, 0.028);
    }
  };

  // Mikroskop Getaran Partikel Batuan 6x6x6
  const insetGroup = new THREE.Group();
  insetGroup.position.set(5.9, -0.1, 0.5);
  insetGroup.add(
    new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.BoxGeometry(2.35, 2.15, 2.15)),
      new THREE.LineBasicMaterial({ color: 0x64748b })
    )
  );
  insetGroup.add(new THREE.ArrowHelper(new THREE.Vector3(1, 0, 0), new THREE.Vector3(-1.05, -1.25, 0), 2.1, 0xfbbf24, 0.26, 0.16));

  const count = 216;
  const pGeo = new THREE.SphereGeometry(0.072, 10, 10);
  const pMat = new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.28, metalness: 0.35 });
  const particles = new THREE.InstancedMesh(pGeo, pMat, count);
  particles.frustumCulled = false;
  insetGroup.add(particles);
  group.add(insetGroup);

  const dummy = new THREE.Object3D();
  const baseCoords: Array<[number, number, number]> = [];
  for (let ix = 0; ix < 6; ix++) {
    for (let iy = 0; iy < 6; iy++) {
      for (let iz = 0; iz < 6; iz++) {
        baseCoords.push([(ix - 2.5) * 0.34, (iy - 2.5) * 0.3, (iz - 2.5) * 0.3]);
      }
    }
  }

  let prevKey = '';
  const labels: SceneLabelAnchor[] = [
    { id: 'src', text: 'Sumber Gempa (0°)', position: new THREE.Vector3(0, R + 0.62, 0.12), color: '#f43f5e' },
    { id: 'sta', text: 'Stasiun Pengamat', position: new THREE.Vector3(3, 2, 0.12), color: '#38bdf8' },
    { id: 'mantel', text: 'Mantel Bumi (AK135)', position: new THREE.Vector3(-2.35, 1.5, 0.2), color: '#fb923c' },
    { id: 'oc', text: 'Inti Luar Cair (CMB)', position: new THREE.Vector3(-1.1, -0.5, 0.2), color: '#fbbf24' },
    { id: 'ic', text: 'Inti Dalam Padat', position: new THREE.Vector3(0, -1.25, 0.2), color: '#fef08a' },
    { id: 'micro', text: 'Mikroskop Partikel 6×6×6', position: new THREE.Vector3(5.9, 1.5, 0.5), color: '#38bdf8' },
  ];

  return {
    group,
    labels,
    clickTargets: [],
    update: (state, _simT, wallT) => {
      const rad = state.stationDistanceDeg * DEG_TO_RAD;
      stationObj.position.set(Math.sin(rad) * R, Math.cos(rad) * R, 0.08);
      stationObj.rotation.z = -rad;
      labels[1].position.set(Math.sin(rad) * (R + 0.72), Math.cos(rad) * (R + 0.72), 0.12);
      labels[1].subtext = `Jarak Δ = ${state.stationDistanceDeg}°`;

      const key = `${state.stationDistanceDeg}|${state.showCorePhases}|${state.showSurfaceWaves}`;
      if (key !== prevKey) {
        prevKey = key;
        rebuildRays(state.stationDistanceDeg, state.showCorePhases, state.showSurfaceWaves);
      }

      const modeColor =
        state.particleMode === 'P' ? 0x38bdf8 : state.particleMode === 'S' ? 0xf43f5e : state.particleMode === 'Rayleigh' ? 0x10b981 : 0xf59e0b;
      pMat.color.setHex(modeColor);
      labels[5].subtext = `Mode: Gelombang ${state.particleMode}`;

      const omega = wallT * 3.8;
      for (let i = 0; i < count; i++) {
        const [bx, by, bz] = baseCoords[i];
        const phase = omega - bx * 2.8;
        let dx = 0;
        let dy = 0;
        let dz = 0;
        if (state.particleMode === 'P') dx = 0.14 * Math.sin(phase);
        else if (state.particleMode === 'S') dy = 0.16 * Math.sin(phase);
        else if (state.particleMode === 'Rayleigh') {
          const dec = Math.exp(-(0.75 - by) * 0.85);
          dx = -0.13 * dec * Math.sin(phase);
          dy = 0.16 * dec * Math.cos(phase);
        } else {
          const dec = Math.exp(-(0.75 - by) * 0.75);
          dz = 0.18 * dec * Math.sin(phase);
        }
        dummy.position.set(bx + dx, by + dy, bz + dz);
        dummy.updateMatrix();
        particles.setMatrixAt(i, dummy.matrix);
      }
      particles.instanceMatrix.needsUpdate = true;
    },
    dispose: () => {
      earthSurfTex.dispose();
      earthIntTex.dispose();
      pGeo.dispose();
    },
  };
}

/**
 * BAB 3: Derau Seismik & Lokasi Stasiun (Laut + Kota + Bunker Vault Beton + Borehole Dalam)
 */
function buildChapter3Scene(): ChapterSceneHandle {
  const group = new THREE.Group();
  const oceanTex = makeOceanRippleTexture();
  const rockBump = makeRockBumpTexture(23, 2, 2);

  // Laut berombak di sisi kiri
  const ocean = new THREE.Mesh(
    new THREE.BoxGeometry(3.9, 0.55, 7.2),
    new THREE.MeshStandardMaterial({ map: oceanTex, color: 0x38bdf8, roughness: 0.2, metalness: 0.35 })
  );
  ocean.position.set(-4.65, -0.28, 0);
  group.add(ocean);

  // Daratan sedimen kota (tengah)
  const cityGround = new THREE.Mesh(
    new THREE.BoxGeometry(4.6, 2.3, 7.2),
    new THREE.MeshStandardMaterial({ color: 0x4b5563, bumpMap: rockBump, bumpScale: 0.04, roughness: 0.9 })
  );
  cityGround.position.set(-0.4, -1.15, 0);
  group.add(cityGround);

  // Gedung kota mini (sumber derau budaya)
  const cityMat = new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.6, metalness: 0.25 });
  [
    [-1.8, 0.55, -1.7, 0.7, 1.1, 0.7],
    [-0.95, 0.4, -2.0, 0.6, 0.8, 0.6],
    [0.65, 0.75, -1.85, 0.65, 1.5, 0.65],
  ].forEach(([x, y, z, w, h, d]) => {
    const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), cityMat);
    b.position.set(x, y, z);
    group.add(b);
  });

  // Jalan raya + 2 kendaraan bergerak
  const road = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.06, 1.25), new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.95 }));
  road.position.set(-0.4, 0.02, 1.65);
  group.add(road);

  const car1 = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.26, 0.34), new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.35, metalness: 0.4 }));
  const car2 = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.28, 0.32), new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.35, metalness: 0.4 }));
  car1.position.set(-1.5, 0.18, 1.38);
  car2.position.set(1.2, 0.19, 1.92);
  group.add(car1, car2);

  // Stasiun Permukaan (Bising)
  const surfaceStation = buildCompositeStation(0xf43f5e, 0.82);
  surfaceStation.position.set(-0.2, 0.0, 0.05);
  group.add(surfaceStation);

  // Bukit batuan dasar granit & potongan vault beton bawah tanah
  const hill = new THREE.Mesh(
    new THREE.BoxGeometry(4.5, 3.8, 7.2),
    new THREE.MeshStandardMaterial({ color: 0x3f4752, bumpMap: rockBump, bumpScale: 0.07, roughness: 0.92 })
  );
  hill.position.set(4.15, -0.45, 0);
  group.add(hill);

  // Potongan ruang seismic vault beton + isolasi termal kuning + pier beton
  const vaultRoom = new THREE.Mesh(
    new THREE.BoxGeometry(1.45, 0.95, 1.35),
    new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.85 })
  );
  vaultRoom.position.set(3.55, 0.55, 2.98);
  group.add(vaultRoom);

  const insulation = new THREE.Mesh(
    new THREE.BoxGeometry(1.28, 0.8, 0.08),
    new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.95 })
  );
  insulation.position.set(3.55, 0.55, 3.63);
  group.add(insulation);

  const pier = new THREE.Mesh(
    new THREE.CylinderGeometry(0.28, 0.32, 0.38, 16),
    new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.85 })
  );
  pier.position.set(3.55, 0.28, 3.15);
  group.add(pier);

  const vaultStation = buildCompositeStation(0x38bdf8, 0.85);
  vaultStation.position.set(4.1, 1.45, -0.4);
  group.add(vaultStation);

  // Pohon-pohon terisolasi di atas bukit granit
  group.add(buildMiniTrees(18, [2.2, 6.0], [-3.2, 2.6], 1.45, 14));

  // Casing lubang bor (borehole) di sisi depan bukit
  const boreholeTube = new THREE.Mesh(
    new THREE.CylinderGeometry(0.16, 0.16, 2.5, 16),
    new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.78, roughness: 0.28, transparent: true, opacity: 0.55 })
  );
  boreholeTube.position.set(4.95, 0.25, 3.15);
  group.add(boreholeTube);

  const sensorCapsule = new THREE.Mesh(
    new THREE.CylinderGeometry(0.22, 0.22, 0.46, 18),
    new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 0.65, metalness: 0.72, roughness: 0.2 })
  );
  sensorCapsule.position.set(4.95, 0.5, 3.15);
  group.add(sensorCapsule);

  const waveRings = [0, 1, 2].map(() => {
    const ring = makeCircleRing(1.15, 0.03, 0xf43f5e, 0.04);
    ring.position.set(-4.65, 0.04, 0);
    group.add(ring);
    return ring;
  });

  const labels: SceneLabelAnchor[] = [
    { id: 'sea', text: 'Gelombang Laut', subtext: 'Mikroseismik 0,05–0,3 Hz', position: new THREE.Vector3(-4.65, 0.95, 0), color: '#38bdf8' },
    { id: 'road', text: 'Lalu Lintas & Kota', subtext: 'Derau Budaya > 2 Hz', position: new THREE.Vector3(-0.4, 1.15, 2.1), color: '#f59e0b' },
    { id: 's1', text: 'Stasiun Permukaan', position: new THREE.Vector3(-0.2, 1.25, 0.05), color: '#f43f5e' },
    { id: 's2', text: 'Vault / Lubang Bor', subtext: 'Batuan Dasar Terisolasi', position: new THREE.Vector3(4.1, 2.8, -0.4), color: '#38bdf8' },
  ];

  return {
    group,
    labels,
    clickTargets: [],
    update: (state, _simT, wallT) => {
      oceanTex.offset.x = (wallT * 0.16) % 1;
      car1.position.x = -2.4 + ((wallT * 1.45) % 4.1);
      car2.position.x = 1.7 - ((wallT * 1.15) % 4.1);
      for (let i = 0; i < waveRings.length; i++) {
        const s = 0.5 + ((wallT * 0.65 + i * 0.68) % 2.1);
        waveRings[i].scale.set(s, 1, s);
        (waveRings[i].material as THREE.MeshStandardMaterial).opacity = Math.max(0, 0.9 - s / 2.5);
      }
      const drop = (state.vaultDepthM / 120) * 1.85;
      sensorCapsule.position.y = 1.18 - drop;
      const bedColor = state.bedrockType === 'granit' ? 0x3f4752 : state.bedrockType === 'sedimen' ? 0x6b5b43 : 0x826846;
      (hill.material as THREE.MeshStandardMaterial).color.setHex(bedColor);
      labels[3].subtext = `${state.bedrockType.toUpperCase()} · Kedalaman -${state.vaultDepthM} m`;
    },
    dispose: () => {
      oceanTex.dispose();
      rockBump.dispose();
    },
  };
}

/**
 * BAB 4: Seismometer Broadband Potongan Observatorium (Baut Flensa, Kaki Perata, Massa Kuningan, Kumparan Tembaga & Kubah Kaca)
 */
function buildChapter4Scene(): ChapterSceneHandle {
  const group = new THREE.Group();
  const metalBump = makeBrushedMetalBump();

  const frameGroup = new THREE.Group();
  group.add(frameGroup);

  const groundSlab = new THREE.Mesh(
    new THREE.BoxGeometry(7.0, 0.5, 4.8),
    new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.9 })
  );
  groundSlab.position.y = -0.25;
  frameGroup.add(groundSlab);

  const aluMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, bumpMap: metalBump, bumpScale: 0.015, metalness: 0.86, roughness: 0.24 });
  const darkMetal = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.72, roughness: 0.34 });
  const brassMat = new THREE.MeshStandardMaterial({ color: 0xd97706, bumpMap: metalBump, bumpScale: 0.012, metalness: 0.9, roughness: 0.2 });
  const copperMat = new THREE.MeshStandardMaterial({ color: 0xb45309, metalness: 0.85, roughness: 0.28 });

  // Pelat dasar + 3 kaki perata kuningan
  const basePlate = new THREE.Mesh(new THREE.CylinderGeometry(2.15, 2.28, 0.22, 40), aluMat);
  basePlate.position.y = 0.24;
  frameGroup.add(basePlate);

  [0, (Math.PI * 2) / 3, (Math.PI * 4) / 3].forEach((a) => {
    const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.24, 0.18, 16), brassMat);
    foot.position.set(Math.cos(a) * 1.95, 0.08, Math.sin(a) * 1.95);
    frameGroup.add(foot);
  });

  // 12 baut flensa sekeliling kubah (InstancedMesh)
  const boltGeo = new THREE.CylinderGeometry(0.06, 0.06, 0.08, 6);
  const bolts = new THREE.InstancedMesh(boltGeo, darkMetal, 12);
  const bd = new THREE.Object3D();
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    bd.position.set(Math.cos(a) * 2.02, 0.37, Math.sin(a) * 2.02);
    bd.updateMatrix();
    bolts.setMatrixAt(i, bd.matrix);
  }
  bolts.instanceMatrix.needsUpdate = true;
  bolts.computeBoundingSphere();
  frameGroup.add(bolts);

  // Tiang vertikal + lengan penopang pegas
  const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.46, 2.9, 0.46), aluMat);
  pillar.position.set(-1.35, 1.72, 0);
  frameGroup.add(pillar);

  const topArm = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.2, 0.38), aluMat);
  topArm.position.set(-0.55, 3.05, 0);
  frameGroup.add(topArm);

  // Yoke magnet peredam + kumparan tembaga & indikator umpan balik cyan
  const magnetYoke = new THREE.Mesh(new THREE.BoxGeometry(0.75, 1.5, 0.95), darkMetal);
  magnetYoke.position.set(1.25, 1.08, 0);
  frameGroup.add(magnetYoke);

  const coil = new THREE.Mesh(
    new THREE.TorusGeometry(0.35, 0.09, 14, 28),
    new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 0.45, metalness: 0.72, roughness: 0.2 })
  );
  coil.position.set(0.82, 1.2, 0);
  coil.rotation.y = Math.PI / 2;
  frameGroup.add(coil);

  // Waterpass (spirit level) kecil di atas pelat dasar
  const level = new THREE.Mesh(
    new THREE.CylinderGeometry(0.14, 0.14, 0.05, 16),
    new THREE.MeshStandardMaterial({ color: 0x34d399, emissive: 0x059669, emissiveIntensity: 0.35, roughness: 0.15 })
  );
  level.position.set(-0.3, 0.37, 1.25);
  frameGroup.add(level);

  // Massa Inersia (Proof Mass) di dalam bingkai
  const massGroup = new THREE.Group();
  const arm = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.15, 0.2), brassMat);
  arm.position.set(1.05, 0, 0);
  massGroup.add(arm);

  const proofMass = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.6, 0.76, 32), brassMat);
  proofMass.position.set(1.85, 0, 0);
  proofMass.rotation.z = Math.PI / 2;
  massGroup.add(proofMass);

  const damperRod = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.65, 12), copperMat);
  damperRod.position.set(2.28, 0, 0);
  damperRod.rotation.z = Math.PI / 2;
  massGroup.add(damperRod);

  massGroup.position.set(-1.35, 1.4, 0);
  group.add(massGroup);

  // Pegas heliks presisi
  const springPts: THREE.Vector3[] = [];
  for (let i = 0; i <= 54; i++) {
    const t = i / 54;
    const angle = t * Math.PI * 10;
    springPts.push(new THREE.Vector3(Math.cos(angle) * 0.2, -t * 1.55, Math.sin(angle) * 0.2));
  }
  const spring = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(springPts), 64, 0.035, 8, false), copperMat);
  spring.position.set(0.32, 2.95, 0);
  group.add(spring);

  // Kubah pelindung kaca transparan ber-clearcoat
  const domeGlass = new THREE.Mesh(
    new THREE.CylinderGeometry(2.12, 2.12, 3.45, 36, 1, false),
    new THREE.MeshPhysicalMaterial({
      color: 0xbae6fd,
      transparent: true,
      opacity: 0.14,
      roughness: 0.08,
      clearcoat: 1.0,
      metalness: 0.08,
      depthWrite: false,
    })
  );
  domeGlass.position.y = 2.08;
  domeGlass.renderOrder = 5;
  frameGroup.add(domeGlass);

  const labels: SceneLabelAnchor[] = [
    { id: 'mass', text: 'Massa Inersia (Proof Mass)', position: new THREE.Vector3(0.6, 2.08, 0.5), color: '#fbbf24' },
    { id: 'spring', text: 'Pegas Suspensi', position: new THREE.Vector3(0.35, 2.65, -0.5), color: '#fb923c' },
    { id: 'coil', text: 'Kumparan Force-Balance', position: new THREE.Vector3(1.25, 0.9, 0.85), color: '#38bdf8' },
    { id: 'base', text: 'Rangka & Tanah Bergerak', position: new THREE.Vector3(-2.35, 0.18, 1.4), color: '#cbd5e1' },
  ];

  return {
    group,
    labels,
    clickTargets: [],
    update: (state, _simT, wallT) => {
      const freq = state.calibrationPulseActive ? 1.2 : 1.9;
      const gY = Math.sin(wallT * freq * 2.2) * 0.28;
      frameGroup.position.y = gY;

      const lagPhase = Math.max(0.15, 1.3 - state.dampingRatio * 0.5);
      const overshoot = state.dampingRatio < 0.5 ? 1.35 + (0.5 - state.dampingRatio) * 1.4 : 1 / (0.75 + state.dampingRatio * 0.35);
      const mY = Math.sin(wallT * freq * 2.2 - lagPhase) * 0.14 * overshoot;
      massGroup.position.y = 1.4 + mY;
      massGroup.rotation.z = (mY - gY * 0.35) * 0.18;

      const sScale = Math.max(0.55, (2.95 + gY - massGroup.position.y) / 1.55);
      spring.position.y = 2.95 + gY;
      spring.scale.y = sScale;

      labels[0].subtext = `Redaman ζ = ${state.dampingRatio.toFixed(2)}`;
      labels[2].subtext = `Sampling ${state.samplingRateHz} Hz (fN=${(state.samplingRateHz / 2).toFixed(1)} Hz)`;
    },
    dispose: () => {
      metalBump.dispose();
    },
  };
}

/**
 * BAB 5: Peta Disk 3D Array Seismik 9 Sensor, Tautan Telemetri Tube & Tirai Muka Gelombang
 */
function buildChapter5Scene(): ChapterSceneHandle {
  const group = new THREE.Group();
  const topTex = makeTerrainTopTexture();
  const rockBump = makeRockBumpTexture(31, 3, 3);

  const ground = new THREE.Mesh(
    new THREE.CylinderGeometry(5.6, 5.8, 0.42, 48),
    new THREE.MeshStandardMaterial({ map: topTex, bumpMap: rockBump, bumpScale: 0.04, roughness: 0.85 })
  );
  ground.position.y = -0.21;
  group.add(ground);

  group.add(makeCircleRing(1.9, 0.025, 0x38bdf8, 0.025));
  group.add(makeCircleRing(4.0, 0.025, 0x0284c7, 0.025));
  group.add(buildMiniTrees(28, [-4.5, 4.5], [-4.5, 4.5], 0, 19));

  const beacons: THREE.Mesh[] = [];
  const hubPos = new THREE.Vector3(0, 0.52, 0);

  for (const s of ARRAY_SENSORS_KM) {
    const px = s.x * 1.9;
    const pz = -s.y * 1.9;
    const st = buildCompositeStation(s.id === 'A0' ? 0xf59e0b : 0x38bdf8, 0.68);
    st.position.set(px, 0, pz);
    group.add(st);

    const ring = makeCircleRing(0.58, 0.032, 0xfbbf24, 0.06);
    ring.position.set(px, 0.06, pz);
    ring.visible = false;
    group.add(ring);
    beacons.push(ring);

    if (s.id !== 'A0') {
      const curve = new THREE.QuadraticBezierCurve3(
        new THREE.Vector3(px, 0.65, pz),
        new THREE.Vector3(px * 0.5, 1.95, pz * 0.5),
        hubPos
      );
      group.add(
        new THREE.Mesh(
          new THREE.TubeGeometry(curve, 20, 0.02, 6, false),
          new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.5 })
        )
      );
    }
  }

  // Tirai muka gelombang bidang transparan bercahaya
  const waveCurtain = new THREE.Mesh(
    new THREE.BoxGeometry(10.6, 0.85, 0.12),
    new THREE.MeshStandardMaterial({ color: 0xf59e0b, emissive: 0xf59e0b, emissiveIntensity: 0.75, transparent: true, opacity: 0.48, depthWrite: false })
  );
  waveCurtain.position.y = 0.42;
  group.add(waveCurtain);

  const steerArrow = new THREE.ArrowHelper(new THREE.Vector3(0, 0, -1), new THREE.Vector3(0, 0.95, 0), 3.3, 0x34d399, 0.58, 0.36);
  group.add(steerArrow);

  const labels: SceneLabelAnchor[] = [
    { id: 'a0', text: 'Hub A0 (Pusat Array)', subtext: 'Telemetri SeedLink / MiniSEED', position: new THREE.Vector3(0, 1.35, 0), color: '#f59e0b' },
    { id: 'wf', text: 'Muka Gelombang Datang', position: new THREE.Vector3(0, 1.05, -3.6), color: '#fbbf24' },
    { id: 'steer', text: 'Arah Kemudi Beam', position: new THREE.Vector3(1.5, 1.45, -1.5), color: '#34d399' },
  ];

  return {
    group,
    labels,
    clickTargets: [],
    update: (state, _simT, wallT) => {
      const azRad = state.arrayBackAzimuthDeg * DEG_TO_RAD;
      const dirX = Math.sin(azRad);
      const dirZ = -Math.cos(azRad);
      const sweep = ((wallT * 2.1) % 10.6) - 5.3;
      waveCurtain.position.set(dirX * (-sweep), 0.42, dirZ * (-sweep));
      waveCurtain.rotation.y = -azRad;
      labels[1].position.set(dirX * (-sweep), 1.15, dirZ * (-sweep));

      ARRAY_SENSORS_KM.forEach((s, idx) => {
        const px = s.x * 1.9;
        const pz = -s.y * 1.9;
        beacons[idx].visible = Math.abs(px * dirX + pz * dirZ - (-sweep)) < 0.75;
      });

      const steerRad = state.beamAzimuthDeg * DEG_TO_RAD;
      steerArrow.setDirection(new THREE.Vector3(Math.sin(steerRad), 0, -Math.cos(steerRad)).normalize());
      labels[2].position.set(Math.sin(steerRad) * 2.7, 1.35, -Math.cos(steerRad) * 2.7);
    },
    dispose: () => {
      topTex.dispose();
      rockBump.dispose();
    },
  };
}

/**
 * BAB 6: Peta Bathimetri & Topografi Regional Sumatra Utara + Pegunungan Bukit Barisan + Triangulasi Cincin 3D
 */
function buildChapter6Scene(): ChapterSceneHandle {
  const group = new THREE.Group();
  const scale = 0.025;
  const bathyTex = makeSumatraBathymetryTexture();
  const rockBump = makeRockBumpTexture(41, 2, 2);

  const oceanBase = new THREE.Mesh(
    new THREE.BoxGeometry(11.6, 0.32, 11.6),
    new THREE.MeshStandardMaterial({ map: bathyTex, roughness: 0.32, metalness: 0.25 })
  );
  oceanBase.position.y = -0.16;
  group.add(oceanBase);

  const sumatraShape = new THREE.Shape();
  sumatraShape.moveTo(-3.2, 4.8);
  sumatraShape.lineTo(1.2, 4.2);
  sumatraShape.lineTo(4.2, -0.5);
  sumatraShape.lineTo(4.6, -4.6);
  sumatraShape.lineTo(1.8, -4.6);
  sumatraShape.lineTo(-1.8, 0.8);
  sumatraShape.closePath();

  const islandGeo = new THREE.ExtrudeGeometry(sumatraShape, {
    depth: 0.3,
    bevelEnabled: true,
    bevelThickness: 0.09,
    bevelSize: 0.09,
    bevelSegments: 2,
  });
  islandGeo.rotateX(-Math.PI / 2);
  const island = new THREE.Mesh(
    islandGeo,
    new THREE.MeshStandardMaterial({ color: 0x2d5a43, bumpMap: rockBump, bumpScale: 0.06, roughness: 0.88 })
  );
  island.position.y = 0.02;
  group.add(island);

  // Pegunungan Bukit Barisan di sepanjang punggung Sumatra
  const peakMat = new THREE.MeshStandardMaterial({ color: 0x3b4d3f, bumpMap: rockBump, bumpScale: 0.06, roughness: 0.92 });
  [
    [-1.4, -3.2, 0.65],
    [-0.5, -1.8, 0.8],
    [0.5, -0.2, 0.9],
    [1.6, 1.5, 0.72],
    [2.5, 3.0, 0.65],
  ].forEach(([px, pz, h]) => {
    const pk = new THREE.Mesh(new THREE.ConeGeometry(0.65, h, 8), peakMat);
    pk.position.set(px, 0.35 + h / 2, pz);
    group.add(pk);
  });

  // Garis Palung Sunda (TubeGeometry)
  const trenchCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-4.2, 0.06, -4.2),
    new THREE.Vector3(-3.3, 0.06, -1.2),
    new THREE.Vector3(-2.1, 0.06, 1.8),
    new THREE.Vector3(-0.6, 0.06, 4.6),
  ]);
  group.add(
    new THREE.Mesh(
      new THREE.TubeGeometry(trenchCurve, 32, 0.045, 8, false),
      new THREE.MeshStandardMaterial({ color: 0xf43f5e, emissive: 0xe11d48, emissiveIntensity: 0.55 })
    )
  );

  const circleGroup = new THREE.Group();
  group.add(circleGroup);
  const labels: SceneLabelAnchor[] = [];

  for (const st of SUMATRA_STATIONS) {
    const px = st.xKm * scale;
    const pz = -st.yKm * scale;
    const mesh = buildCompositeStation(0x38bdf8, 0.62);
    mesh.position.set(px, 0.38, pz);
    group.add(mesh);
    labels.push({
      id: st.id,
      text: st.id,
      subtext: st.region,
      position: new THREE.Vector3(px, 1.35, pz),
      color: '#38bdf8',
    });
  }

  // Beacon episenter sebenarnya
  const epiBeacon = new THREE.Group();
  const epiCore = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.32),
    new THREE.MeshStandardMaterial({ color: 0xf59e0b, emissive: 0xf59e0b, emissiveIntensity: 0.95 })
  );
  const epiCol = new THREE.Mesh(
    new THREE.CylinderGeometry(0.06, 0.22, 1.4, 12),
    new THREE.MeshBasicMaterial({ color: 0xfbbf24, transparent: true, opacity: 0.4 })
  );
  epiCol.position.y = 0.7;
  epiBeacon.add(epiCore, epiCol);
  epiBeacon.position.set(SUMATRA_TRUE_EVENT.xKm * scale, 0.32, -SUMATRA_TRUE_EVENT.yKm * scale);
  group.add(epiBeacon);
  labels.push({
    id: 'true_epi',
    text: 'Episenter Terlokasi',
    subtext: `Mw ${SUMATRA_TRUE_EVENT.trueMw}`,
    position: new THREE.Vector3(SUMATRA_TRUE_EVENT.xKm * scale, 1.35, -SUMATRA_TRUE_EVENT.yKm * scale),
    color: '#fbbf24',
  });

  let prevPickKey = '';
  return {
    group,
    labels,
    clickTargets: [],
    update: (state, _simT, wallT) => {
      const pickKey = JSON.stringify(state.picks) + '|' + state.showTriangulationHint;
      if (pickKey !== prevPickKey) {
        prevPickKey = pickKey;
        while (circleGroup.children.length > 0) {
          const child = circleGroup.children.pop() as THREE.Mesh;
          child.geometry.dispose();
        }
        SUMATRA_STATIONS.forEach((st) => {
          const p = state.picks[st.id];
          const px = st.xKm * scale;
          const pz = -st.yKm * scale;
          if (p?.pTime != null && p?.sTime != null && p.sTime > p.pTime) {
            const distKm = estimateDistanceKmFromTsTp(p.sTime - p.pTime);
            const ring = makeCircleRing(distKm * scale, 0.036, 0xf59e0b, 0.44);
            ring.position.set(px, 0.44, pz);
            circleGroup.add(ring);
          } else if (state.showTriangulationHint) {
            const ring = makeCircleRing(st.trueDistKm * scale, 0.026, 0x38bdf8, 0.42);
            ring.position.set(px, 0.42, pz);
            circleGroup.add(ring);
          }
        });
      }

      const completed = SUMATRA_STATIONS.filter((st) => {
        const p = state.picks[st.id];
        return p?.pTime != null && p?.sTime != null && p.sTime > p.pTime;
      }).length;
      epiBeacon.visible = state.showTriangulationHint || completed >= 3;
      epiCore.rotation.y = wallT * 1.6;
      labels[4].text = epiBeacon.visible ? 'Episenter Terlokasi' : '';
    },
    dispose: () => {
      bathyTex.dispose();
      rockBump.dispose();
    },
  };
}

/**
 * BAB 7: Bola Fokus 3D Resolusi Tinggi + Tomografi Zona Subduksi Ber-Benioff Foci & Sinar Tube 3D
 */
function buildChapter7Scene(): ChapterSceneHandle {
  const group = new THREE.Group();
  const rockBump = makeRockBumpTexture(53, 2, 2);

  // Sisi Kiri: Bola Fokus 3D (512x256) + cincin ekuator
  const sphereGroup = new THREE.Group();
  sphereGroup.position.set(-2.95, 0.55, 0);
  group.add(sphereGroup);

  const focalTex = new THREE.CanvasTexture(makeFocalSphereTexture(0, 90, 0));
  focalTex.colorSpace = THREE.SRGBColorSpace;
  const focalSphere = new THREE.Mesh(
    new THREE.SphereGeometry(2.05, 48, 36),
    new THREE.MeshStandardMaterial({ map: focalTex, roughness: 0.28, metalness: 0.12 })
  );
  sphereGroup.add(focalSphere);

  const eqRing = new THREE.Mesh(
    new THREE.TorusGeometry(2.07, 0.022, 8, 64),
    new THREE.MeshStandardMaterial({ color: 0xfbbf24, roughness: 0.35 })
  );
  eqRing.rotation.x = Math.PI / 2;
  sphereGroup.add(eqRing);

  const stAngles = [
    { az: 20, ih: 62 },
    { az: 75, ih: 55 },
    { az: 140, ih: 65 },
    { az: 210, ih: 58 },
    { az: 265, ih: 60 },
    { az: 325, ih: 52 },
  ];
  const pinMeshes = stAngles.map(({ az, ih }) => {
    const m = new THREE.Mesh(
      new THREE.SphereGeometry(0.145, 14, 14),
      new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.2, metalness: 0.25 })
    );
    const r = 2.28;
    const ar = az * DEG_TO_RAD;
    const ir = ih * DEG_TO_RAD;
    m.position.set(r * Math.sin(ir) * Math.sin(ar), -r * Math.cos(ir), -r * Math.sin(ir) * Math.cos(ar));
    sphereGroup.add(m);
    return { m, az, ih };
  });

  // Sisi Kanan: Penampang Tomografi 3D Subduksi + Benioff Foci + Magma Diapir
  const tomoGroup = new THREE.Group();
  tomoGroup.position.set(2.95, -0.35, 0);
  group.add(tomoGroup);

  const mantleBox = new THREE.Mesh(
    new THREE.BoxGeometry(5.3, 3.6, 3.8),
    new THREE.MeshStandardMaterial({ color: 0x1e293b, transparent: true, opacity: 0.52, roughness: 0.72 })
  );
  tomoGroup.add(mantleBox);
  tomoGroup.add(
    new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.BoxGeometry(5.32, 3.62, 3.82)),
      new THREE.LineBasicMaterial({ color: 0x475569 })
    )
  );

  // Lempeng samudra subduksi dingin melengkung (biru cepat)
  const slabPts = [
    new THREE.Vector3(-2.4, 1.35, 0),
    new THREE.Vector3(-1.3, 0.7, 0),
    new THREE.Vector3(-0.2, -0.35, 0),
    new THREE.Vector3(1.15, -1.5, 0),
  ];
  const slab = new THREE.Mesh(
    new THREE.BoxGeometry(4.6, 0.56, 2.8),
    new THREE.MeshStandardMaterial({ color: 0x0284c7, emissive: 0x0369a1, emissiveIntensity: 0.45, bumpMap: rockBump, bumpScale: 0.04, roughness: 0.48 })
  );
  slab.position.set(-0.35, -0.18, 0);
  slab.rotation.z = -0.58;
  tomoGroup.add(slab);

  // Titik gempa zona Wadati-Benioff sepanjang lempeng
  const benioffMat = new THREE.MeshBasicMaterial({ color: 0xfef08a });
  slabPts.forEach((pt, idx) => {
    const f = new THREE.Mesh(new THREE.SphereGeometry(0.08 + (idx % 2) * 0.02, 10, 10), benioffMat);
    f.position.copy(pt).add(new THREE.Vector3(0.08, 0.12, (idx - 1.5) * 0.55));
    tomoGroup.add(f);
  });

  // Kantong magma panas diapir (merah lambat) + kerucut vulkanik atas
  const magmaBlob = new THREE.Mesh(
    new THREE.SphereGeometry(0.75, 24, 18),
    new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0xdc2626, emissiveIntensity: 0.8, roughness: 0.35 })
  );
  magmaBlob.position.set(1.15, 0.72, 0);
  tomoGroup.add(magmaBlob);

  const arcPeak = new THREE.Mesh(
    new THREE.ConeGeometry(0.82, 0.95, 20),
    new THREE.MeshStandardMaterial({ color: 0x4b5563, bumpMap: rockBump, bumpScale: 0.05, roughness: 0.9 })
  );
  arcPeak.position.set(1.15, 2.25, 0);
  tomoGroup.add(arcPeak);

  // Sinar Tomografi 3D TubeGeometry
  const raysGroup = new THREE.Group();
  tomoGroup.add(raysGroup);
  const rayColors = [0x38bdf8, 0xf59e0b, 0xf43f5e];
  [-0.85, 0, 0.85].forEach((oz, i) => {
    const curve = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(-2.3, -1.2, oz),
      new THREE.Vector3(0.25, -0.15 + i * 0.45, oz * 0.45),
      new THREE.Vector3(2.15, 1.85, oz * 0.2)
    );
    raysGroup.add(
      new THREE.Mesh(
        new THREE.TubeGeometry(curve, 24, 0.032, 8, false),
        new THREE.MeshStandardMaterial({ color: rayColors[i], emissive: rayColors[i], emissiveIntensity: 0.45 })
      )
    );
  });

  const labels: SceneLabelAnchor[] = [
    { id: 'focal', text: 'Bola Fokus 3D (Beachball)', subtext: 'Merah = Kompresi (+)', position: new THREE.Vector3(-2.95, 3.0, 0), color: '#f43f5e' },
    { id: 'slab', text: 'Lempeng Subduksi Dingin', subtext: 'Anomali Vp Cepat (+)', position: new THREE.Vector3(1.65, -1.1, 1.6), color: '#38bdf8' },
    { id: 'magma', text: 'Kantong Magma Panas', subtext: 'Anomali Vp Lambat (−)', position: new THREE.Vector3(4.1, 1.75, 1.2), color: '#ef4444' },
  ];

  let lastSdr = '';
  return {
    group,
    labels,
    clickTargets: [],
    update: (state, _simT, wallT) => {
      const sdr = `${state.strikeDeg}|${state.dipDeg}|${state.rakeDeg}`;
      if (sdr !== lastSdr) {
        lastSdr = sdr;
        focalTex.image = makeFocalSphereTexture(state.strikeDeg, state.dipDeg, state.rakeDeg);
        focalTex.needsUpdate = true;
        pinMeshes.forEach(({ m, az, ih }) => {
          const pol = computeFocalPolarity(state.strikeDeg, state.dipDeg, state.rakeDeg, az, ih);
          (m.material as THREE.MeshStandardMaterial).color.setHex(pol >= 0 ? 0xf43f5e : 0xf8fafc);
        });
      }

      sphereGroup.rotation.y = Math.sin(wallT * 0.25) * 0.25;
      raysGroup.visible = state.showTomographyRays;
      const mScale = 0.45 + (state.magmaAnomalyStrength / 100) * 0.78;
      magmaBlob.scale.set(mScale * 1.1, mScale * 0.85, mScale);
    },
    dispose: () => {
      focalTex.dispose();
      rockBump.dispose();
    },
  };
}

/**
 * BAB 8: Stratovolcano Potongan Museum (LatheGeometry solid + penampang magma berlapis), Pantai & Kota ShakeMap MMI, Tsunami Realistis
 */
function buildChapter8Scene(): ChapterSceneHandle {
  const group = new THREE.Group();
  const oceanTex = makeOceanRippleTexture();
  const rockBump = makeRockBumpTexture(67, 2, 2);
  const topTex = makeTerrainTopTexture();

  // Samudra lepas pantai bertekstur ombak (kiri, x: -6.2 .. -0.6)
  const sea = new THREE.Mesh(
    new THREE.BoxGeometry(5.6, 0.72, 7.4),
    new THREE.MeshStandardMaterial({
      map: oceanTex,
      color: 0x0ea5e9,
      transparent: true,
      opacity: 0.88,
      roughness: 0.18,
      metalness: 0.35,
    })
  );
  sea.position.set(-3.4, -0.36, 0);
  group.add(sea);

  // Dasar laut gelap di bawah air agar potongan tampak solid
  const seabed = new THREE.Mesh(
    new THREE.BoxGeometry(5.6, 0.65, 7.4),
    new THREE.MeshStandardMaterial({ color: 0x1e293b, bumpMap: rockBump, bumpScale: 0.05, roughness: 0.95 })
  );
  seabed.position.set(-3.4, -1.04, 0);
  group.add(seabed);

  // Profil gelombang tsunami melengkung (ExtrudeGeometry)
  const waveShape = new THREE.Shape();
  waveShape.moveTo(-0.85, 0);
  waveShape.quadraticCurveTo(-0.35, 0.2, 0.0, 0.75);
  waveShape.quadraticCurveTo(0.25, 0.92, 0.36, 0.55);
  waveShape.quadraticCurveTo(0.45, 0.2, 0.55, 0);
  waveShape.closePath();
  const waveGeo = new THREE.ExtrudeGeometry(waveShape, { depth: 7.2, bevelEnabled: false });
  waveGeo.translate(0, 0, -3.6);
  const tsunamiWave = new THREE.Mesh(
    waveGeo,
    new THREE.MeshStandardMaterial({ color: 0x7dd3fc, emissive: 0x0284c7, emissiveIntensity: 0.5, roughness: 0.18 })
  );
  tsunamiWave.position.set(-5.0, -0.02, 0);
  tsunamiWave.visible = false;
  group.add(tsunamiWave);

  // Garis pantai berpasir pemisah laut & kota
  const beachStrip = new THREE.Mesh(
    new THREE.BoxGeometry(0.48, 0.12, 7.4),
    new THREE.MeshStandardMaterial({ color: 0xc2b280, bumpMap: rockBump, bumpScale: 0.03, roughness: 0.92 })
  );
  beachStrip.position.set(-0.55, 0.01, 0);
  group.add(beachStrip);

  // Dataran pesisir & cekungan sedimen (berwarna sesuai ShakeMap MMI + tekstur bump batuan/tanah)
  const coastalMat = new THREE.MeshStandardMaterial({
    color: 0x10b981,
    map: topTex,
    bumpMap: rockBump,
    bumpScale: 0.05,
    roughness: 0.85,
  });
  const coastalPlain = new THREE.Mesh(new THREE.BoxGeometry(3.2, 1.42, 7.4), coastalMat);
  coastalPlain.position.set(1.0, -0.66, 0);
  group.add(coastalPlain);

  // Jalan pesisir sederhana
  const roadStrip = new THREE.Mesh(
    new THREE.BoxGeometry(0.28, 0.03, 6.8),
    new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.9 })
  );
  roadStrip.position.set(0.62, 0.06, 0);
  group.add(roadStrip);

  // Rumah & gedung mini di kota pesisir (dengan atap miring & aksen jendela)
  const townGroup = new THREE.Group();
  const houseMat = new THREE.MeshStandardMaterial({ color: 0xdbeafe, roughness: 0.65 });
  const roofMat = new THREE.MeshStandardMaterial({ color: 0x991b1b, roughness: 0.72 });
  const winMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.25, metalness: 0.5 });
  [
    [0.18, -1.65, 0.36],
    [1.05, -1.25, 0.62],
    [1.52, -2.05, 0.42],
    [0.22, 1.45, 0.52],
    [1.22, 1.95, 0.38],
    [1.68, 0.75, 0.48],
  ].forEach(([hx, hz, hh]) => {
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.38, hh, 0.34), houseMat);
    body.position.set(hx, 0.05 + hh / 2, hz);
    const roof = new THREE.Mesh(new THREE.ConeGeometry(0.31, 0.22, 4), roofMat);
    roof.rotation.y = Math.PI / 4;
    roof.position.set(hx, 0.05 + hh + 0.11, hz);
    const win = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.12, 0.36), winMat);
    win.position.set(hx, 0.05 + hh * 0.55, hz);
    townGroup.add(body, roof, win);
  });
  group.add(townGroup);

  // Alas batuan vulkanik belakang + kaki bukit depan agar penampang magma di z=0.0 terbuka sempurna menghadap kamera
  const volcBaseMat = new THREE.MeshStandardMaterial({
    color: 0x334155,
    bumpMap: rockBump,
    bumpScale: 0.08,
    roughness: 0.94,
  });
  const volcanoBase = new THREE.Mesh(new THREE.BoxGeometry(3.6, 1.69, 3.8), volcBaseMat);
  volcanoBase.position.set(4.2, -0.52, -1.8);
  group.add(volcanoBase);

  // Pelat dasar depan yang lebih rendah (membentuk teras penampang di bawah dapur magma)
  const volcanoApron = new THREE.Mesh(
    new THREE.BoxGeometry(3.6, 1.38, 3.6),
    new THREE.MeshStandardMaterial({ color: 0x2a3545, bumpMap: rockBump, bumpScale: 0.06, roughness: 0.95 })
  );
  volcanoApron.position.set(4.2, -0.68, 1.9);
  group.add(volcanoApron);

  // Stratovolcano cekung 180° menghadap langsung ke kamera (+Z): phi ∈ [π/2, 3π/2] => z <= 0
  const volcCenterX = 4.2;
  const volcBaseY = 0.32;
  const volcCutZ = 0.1;

  const profPts = [
    new THREE.Vector2(2.25, 0),
    new THREE.Vector2(1.48, 0.72),
    new THREE.Vector2(0.92, 1.62),
    new THREE.Vector2(0.56, 2.48),
    new THREE.Vector2(0.38, 3.05),
    new THREE.Vector2(0.22, 2.75),
  ];
  const volcCone = new THREE.Mesh(
    new THREE.LatheGeometry(profPts, 36, Math.PI * 0.5, Math.PI),
    new THREE.MeshStandardMaterial({
      color: 0x475569,
      bumpMap: rockBump,
      bumpScale: 0.09,
      roughness: 0.93,
      side: THREE.DoubleSide,
    })
  );
  volcCone.position.set(volcCenterX, volcBaseY, volcCutZ);
  group.add(volcCone);

  // Kerucut vegetasi hijau di kaki belakang gunung + pepohonan mini
  const foothills = buildMiniTrees(18, [2.75, 5.65], [-3.2, -0.35], 0.32, 83);
  group.add(foothills);
  group.add(buildMiniTrees(10, [2.6, 5.65], [0.85, 3.1], 0.01, 91));

  // Tutup bidang penampang gunung (solid cap menghadap +Z) sehingga tidak tampak berongga seperti cangkang tipis
  const capShape = new THREE.Shape();
  capShape.moveTo(-2.25, 0);
  capShape.lineTo(-1.48, 0.72);
  capShape.lineTo(-0.92, 1.62);
  capShape.lineTo(-0.56, 2.48);
  capShape.lineTo(-0.38, 3.05);
  capShape.lineTo(-0.22, 2.75);
  capShape.lineTo(0.22, 2.75);
  capShape.lineTo(0.38, 3.05);
  capShape.lineTo(0.56, 2.48);
  capShape.lineTo(0.92, 1.62);
  capShape.lineTo(1.48, 0.72);
  capShape.lineTo(2.25, 0);
  capShape.closePath();

  const capGeo = new THREE.ExtrudeGeometry(capShape, { depth: 0.14, bevelEnabled: false });
  const capMesh = new THREE.Mesh(
    capGeo,
    new THREE.MeshStandardMaterial({ color: 0x3b4252, bumpMap: rockBump, bumpScale: 0.07, roughness: 0.95 })
  );
  capMesh.position.set(volcCenterX, volcBaseY, volcCutZ - 0.12);
  group.add(capMesh);

  // Lapisan tefra/abu tipis miring di bidang penampang untuk kesan stratifikasi vulkanik
  const strataMat = new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.92 });
  [0.65, 1.35, 2.05].forEach((ly, idx) => {
    const hw = 1.6 - idx * 0.42;
    const band = new THREE.Mesh(new THREE.BoxGeometry(hw * 2, 0.09, 0.06), strataMat);
    band.position.set(volcCenterX, volcBaseY + ly, volcCutZ + 0.02);
    group.add(band);
  });

  // Kantong magma, pipa utama, sill samping & kolam lava di kawah (semua tepat di depan bidang penampang)
  const magmaMat = new THREE.MeshStandardMaterial({
    color: 0xb91c1c,
    emissive: 0xea580c,
    emissiveIntensity: 0.65,
    roughness: 0.3,
  });
  const chamber = new THREE.Mesh(new THREE.SphereGeometry(0.62, 24, 18), magmaMat);
  chamber.scale.set(1.22, 0.72, 0.48);
  chamber.position.set(volcCenterX, volcBaseY + 0.35, volcCutZ + 0.14);
  group.add(chamber);

  const conduit = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.25, 2.55, 16), magmaMat);
  conduit.position.set(volcCenterX, volcBaseY + 1.5, volcCutZ + 0.1);
  group.add(conduit);

  const sideDike = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.09, 0.72, 10), magmaMat);
  sideDike.position.set(volcCenterX - 0.36, volcBaseY + 1.15, volcCutZ + 0.08);
  sideDike.rotation.z = 0.72;
  group.add(sideDike);

  const craterLava = new THREE.Mesh(
    new THREE.CylinderGeometry(0.24, 0.18, 0.12, 16),
    new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0xf97316, emissiveIntensity: 0.9, roughness: 0.25 })
  );
  craterLava.position.set(volcCenterX, volcBaseY + 2.86, volcCutZ + 0.04);
  group.add(craterLava);

  // Pijar letusan & kolom asap bertingkat
  const plumeGroup = new THREE.Group();
  plumeGroup.position.set(volcCenterX, volcBaseY + 3.25, volcCutZ);
  const plumeMat = new THREE.MeshStandardMaterial({
    color: 0xf59e0b,
    emissive: 0xea580c,
    emissiveIntensity: 0.7,
    transparent: true,
    opacity: 0.75,
    roughness: 0.85,
  });
  const smokeMat = new THREE.MeshStandardMaterial({
    color: 0x94a3b8,
    transparent: true,
    opacity: 0.55,
    roughness: 0.95,
  });
  plumeGroup.add(new THREE.Mesh(new THREE.SphereGeometry(0.32, 14, 12), plumeMat));
  const puff1 = new THREE.Mesh(new THREE.SphereGeometry(0.42, 14, 12), smokeMat);
  puff1.position.set(0.18, 0.45, -0.08);
  const puff2 = new THREE.Mesh(new THREE.SphereGeometry(0.55, 14, 12), smokeMat);
  puff2.position.set(0.42, 0.98, -0.15);
  plumeGroup.add(puff1, puff2);
  group.add(plumeGroup);

  // Sumber gempa megathrust di bawah laut
  const megaHypo = new THREE.Mesh(
    new THREE.SphereGeometry(0.32, 18, 18),
    new THREE.MeshStandardMaterial({ color: 0xf43f5e, emissive: 0xf43f5e, emissiveIntensity: 0.95 })
  );
  megaHypo.position.set(-4.6, -1.2, 0);
  group.add(megaHypo);

  const posCoast = buildCompositeStation(0x38bdf8, 0.65);
  posCoast.position.set(1.0, 0.06, 0.2);
  group.add(posCoast);

  const labels: SceneLabelAnchor[] = [
    { id: 'mega', text: 'Sumber Megathrust', position: new THREE.Vector3(-4.6, -0.3, 0), color: '#f43f5e' },
    { id: 'mmi', text: 'Cekungan Pesisir (ShakeMap)', position: new THREE.Vector3(1.0, 1.25, 0.2), color: '#34d399' },
    { id: 'volc', text: 'Stratovolcano Aktif', position: new THREE.Vector3(volcCenterX, 4.15, volcCutZ), color: '#f59e0b' },
  ];

  return {
    group,
    labels,
    clickTargets: [],
    update: (state, _simT, wallT) => {
      oceanTex.offset.x = (wallT * 0.14) % 1;
      const mFrac = state.magmaLevel / 100;
      chamber.position.y = volcBaseY + 0.15 + mFrac * 0.55;
      chamber.scale.set(1.15 + mFrac * 0.28, 0.65 + mFrac * 0.26, 0.5 + mFrac * 0.18);
      conduit.scale.y = 0.62 + mFrac * 0.5;
      conduit.position.y = volcBaseY + 0.95 + mFrac * 0.65;
      const isActive = state.volcanoActivity === 'tremor' || state.volcanoActivity === 'hybrid' || mFrac > 0.65;
      plumeGroup.visible = isActive;
      plumeGroup.position.y = volcBaseY + 3.15 + Math.sin(wallT * 2.6) * 0.18 + mFrac * 0.35;
      plumeGroup.scale.setScalar(0.75 + mFrac * 0.65);

      megaHypo.position.y = -0.65 - (state.quakeDepthKm / 150) * 1.9;

      const mmi = computeMmiAndTsunami(state.quakeMagnitudeMw, state.quakeDepthKm, 85, state.basinSoil);
      const mmiColor =
        mmi.mmi >= 9 ? 0xef4444 : mmi.mmi >= 7 ? 0xea580c : mmi.mmi >= 5 ? 0xca8a04 : mmi.mmi >= 3 ? 0x0284c7 : 0x059669;
      coastalMat.color.setHex(mmiColor);
      labels[1].subtext = `MMI ${mmi.mmiRoman} (${state.basinSoil})`;

      // Getaran halus kota pesisir berdasarkan skala MMI
      const shakeAmp = Math.max(0, (mmi.mmi - 3) * 0.0065);
      townGroup.position.x = Math.sin(wallT * 28) * shakeAmp;
      townGroup.position.z = Math.cos(wallT * 23) * shakeAmp;

      if (state.tsunamiTriggered && mmi.tsunamiPotential !== 'tidak') {
        tsunamiWave.visible = true;
        tsunamiWave.position.x = -5.1 + ((wallT * 1.85) % 4.8);
        tsunamiWave.scale.y = Math.max(0.55, Math.min(2.6, 0.55 + mmi.waveHeightM * 0.2));
      } else {
        tsunamiWave.visible = false;
      }
    },
    dispose: () => {
      oceanTex.dispose();
      rockBump.dispose();
      topTex.dispose();
    },
  };
}

export function createChapterScene(chapter: LabGroupId, variant: SceneVariantIndex = 0): ChapterSceneHandle {
  if (variant === 1) {
    switch (chapter) {
      case 1:
        return buildChapter1PlatesScene();
      case 2:
        return buildChapter2SnellScene();
      case 3:
        return buildChapter3VaultScene();
      case 4:
        return buildChapter4ComponentsScene();
      case 5:
        return buildChapter5AzimuthGapScene();
      case 6:
        return buildChapter6HypocenterSpheresScene();
      case 7:
        return buildChapter7HodogramScene();
      case 8:
        return buildChapter8ResonanceScene();
    }
  }
  if (variant === 2) {
    switch (chapter) {
      case 1:
        return buildChapter1AsperityScene();
      case 2:
        return buildChapter2SurfaceWavesScene();
      case 3:
        return buildChapter3WindScene();
      case 4:
        return buildChapter4DigitizerScene();
      case 5:
        return buildChapter5TelemetryScene();
      case 6:
        return buildChapter6MagnitudeScaleScene();
      case 7:
        return buildChapter7ReceiverFuncScene();
      case 8:
        return buildChapter8EewsScene();
    }
  }
  switch (chapter) {
    case 1:
      return buildChapter1Scene();
    case 2:
      return buildChapter2Scene();
    case 3:
      return buildChapter3Scene();
    case 4:
      return buildChapter4Scene();
    case 5:
      return buildChapter5Scene();
    case 6:
      return buildChapter6Scene();
    case 7:
      return buildChapter7Scene();
    case 8:
      return buildChapter8Scene();
  }
}
