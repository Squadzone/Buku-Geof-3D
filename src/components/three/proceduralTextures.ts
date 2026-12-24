import * as THREE from 'three';

/**
 * Pustaka tekstur PBR prosedural (zero external URL / zero 404).
 * Setiap fungsi mengembalikan CanvasTexture siap pakai beserta warna ruang yang tepat
 * (SRGBColorSpace untuk albedo/warna, NoColorSpace untuk bumpMap/roughnessMap).
 */

function pseudoNoise2D(x: number, y: number, seed: number): number {
  const n = Math.sin(x * 12.9898 + y * 78.233 + seed * 37.719) * 43758.5453;
  return n - Math.floor(n);
}

export function makeRockBumpTexture(seed = 1, repeatX = 2, repeatY = 2): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d')!;
  const img = ctx.createImageData(256, 256);

  for (let y = 0; y < 256; y++) {
    for (let x = 0; x < 256; x++) {
      const fine = pseudoNoise2D(x * 0.25, y * 0.25, seed);
      const med = pseudoNoise2D(Math.floor(x / 6), Math.floor(y / 6), seed + 3);
      const strata = 0.5 + 0.5 * Math.sin(y * 0.14 + Math.sin(x * 0.04 + seed) * 2.4);
      const v = Math.floor(Math.max(0, Math.min(255, (fine * 0.35 + med * 0.35 + strata * 0.3) * 255)));
      const idx = (y * 256 + x) * 4;
      img.data[idx] = v;
      img.data[idx + 1] = v;
      img.data[idx + 2] = v;
      img.data[idx + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  return tex;
}

export function makeDetailedStrataTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d')!;

  // 1. Topsoil & alluvium (0–3 km)
  const gTop = ctx.createLinearGradient(0, 0, 0, 68);
  gTop.addColorStop(0, '#5a7349');
  gTop.addColorStop(0.22, '#7d6847');
  gTop.addColorStop(1, '#997c52');
  ctx.fillStyle = gTop;
  ctx.fillRect(0, 0, 512, 68);

  // 2. Upper crust / granit retak (3–15 km)
  const gMid = ctx.createLinearGradient(0, 68, 0, 250);
  gMid.addColorStop(0, '#78716c');
  gMid.addColorStop(0.45, '#57534e');
  gMid.addColorStop(1, '#44403c');
  ctx.fillStyle = gMid;
  ctx.fillRect(0, 68, 512, 182);

  // 3. Lower crust / gabbro-gneiss (15–35 km)
  const gBot = ctx.createLinearGradient(0, 250, 0, 512);
  gBot.addColorStop(0, '#3a3240');
  gBot.addColorStop(0.6, '#272130');
  gBot.addColorStop(1, '#18141f');
  ctx.fillStyle = gBot;
  ctx.fillRect(0, 250, 512, 262);

  // Tekstur mineral & perlapisan sedimen realistis
  for (let i = 0; i < 140; i++) {
    const y = (i / 140) * 512;
    const waveAmp = y < 68 ? 2.5 : y < 250 ? 4.5 : 6.0;
    ctx.strokeStyle = i % 5 === 0 ? 'rgba(255,245,220,0.09)' : 'rgba(0,0,0,0.18)';
    ctx.lineWidth = i % 9 === 0 ? 2.2 : 1.0;
    ctx.beginPath();
    ctx.moveTo(0, y);
    for (let x = 0; x <= 512; x += 32) {
      ctx.lineTo(x, y + Math.sin(x * 0.025 + i * 0.7) * waveAmp);
    }
    ctx.stroke();
  }

  // Bercak mineral kecil (feldspar/kuarsa pada granit)
  for (let i = 0; i < 900; i++) {
    const x = pseudoNoise2D(i, 1, 12) * 512;
    const y = pseudoNoise2D(i, 2, 12) * 512;
    const r = 0.8 + pseudoNoise2D(i, 3, 12) * 2.2;
    ctx.fillStyle = y < 68 ? 'rgba(60,40,20,0.2)' : y < 250 ? 'rgba(220,215,205,0.1)' : 'rgba(180,140,120,0.08)';
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Retakan mikro di kerak atas
  ctx.strokeStyle = 'rgba(15,15,20,0.28)';
  ctx.lineWidth = 1.1;
  for (let i = 0; i < 22; i++) {
    const sx = pseudoNoise2D(i, 4, 21) * 512;
    const sy = 70 + pseudoNoise2D(i, 5, 21) * 165;
    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.lineTo(sx + (pseudoNoise2D(i, 6, 21) - 0.5) * 40, sy + 20 + pseudoNoise2D(i, 7, 21) * 35);
    ctx.stroke();
  }

  // Garis batas geologis tipis (3 km & 15 km)
  ctx.strokeStyle = 'rgba(245,158,11,0.6)';
  ctx.lineWidth = 2.5;
  ctx.setLineDash([10, 6]);
  ctx.beginPath();
  ctx.moveTo(0, 68);
  ctx.lineTo(512, 68);
  ctx.moveTo(0, 250);
  ctx.lineTo(512, 250);
  ctx.stroke();
  ctx.setLineDash([]);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  return tex;
}

export function makeTerrainTopTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d')!;

  const g = ctx.createLinearGradient(0, 0, 512, 512);
  g.addColorStop(0, '#30493c');
  g.addColorStop(0.5, '#3b5241');
  g.addColorStop(1, '#2b3f36');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 512);

  // Variasi kontur hijau–cokelat
  for (let i = 0; i < 650; i++) {
    const x = pseudoNoise2D(i, 1, 7) * 512;
    const y = pseudoNoise2D(i, 2, 7) * 512;
    const r = 6 + pseudoNoise2D(i, 3, 7) * 24;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(92,122,78,0.12)' : 'rgba(120,104,72,0.10)';
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Grid koordinat survei tipis
  ctx.strokeStyle = 'rgba(226,232,240,0.16)';
  ctx.lineWidth = 1.2;
  for (let i = 0; i <= 512; i += 64) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, 512);
    ctx.moveTo(0, i);
    ctx.lineTo(512, i);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

export function makeEarthInteriorTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d')!;
  const cx = 256;
  const cy = 256;
  const R = 252;

  // Radial Earth layers scaled to true PREM proportions
  const grad = ctx.createRadialGradient(cx, cy, 4, cx, cy, R);
  grad.addColorStop(0.0, '#fff7cc'); // inti dalam padat
  grad.addColorStop(0.18, '#fde047');
  grad.addColorStop(0.195, '#d97706'); // ICB
  grad.addColorStop(0.52, '#ea580c'); // inti luar cair
  grad.addColorStop(0.546, '#9a3412'); // CMB
  grad.addColorStop(0.76, '#b45309'); // mantel bawah
  grad.addColorStop(0.895, '#c2410c'); // zona transisi 660 km
  grad.addColorStop(0.935, '#d97706'); // zona transisi 410 km
  grad.addColorStop(0.975, '#7c2d12'); // mantel teratas
  grad.addColorStop(0.985, '#38bdf8'); // Moho/kerak tipis
  grad.addColorStop(1.0, '#1e3a5f');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);

  // Subtle convective swirl texture in outer core and mantle
  for (let i = 0; i < 42; i++) {
    const a = (i / 42) * Math.PI * 2;
    const r0 = 56 + (i % 3) * 14;
    const r1 = 128;
    ctx.strokeStyle = 'rgba(255,220,120,0.09)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(cx + Math.cos(a) * ((r0 + r1) / 2), cy + Math.sin(a) * ((r0 + r1) / 2), 18, a, a + 1.8);
    ctx.stroke();
  }

  // Crisp discontinuity rings (Moho, 410, 660, CMB, ICB)
  [
    { frac: 0.192, color: 'rgba(255,250,200,0.65)', lw: 1.8 },
    { frac: 0.546, color: 'rgba(255,235,190,0.75)', lw: 2.2 },
    { frac: 0.896, color: 'rgba(255,220,180,0.35)', lw: 1.2 },
    { frac: 0.936, color: 'rgba(255,220,180,0.35)', lw: 1.2 },
    { frac: 0.982, color: 'rgba(56,189,248,0.85)', lw: 2.0 },
  ].forEach((ring) => {
    ctx.strokeStyle = ring.color;
    ctx.lineWidth = ring.lw;
    ctx.beginPath();
    ctx.arc(cx, cy, R * ring.frac, 0, Math.PI * 2);
    ctx.stroke();
  });

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function makeEarthSurfaceTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 256;
  const ctx = c.getContext('2d')!;

  const ocean = ctx.createLinearGradient(0, 0, 0, 256);
  ocean.addColorStop(0, '#1e3a5f');
  ocean.addColorStop(0.5, '#0c2c4d');
  ocean.addColorStop(1, '#1e3a5f');
  ctx.fillStyle = ocean;
  ctx.fillRect(0, 0, 512, 256);

  // Stylized landmasses for realistic planetary feel
  ctx.fillStyle = '#2d5a43';
  const blobs = [
    [95, 78, 42, 28],
    [135, 138, 22, 34],
    [265, 86, 58, 30],
    [290, 148, 36, 38],
    [390, 92, 54, 34],
    [418, 178, 30, 18],
  ];
  for (const [x, y, rx, ry] of blobs) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0.2, 0, Math.PI * 2);
    ctx.fill();
  }

  // Subtle lat/lon graticule
  ctx.strokeStyle = 'rgba(148,197,255,0.18)';
  ctx.lineWidth = 1;
  for (let x = 0; x <= 512; x += 64) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 256);
    ctx.stroke();
  }
  for (let y = 0; y <= 256; y += 32) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(512, y);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function makeOceanRippleTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#07446b';
  ctx.fillRect(0, 0, 256, 256);

  for (let i = 0; i < 65; i++) {
    const y = (i / 65) * 256;
    ctx.strokeStyle = i % 3 === 0 ? 'rgba(125,211,252,0.22)' : 'rgba(2,44,74,0.35)';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    for (let x = 0; x <= 256; x += 16) {
      const yy = y + Math.sin(x * 0.08 + i * 0.9) * 3.5;
      if (x === 0) ctx.moveTo(x, yy);
      else ctx.lineTo(x, yy);
    }
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  return tex;
}

export function makeBrushedMetalBump(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y++) {
    const shade = Math.floor(110 + pseudoNoise2D(1, y, 5) * 38);
    ctx.fillStyle = `rgb(${shade},${shade},${shade})`;
    ctx.fillRect(0, y, 256, 1);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

export function makeSumatraBathymetryTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d')!;

  const grad = ctx.createLinearGradient(0, 0, 512, 512);
  grad.addColorStop(0.0, '#071a30');
  grad.addColorStop(0.26, '#082748'); // Palung Sunda gelap
  grad.addColorStop(0.45, '#0b3c66');
  grad.addColorStop(1.0, '#0f4c75');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);

  // Palung Sunda dalam memanjang NW-SE
  ctx.strokeStyle = 'rgba(3,10,24,0.85)';
  ctx.lineWidth = 36;
  ctx.beginPath();
  ctx.moveTo(45, 25);
  ctx.quadraticCurveTo(145, 240, 250, 485);
  ctx.stroke();

  // Grid koordinat lintang–bujur halus
  ctx.strokeStyle = 'rgba(125,211,252,0.14)';
  ctx.lineWidth = 1;
  for (let i = 0; i <= 512; i += 64) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, 512);
    ctx.moveTo(0, i);
    ctx.lineTo(512, i);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
