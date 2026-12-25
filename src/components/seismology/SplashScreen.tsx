import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../../i18n/LanguageContext';

interface Props {
  onFinished: () => void;
}

/**
 * Splash screen pembuka bertema observatorium seismologi (NMSOP-2).
 * Menampilkan ilustrasi animasi informatif tentang interior Bumi, penjalaran fase IASPEI,
 * sensor broadband 3-komponen, mekanisme fokus (beachball), dan rekaman seismogram multi-fase
 * tanpa tombol lewati serta durasi tayang yang nyaman dibaca.
 */
export function SplashScreen({ onFinished }: Props) {
  const { lang } = useLanguage();
  const en = lang === 'en';
  const [fading, setFading] = useState(false);
  const onFinishedRef = useRef(onFinished);
  const dismissedRef = useRef(false);
  onFinishedRef.current = onFinished;

  const dismissNow = () => {
    if (dismissedRef.current) return;
    dismissedRef.current = true;
    setFading(true);
    window.setTimeout(() => onFinishedRef.current(), 280);
  };

  useEffect(() => {
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';

    const FADE_AT_MS = 5000;
    const DONE_AT_MS = 5350;
    const startMs = Date.now();
    let finished = false;

    const finishOnce = () => {
      if (finished || dismissedRef.current) return;
      finished = true;
      dismissedRef.current = true;
      onFinishedRef.current();
    };

    const checkWallClock = () => {
      if (finished || dismissedRef.current) return;
      const elapsed = Date.now() - startMs;
      if (elapsed >= FADE_AT_MS) {
        setFading(true);
      }
      if (elapsed >= DONE_AT_MS) {
        finishOnce();
      }
    };

    const fadeTimer = window.setTimeout(() => {
      if (!dismissedRef.current) setFading(true);
    }, FADE_AT_MS);
    const doneTimer = window.setTimeout(finishOnce, DONE_AT_MS);
    const watchdogTimer = window.setInterval(checkWallClock, 100);

    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        checkWallClock();
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ' || e.key === 'Escape') {
        dismissNow();
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);
    window.addEventListener('pageshow', checkWallClock);
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(doneTimer);
      window.clearInterval(watchdogTimer);
      document.removeEventListener('visibilitychange', handleVisibility);
      window.removeEventListener('pageshow', checkWallClock);
      window.removeEventListener('keydown', handleKeyDown);
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
    };
  }, []);

  return (
    <div
      onClick={dismissNow}
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-between overflow-hidden overscroll-none touch-none bg-[#163a4a] px-4 py-5 sm:px-6 sm:py-8 text-[#f6f8f7] transition-opacity duration-300 ease-out ${
        fading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      style={{
        background:
          'radial-gradient(circle at 50% 35%, #215368 0%, #163a4a 54%, #0e2733 100%)',
      }}
      role="status"
      aria-live="polite"
      aria-label={en ? 'Loading Buku Geof 3D' : 'Memuat Buku Geof 3D'}
      data-testid="splash-screen"
    >
      <div className="h-1 shrink-0" aria-hidden="true" />

      {/* Konten Utama Splash Screen */}
      <div className="flex w-full max-w-2xl flex-col items-center text-center">
        {/* Diagram Animasi Informatif: Interior Bumi + Sinar IASPEI + Stasiun & Sensor + Beachball */}
        <div className="w-full max-w-[556px] overflow-hidden rounded-xl border border-[#2f6074] bg-[#0e2833]/75 px-3 py-2.5 sm:px-4 sm:py-3 shadow-lg">
          <svg
            viewBox="0 0 556 222"
            className="h-auto w-full"
            aria-hidden="true"
          >
            <defs>
              <radialGradient id="spMantle" cx="42%" cy="35%" r="62%">
                <stop offset="0%" stopColor="#2f8aa3" />
                <stop offset="100%" stopColor="#164658" />
              </radialGradient>
              <radialGradient id="spOuterCore" cx="50%" cy="46%" r="55%">
                <stop offset="0%" stopColor="#e58d48" />
                <stop offset="100%" stopColor="#b5591f" />
              </radialGradient>
              <radialGradient id="spInnerCore" cx="48%" cy="45%" r="55%">
                <stop offset="0%" stopColor="#fff3dc" />
                <stop offset="100%" stopColor="#ecc188" />
              </radialGradient>
              <clipPath id="spEarthClip">
                <circle cx="146" cy="116" r="74" />
              </clipPath>
            </defs>

            {/* Judul Kecil Diagram di pojok kiri atas agar tidak bertabrakan dengan cincin gelombang */}
            <text
              x="8"
              y="15"
              textAnchor="start"
              fill="#9fd5e3"
              fontSize="8.8"
              fontWeight="600"
              fontFamily="IBM Plex Mono, monospace"
            >
              {en ? 'AK135 / PREM MODEL' : 'MODEL AK135 / PREM'}
            </text>

            {/* Cincin gelombang P (biru) dan S (terakota) merambat dari hiposenter */}
            <circle cx="146" cy="42" r="13" fill="none" stroke="#7fd3e5" strokeWidth="1.8" className="splash-ring-p" />
            <circle cx="146" cy="42" r="13" fill="none" stroke="#e99a5a" strokeWidth="1.6" className="splash-ring-s" />

            {/* Penampang Lapisan Bumi */}
            <g clipPath="url(#spEarthClip)">
              <circle cx="146" cy="116" r="74" fill="url(#spMantle)" />
              <circle cx="146" cy="116" r="43" fill="url(#spOuterCore)" />
              <circle cx="146" cy="116" r="19.5" fill="url(#spInnerCore)" />

              {/* Busur zona bayangan S (S-wave shadow 103°–180°) */}
              <path
                d="M 75 134 A 74 74 0 0 0 217 134"
                fill="none"
                stroke="#f0a265"
                strokeWidth="3.4"
                strokeDasharray="3 3"
                opacity="0.45"
              />

              {/* Sinar Gelombang P langsung ke Stasiun (65°) */}
              <path
                d="M 146 42 Q 178 76 213 84"
                fill="none"
                stroke="#8be4f6"
                strokeWidth="2.2"
                strokeLinecap="round"
                className="splash-ray"
              />
              {/* Sinar Gelombang S ke Stasiun (65°) */}
              <path
                d="M 146 42 Q 171 82 213 84"
                fill="none"
                stroke="#f3a668"
                strokeWidth="1.8"
                strokeLinecap="round"
                className="splash-ray"
                style={{ animationDelay: '0.28s' }}
              />
              {/* Pantulan Inti PcP */}
              <path
                d="M 146 42 L 123 80 L 82 82"
                fill="none"
                stroke="#bfeef7"
                strokeWidth="1.5"
                strokeLinecap="round"
                className="splash-ray"
                style={{ animationDelay: '0.45s' }}
              />
              {/* Sinar Inti PKIKP */}
              <path
                d="M 146 42 Q 134 98 146 190"
                fill="none"
                stroke="#fff0d4"
                strokeWidth="1.8"
                strokeLinecap="round"
                className="splash-ray-core"
              />
            </g>

            {/* Batas Kerak Luar & Orbit Azimut */}
            <circle cx="146" cy="116" r="74" fill="none" stroke="#9ad4e3" strokeWidth="2.1" />
            <circle
              cx="146"
              cy="116"
              r="87"
              fill="none"
              stroke="#5fa4b8"
              strokeWidth="0.9"
              strokeDasharray="2 4"
              opacity="0.42"
            />

            {/* Titik Hiposenter/Episenter & Label */}
            <circle cx="146" cy="42" r="5.6" fill="#d96e2c" stroke="#fff6ea" strokeWidth="2" />
            <text x="157" y="38" fill="#ffd8b4" fontSize="8.5" fontWeight="600" fontFamily="IBM Plex Sans, sans-serif">
              {en ? 'Focus 0°' : 'Fokus 0°'}
            </text>

            {/* Label Lapisan Bumi Kiri */}
            <text x="58" y="92" textAnchor="end" fill="#9fd5e3" fontSize="8.5" fontWeight="600">
              {en ? 'Mantle' : 'Mantel'}
            </text>
            <line x1="61" y1="89" x2="88" y2="89" stroke="#5ca3b8" strokeWidth="0.8" />

            <text x="58" y="117" textAnchor="end" fill="#f3b27a" fontSize="8.5" fontWeight="600">
              {en ? 'Outer Core' : 'Inti Luar'}
            </text>
            <text x="58" y="126" textAnchor="end" fill="#cf996e" fontSize="7.2">
              {en ? 'Liquid (CMB)' : 'Cair (CMB)'}
            </text>
            <line x1="61" y1="115" x2="104" y2="115" stroke="#d5874a" strokeWidth="0.8" />

            <text x="58" y="149" textAnchor="end" fill="#fff0d2" fontSize="8.5" fontWeight="600">
              {en ? 'Inner Core' : 'Inti Dalam'}
            </text>
            <line x1="61" y1="146" x2="132" y2="126" stroke="#ecd09d" strokeWidth="0.8" />

            {/* Label Fase Sinar */}
            <text x="182" y="61" fill="#8be4f6" fontSize="8.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
              P, S
            </text>
            <text x="100" y="68" fill="#bfeef7" fontSize="8" fontWeight="600" fontFamily="IBM Plex Mono, monospace">
              PcP
            </text>
            <text x="146" y="210" textAnchor="middle" fill="#ffe6bf" fontSize="8" fontWeight="600" fontFamily="IBM Plex Mono, monospace">
              {en ? 'PKIKP · S Shadow 103°–180°' : 'PKIKP · Bayangan S 103°–180°'}
            </text>

            {/* Stasiun Pengamat di Δ = 65° + Garis Telemetri Animasi */}
            <g transform="translate(213, 84)">
              <rect x="-5" y="-5" width="10" height="10" rx="2" fill="#1e6f84" stroke="#f5f3ed" strokeWidth="1.5" />
              <line x1="0" y1="-5" x2="0" y2="-13" stroke="#9ad4e3" strokeWidth="1.2" />
              <circle cx="0" cy="-14" r="2" fill="#7fd3e5" />
            </g>
            <text x="230" y="67" fill="#c8e3eb" fontSize="8.5" fontWeight="600" fontFamily="IBM Plex Mono, monospace">
              Δ=65°
            </text>
            <path
              d="M 220 84 L 285 52"
              fill="none"
              stroke="#7fd3e5"
              strokeWidth="1.5"
              className="splash-telemetry"
            />
            <path
              d="M 220 84 L 285 112"
              fill="none"
              stroke="#e99a5a"
              strokeWidth="1.5"
              className="splash-telemetry"
              style={{ animationDelay: '0.4s' }}
            />
            <path
              d="M 220 84 L 285 172"
              fill="none"
              stroke="#98d6b2"
              strokeWidth="1.5"
              className="splash-telemetry"
              style={{ animationDelay: '0.8s' }}
            />

            {/* KARTU KANAN 1: Sensor Broadband & Digitalisasi */}
            <g transform="translate(289, 26)">
              <rect width="256" height="52" rx="6" fill="#133342" stroke="#31667c" strokeWidth="1" />
              {/* Ikon massa pegas bergerak halus */}
              <g transform="translate(13, 10)">
                <rect x="0" y="27" width="28" height="4" rx="1" fill="#6da9bc" />
                <line x1="4" y1="3" x2="4" y2="27" stroke="#6da9bc" strokeWidth="2" />
                <line x1="4" y1="4" x2="20" y2="4" stroke="#6da9bc" strokeWidth="1.5" />
                <g className="splash-pendulum">
                  <polyline points="17,4 14,8 20,12 14,16 17,19" fill="none" stroke="#8be4f6" strokeWidth="1.3" />
                  <rect x="11" y="18" width="12" height="8" rx="1.5" fill="#d9772c" stroke="#fff3dc" strokeWidth="0.9" />
                </g>
              </g>
              <text x="50" y="21" fill="#f3f6f7" fontSize="9.8" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
                {en ? 'Broadband Sensor & 24-bit ADC' : 'Sensor Pita Lebar & ADC 24-bit'}
              </text>
              <text x="50" y="36" fill="#9fc5d2" fontSize="8.3" fontFamily="IBM Plex Mono, monospace">
                {en ? 'BHZ · BHN · BHE  |  ζ = 0.707' : 'BHZ · BHN · BHE  |  ζ = 0,707'}
              </text>
            </g>

            {/* KARTU KANAN 2: Mekanisme Fokus (Beachball) */}
            <g transform="translate(289, 86)">
              <rect width="256" height="52" rx="6" fill="#133342" stroke="#31667c" strokeWidth="1" />
              {/* Mini Beachball Strike-Slip / Oblique */}
              <g transform="translate(27, 26)">
                <circle r="15.5" fill="#f3f5f1" stroke="#8ab8c7" strokeWidth="1.1" />
                <path d="M 0 0 L 0 -15.5 A 15.5 15.5 0 0 1 15.5 0 Z" fill="#c93b47" />
                <path d="M 0 0 L 0 15.5 A 15.5 15.5 0 0 1 -15.5 0 Z" fill="#c93b47" />
                <circle r="15.5" fill="none" stroke="#8ab8c7" strokeWidth="1.1" />
              </g>
              <text x="50" y="21" fill="#f3f6f7" fontSize="9.8" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
                {en ? 'Focal Mechanism & Moment Mw' : 'Mekanisme Fokus & Magnitudo Mw'}
              </text>
              <text x="50" y="36" fill="#f2b282" fontSize="8.3" fontFamily="IBM Plex Mono, monospace">
                Strike · Dip · Rake  |  Beachball
              </text>
            </g>

            {/* KARTU KANAN 3: Jaringan Array & Mitigasi */}
            <g transform="translate(289, 146)">
              <rect width="256" height="52" rx="6" fill="#133342" stroke="#31667c" strokeWidth="1" />
              {/* Mini Array 5-titik + gelombang datang */}
              <g transform="translate(27, 26)">
                <circle cx="0" cy="0" r="13" fill="none" stroke="#488499" strokeWidth="0.9" strokeDasharray="2 2" />
                <circle cx="0" cy="0" r="2.6" fill="#f0a265" />
                <circle cx="0" cy="-9" r="2.1" fill="#7fd3e5" />
                <circle cx="9" cy="-2" r="2.1" fill="#7fd3e5" />
                <circle cx="6" cy="8" r="2.1" fill="#7fd3e5" />
                <circle cx="-7" cy="7" r="2.1" fill="#7fd3e5" />
                <circle cx="-8" cy="-4" r="2.1" fill="#7fd3e5" />
              </g>
              <text x="50" y="21" fill="#f3f6f7" fontSize="9.2" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
                {en ? 'Arrays, Tomo, Volcano & Tsunami' : 'Array, Tomografi, Gunung Api & Tsunami'}
              </text>
              <text x="50" y="36" fill="#9ed8b6" fontSize="8.1" fontFamily="IBM Plex Mono, monospace">
                {en ? 'FDSN MiniSEED  |  EEWS Alerting' : 'FDSN MiniSEED  |  EEWS Peringatan Dini'}
              </text>
            </g>
          </svg>
        </div>

        {/* Judul & Subjudul */}
        <h1 className="splash-fade-up mt-3 font-display text-2xl font-bold tracking-tight text-[#f8f7f3] sm:text-4xl">
          Buku Geof 3D
        </h1>
        <p
          className="splash-fade-up mt-1 max-w-[320px] sm:max-w-none text-balance text-xs text-[#c8dbe2] sm:text-[15px]"
          style={{ animationDelay: '0.2s' }}
        >
          {en
            ? 'Interactive Seismology Encyclopedia · 24 3D Simulations'
            : 'Ensiklopedia Seismologi Interaktif · 24 Simulasi 3D'}
        </p>

        {/* Pita Rekaman Seismogram Beranimasi Multi-Fase (P, PP, S, LR) */}
        <div
          className="splash-fade-up mt-3.5 w-full max-w-[556px] rounded-xl border border-[#32657a] bg-[#0e2833]/80 px-3 sm:px-3.5 py-2.5"
          style={{ animationDelay: '0.35s' }}
        >
          <div className="mb-1 flex items-center justify-between gap-2 whitespace-nowrap font-mono text-[8.2px] sm:text-[9.5px] text-[#9ec4d1]">
            <span>BHZ · HHZ (100 Hz · UTC)</span>
            <span>{en ? 'Δ=65° · P → PP → S → Surface LR' : 'Δ=65° · P → PP → S → Permukaan LR'}</span>
          </div>
          <svg
            viewBox="0 0 460 54"
            className="h-11 sm:h-12 w-full overflow-visible"
            aria-hidden="true"
          >
            {/* Garis dasar & penanda waktu fase */}
            <line x1="6" y1="30" x2="454" y2="30" stroke="#2d5a6d" strokeWidth="1" />
            <line x1="88" y1="10" x2="88" y2="50" stroke="#7fd3e5" strokeWidth="1" strokeDasharray="2 3" opacity="0.55" />
            <line x1="158" y1="10" x2="158" y2="50" stroke="#a8dde9" strokeWidth="1" strokeDasharray="2 3" opacity="0.45" />
            <line x1="238" y1="10" x2="238" y2="50" stroke="#f0a265" strokeWidth="1" strokeDasharray="2 3" opacity="0.6" />
            <line x1="342" y1="10" x2="342" y2="50" stroke="#9ed8b6" strokeWidth="1" strokeDasharray="2 3" opacity="0.55" />

            {/* Jejak seismogram realistis: P → PP → S → Gelombang Permukaan (LR) */}
            <path
              d="M 6 30 L 76 30 L 83 28 L 88 14 L 94 45 L 100 17 L 106 41 L 112 24 L 118 35 L 125 29 L 152 30 L 158 21 L 164 39 L 170 23 L 176 36 L 184 28 L 228 30 L 234 26 L 238 8 L 245 52 L 252 10 L 259 49 L 266 14 L 273 44 L 281 20 L 289 39 L 298 26 L 310 31 L 332 30 L 342 15 L 352 46 L 363 14 L 374 47 L 385 18 L 396 42 L 407 22 L 418 37 L 429 26 L 440 33 L 454 30"
              fill="none"
              stroke="#f5f3ed"
              strokeWidth="2.1"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="splash-trace"
            />

            <text x="88" y="8" textAnchor="middle" fill="#7fd3e5" fontSize="9.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace" className="splash-marker-p">
              P
            </text>
            <text x="158" y="8" textAnchor="middle" fill="#b7e5f0" fontSize="9" fontWeight="600" fontFamily="IBM Plex Mono, monospace" className="splash-marker-pp">
              PP
            </text>
            <text x="238" y="8" textAnchor="middle" fill="#f0a265" fontSize="9.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace" className="splash-marker-s">
              S
            </text>
            <text x="342" y="8" textAnchor="middle" fill="#9ed8b6" fontSize="9" fontWeight="700" fontFamily="IBM Plex Mono, monospace" className="splash-marker-lr">
              LR
            </text>
          </svg>
          <div className="mt-1.5 h-1 w-full overflow-hidden rounded-full bg-[#173c4d]">
            <div className="splash-progress h-full rounded-full bg-[#7fd3e5]" />
          </div>
        </div>

      </div>

      {/* Catatan kaki wajib di bagian bawah */}
      <footer
        className="splash-fade-up shrink-0 max-w-lg text-center px-2"
        style={{ animationDelay: '0.5s' }}
      >
        <p className="font-display text-sm font-semibold tracking-wide text-[#f2efe8]">
          {en ? 'Built based on NMSOP-2 Book' : 'Dibuat berdasarkan Buku NMSOP-2'}
        </p>
        <p className="mt-1 text-[11px] leading-relaxed tracking-wide text-[#bdd3dc]">
          New Manual of Seismological Observatory Practice
        </p>
        <p className="mt-0.5 text-[11px] leading-relaxed text-[#9fc0cc]">
          Editor: Peter Bormann · GeoForschungsZentrum Potsdam
        </p>
        <p className="mt-0.5 text-[10px] leading-snug text-[#86aab7]">
          International Association of Seismology and Physics of the Earth&apos;s Interior
        </p>
        <p className="mt-2 text-[11px] font-medium tracking-wide text-[#d4e4ea]">
          {en ? 'Application created by Yanuar Harry' : 'Aplikasi dibuat oleh Yanuar Harry'}
        </p>
      </footer>
    </div>
  );
}
