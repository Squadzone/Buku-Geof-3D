import type { ChapterData } from '../../data/curriculum';
import { useLanguage } from '../../i18n/LanguageContext';

export function ConceptDiagrams({ type }: { type: ChapterData['diagramType'] }) {
  const { lang } = useLanguage();
  const en = lang === 'en';

  return (
    <div className="rounded border border-[#1f2d42] bg-[#0b1220] p-3">
      {type === 'faults' && (
        <svg
          viewBox="0 0 360 110"
          className="w-full"
          role="img"
          aria-label={en ? 'Illustration of three main fault mechanisms' : 'Ilustrasi tiga mekanisme sesar utama'}
        >
          {/* Normal */}
          <g transform="translate(10,12)">
            <polygon points="0,30 48,30 32,75 0,75" fill="#334155" stroke="#64748b" />
            <polygon points="50,42 96,42 96,75 38,75" fill="#475569" stroke="#94a3b8" />
            <line x1="49" y1="22" x2="33" y2="82" stroke="#f59e0b" strokeWidth="2" />
            <text x="48" y="95" textAnchor="middle" fill="#1a242b" fontSize="10">
              {en ? 'Normal Fault' : 'Sesar Turun (Normal)'}
            </text>
          </g>
          {/* Reverse */}
          <g transform="translate(132,12)">
            <polygon points="0,42 46,42 32,75 0,75" fill="#334155" stroke="#64748b" />
            <polygon points="48,26 96,26 96,75 36,75" fill="#475569" stroke="#94a3b8" />
            <line x1="47" y1="18" x2="33" y2="82" stroke="#f59e0b" strokeWidth="2" />
            <text x="48" y="95" textAnchor="middle" fill="#1a242b" fontSize="10">
              {en ? 'Thrust Fault' : 'Sesar Naik (Thrust)'}
            </text>
          </g>
          {/* Strike-slip */}
          <g transform="translate(254,12)">
            <polygon points="0,32 45,32 45,72 0,72" fill="#334155" stroke="#64748b" />
            <polygon points="50,24 96,24 96,64 50,64" fill="#475569" stroke="#94a3b8" />
            <line x1="47.5" y1="18" x2="47.5" y2="78" stroke="#f59e0b" strokeWidth="2" />
            <text x="48" y="95" textAnchor="middle" fill="#1a242b" fontSize="10">
              {en ? 'Strike-Slip Fault' : 'Sesar Geser'}
            </text>
          </g>
        </svg>
      )}

      {type === 'earth-rays' && (
        <svg
          viewBox="0 0 360 120"
          className="w-full"
          role="img"
          aria-label={en ? 'Diagram of P and S wave shadow zones' : 'Diagram zona bayangan gelombang P dan S'}
        >
          <g transform="translate(180,60)">
            <circle r="48" fill="#1e3a5f" stroke="#38bdf8" strokeWidth="1.5" />
            <circle r="26" fill="#d97706" stroke="#fde68a" strokeWidth="0.8" />
            <circle r="10" fill="#fef08a" />
            <circle cx="0" cy="-48" r="3.5" fill="#f43f5e" />
            <path d="M 0 -48 Q 22 -24 44 -18" fill="none" stroke="#38bdf8" strokeWidth="1.5" />
            <path d="M 0 -48 Q -22 -24 -44 -18" fill="none" stroke="#f43f5e" strokeWidth="1.5" />
            <path d="M 0 -48 L 10 -24 L 6 24 L 18 44" fill="none" stroke="#fbbf24" strokeWidth="1.4" strokeDasharray="3 2" />
            <text x="64" y="-6" fill="#3d515c" fontSize="9">{en ? 'P Shadow' : 'Bayangan P'}</text>
            <text x="64" y="6" fill="#3d515c" fontSize="9">103°–142°</text>
            <text x="-112" y="28" fill="#1b4e6a" fontSize="9" fontWeight="600">PKP / PKIKP</text>
            <text x="-112" y="40" fill="#3d515c" fontSize="9">142°–180°</text>
            <text x="-4" y="-53" textAnchor="middle" fill="#9e2a2b" fontSize="8" fontWeight="700">0°</text>
          </g>
        </svg>
      )}

      {type === 'noise-sources' && (
        <svg
          viewBox="0 0 360 110"
          className="w-full"
          role="img"
          aria-label={en ? 'Frequency bands of seismic noise sources' : 'Pita frekuensi sumber derau seismik'}
        >
          <line x1="25" y1="82" x2="340" y2="82" stroke="#6f8590" strokeWidth="1" />
          <path d="M 25 32 Q 70 46 115 62 T 195 26 T 250 66 T 335 38" fill="none" stroke="#1a242b" strokeWidth="2" />
          <path d="M 25 74 L 335 66" fill="none" stroke="#1b5f82" strokeWidth="1.4" strokeDasharray="4 3" />
          <path d="M 25 18 L 335 16" fill="none" stroke="#9e2a2b" strokeWidth="1.4" strokeDasharray="4 3" />
          <text x="65" y="98" textAnchor="middle" fill="#3d515c" fontSize="9">
            {en ? 'Cultural (>2 Hz)' : 'Budaya (>2 Hz)'}
          </text>
          <text x="195" y="98" textAnchor="middle" fill="#1b5f82" fontSize="9" fontWeight="600">
            {en ? 'Ocean Microseisms (4–14 s)' : 'Mikroseismik Laut (4–14 dtk)'}
          </text>
          <text x="305" y="98" textAnchor="middle" fill="#3d515c" fontSize="9">
            {en ? 'Atmospheric (>20 s)' : 'Atmosfer (>20 dtk)'}
          </text>
          <text x="32" y="13" fill="#9e2a2b" fontSize="8" fontWeight="700">NHNM</text>
          <text x="32" y="70" fill="#1b5f82" fontSize="8" fontWeight="700">NLNM</text>
        </svg>
      )}

      {type === 'seismometer' && (
        <svg
          viewBox="0 0 360 110"
          className="w-full"
          role="img"
          aria-label={en ? 'Schematic of inertial seismometer proof mass' : 'Skema kerja massa inersia seismometer'}
        >
          <rect x="40" y="78" width="200" height="12" fill="#334155" stroke="#64748b" />
          <rect x="52" y="22" width="12" height="56" fill="#475569" />
          <line x1="64" y1="54" x2="150" y2="54" stroke="#f59e0b" strokeWidth="3" />
          <rect x="148" y="38" width="38" height="32" rx="3" fill="#d97706" stroke="#fef3c7" />
          <polyline points="116,22 110,28 122,34 110,40 122,46 116,52" fill="none" stroke="#38bdf8" strokeWidth="2" />
          <line x1="64" y1="22" x2="118" y2="22" stroke="#64748b" strokeWidth="3" />
          <text x="167" y="57" textAnchor="middle" fill="#0b1220" fontSize="8" fontWeight="700">
            {en ? 'Mass' : 'Massa'}
          </text>
          <text x="275" y="42" fill="#1b5f82" fontSize="10" fontWeight="600">
            {en ? 'ω₀ · Damping ζ' : 'ω₀ · Redaman ζ'}
          </text>
          <text x="275" y="58" fill="#1a242b" fontSize="9">
            {en ? 'Optimal: ζ ≈ 0.707' : 'Optimal: ζ ≈ 0,707'}
          </text>
          <text x="275" y="74" fill="#9c5a14" fontSize="9" fontWeight="600">fN = fs / 2</text>
        </svg>
      )}

      {type === 'array-beam' && (
        <svg
          viewBox="0 0 360 110"
          className="w-full"
          role="img"
          aria-label={en ? 'Seismic array beamforming principle' : 'Prinsip Beamforming Array Seismik'}
        >
          <line x1="35" y1="20" x2="80" y2="90" stroke="#f59e0b" strokeWidth="2.5" strokeDasharray="4 3" />
          {[[100, 35], [100, 58], [100, 80], [135, 45], [135, 70]].map(([cx, cy], i) => (
            <circle key={i} cx={cx} cy={cy} r="6" fill="#0ea5e9" stroke="#e2e8f0" strokeWidth="1" />
          ))}
          <text x="195" y="46" fill="#3d515c" fontSize="9">
            {en ? 'Time delay (Δt)' : 'Tunda waktu (Δt)'}
          </text>
          <line x1="160" y1="56" x2="230" y2="56" stroke="#1e5f45" strokeWidth="1.8" />
          <rect x="235" y="40" width="95" height="32" rx="4" fill="#dde5e8" stroke="#2b6e91" strokeWidth="1.4" />
          <text x="282" y="59" textAnchor="middle" fill="#183546" fontSize="10" fontWeight="700">Σ → SNR +√N</text>
        </svg>
      )}

      {type === 'triangulation' && (
        <svg
          viewBox="0 0 360 115"
          className="w-full"
          role="img"
          aria-label={en ? 'Intersection of three triangulation circles' : 'Ilustrasi perpotongan tiga lingkaran triangulasi'}
        >
          <circle cx="140" cy="52" r="40" fill="none" stroke="#1b5f82" strokeWidth="1.6" />
          <circle cx="212" cy="48" r="36" fill="none" stroke="#1e5f45" strokeWidth="1.6" />
          <circle cx="176" cy="86" r="30" fill="none" stroke="#5b3f82" strokeWidth="1.6" />
          <circle cx="178" cy="57" r="4.5" fill="#9e2a2b" />
          <text x="140" y="52" textAnchor="middle" fill="#1b5f82" fontSize="8" fontWeight="700">MNSI</text>
          <text x="212" y="48" textAnchor="middle" fill="#1e5f45" fontSize="8" fontWeight="700">LHMI</text>
          <text x="176" y="88" textAnchor="middle" fill="#5b3f82" fontSize="8" fontWeight="700">BKNI</text>
          <text x="288" y="48" textAnchor="middle" fill="#1a242b" fontSize="9">
            {en ? 'Intersection' : 'Perpotongan'}
          </text>
          <text x="288" y="62" textAnchor="middle" fill="#9e2a2b" fontSize="9" fontWeight="700">
            {en ? '= Epicenter' : '= Episenter'}
          </text>
        </svg>
      )}

      {type === 'beachball' && (
        <svg
          viewBox="0 0 360 110"
          className="w-full"
          role="img"
          aria-label={en ? 'Three classic beachball diagram patterns' : 'Tiga pola khas diagram Beachball'}
        >
          {[
            { cx: 65, label: en ? 'Thrust' : 'Sesar Naik', mode: 'thrust' },
            { cx: 180, label: en ? 'Normal' : 'Sesar Turun', mode: 'normal' },
            { cx: 295, label: en ? 'Strike-Slip' : 'Sesar Geser', mode: 'strike' },
          ].map((b) => (
            <g key={b.label} transform={`translate(${b.cx}, 46)`}>
              <circle r="30" fill={b.mode === 'normal' ? '#b83238' : '#f3f5f1'} stroke="#475a66" />
              {b.mode === 'thrust' && <ellipse rx="14" ry="29" fill="#b83238" />}
              {b.mode === 'normal' && <ellipse rx="14" ry="29" fill="#f3f5f1" />}
              {b.mode === 'strike' && (
                <>
                  <path d="M 0 0 L 0 -30 A 30 30 0 0 1 30 0 Z" fill="#b83238" />
                  <path d="M 0 0 L 0 30 A 30 30 0 0 1 -30 0 Z" fill="#b83238" />
                </>
              )}
              <circle r="30" fill="none" stroke="#475a66" strokeWidth="1.1" />
              <text y="46" textAnchor="middle" fill="#1a242b" fontSize="10">{b.label}</text>
            </g>
          ))}
        </svg>
      )}

      {type === 'volcano-tsunami' && (
        <svg
          viewBox="0 0 360 110"
          className="w-full"
          role="img"
          aria-label={en ? 'Volcanic signal evolution and tsunami generation' : 'Evolusi sinyal vulkanik dan pembangkitan tsunami'}
        >
          <rect x="12" y="60" width="120" height="32" fill="#0369a1" opacity="0.65" />
          <path d="M 22 58 Q 42 42 62 58 T 102 58 T 132 58" fill="none" stroke="#1b5f82" strokeWidth="2.5" />
          <polygon points="180,92 250,24 320,92" fill="#475a66" stroke="#2c3e48" />
          <circle cx="250" cy="76" r="14" fill="#c0392b" opacity="0.9" />
          <rect x="246" y="30" width="8" height="44" fill="#d35400" />
          <text x="72" y="28" textAnchor="middle" fill="#1b5f82" fontSize="10" fontWeight="600">Tsunami (&lt;70 km)</text>
          <text x="250" y="16" textAnchor="middle" fill="#9c4221" fontSize="10" fontWeight="600">VT → LP → Tremor</text>
        </svg>
      )}
    </div>
  );
}
