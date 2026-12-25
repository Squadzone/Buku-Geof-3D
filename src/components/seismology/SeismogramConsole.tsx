import { useEffect, useMemo, useRef, useState } from 'react';
import { Pause, Play, RotateCcw, ZoomIn, ZoomOut } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { translateSeismoLabel } from '../../i18n/dynamicText';
import { buildChapterSeismograms, computePetersonPsd } from '../../physics/seismology';
import type { ChapterId, LabGroupId, LabState } from '../../types';

interface Props {
  chapter: ChapterId;
  labGroup: LabGroupId;
  labState: LabState;
  isPlaying: boolean;
  onTogglePlay: () => void;
  onResetTime: () => void;
  speed: number;
  onChangeSpeed: (s: number) => void;
  simTime: number;
  onScrub: (t: number) => void;
  onPickPhase: (stationId: string, timeSec: number) => void;
}

export function SeismogramConsole({
  chapter,
  labGroup,
  labState,
  isPlaying,
  onTogglePlay,
  onResetTime,
  speed,
  onChangeSpeed,
  simTime,
  onScrub,
  onPickPhase,
}: Props) {
  const { lang } = useLanguage();
  const isEn = lang === 'en';
  const [viewMode, setViewMode] = useState<'trace' | 'psd'>('trace');
  const [zoom, setZoom] = useState(1);
  const [panFrac, setPanFrac] = useState(0); // 0..1
  const [hoverInfo, setHoverInfo] = useState<{ x: number; y: number; time: number; amp: number; ch: string } | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const seismo = useMemo(() => buildChapterSeismograms(chapter, labState), [chapter, labState]);
  const psdData = useMemo(
    () =>
      computePetersonPsd(
        labState.bedrockType,
        labState.coastDistanceKm,
        labState.roadDistanceKm,
        labState.vaultDepthM
      ),
    [labState.bedrockType, labState.coastDistanceKm, labState.roadDistanceKm, labState.vaultDepthM]
  );

  // Clamp pan when zoom changes
  useEffect(() => {
    const maxPan = Math.max(0, 1 - 1 / zoom);
    if (panFrac > maxPan) setPanFrac(maxPan);
  }, [zoom, panFrac]);

  // Reset view mode when changing chapter (default PSD on Bab 4 Derau & Bab 7 Situs/Vault)
  useEffect(() => {
    if (chapter === 4 || chapter === 7) setViewMode('psd');
    else setViewMode('trace');
    setZoom(1);
    setPanFrac(0);
  }, [chapter, labGroup]);

  const dur = seismo.durationSec;
  const visibleDur = dur / zoom;
  const tStart = panFrac * dur;
  const tEnd = Math.min(dur, tStart + visibleDur);

  // Render HTML5 Canvas multi-channel seismogram OR PSD spectrum
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(320, Math.floor(rect.width));
    const h = Math.max(120, Math.floor(rect.height));
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.scale(dpr, dpr);

    // Warm soft cream chart paper (nyaman di mata, tidak silau)
    ctx.fillStyle = '#fbfaf6';
    ctx.fillRect(0, 0, w, h);

    // Subtle crisp frame border
    ctx.strokeStyle = '#d3cfc3';
    ctx.lineWidth = 1;
    ctx.strokeRect(0.5, 0.5, w - 1, h - 1);

    const toPrintColor = (c: string): string => {
      const lower = c.toLowerCase();
      if (lower.includes('38bdf8') || lower.includes('0ea5e9') || lower.includes('60a5fa')) return '#1b667d';
      if (lower.includes('f43f5e') || lower.includes('ef4444')) return '#a43234';
      if (lower.includes('34d399') || lower.includes('10b981')) return '#1d6346';
      if (lower.includes('f59e0b') || lower.includes('fbbf24') || lower.includes('eab308')) return '#1f2b33';
      if (lower.includes('cbd5e1') || lower.includes('e2e8f0') || lower.includes('94a3b8') || lower.includes('f8fafc')) return '#2b3942';
      if (lower.includes('a78bfa') || lower.includes('c084fc')) return '#5a4278';
      return '#1f2b33';
    };

    if (viewMode === 'psd') {
      const padL = 52;
      const padR = 16;
      const padT = 16;
      const padB = 26;
      const pw = w - padL - padR;
      const ph = h - padT - padB;
      const mapX = (per: number) => padL + ((Math.log10(per) + 1) / 4) * pw;
      const mapY = (db: number) => padT + ((-85 - db) / 110) * ph;

      ctx.strokeStyle = '#c8d1d4';
      ctx.lineWidth = 1;
      [-90, -110, -130, -150, -170, -190].forEach((db) => {
        const y = mapY(db);
        ctx.beginPath();
        ctx.moveTo(padL, y);
        ctx.lineTo(w - padR, y);
        ctx.stroke();
        ctx.fillStyle = '#384b56';
        ctx.font = '10px IBM Plex Mono, monospace';
        ctx.textAlign = 'right';
        ctx.fillText(`${db}`, padL - 6, y + 3);
      });
      [0.1, 1, 10, 100, 1000].forEach((per) => {
        const x = mapX(per);
        ctx.beginPath();
        ctx.moveTo(x, padT);
        ctx.lineTo(x, h - padB);
        ctx.stroke();
        ctx.fillStyle = '#384b56';
        ctx.textAlign = 'center';
        ctx.fillText(`${per}s`, x, h - 8);
      });

      const drawLine = (vals: number[], color: string, dash: number[] = []) => {
        ctx.save();
        ctx.strokeStyle = color;
        ctx.lineWidth = 2;
        ctx.setLineDash(dash);
        ctx.beginPath();
        vals.forEach((v, i) => {
          const x = mapX(psdData.periods[i]);
          const y = mapY(v);
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        });
        ctx.stroke();
        ctx.restore();
      };

      drawLine(psdData.nhnmDb, '#9e2a2b');
      drawLine(psdData.nlnmDb, '#1b5f82');
      drawLine(psdData.stationDb, '#1a242b', [6, 3]);

      ctx.font = '600 10px IBM Plex Sans, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillStyle = '#9e2a2b';
      ctx.fillText(isEn ? 'NHNM (High Noise)' : 'NHNM (Batas Bising)', padL + 8, padT + 12);
      ctx.fillStyle = '#1b5f82';
      ctx.fillText(isEn ? 'NLNM (Low Noise)' : 'NLNM (Batas Tenang)', padL + 135, padT + 12);
      ctx.fillStyle = '#1a242b';
      ctx.fillText(isEn ? 'Active Station (dB)' : 'Stasiun Aktif (dB)', padL + 265, padT + 12);
      return;
    }

    // Multi-channel time-series rendering
    const padL = 132;
    const padR = 14;
    const padT = 8;
    const padB = 22;
    const plotW = w - padL - padR;
    const plotH = h - padT - padB;
    const nCh = seismo.channels.length;
    const rowH = plotH / nCh;

    // Vertical time ticks matching the printed manual inset
    const tickStep = visibleDur > 35 ? 10 : visibleDur > 15 ? 5 : 2;
    ctx.strokeStyle = '#e3e0d7';
    ctx.lineWidth = 1;
    ctx.font = '10px IBM Plex Mono, monospace';
    ctx.fillStyle = '#53646e';
    ctx.textAlign = 'center';
    for (let t = Math.ceil(tStart / tickStep) * tickStep; t <= tEnd; t += tickStep) {
      const x = padL + ((t - tStart) / visibleDur) * plotW;
      ctx.beginPath();
      ctx.moveTo(x, padT);
      ctx.lineTo(x, h - padB);
      ctx.stroke();
      ctx.fillText(`${t.toFixed(0)}s`, x, h - 6);
    }

    // Channel rows
    seismo.channels.forEach((ch, idx) => {
      const yMid = padT + rowH * (idx + 0.5);
      const printColor = toPrintColor(ch.color);
      ctx.strokeStyle = '#d8d4c9';
      ctx.beginPath();
      ctx.moveTo(padL, yMid);
      ctx.lineTo(w - padR, yMid);
      ctx.stroke();

      ctx.textAlign = 'left';
      ctx.fillStyle = printColor;
      ctx.font = '600 11px IBM Plex Sans, sans-serif';
      ctx.fillText(translateSeismoLabel(ch.label, lang).slice(0, 24), 8, yMid - 2);
      if (ch.sublabel) {
        ctx.fillStyle = '#4a5e69';
        ctx.font = '10px IBM Plex Mono, monospace';
        ctx.fillText(translateSeismoLabel(ch.sublabel, lang), 8, yMid + 11);
      }

      const iStart = Math.max(0, Math.floor(tStart * seismo.sampleRateHz));
      const iEnd = Math.min(ch.samples.length - 1, Math.ceil(tEnd * seismo.sampleRateHz));
      let peak = 0.01;
      for (let i = 0; i < ch.samples.length; i++) {
        const a = Math.abs(ch.samples[i]);
        if (a > peak) peak = a;
      }
      const scaleY = (rowH * 0.41) / peak;

      // Crisp pen-recorder trace line
      ctx.strokeStyle = idx === 0 ? '#1b242a' : printColor;
      ctx.lineWidth = 1.15;
      ctx.beginPath();
      for (let i = iStart; i <= iEnd; i++) {
        const t = i / seismo.sampleRateHz;
        const x = padL + ((t - tStart) / visibleDur) * plotW;
        const y = yMid - ch.samples[i] * scaleY;
        if (i === iStart) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Phase markers (P, PP, S, SS, PcP) printed crisply like NMSOP cover
      if (ch.markers) {
        let lastLabelX = -999;
        let staggerRow = 0;
        for (const m of ch.markers) {
          if (m.time < tStart || m.time > tEnd) continue;
          const mx = padL + ((m.time - tStart) / visibleDur) * plotW;
          if (mx - lastLabelX < 28) {
            staggerRow = (staggerRow + 1) % 3;
          } else {
            staggerRow = 0;
          }
          lastLabelX = mx;

          const mCol = toPrintColor(m.color);
          ctx.strokeStyle = mCol;
          ctx.lineWidth = m.userPick ? 1.8 : 1.05;
          ctx.beginPath();
          ctx.moveTo(mx, padT + rowH * idx + 3);
          ctx.lineTo(mx, padT + rowH * (idx + 1) - 3);
          ctx.stroke();

          ctx.fillStyle = '#141c21';
          ctx.font = 'bold 9.5px IBM Plex Mono, monospace';
          ctx.textAlign = 'left';
          ctx.fillText(translateSeismoLabel(m.label, lang), mx + 3, padT + rowH * idx + 11 + staggerRow * 10);
        }
      }
    });

    // Playhead cursor (signature GFZ teal-blue stripe color)
    const playT = Math.min(dur, Math.max(0, simTime));
    if (playT >= tStart && playT <= tEnd) {
      const px = padL + ((playT - tStart) / visibleDur) * plotW;
      ctx.strokeStyle = '#2b6e91';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(px, padT);
      ctx.lineTo(px, h - padB);
      ctx.stroke();
    }

    // Hover Crosshair
    if (hoverInfo && hoverInfo.x >= padL && hoverInfo.x <= w - padR) {
      ctx.strokeStyle = 'rgba(26, 36, 43, 0.42)';
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(hoverInfo.x, padT);
      ctx.lineTo(hoverInfo.x, h - padB);
      ctx.stroke();
      ctx.setLineDash([]);
    }
  }, [seismo, viewMode, psdData, tStart, tEnd, visibleDur, simTime, hoverInfo, dur, lang, isEn]);

  const handlePointerMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (viewMode !== 'trace' || !canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const padL = 132;
    const padR = 14;
    if (x < padL || x > rect.width - padR) {
      setHoverInfo(null);
      return;
    }
    const time = tStart + ((x - padL) / (rect.width - padL - padR)) * visibleDur;
    const rowIdx = Math.max(
      0,
      Math.min(seismo.channels.length - 1, Math.floor(((y - 8) / (rect.height - 30)) * seismo.channels.length))
    );
    const ch = seismo.channels[rowIdx];
    const sIdx = Math.min(ch.samples.length - 1, Math.max(0, Math.round(time * seismo.sampleRateHz)));
    setHoverInfo({ x, y, time, amp: ch.samples[sIdx] ?? 0, ch: ch.id });
  };

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (viewMode !== 'trace' || !canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const padL = 132;
    const padR = 14;
    if (x < padL || x > rect.width - padR) return;
    const time = tStart + ((x - padL) / (rect.width - padL - padR)) * visibleDur;

    if (chapter === 11 && labState.pickingTool !== 'none') {
      const rowIdx = Math.max(
        0,
        Math.min(seismo.channels.length - 1, Math.floor(((y - 8) / (rect.height - 30)) * seismo.channels.length))
      );
      const ch = seismo.channels[rowIdx];
      onPickPhase(ch.id, Number(time.toFixed(2)));
    } else {
      onScrub(time);
    }
  };

  return (
    <section
      aria-label={isEn ? 'Multi-Channel Seismogram Console' : 'Konsol Seismogram Multi-Kanal'}
      className="flex h-[242px] shrink-0 flex-col border-t border-[#1f2d42] bg-[#0b1220]"
    >
      {/* Toolbar Atas Konsol */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#172235] px-3 py-1.5 text-xs">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setViewMode('trace')}
            className={`rounded px-2.5 py-1 font-medium cursor-pointer ${
              viewMode === 'trace'
                ? 'bg-amber-500/20 text-amber-200 border border-amber-500/50'
                : 'text-slate-400 border border-transparent hover:text-slate-100'
            }`}
          >
            {isEn ? 'Multi-Channel Seismogram' : 'Seismogram Multi-Kanal'}
          </button>
          <button
            type="button"
            onClick={() => setViewMode('psd')}
            className={`rounded px-2.5 py-1 font-medium cursor-pointer ${
              viewMode === 'psd'
                ? 'bg-sky-500/20 text-sky-200 border border-sky-500/50'
                : 'text-slate-400 border border-transparent hover:text-slate-100'
            }`}
          >
            {isEn ? 'PSD Spectrum (Peterson)' : 'Spektrum PSD (Peterson)'}
          </button>
          {chapter === 11 && labState.pickingTool !== 'none' && (
            <span className="ml-2 text-[11px] font-medium text-amber-300">
              {isEn
                ? `Active Mode: Click a channel to pick ${labState.pickingTool}`
                : `Mode Aktif: Klik kanal untuk Tandai ${labState.pickingTool}`}
            </span>
          )}
        </div>

        {/* Zoom, Pan, dan Crosshair Readout */}
        <div className="flex items-center gap-2">
          {hoverInfo && viewMode === 'trace' && (
            <span className="hidden sm:inline font-mono text-[11px] text-slate-300 tabular-nums">
              {hoverInfo.ch} · t={hoverInfo.time.toFixed(2)} {isEn ? 's' : 'dtk'} · amp={hoverInfo.amp.toFixed(2)}
            </span>
          )}
          {viewMode === 'trace' && (
            <>
              <button
                type="button"
                onClick={() => setZoom((z) => Math.max(1, Number((z / 1.5).toFixed(2))))}
                aria-label={isEn ? 'Zoom out horizontally' : 'Perkecil zoom horizontal'}
                className="rounded border border-[#1f2d42] bg-[#0f1623] p-1 text-slate-300 hover:text-white cursor-pointer"
              >
                <ZoomOut className="h-3.5 w-3.5" />
              </button>
              <span className="font-mono text-[11px] text-slate-400 tabular-nums">{zoom.toFixed(1)}×</span>
              <button
                type="button"
                onClick={() => setZoom((z) => Math.min(8, Number((z * 1.5).toFixed(2))))}
                aria-label={isEn ? 'Zoom in horizontally' : 'Perbesar zoom horizontal'}
                className="rounded border border-[#1f2d42] bg-[#0f1623] p-1 text-slate-300 hover:text-white cursor-pointer"
              >
                <ZoomIn className="h-3.5 w-3.5" />
              </button>
              {zoom > 1 && (
                <input
                  type="range"
                  aria-label={isEn ? 'Pan time window' : 'Geser jendela waktu'}
                  min={0}
                  max={Math.max(0.01, 1 - 1 / zoom)}
                  step={0.01}
                  value={panFrac}
                  onChange={(e) => setPanFrac(Number(e.target.value))}
                  className="obs-slider w-20"
                />
              )}
            </>
          )}
        </div>
      </div>

      {/* Kanvas Gelombang */}
      <div className="relative flex-1 min-h-0">
        <canvas
          ref={canvasRef}
          onMouseMove={handlePointerMove}
          onMouseLeave={() => setHoverInfo(null)}
          onClick={handleCanvasClick}
          className="h-full w-full cursor-crosshair block"
          data-testid="seismogram-canvas"
        />
      </div>

      {/* Bar Kontrol Waktu Simulasi */}
      <div className="flex items-center gap-3 border-t border-[#172235] bg-[#0f1623] px-3 py-1.5 text-xs">
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={onTogglePlay}
            aria-label={isPlaying ? (isEn ? 'Pause simulation' : 'Jeda simulasi') : (isEn ? 'Play simulation' : 'Putar simulasi')}
            className="flex items-center gap-1 rounded border border-amber-500/60 bg-amber-500/15 px-2.5 py-1 font-medium text-amber-200 hover:bg-amber-500/25 cursor-pointer"
          >
            {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            <span>{isPlaying ? (isEn ? 'Pause' : 'Jeda') : (isEn ? 'Play' : 'Putar')}</span>
          </button>
          <button
            type="button"
            onClick={onResetTime}
            aria-label={isEn ? 'Reset simulation time' : 'Reset waktu simulasi'}
            className="rounded border border-[#1f2d42] bg-[#0b1220] p-1.5 text-slate-300 hover:text-white cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="flex items-center gap-1">
          {[0.2, 0.5, 1, 2].map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => onChangeSpeed(s)}
              className={`rounded px-1.5 py-0.5 font-mono text-[11px] tabular-nums cursor-pointer ${
                speed === s
                  ? 'bg-sky-500/25 text-sky-200 border border-sky-500/50'
                  : 'text-slate-400 border border-transparent hover:text-slate-200'
              }`}
            >
              {s}×
            </button>
          ))}
        </div>

        <div className="flex flex-1 items-center gap-2 min-w-0">
          <input
            type="range"
            aria-label={isEn ? 'Simulation time scrubber' : 'Penggeser waktu simulasi'}
            min={0}
            max={dur}
            step={0.1}
            value={Math.min(dur, simTime)}
            onChange={(e) => onScrub(Number(e.target.value))}
            className="obs-slider flex-1"
          />
          <span className="font-mono text-[11px] text-amber-300 tabular-nums shrink-0 whitespace-nowrap min-w-[82px] text-right">
            {Math.min(dur, simTime).toFixed(1)} / {dur} s
          </span>
        </div>
      </div>
    </section>
  );
}
