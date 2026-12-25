import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { BookPanel } from './components/seismology/BookPanel';
import { GlossaryModal } from './components/seismology/GlossaryModal';
import { Header } from './components/seismology/Header';
import { SeismogramConsole } from './components/seismology/SeismogramConsole';
import { SplashScreen } from './components/seismology/SplashScreen';

const SeismologyViewport = lazy(() =>
  import('./components/three/SeismologyViewport').then((m) => ({
    default: m.SeismologyViewport,
  }))
);
import {
  getDefaultSceneForChapter,
  type SceneVariantIndex,
} from './data/sceneCatalog';
import { getLocalizedChapterSceneChoices } from './data/sceneCatalogEn';
import { useLanguage } from './i18n/LanguageContext';
import type { BookTab, ChapterId, LabGroupId, LabState } from './types';

const INITIAL_LAB_STATE: LabState = {
  // Bab 1
  faultType: 'reverse',
  stressLevel: 45,
  hypocenterDepthKm: 20,
  ruptureTriggered: false,
  ruptureTime: 0,
  guessMode: 'off',
  hypocenterGuess: null,
  epicenterGuess: null,

  // Bab 2
  stationDistanceDeg: 65,
  particleMode: 'P',
  showCorePhases: true,
  showSurfaceWaves: true,

  // Bab 3
  bedrockType: 'granit',
  coastDistanceKm: 40,
  roadDistanceKm: 6.0,
  vaultDepthM: 45,

  // Bab 4
  dampingRatio: 0.707,
  naturalFreqHz: 0.5,
  samplingRateHz: 50,
  calibrationPulseActive: false,

  // Bab 5
  arrayBackAzimuthDeg: 225,
  arraySlowness: 0.14,
  beamAzimuthDeg: 185,
  beamSlowness: 0.14,
  arrayNoiseLevel: 0.8,

  // Bab 6
  pickingTool: 'P',
  activePickStation: 'MNSI',
  picks: {
    MNSI: { stationId: 'MNSI', pTime: null, sTime: null },
    LHMI: { stationId: 'LHMI', pTime: null, sTime: null },
    BKNI: { stationId: 'BKNI', pTime: null, sTime: null },
    BSI: { stationId: 'BSI', pTime: null, sTime: null },
  },
  showTriangulationHint: false,

  // Bab 7
  filterMode: 'raw',
  filterLowHz: 0.6,
  filterHighHz: 2.5,
  strikeDeg: 315,
  dipDeg: 35,
  rakeDeg: 90,
  showTomographyRays: true,
  magmaAnomalyStrength: 65,

  // Bab 8
  volcanoActivity: 'vt',
  magmaLevel: 40,
  quakeMagnitudeMw: 7.4,
  quakeDepthKm: 30,
  basinSoil: 'sedimen',
  tsunamiTriggered: false,
};

export default function App() {
  const { lang } = useLanguage();
  const [chapter, setChapter] = useState<ChapterId>(1);
  const [activeTab, setActiveTab] = useState<BookTab>('konsep');
  const [presetTrigger, setPresetTrigger] = useState(0);
  const [showLabels, setShowLabels] = useState(true);
  const [glossaryOpen, setGlossaryOpen] = useState(false);
  const [showSplash, setShowSplash] = useState(
    () => typeof window !== 'undefined' && !new URLSearchParams(window.location.search).has('autostart')
  );
  const handleSplashFinished = useCallback(() => setShowSplash(false), []);

  // Preload 3D chunk quietly while splash screen plays so transition is instant
  useEffect(() => {
    if (!showSplash) return;
    const t = window.setTimeout(() => {
      void import('./components/three/SeismologyViewport');
    }, 600);
    return () => window.clearTimeout(t);
  }, [showSplash]);
  const [activeScene, setActiveScene] = useState<{ labGroup: LabGroupId; variant: SceneVariantIndex }>(
    () => getDefaultSceneForChapter(1)
  );

  const [labState, setLabState] = useState<LabState>(INITIAL_LAB_STATE);
  const [isPlaying, setIsPlaying] = useState(true);
  const [speed, setSpeed] = useState(1);
  const [simTime, setSimTime] = useState(12.0);
  const simTimeRef = useRef<number>(12.0);

  // Simulation time progression (paused while splash is open so main thread stays crisp)
  useEffect(() => {
    if (!isPlaying || showSplash) return;
    let last = performance.now();
    const id = window.setInterval(() => {
      const now = performance.now();
      const dt = Math.min(0.25, (now - last) / 1000);
      last = now;
      const dur = chapter === 5 || chapter === 6 ? 20 : 60;
      const next = (simTimeRef.current + dt * speed) % dur;
      simTimeRef.current = next;
      setSimTime(next);
    }, 125);
    return () => clearInterval(id);
  }, [isPlaying, showSplash, speed, chapter]);

  const updateLab = (patch: Partial<LabState>) => {
    setLabState((prev) => ({ ...prev, ...patch }));
  };

  const handleSelectChapter = (id: ChapterId) => {
    const def = getDefaultSceneForChapter(id);
    setChapter(id);
    setActiveScene(def);
    setPresetTrigger((n) => n + 1);
    simTimeRef.current = id === 5 || id === 6 ? 4 : 18;
    setSimTime(simTimeRef.current);
  };

  const handleTriggerRupture = () => {
    setLabState((prev) => ({
      ...prev,
      ruptureTriggered: true,
      ruptureTime: prev.ruptureTime + 1,
    }));
  };

  const handleCanvasGuess = (x: number, y: number, z: number, surface: 'top' | 'side') => {
    if (labState.guessMode === 'episenter' && surface === 'top') {
      updateLab({ epicenterGuess: { x, y: 0, z, depthKm: 0 } });
    } else if (labState.guessMode === 'hiposenter') {
      const depthKm = Math.max(5, Math.min(50, 5 + ((-y - 0.35) / 3.45) * 45));
      updateLab({ hypocenterGuess: { x, y, z, depthKm } });
    }
  };

  const handlePickPhase = (stationId: string, timeSec: number) => {
    setLabState((prev) => {
      const current = prev.picks[stationId] || { stationId, pTime: null, sTime: null };
      const updated =
        prev.pickingTool === 'P'
          ? { ...current, pTime: timeSec }
          : { ...current, sTime: timeSec };
      return {
        ...prev,
        picks: { ...prev.picks, [stationId]: updated },
      };
    });
  };

  const handleResetPicks = () => {
    updateLab({
      picks: {
        MNSI: { stationId: 'MNSI', pTime: null, sTime: null },
        LHMI: { stationId: 'LHMI', pTime: null, sTime: null },
        BKNI: { stationId: 'BKNI', pTime: null, sTime: null },
        BSI: { stationId: 'BSI', pTime: null, sTime: null },
      },
      showTriangulationHint: false,
    });
  };

  return (
    <div
      className={`flex flex-col bg-[#070b12] text-slate-100 ${
        showSplash ? 'h-dvh overflow-hidden' : 'min-h-screen lg:h-screen lg:overflow-hidden'
      }`}
    >
      <Header
        activeChapter={chapter}
        onSelectChapter={handleSelectChapter}
        showLabels={showLabels}
        onToggleLabels={() => setShowLabels((s) => !s)}
        onOpenGlossary={() => setGlossaryOpen(true)}
      />

      {/* Area Kerja Utama Split-Screen (55% 3D Kiri / 45% Buku Kanan untuk kenyamanan baca) */}
      <main className="flex min-h-0 flex-1 flex-col lg:flex-row">
        <div className="relative h-[44vh] min-h-[280px] w-full lg:h-full lg:w-[55%] min-w-0 shrink-0 lg:shrink">
          {!showSplash ? (
            <Suspense fallback={<div className="h-full w-full bg-[#dce5e8]" aria-hidden="true" />}>
              <SeismologyViewport
                chapter={chapter}
                labGroup={activeScene.labGroup}
                variant={activeScene.variant}
                choices={getLocalizedChapterSceneChoices(chapter, lang)}
                onSelectScene={(labGroup, variant) => {
                  setActiveScene({ labGroup, variant });
                  setPresetTrigger((n) => n + 1);
                }}
                labState={labState}
                presetTrigger={presetTrigger}
                showLabels={showLabels}
                isPlaying={isPlaying}
                simTimeRef={simTimeRef}
                onCanvasGuess={handleCanvasGuess}
              />
            </Suspense>
          ) : (
            <div className="h-full w-full bg-[#dce5e8]" aria-hidden="true" />
          )}
        </div>

        <div className="flex-1 min-h-[360px] lg:min-h-0 w-full lg:h-full lg:w-[45%] min-w-0">
          <BookPanel
            chapter={chapter}
            labGroup={activeScene.labGroup}
            activeTab={activeTab}
            onChangeTab={setActiveTab}
            onSelectChapter={handleSelectChapter}
            labState={labState}
            onUpdateState={updateLab}
            onTriggerRupture={handleTriggerRupture}
            onResetBab1={() =>
              updateLab({
                ruptureTriggered: false,
                stressLevel: 45,
                epicenterGuess: null,
                hypocenterGuess: null,
                guessMode: 'off',
              })
            }
            onPickReset={handleResetPicks}
          />
        </div>
      </main>

      {/* Konsol Seismogram Bawah (muncul otomatis pada Bab 2 hingga Bab 17) */}
      {chapter >= 2 && (
        <SeismogramConsole
          chapter={chapter}
          labGroup={activeScene.labGroup}
          labState={labState}
          isPlaying={isPlaying}
          onTogglePlay={() => setIsPlaying((p) => !p)}
          onResetTime={() => {
            simTimeRef.current = 0;
            setSimTime(0);
          }}
          speed={speed}
          onChangeSpeed={setSpeed}
          simTime={simTime}
          onScrub={(t) => {
            simTimeRef.current = t;
            setSimTime(t);
          }}
          onPickPhase={handlePickPhase}
        />
      )}

      <GlossaryModal
        open={glossaryOpen}
        onClose={() => setGlossaryOpen(false)}
        onJumpToChapter={handleSelectChapter}
      />

      {showSplash && <SplashScreen onFinished={handleSplashFinished} />}
    </div>
  );
}
