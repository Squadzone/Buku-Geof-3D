import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { createChapterScene, type ChapterSceneHandle } from './sceneBuilders';
import { type ChapterSceneChoice, type SceneVariantIndex } from '../../data/sceneCatalog';
import { translateLabel3D } from '../../i18n/dynamicText';
import { useLanguage } from '../../i18n/LanguageContext';
import type { ChapterId, Label3DItem, LabGroupId, LabState } from '../../types';

interface Props {
  chapter: ChapterId;
  labGroup: LabGroupId;
  variant: SceneVariantIndex;
  choices: ChapterSceneChoice[];
  onSelectScene: (labGroup: LabGroupId, variant: SceneVariantIndex) => void;
  labState: LabState;
  presetTrigger: number;
  showLabels: boolean;
  isPlaying: boolean;
  simTimeRef: React.MutableRefObject<number>;
  onCanvasGuess?: (x: number, y: number, z: number, surface: 'top' | 'side') => void;
}

const DEFAULT_CAMERA = { pos: [10.6, 6.8, 11.4] as [number, number, number], target: [-0.2, -1.1, 0] as [number, number, number] };

const _projVec = new THREE.Vector3();

export function SeismologyViewport({
  chapter,
  labGroup,
  variant,
  choices,
  onSelectScene,
  labState,
  presetTrigger,
  showLabels,
  isPlaying,
  simTimeRef,
  onCanvasGuess,
}: Props) {
  const { lang } = useLanguage();
  const en = lang === 'en';
  const mountRef = useRef<HTMLDivElement>(null);
  const stateRef = useRef<LabState>(labState);
  const showLabelsRef = useRef<boolean>(showLabels);
  const isPlayingRef = useRef<boolean>(isPlaying);
  const labGroupRef = useRef<LabGroupId>(labGroup);
  const variantRef = useRef<SceneVariantIndex>(variant);
  const onGuessRef = useRef(onCanvasGuess);

  const [labels, setLabels] = useState<Label3DItem[]>([]);
  const [webglError, setWebglError] = useState(false);
  const activeSceneRef = useRef<ChapterSceneHandle | null>(null);
  const targetCamRef = useRef<{ pos: THREE.Vector3; look: THREE.Vector3; active: boolean }>({
    pos: new THREE.Vector3(...DEFAULT_CAMERA.pos),
    look: new THREE.Vector3(...DEFAULT_CAMERA.target),
    active: false,
  });

  stateRef.current = labState;
  showLabelsRef.current = showLabels;
  isPlayingRef.current = isPlaying;
  labGroupRef.current = labGroup;
  variantRef.current = variant;
  onGuessRef.current = onCanvasGuess;
  const forceRenderRef = useRef<(() => void) | null>(null);

  const activeMeta =
    choices.find((c) => c.labGroup === labGroup && c.variant === variant) ?? choices[0];

  // Auto-frame clean default viewpoint whenever chapter or 3D mode changes (user orbits freely afterwards)
  useEffect(() => {
    if (labGroup === 2 && variant === 0) {
      targetCamRef.current.pos.set(1.8, 0.4, 15.8);
      targetCamRef.current.look.set(1.7, 0.55, 0);
    } else if (labGroup === 2 && variant === 1) {
      targetCamRef.current.pos.set(0.2, 1.4, 13.4);
      targetCamRef.current.look.set(0.0, -0.2, 0);
    } else if (labGroup === 4 && variant === 0) {
      targetCamRef.current.pos.set(4.5, 3.2, 7.6);
      targetCamRef.current.look.set(0, 1.35, 0);
    } else if (labGroup === 4 && variant === 1) {
      targetCamRef.current.pos.set(6.2, 4.4, 6.4);
      targetCamRef.current.look.set(0, 1.2, 0);
    } else if (labGroup === 4 && variant === 2) {
      targetCamRef.current.pos.set(0.6, 3.8, 13.8);
      targetCamRef.current.look.set(0, 1.3, 0);
    } else if (labGroup === 7 && variant === 0) {
      targetCamRef.current.pos.set(0.0, 2.8, 12.6);
      targetCamRef.current.look.set(0, 0.3, 0);
    } else if (labGroup === 7 && variant === 1) {
      targetCamRef.current.pos.set(6.8, 5.2, 8.2);
      targetCamRef.current.look.set(0, 0, 0);
    } else if (labGroup === 7 && variant === 2) {
      targetCamRef.current.pos.set(0.2, 2.2, 12.6);
      targetCamRef.current.look.set(0, 0.2, 0);
    } else if (labGroup === 6 && variant === 2) {
      targetCamRef.current.pos.set(0.4, 2.2, 13.6);
      targetCamRef.current.look.set(0, 0.0, 0);
    } else if (labGroup === 8 && variant === 1) {
      targetCamRef.current.pos.set(2.4, 3.2, 13.2);
      targetCamRef.current.look.set(0, 0.9, 0);
    } else if (labGroup === 8 && variant === 2) {
      targetCamRef.current.pos.set(10.6, 8.2, 13.6);
      targetCamRef.current.look.set(-0.2, 0.2, 0);
    } else if (labGroup === 5 && variant === 2) {
      targetCamRef.current.pos.set(0.2, 3.8, 13.6);
      targetCamRef.current.look.set(0, 1.5, 0);
    } else if (labGroup === 1 && variant === 1) {
      targetCamRef.current.pos.set(0.5, 5.2, 16.8);
      targetCamRef.current.look.set(0.2, -0.4, 0);
    } else if (labGroup === 3 && variant === 1) {
      targetCamRef.current.pos.set(5.4, 4.4, 9.2);
      targetCamRef.current.look.set(0.1, 0.4, -0.3);
    } else {
      targetCamRef.current.pos.set(...DEFAULT_CAMERA.pos);
      targetCamRef.current.look.set(...DEFAULT_CAMERA.target);
    }
    targetCamRef.current.active = true;
  }, [presetTrigger, labGroup, variant]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = (() => {
      try {
        const gl = document.createElement('canvas').getContext('webgl2');
        if (!gl) return true;
        const ext = gl.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
        const gpu = String(gl.getParameter(param));
        gl.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    const isMobileViewport = window.innerWidth < 768;
    const width = container.clientWidth || 720;
    const height = container.clientHeight || 480;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglError(true);
      return;
    }
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, isMobileViewport ? 1.5 : 2)
    );
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#dce5e8');
    scene.fog = new THREE.Fog('#dce5e8', 26, 58);

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(...DEFAULT_CAMERA.pos);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.minDistance = 4;
    controls.maxDistance = 28;
    controls.target.set(...DEFAULT_CAMERA.target);
    controls.addEventListener('start', () => {
      targetCamRef.current.active = false;
    });

    // Soft daylight studio lighting for calm mist-slate backdrop (non-blocking at boot)
    const hemi = new THREE.HemisphereLight(
      0xfcfbf7,
      0x627c87,
      isSoftwareGl || isMobileViewport ? 1.3 : 1.15
    );
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfff8ec, 1.5);
    keyLight.position.set(10, 14, 10);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(isMobileViewport ? 512 : 1024, isMobileViewport ? 512 : 1024);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 40;
    keyLight.shadow.camera.left = -10;
    keyLight.shadow.camera.right = 10;
    keyLight.shadow.camera.top = 10;
    keyLight.shadow.camera.bottom = -10;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xe5f0f4, isSoftwareGl ? 0.9 : 0.75);
    rimLight.position.set(-10, 6, -12);
    scene.add(rimLight);

    let envTimerId = 0;
    if (!isSoftwareGl && !isMobileViewport) {
      envTimerId = window.setTimeout(() => {
        if (disposed) return;
        try {
          const pmremGenerator = new THREE.PMREMGenerator(renderer);
          scene.environment = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
          pmremGenerator.dispose();
        } catch {
          // Abaikan bila perangkat membatasi offscreen cubemap
        }
      }, 400);
    }

    // Subtle soft reference grid
    const grid = new THREE.GridHelper(32, 32, 0xa2b6bd, 0xc3d2d7);
    grid.position.y = -4.65;
    scene.add(grid);

    let currentBuiltLab: LabGroupId = labGroupRef.current;
    let currentBuiltVariant: SceneVariantIndex = variantRef.current;
    let activeHandle = createChapterScene(currentBuiltLab, currentBuiltVariant);
    scene.add(activeHandle.group);
    activeSceneRef.current = activeHandle;

    // Raycaster for Bab 1A click-to-guess Hiposenter / Episenter
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    const onPointerDown = (e: PointerEvent) => {
      if (currentBuiltLab !== 1 || currentBuiltVariant !== 0) return;
      const gMode = stateRef.current.guessMode;
      if (gMode === 'off' || !onGuessRef.current) return;
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(activeHandle.clickTargets, false);
      if (hits.length > 0) {
        const hit = hits[0];
        const normalY = hit.face ? Math.abs(hit.face.normal.y) : 0;
        onGuessRef.current(hit.point.x, hit.point.y, hit.point.z, normalY > 0.7 ? 'top' : 'side');
      }
    };
    renderer.domElement.addEventListener('pointerdown', onPointerDown);

    const resize = () => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w <= 0 || h <= 0) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const ro = new ResizeObserver(resize);
    ro.observe(container);

    let disposed = false;
    let frameId = 0;
    let lastTimeMs = performance.now();
    let wallSec = 0;
    let lastLabelPushMs = 0;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync?.(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const status = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (status === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 8);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 85);
        }
      };
      frameId = window.setTimeout(poll, 8);
    }

    function tick() {
      if (disposed) return;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      const now = performance.now();
      const dt = Math.min(0.1, (now - lastTimeMs) / 1000);
      lastTimeMs = now;
      if (isPlayingRef.current) {
        wallSec += dt;
      }

      // Swap scene cleanly if labGroup OR variant changed
      if (labGroupRef.current !== currentBuiltLab || variantRef.current !== currentBuiltVariant) {
        scene.remove(activeHandle.group);
        activeHandle.dispose();
        currentBuiltLab = labGroupRef.current;
        currentBuiltVariant = variantRef.current;
        activeHandle = createChapterScene(currentBuiltLab, currentBuiltVariant);
        scene.add(activeHandle.group);
        activeSceneRef.current = activeHandle;
        grid.visible = !(currentBuiltLab === 2 && currentBuiltVariant === 0);
        if (targetCamRef.current.active) {
          camera.position.copy(targetCamRef.current.pos);
          controls.target.copy(targetCamRef.current.look);
          targetCamRef.current.active = false;
        }
      }

      if (targetCamRef.current.active) {
        const lambda = isSoftwareGl ? 10 : 5.5;
        camera.position.x = THREE.MathUtils.damp(camera.position.x, targetCamRef.current.pos.x, lambda, dt);
        camera.position.y = THREE.MathUtils.damp(camera.position.y, targetCamRef.current.pos.y, lambda, dt);
        camera.position.z = THREE.MathUtils.damp(camera.position.z, targetCamRef.current.pos.z, lambda, dt);
        controls.target.x = THREE.MathUtils.damp(controls.target.x, targetCamRef.current.look.x, lambda, dt);
        controls.target.y = THREE.MathUtils.damp(controls.target.y, targetCamRef.current.look.y, lambda, dt);
        controls.target.z = THREE.MathUtils.damp(controls.target.z, targetCamRef.current.look.z, lambda, dt);
        if (camera.position.distanceTo(targetCamRef.current.pos) < 0.08) {
          targetCamRef.current.active = false;
        }
      }

      controls.update();
      activeHandle.update(stateRef.current, simTimeRef.current, wallSec);
      renderer.render(scene, camera);

      if (now - lastLabelPushMs > 125) {
        lastLabelPushMs = now;
        if (showLabelsRef.current) {
          const w = container?.clientWidth || 1;
          const h = container?.clientHeight || 1;
          const nextLabels: Label3DItem[] = activeHandle.labels
            .filter((l) => l.text.length > 0)
            .map((l) => {
              _projVec.copy(l.position).project(camera);
              const visible = _projVec.z < 1 && _projVec.x > -0.95 && _projVec.x < 0.95 && _projVec.y > -0.95 && _projVec.y < 0.95;
              return {
                id: l.id,
                text: l.text,
                subtext: l.subtext,
                x: (_projVec.x * 0.5 + 0.5) * w,
                y: (-_projVec.y * 0.5 + 0.5) * h,
                visible,
                color: l.color,
              };
            });
          setLabels(nextLabels);
        } else {
          setLabels((prev) => (prev.length === 0 ? prev : []));
        }
      }

      if (isSoftwareGl) afterDraw(tick);
      else frameId = requestAnimationFrame(tick);
    }

    tick();

    forceRenderRef.current = () => {
      if (disposed) return;
      tick();
    };

    return () => {
      disposed = true;
      forceRenderRef.current = null;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      clearTimeout(envTimerId);
      ro.disconnect();
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      controls.dispose();
      activeHandle.dispose();
      renderer.dispose();
    };
  }, []);

  useEffect(() => {
    labGroupRef.current = labGroup;
    variantRef.current = variant;
    forceRenderRef.current?.();
  }, [labGroup, variant]);

  return (
    <div
      className="relative h-full w-full overflow-hidden bg-[#070b12]"
      data-testid="seismology-viewport"
      data-chapter={chapter}
      data-variant={variant}
    >
      <div ref={mountRef} className="h-full w-full cursor-grab active:cursor-grabbing" />
      {webglError && (
        <div className="absolute inset-0 flex items-center justify-center bg-[#dce5e8] px-6 text-center text-sm text-[#1f2b33]">
          <div className="max-w-sm rounded-lg border border-[#b4c3c8] bg-[#fcfbf8] p-4 shadow-sm">
            <p className="font-semibold text-[#16596b]">
              {en ? '3D WebGL Preview Unavailable' : 'Pratinjau 3D WebGL Tidak Tersedia'}
            </p>
            <p className="mt-1 text-xs text-[#41515b]">
              {en
                ? 'Your browser disabled WebGL acceleration. Diagrams, 3D controls, and the seismogram console remain active.'
                : 'Peramban tidak mengaktifkan WebGL. Diagram konsep, kontrol materi, dan konsol seismogram tetap aktif digunakan.'}
            </p>
          </div>
        </div>
      )}

      {/* Pemilih Mode Simulasi 3D Relevan per Bab */}
      <div className="absolute top-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
        <div
          role="tablist"
          aria-label={en ? '3D simulation modes' : 'Mode simulasi 3D'}
          className="obs-floating-bar pointer-events-auto inline-flex items-center gap-1 rounded-lg border p-1"
        >
          {choices.map((m, i) => {
            const active = m.labGroup === labGroup && m.variant === variant;
            return (
              <button
                key={`${m.labGroup}-${m.variant}`}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSelectScene(m.labGroup, m.variant)}
                className={`rounded-md px-2.5 py-1 text-[11.5px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
                  active
                    ? 'border border-[#1e6f84] bg-[#1e6f84] text-[#ffffff]'
                    : 'border border-transparent text-[#3d505a] hover:bg-[#e5e2d9] hover:text-[#17232a]'
                }`}
              >
                {i + 1}. {m.shortLabel}
              </button>
            );
          })}
        </div>

        <div className="obs-floating-bar hidden sm:block max-w-[300px] truncate rounded-lg border px-2.5 py-1.5 text-[11px] text-[#41515b]">
          <span className="font-mono font-semibold text-[#16596b]">{activeMeta.nmsopRef}</span> · {activeMeta.title}
        </div>
      </div>

      {/* Projected 3D Annotations (solid rgba, NO backdrop-blur over WebGL) */}
      {showLabels && (
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          {labels.map(
            (l) =>
              l.visible && (
                <div
                  key={l.id}
                  style={{
                    transform: `translate(${l.x}px, ${l.y}px) translate(-50%, -100%)`,
                  }}
                  className="obs-label-3d absolute top-0 left-0 whitespace-nowrap rounded-md border px-2 py-0.5 text-[11px] leading-tight"
                >
                  <div className="font-semibold text-[#1c2b33]">{translateLabel3D(l.text, lang)}</div>
                  {l.subtext && (
                    <div className="text-[10px] text-[#4d5f69] tabular-nums">
                      {translateLabel3D(l.subtext, lang)}
                    </div>
                  )}
                </div>
              )
          )}
        </div>
      )}

      {/* Compass Rose (U-S-T-B) & Dynamic Reference Scale */}
      <div className="obs-floating-bar pointer-events-none absolute bottom-3 left-3 flex items-center gap-3 rounded-lg border px-2.5 py-1.5 text-[11px] text-[#3a4b55]">
        <div className="relative flex h-9 w-9 items-center justify-center font-mono text-[9px] font-semibold">
          <span className="absolute top-0 text-[#b86327]">{en ? 'N' : 'U'}</span>
          <span className="absolute bottom-0 text-[#6c7d86]">S</span>
          <span className="absolute right-0 text-[#6c7d86]">{en ? 'E' : 'T'}</span>
          <span className="absolute left-0 text-[#6c7d86]">{en ? 'W' : 'B'}</span>
          <span className="h-2 w-2 rotate-45 border-t border-l border-[#b86327]" />
        </div>
        <div className="flex flex-col gap-0.5 border-l border-[#d5d1c6] pl-2.5">
          <span className="text-[10px] text-[#5d6e78]">{en ? 'Reference Scale' : 'Skala Referensi'}</span>
          <div className="flex items-center gap-1.5">
            <div className="h-1 w-14 border-x border-b border-[#1e6f84]" />
            <span className="font-mono text-[11px] font-semibold text-[#16596b] tabular-nums">{activeMeta.scaleLabel}</span>
          </div>
        </div>
      </div>

      {/* Mode Hint for Bab 1A Click-to-Guess OR quiet gesture hint */}
      {labGroup === 1 && variant === 0 && labState.guessMode !== 'off' ? (
        <div className="obs-floating-bar pointer-events-none absolute bottom-3 right-3 rounded-lg border border-[#1e6f84] px-3 py-1.5 text-xs font-medium text-[#155363]">
          {labState.guessMode === 'episenter'
            ? en
              ? 'Click the top surface of the 3D block to guess the Epicenter'
              : 'Klik permukaan atas blok 3D untuk menebak Episenter'
            : en
              ? 'Click the front cross-section of the 3D block to guess the Hypocenter'
              : 'Klik sisi penampang depan blok 3D untuk menebak Hiposenter'}
        </div>
      ) : (
        <div className="obs-floating-bar pointer-events-none hidden sm:block absolute bottom-3 right-3 rounded-lg border px-2.5 py-1 text-[10.5px] text-[#53646e]">
          {en ? 'Drag to orbit · Scroll to zoom' : 'Seret untuk putar · Scroll untuk zoom'}
        </div>
      )}
    </div>
  );
}
