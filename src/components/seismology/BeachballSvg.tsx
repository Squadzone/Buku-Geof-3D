import { useEffect, useMemo, useRef } from 'react';
import { useLanguage } from '../../i18n/LanguageContext';
import { computeFocalPolarity, DEG_TO_RAD } from '../../physics/seismology';

interface Props {
  strikeDeg: number;
  dipDeg: number;
  rakeDeg: number;
  size?: number;
}

const SAMPLE_STATIONS = [
  { id: 'S1', az: 20, ih: 62 },
  { id: 'S2', az: 75, ih: 55 },
  { id: 'S3', az: 140, ih: 65 },
  { id: 'S4', az: 210, ih: 58 },
  { id: 'S5', az: 265, ih: 60 },
  { id: 'S6', az: 325, ih: 52 },
];

export function BeachballSvg({ strikeDeg, dipDeg, rakeDeg, size = 160 }: Props) {
  const { lang } = useLanguage();
  const en = lang === 'en';
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const res = 220;
    canvas.width = res;
    canvas.height = res;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const img = ctx.createImageData(res, res);
    const half = res / 2;
    const radPx = res * 0.46;

    for (let py = 0; py < res; py++) {
      const ny = (py - half) / radPx;
      for (let px = 0; px < res; px++) {
        const nx = (px - half) / radPx;
        const r = Math.hypot(nx, ny);
        const idx = (py * res + px) * 4;
        if (r > 1) {
          img.data[idx + 3] = 0;
          continue;
        }
        const ihRad = 2 * Math.asin(Math.min(1, r / Math.SQRT2));
        const takeoffDeg = (ihRad * 180) / Math.PI;
        const azDeg = (Math.atan2(nx, -ny) * 180) / Math.PI;
        const pol = computeFocalPolarity(strikeDeg, dipDeg, rakeDeg, azDeg, takeoffDeg);
        if (Math.abs(pol) < 0.025) {
          img.data[idx] = 15;
          img.data[idx + 1] = 23;
          img.data[idx + 2] = 42;
        } else if (pol >= 0) {
          img.data[idx] = 212;
          img.data[idx + 1] = 48;
          img.data[idx + 2] = 68;
        } else {
          img.data[idx] = 226;
          img.data[idx + 1] = 232;
          img.data[idx + 2] = 240;
        }
        img.data[idx + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
  }, [strikeDeg, dipDeg, rakeDeg]);

  const stations = useMemo(() => {
    return SAMPLE_STATIONS.map((s) => {
      const r = Math.SQRT2 * Math.sin((s.ih * DEG_TO_RAD) / 2);
      const x = 50 + r * Math.sin(s.az * DEG_TO_RAD) * 46;
      const y = 50 - r * Math.cos(s.az * DEG_TO_RAD) * 46;
      const pol = computeFocalPolarity(strikeDeg, dipDeg, rakeDeg, s.az, s.ih);
      return { ...s, x, y, comp: pol >= 0 };
    });
  }, [strikeDeg, dipDeg, rakeDeg]);

  return (
    <div className="flex flex-col items-center gap-1.5">
      <div className="relative" style={{ width: size, height: size }}>
        <canvas
          ref={canvasRef}
          className="h-full w-full block"
          aria-hidden="true"
        />
        <svg
          viewBox="0 0 100 100"
          className="pointer-events-none absolute inset-0 h-full w-full"
          role="img"
          aria-label={en ? 'Focal Mechanism Beachball Diagram' : 'Diagram Beachball Mekanisme Fokus'}
        >
          <circle cx="50" cy="50" r="46" fill="none" stroke="#475a66" strokeWidth="1.25" />
          <text x="50" y="3.5" textAnchor="middle" fill="#1b4e6a" fontSize="4.6" fontWeight="700" fontFamily="IBM Plex Mono">
            {en ? 'N' : 'U'}
          </text>
          {stations.map((st) => (
            <g key={st.id} transform={`translate(${st.x}, ${st.y})`}>
              <circle
                r="4.0"
                fill={st.comp ? '#7f1d1d' : '#0f172a'}
                stroke={st.comp ? '#fecaca' : '#cbd5e1'}
                strokeWidth="0.9"
              />
              <text
                y="1.6"
                textAnchor="middle"
                fill={st.comp ? '#fff1f2' : '#f8fafc'}
                fontSize="5"
                fontWeight="700"
                fontFamily="IBM Plex Mono"
              >
                {st.comp ? '+' : '−'}
              </text>
            </g>
          ))}
        </svg>
      </div>
      <div className="flex items-center gap-3 text-[11px] text-slate-400">
        <span className="flex items-center gap-1">
          <span className="inline-block h-2.5 w-2.5 rounded-sm bg-[#d43044]" />
          {en ? 'Compression (+)' : 'Kompresi (+)'}
        </span>
        <span className="flex items-center gap-1">
          <span className="inline-block h-2.5 w-2.5 rounded-sm bg-[#e2e8f0] border border-[#6f8590]" />
          {en ? 'Dilatation (−)' : 'Dilatasi (−)'}
        </span>
      </div>
    </div>
  );
}
