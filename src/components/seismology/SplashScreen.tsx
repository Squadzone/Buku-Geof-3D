import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../../i18n/LanguageContext';

interface Props {
  onFinished: () => void;
}

/**
 * Splash screen pembuka bertema observatorium seismologi (NMSOP-2).
 * Durasi dirancang agar seluruh informasi dan animasi gelombang P/S serta
 * rekaman seismogram tetap terbaca nyaman tanpa tombol lewati.
 */
export function SplashScreen({ onFinished }: Props) {
  const { lang } = useLanguage();
  const en = lang === 'en';
  const [fading, setFading] = useState(false);
  const onFinishedRef = useRef(onFinished);
  onFinishedRef.current = onFinished;

  useEffect(() => {
    // Kunci scroll halaman selama splash screen tampil agar tidak muncul scrollbar di tepi kanan
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';

    // 4.1 detik tayang penuh agar judul, animasi P/S, dan teks footer nyaman terbaca
    const fadeTimer = window.setTimeout(() => setFading(true), 4100);
    // Selesai transisi fade-out 650ms lalu dilepas dari DOM
    const doneTimer = window.setTimeout(() => onFinishedRef.current(), 4750);
    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(doneTimer);
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
    };
  }, []);

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-between overflow-hidden overscroll-none touch-none bg-[#163a4a] px-6 py-10 text-[#f6f8f7] transition-opacity duration-700 ease-out ${
        fading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      style={{
        background:
          'radial-gradient(circle at 50% 38%, #215368 0%, #163a4a 52%, #0e2733 100%)',
      }}
      role="status"
      aria-live="polite"
      aria-label={en ? 'Loading Buku Geof 3D' : 'Memuat Buku Geof 3D'}
      data-testid="splash-screen"
    >
      {/* Spacer atas tipis agar konten inti berada tepat di pusat visual */}
      <div className="h-4 shrink-0" aria-hidden="true" />

      {/* Konten Utama Splash Screen */}
      <div className="flex w-full max-w-xl flex-col items-center text-center">
        {/* Emblem Animasi Potongan Bumi + Cincin Gelombang P & S */}
        <div className="relative flex h-44 w-44 items-center justify-center sm:h-48 sm:w-48">
          <svg
            viewBox="0 0 220 220"
            className="h-full w-full overflow-visible"
            aria-hidden="true"
          >
            <defs>
              <radialGradient id="spMantle" cx="44%" cy="38%" r="60%">
                <stop offset="0%" stopColor="#2e88a0" />
                <stop offset="100%" stopColor="#164658" />
              </radialGradient>
              <radialGradient id="spOuterCore" cx="50%" cy="46%" r="55%">
                <stop offset="0%" stopColor="#e38b47" />
                <stop offset="100%" stopColor="#b5591f" />
              </radialGradient>
              <radialGradient id="spInnerCore" cx="48%" cy="45%" r="55%">
                <stop offset="0%" stopColor="#fff1d8" />
                <stop offset="100%" stopColor="#ecc188" />
              </radialGradient>
              <clipPath id="spEarthClip">
                <circle cx="110" cy="110" r="68" />
              </clipPath>
            </defs>

            {/* Cincin gelombang seismik P (biru) dan S (terakota) yang merambat dari episenter */}
            <circle
              cx="110"
              cy="42"
              r="20"
              fill="none"
              stroke="#7fd3e5"
              strokeWidth="2.2"
              className="splash-ring-p"
            />
            <circle
              cx="110"
              cy="42"
              r="20"
              fill="none"
              stroke="#e99a5a"
              strokeWidth="2"
              className="splash-ring-s"
            />

            {/* Penampang lapisan interior bumi */}
            <g clipPath="url(#spEarthClip)">
              <circle cx="110" cy="110" r="68" fill="url(#spMantle)" />
              <circle cx="110" cy="110" r="41" fill="url(#spOuterCore)" />
              <circle cx="110" cy="110" r="19" fill="url(#spInnerCore)" />

              {/* Lintasan sinar seismik yang tergambar halus */}
              <path
                d="M 110 42 Q 74 78 62 142"
                fill="none"
                stroke="#9ee4f2"
                strokeWidth="2.2"
                strokeLinecap="round"
                className="splash-ray"
              />
              <path
                d="M 110 42 Q 146 78 158 142"
                fill="none"
                stroke="#9ee4f2"
                strokeWidth="2.2"
                strokeLinecap="round"
                className="splash-ray"
                style={{ animationDelay: '0.25s' }}
              />
              <path
                d="M 110 42 Q 92 102 110 178"
                fill="none"
                stroke="#ffe3be"
                strokeWidth="2"
                strokeDasharray="4 4"
                className="splash-ray-core"
              />
            </g>

            {/* Garis batas kerak luar */}
            <circle
              cx="110"
              cy="110"
              r="68"
              fill="none"
              stroke="#9ad4e3"
              strokeWidth="2.5"
              opacity="0.9"
            />

            {/* Lingkaran orbit pengukur azimut halus */}
            <circle
              cx="110"
              cy="110"
              r="84"
              fill="none"
              stroke="#5fa4b8"
              strokeWidth="1"
              strokeDasharray="3 5"
              opacity="0.45"
            />

            {/* Titik episenter bercahaya */}
            <circle cx="110" cy="42" r="6.5" fill="#d96e2c" stroke="#fff6ea" strokeWidth="2.2" />
          </svg>
        </div>

        {/* Judul & Subjudul */}
        <h1 className="splash-fade-up mt-3 font-display text-3xl font-bold tracking-tight text-[#f8f7f3] sm:text-4xl">
          Buku Geof 3D
        </h1>
        <p
          className="splash-fade-up mt-2 max-w-[300px] sm:max-w-none text-balance text-sm text-[#c8dbe2] sm:text-[15px]"
          style={{ animationDelay: '0.25s' }}
        >
          {en
            ? 'Interactive Seismology Encyclopedia · 24 3D Simulations'
            : 'Ensiklopedia Seismologi Interaktif · 24 Simulasi 3D'}
        </p>

        {/* Pita Rekaman Seismogram Beranimasi (Fase P & S) */}
        <div
          className="splash-fade-up mt-7 w-full max-w-md rounded-lg border border-[#32657a] bg-[#0e2833]/75 px-4 py-3"
          style={{ animationDelay: '0.45s' }}
        >
          <svg
            viewBox="0 0 420 68"
            className="h-14 w-full overflow-visible"
            aria-hidden="true"
          >
            {/* Garis dasar rekaman */}
            <line x1="8" y1="36" x2="412" y2="36" stroke="#2d5a6d" strokeWidth="1" />
            <line x1="122" y1="10" x2="122" y2="62" stroke="#5db8cf" strokeWidth="1" strokeDasharray="2 3" opacity="0.55" />
            <line x1="252" y1="10" x2="252" y2="62" stroke="#e48f4e" strokeWidth="1" strokeDasharray="2 3" opacity="0.55" />

            {/* Jejak gelombang seismik P → S → Coda */}
            <path
              d="M 8 36 L 106 36 L 114 34 L 122 38 L 128 18 L 135 54 L 142 22 L 149 48 L 156 30 L 163 40 L 172 35 L 182 37 L 236 36 L 244 33 L 252 10 L 260 62 L 268 14 L 276 58 L 284 20 L 293 52 L 302 25 L 311 46 L 320 29 L 330 42 L 340 32 L 351 39 L 363 34 L 376 37 L 392 36 L 412 36"
              fill="none"
              stroke="#f5f3ed"
              strokeWidth="2.3"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="splash-trace"
            />

            {/* Label fase muncul selaras saat pena melewati onset */}
            <text
              x="122"
              y="8"
              textAnchor="middle"
              fill="#7fd3e5"
              fontSize="10.5"
              fontWeight="600"
              fontFamily="IBM Plex Mono, monospace"
              className="splash-marker-p"
            >
              P
            </text>
            <text
              x="252"
              y="8"
              textAnchor="middle"
              fill="#f0a265"
              fontSize="10.5"
              fontWeight="600"
              fontFamily="IBM Plex Mono, monospace"
              className="splash-marker-s"
            >
              S
            </text>
          </svg>
        </div>
      </div>

      {/* Catatan kaki wajib di bagian bawah */}
      <footer
        className="splash-fade-up shrink-0 max-w-lg text-center px-2"
        style={{ animationDelay: '0.55s' }}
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
      </footer>
    </div>
  );
}
