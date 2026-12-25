import type { ChapterData } from '../../data/curriculum';
import { useLanguage } from '../../i18n/LanguageContext';

export function ConceptDiagrams({ type }: { type: ChapterData['diagramType'] }) {
  const { lang } = useLanguage();
  const en = lang === 'en';

  return (
    <div className="rounded border border-[#1f2d42] bg-[#0b1220] p-3">
      {/* Bab 1: Mekanisme Sesar */}
      {type === 'faults' && (
        <svg
          viewBox="0 0 360 110"
          className="w-full"
          role="img"
          aria-label={en ? 'Illustration of three main fault mechanisms' : 'Ilustrasi tiga mekanisme sesar utama'}
        >
          <g transform="translate(10,12)">
            <polygon points="0,30 48,30 32,75 0,75" fill="#334155" stroke="#64748b" />
            <polygon points="50,42 96,42 96,75 38,75" fill="#475569" stroke="#94a3b8" />
            <line x1="49" y1="22" x2="33" y2="82" stroke="#b86327" strokeWidth="2.2" />
            <text x="48" y="95" textAnchor="middle" fill="#1a242b" fontSize="10">
              {en ? 'Normal Fault' : 'Sesar Turun (Normal)'}
            </text>
          </g>
          <g transform="translate(132,12)">
            <polygon points="0,42 46,42 32,75 0,75" fill="#334155" stroke="#64748b" />
            <polygon points="48,26 96,26 96,75 36,75" fill="#475569" stroke="#94a3b8" />
            <line x1="47" y1="18" x2="33" y2="82" stroke="#b86327" strokeWidth="2.2" />
            <text x="48" y="95" textAnchor="middle" fill="#1a242b" fontSize="10">
              {en ? 'Thrust Fault' : 'Sesar Naik (Thrust)'}
            </text>
          </g>
          <g transform="translate(254,12)">
            <polygon points="0,32 45,32 45,72 0,72" fill="#334155" stroke="#64748b" />
            <polygon points="50,24 96,24 96,64 50,64" fill="#475569" stroke="#94a3b8" />
            <line x1="47.5" y1="18" x2="47.5" y2="78" stroke="#b86327" strokeWidth="2.2" />
            <text x="48" y="95" textAnchor="middle" fill="#1a242b" fontSize="10">
              {en ? 'Strike-Slip Fault' : 'Sesar Geser'}
            </text>
          </g>
        </svg>
      )}

      {/* Bab 2: Gelombang & Zona Bayangan */}
      {type === 'earth-rays' && (
        <svg
          viewBox="0 0 360 120"
          className="w-full"
          role="img"
          aria-label={en ? 'Diagram of P and S wave shadow zones' : 'Diagram zona bayangan gelombang P dan S'}
        >
          <g transform="translate(180,60)">
            <circle r="48" fill="#1e3a5f" stroke="#1b5f82" strokeWidth="1.6" />
            <circle r="26" fill="#d97706" stroke="#fde68a" strokeWidth="0.9" />
            <circle r="10" fill="#fef08a" />
            <circle cx="0" cy="-48" r="3.8" fill="#d9383a" />
            <path d="M 0 -48 Q 22 -24 44 -18" fill="none" stroke="#7dd3fc" strokeWidth="1.7" />
            <path d="M 0 -48 Q -22 -24 -44 -18" fill="none" stroke="#fca5a5" strokeWidth="1.7" />
            <path d="M 0 -48 L 10 -24 L 6 24 L 18 44" fill="none" stroke="#fde68a" strokeWidth="1.5" strokeDasharray="3 2" />
            <text x="64" y="-6" fill="#1a242b" fontSize="9" fontWeight="600">{en ? 'P Shadow' : 'Bayangan P'}</text>
            <text x="64" y="7" fill="#3d515c" fontSize="9">103°–142°</text>
            <text x="-118" y="26" fill="#1b4e6a" fontSize="9" fontWeight="700">PKP / PKIKP</text>
            <text x="-118" y="38" fill="#3d515c" fontSize="9">142°–180°</text>
            <text x="0" y="-53" textAnchor="middle" fill="#9e2a2b" fontSize="8.5" fontWeight="700">0°</text>
          </g>
        </svg>
      )}

      {/* Bab 3: Sumber Gempa (Beachball + Skala Momen Mw) */}
      {type === 'beachball' && (
        <svg
          viewBox="0 0 360 116"
          className="w-full"
          role="img"
          aria-label={en ? 'Beachball focal mechanisms and Mw moment scaling' : 'Diagram Beachball mekanisme fokus dan skala magnitudo Mw'}
        >
          {[
            { cx: 58, label: en ? 'Thrust' : 'Sesar Naik', mode: 'thrust' },
            { cx: 152, label: en ? 'Normal' : 'Sesar Turun', mode: 'normal' },
            { cx: 246, label: en ? 'Strike-Slip' : 'Sesar Geser', mode: 'strike' },
          ].map((b) => (
            <g key={b.label} transform={`translate(${b.cx}, 44)`}>
              <circle r="27" fill={b.mode === 'normal' ? '#b83238' : '#ffffff'} stroke="#475a66" strokeWidth="1.1" />
              {b.mode === 'thrust' && <ellipse rx="13" ry="26" fill="#b83238" />}
              {b.mode === 'normal' && <ellipse rx="13" ry="26" fill="#ffffff" />}
              {b.mode === 'strike' && (
                <>
                  <path d="M 0 0 L 0 -27 A 27 27 0 0 1 27 0 Z" fill="#b83238" />
                  <path d="M 0 0 L 0 27 A 27 27 0 0 1 -27 0 Z" fill="#b83238" />
                </>
              )}
              <circle r="27" fill="none" stroke="#475a66" strokeWidth="1.1" />
              <text y="42" textAnchor="middle" fill="#1a242b" fontSize="9.5" fontWeight="600">{b.label}</text>
            </g>
          ))}
          <rect x="288" y="16" width="64" height="82" rx="5" fill="#e6e2d8" stroke="#c5bfb2" />
          <text x="320" y="33" textAnchor="middle" fill="#16596b" fontSize="9.5" fontWeight="700">M₀ = μ·A·D</text>
          <text x="320" y="49" textAnchor="middle" fill="#3d515c" fontSize="8">Mw 5 → 3×2 km</text>
          <text x="320" y="64" textAnchor="middle" fill="#3d515c" fontSize="8">Mw 7 → 45×20 km</text>
          <text x="320" y="79" textAnchor="middle" fill="#9e2a2b" fontSize="8" fontWeight="700">Mw 8.5+</text>
          <text x="320" y="91" textAnchor="middle" fill="#9e2a2b" fontSize="7.5">{en ? 'ML/mb saturate' : 'ML/mb jenuh'}</text>
        </svg>
      )}

      {/* Bab 4: Derau Seismik (NLNM / NHNM) */}
      {type === 'noise-sources' && (
        <svg
          viewBox="0 0 360 110"
          className="w-full"
          role="img"
          aria-label={en ? 'Frequency bands of seismic noise sources' : 'Pita frekuensi sumber derau seismik'}
        >
          <line x1="25" y1="82" x2="340" y2="82" stroke="#6f8590" strokeWidth="1" />
          <path d="M 25 32 Q 70 46 115 62 T 195 26 T 250 66 T 335 38" fill="none" stroke="#1a242b" strokeWidth="2" />
          <path d="M 25 74 L 335 66" fill="none" stroke="#1b5f82" strokeWidth="1.5" strokeDasharray="4 3" />
          <path d="M 25 18 L 335 16" fill="none" stroke="#9e2a2b" strokeWidth="1.5" strokeDasharray="4 3" />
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

      {/* Bab 5: Sensor Seismometer Inersia */}
      {type === 'seismometer' && (
        <svg
          viewBox="0 0 360 110"
          className="w-full"
          role="img"
          aria-label={en ? 'Schematic of inertial seismometer proof mass' : 'Skema kerja massa inersia seismometer'}
        >
          <rect x="30" y="78" width="185" height="12" fill="#334155" stroke="#64748b" />
          <rect x="42" y="22" width="12" height="56" fill="#475569" />
          <line x1="54" y1="54" x2="140" y2="54" stroke="#b86327" strokeWidth="3" />
          <rect x="138" y="38" width="38" height="32" rx="3" fill="#d97706" stroke="#fff3dc" />
          <polyline points="106,22 100,28 112,34 100,40 112,46 106,52" fill="none" stroke="#1b5f82" strokeWidth="2" />
          <line x1="54" y1="22" x2="108" y2="22" stroke="#64748b" strokeWidth="3" />
          <text x="157" y="57" textAnchor="middle" fill="#ffffff" fontSize="8.5" fontWeight="700">
            {en ? 'Mass' : 'Massa'}
          </text>
          <text x="236" y="38" fill="#1b5f82" fontSize="10" fontWeight="700">
            {en ? 'ω₀ · Damping ζ' : 'ω₀ · Redaman ζ'}
          </text>
          <text x="236" y="55" fill="#1a242b" fontSize="9.2">
            {en ? 'Optimal: ζ ≈ 0.707' : 'Optimal: ζ ≈ 0,707'}
          </text>
          <text x="236" y="72" fill="#1e5f45" fontSize="9" fontWeight="600">
            BHZ (+Z) · BHN (+N) · BHE (+E)
          </text>
        </svg>
      )}

      {/* Bab 6: Akuisisi & Digitalisasi ADC 24-bit */}
      {type === 'digitizer' && (
        <svg
          viewBox="0 0 360 112"
          className="w-full"
          role="img"
          aria-label={en ? '24-bit ADC digitization and GNSS timing chain' : 'Rantai digitalisasi ADC 24-bit, filter FIR, dan waktu GNSS'}
        >
          {/* Blok 1: Analog Sensor */}
          <rect x="8" y="30" width="70" height="44" rx="5" fill="#1e3a5f" stroke="#257a94" />
          <path d="M 16 54 Q 25 38 34 54 T 52 54 T 70 54" fill="none" stroke="#7dd3fc" strokeWidth="2" />
          <text x="43" y="22" textAnchor="middle" fill="#1a242b" fontSize="8.5" fontWeight="700">
            {en ? '1. Analog (V)' : '1. Analog (V)'}
          </text>

          <line x1="78" y1="52" x2="96" y2="52" stroke="#1b5f82" strokeWidth="2" />

          {/* Blok 2: Anti-Aliasing FIR */}
          <rect x="96" y="30" width="76" height="44" rx="5" fill="#e6e2d8" stroke="#1e6f84" strokeWidth="1.4" />
          <text x="134" y="49" textAnchor="middle" fill="#16596b" fontSize="9" fontWeight="700">FIR Filter</text>
          <text x="134" y="63" textAnchor="middle" fill="#3d515c" fontSize="8">f &lt; fN = fs/2</text>
          <text x="134" y="22" textAnchor="middle" fill="#1a242b" fontSize="8.5" fontWeight="700">
            {en ? '2. Anti-Alias' : '2. Anti-Alias'}
          </text>

          <line x1="172" y1="52" x2="190" y2="52" stroke="#1b5f82" strokeWidth="2" />

          {/* Blok 3: 24-bit ADC */}
          <rect x="190" y="30" width="78" height="44" rx="5" fill="#b86327" stroke="#9e4d18" />
          <text x="229" y="49" textAnchor="middle" fill="#ffffff" fontSize="9.5" fontWeight="700">ADC 24-bit</text>
          <text x="229" y="63" textAnchor="middle" fill="#fff3dc" fontSize="8">≈ 144 dB</text>
          <text x="229" y="22" textAnchor="middle" fill="#1a242b" fontSize="8.5" fontWeight="700">
            {en ? '3. Quantize' : '3. Cuplik'}
          </text>

          <line x1="268" y1="52" x2="286" y2="52" stroke="#1b5f82" strokeWidth="2" />

          {/* Blok 4: MiniSEED + GNSS */}
          <rect x="286" y="30" width="66" height="44" rx="5" fill="#1e5f45" />
          <text x="319" y="49" textAnchor="middle" fill="#ffffff" fontSize="8.5" fontWeight="700">MiniSEED</text>
          <text x="319" y="63" textAnchor="middle" fill="#bbf7d0" fontSize="7.8">GNSS &lt;1 ms</text>
          <text x="319" y="22" textAnchor="middle" fill="#1a242b" fontSize="8.5" fontWeight="700">
            {en ? '4. UTC Sync' : '4. Cap UTC'}
          </text>

          <text x="180" y="96" textAnchor="middle" fill="#1b5f82" fontSize="8.5" fontWeight="600">
            {en
              ? 'Nyquist criterion: Sampling rate fs ≥ 2 × f_max prevents aliasing'
              : 'Kriteria Nyquist: Laju pencuplikan fs ≥ 2 × f_maks mencegah aliasing'}
          </text>
        </svg>
      )}

      {/* Bab 7: Pemilihan Situs, Pier Vault & Borehole */}
      {type === 'vault-site' && (
        <svg
          viewBox="0 0 360 112"
          className="w-full"
          role="img"
          aria-label={en ? 'Cross-section of permanent seismic vault and decoupled concrete pier' : 'Penampang ruang vault seismik permanen dan pier beton terpisah'}
        >
          {/* Tanah permukaan */}
          <rect x="14" y="36" width="332" height="50" rx="3" fill="#dcd6c8" stroke="#b5ae9e" />
          {/* Batuan Dasar Granit */}
          <rect x="14" y="70" width="332" height="26" fill="#475569" />
          <text x="26" y="87" fill="#f1f5f9" fontSize="8.5" fontWeight="600">
            {en ? 'Hard Granite Bedrock' : 'Batuan Dasar Granit'}
          </text>

          {/* Ruang Vault bawah tanah */}
          <rect x="92" y="26" width="110" height="46" rx="4" fill="#e2e8f0" stroke="#1e6f84" strokeWidth="1.5" />
          {/* Pier beton terisolasi menembus lantai langsung ke granit */}
          <rect x="131" y="48" width="32" height="28" fill="#64748b" stroke="#334155" />
          <rect x="139" y="37" width="16" height="11" rx="2" fill="#b86327" />
          <text x="147" y="20" textAnchor="middle" fill="#16596b" fontSize="8.5" fontWeight="700">
            {en ? 'Thermal & Wind Vault' : 'Vault Isolasi Termal'}
          </text>
          <text x="147" y="64" textAnchor="middle" fill="#ffffff" fontSize="7.5" fontWeight="700">Pier</text>

          {/* Borehole di kanan */}
          <rect x="278" y="32" width="16" height="58" fill="#1e3a5f" stroke="#16596b" />
          <rect x="281" y="75" width="10" height="11" rx="1.5" fill="#38bdf8" />
          <text x="286" y="20" textAnchor="middle" fill="#1b5f82" fontSize="8.5" fontWeight="700">
            {en ? 'Borehole (-100 m)' : 'Lubang Bor (-100 m)'}
          </text>

          {/* Ikon angin di permukaan */}
          <path d="M 24 22 Q 42 17 58 22 M 28 28 Q 44 24 62 28" fill="none" stroke="#9e2a2b" strokeWidth="1.4" />
          <text x="44" y="13" textAnchor="middle" fill="#9e2a2b" fontSize="8">
            {en ? 'Surface Wind/Tilt' : 'Angin/Tilt Permukaan'}
          </text>
        </svg>
      )}

      {/* Bab 8: Jaringan Seismik & Celah Azimut */}
      {type === 'network-gap' && (
        <svg
          viewBox="0 0 360 112"
          className="w-full"
          role="img"
          aria-label={en ? 'Comparison of small vs large azimuthal gap on epicenter error ellipse' : 'Perbandingan celah azimut kecil vs besar terhadap elips kesalahan episenter'}
        >
          {/* Kiri: Jaringan Merata */}
          <g transform="translate(88, 52)">
            <circle r="34" fill="none" stroke="#94a3b8" strokeDasharray="3 3" />
            <ellipse rx="7" ry="6" fill="#1e5f45" opacity="0.35" stroke="#1e5f45" />
            <circle r="3.5" fill="#b86327" />
            {[0, 72, 144, 216, 288].map((deg) => {
              const rad = (deg * Math.PI) / 180;
              return <polygon key={deg} points="0,-5 4.5,4 -4.5,4" transform={`translate(${Math.cos(rad) * 34}, ${Math.sin(rad) * 34})`} fill="#1b5f82" />;
            })}
            <text y="48" textAnchor="middle" fill="#1e5f45" fontSize="9" fontWeight="700">
              {en ? 'Gap < 120° · Tight Error' : 'Gap < 120° · Akurat'}
            </text>
          </g>

          {/* Pemisah */}
          <line x1="180" y1="14" x2="180" y2="96" stroke="#c5bfb2" strokeWidth="1" />

          {/* Kanan: Jaringan Timpang */}
          <g transform="translate(272, 52)">
            <circle r="34" fill="none" stroke="#94a3b8" strokeDasharray="3 3" />
            <path d="M 0 0 L -28 -18 A 34 34 0 1 0 28 -18 Z" fill="#9e2a2b" opacity="0.12" />
            <ellipse rx="22" ry="9" transform="rotate(-18)" fill="#9e2a2b" opacity="0.32" stroke="#9e2a2b" />
            <circle r="3.5" fill="#b86327" />
            {[-120, -90, -60, -35].map((deg) => {
              const rad = (deg * Math.PI) / 180;
              return <polygon key={deg} points="0,-5 4.5,4 -4.5,4" transform={`translate(${Math.cos(rad) * 34}, ${Math.sin(rad) * 34})`} fill="#1b5f82" />;
            })}
            <text y="48" textAnchor="middle" fill="#9e2a2b" fontSize="9" fontWeight="700">
              {en ? 'Gap > 180° · Large Ellipse' : 'Gap > 180° · Error Besar'}
            </text>
          </g>
        </svg>
      )}

      {/* Bab 9: Array & Beamforming */}
      {type === 'array-beam' && (
        <svg
          viewBox="0 0 360 110"
          className="w-full"
          role="img"
          aria-label={en ? 'Seismic array beamforming principle' : 'Prinsip Beamforming Array Seismik'}
        >
          <line x1="35" y1="20" x2="80" y2="90" stroke="#b86327" strokeWidth="2.5" strokeDasharray="4 3" />
          {[[100, 35], [100, 58], [100, 80], [135, 45], [135, 70]].map(([cx, cy], i) => (
            <circle key={i} cx={cx} cy={cy} r="6" fill="#1b5f82" stroke="#ffffff" strokeWidth="1.2" />
          ))}
          <text x="195" y="46" fill="#3d515c" fontSize="9">
            {en ? 'Time delay (Δt)' : 'Tunda waktu (Δt)'}
          </text>
          <line x1="160" y1="56" x2="230" y2="56" stroke="#1e5f45" strokeWidth="1.8" />
          <rect x="235" y="40" width="95" height="32" rx="4" fill="#dde5e8" stroke="#2b6e91" strokeWidth="1.4" />
          <text x="282" y="59" textAnchor="middle" fill="#183546" fontSize="10" fontWeight="700">Σ → SNR +√N</text>
        </svg>
      )}

      {/* Bab 10: Format Data SEED, MiniSEED, StationXML & SeedLink */}
      {type === 'data-format' && (
        <svg
          viewBox="0 0 360 112"
          className="w-full"
          role="img"
          aria-label={en ? 'FDSN MiniSEED waveform, StationXML metadata, and SeedLink architecture' : 'Arsitektur data MiniSEED, metadata StationXML, dan streaming SeedLink'}
        >
          <rect x="12" y="22" width="92" height="58" rx="5" fill="#1e3a5f" />
          <text x="58" y="40" textAnchor="middle" fill="#7dd3fc" fontSize="9.5" fontWeight="700">MiniSEED</text>
          <text x="58" y="54" textAnchor="middle" fill="#e2e8f0" fontSize="8">512-byte Record</text>
          <text x="58" y="68" textAnchor="middle" fill="#cbd5e1" fontSize="7.5">NET.STA.LOC.BHZ</text>

          <line x1="104" y1="51" x2="136" y2="51" stroke="#b86327" strokeWidth="2.2" />
          <text x="120" y="43" textAnchor="middle" fill="#b86327" fontSize="8" fontWeight="700">TCP</text>

          <rect x="136" y="22" width="88" height="58" rx="5" fill="#b86327" />
          <text x="180" y="43" textAnchor="middle" fill="#ffffff" fontSize="9.5" fontWeight="700">SeedLink</text>
          <text x="180" y="58" textAnchor="middle" fill="#fff3dc" fontSize="8">Real-time Stream</text>
          <text x="180" y="71" textAnchor="middle" fill="#fde68a" fontSize="7.5">FDSNWS</text>

          <line x1="224" y1="51" x2="254" y2="51" stroke="#1e5f45" strokeWidth="2.2" />

          <rect x="254" y="16" width="94" height="31" rx="4" fill="#1e5f45" />
          <text x="301" y="31" textAnchor="middle" fill="#ffffff" fontSize="8.8" fontWeight="700">StationXML</text>
          <text x="301" y="42" textAnchor="middle" fill="#bbf7d0" fontSize="7.2">{en ? 'Resp & Poles/Zeros' : 'Respon & Koordinat'}</text>

          <rect x="254" y="54" width="94" height="31" rx="4" fill="#334155" />
          <text x="301" y="69" textAnchor="middle" fill="#ffffff" fontSize="8.8" fontWeight="700">QuakeML</text>
          <text x="301" y="80" textAnchor="middle" fill="#cbd5e1" fontSize="7.2">{en ? 'Picks, Origin & Mw' : 'Fase, Origin & Mw'}</text>

          <text x="180" y="102" textAnchor="middle" fill="#3d515c" fontSize="8.2">
            {en ? 'FDSN Standardized Observatory Data Exchange' : 'Pertukaran Data Standar FDSN Global'}
          </text>
        </svg>
      )}

      {/* Bab 11: Triangulasi Episenter */}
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

      {/* Bab 12: Intensitas Makroseismik MMI & ShakeMap */}
      {type === 'intensity-mmi' && (
        <svg
          viewBox="0 0 360 112"
          className="w-full"
          role="img"
          aria-label={en ? 'Macroseismic intensity attenuation rings (MMI) and ShakeMap' : 'Kontur atenuasi intensitas makroseismik MMI dan ShakeMap'}
        >
          <g transform="translate(105, 56)">
            <circle r="44" fill="#fde68a" opacity="0.55" stroke="#d97706" />
            <circle r="29" fill="#fb923c" opacity="0.65" stroke="#c2410c" />
            <circle r="15" fill="#dc2626" opacity="0.82" />
            <circle r="4" fill="#ffffff" />
            <text x="0" y="3" textAnchor="middle" fill="#ffffff" fontSize="7" fontWeight="700">IX</text>
            <text x="21" y="3" textAnchor="middle" fill="#1a242b" fontSize="7.5" fontWeight="700">VI</text>
            <text x="36" y="3" textAnchor="middle" fill="#1a242b" fontSize="7.5" fontWeight="700">IV</text>
          </g>
          <rect x="180" y="18" width="166" height="76" rx="5" fill="#e6e2d8" stroke="#c5bfb2" />
          <text x="263" y="36" textAnchor="middle" fill="#9e2a2b" fontSize="9.5" fontWeight="700">
            {en ? 'ShakeMap: MMI I–XII & PGA' : 'ShakeMap: MMI I–XII & PGA'}
          </text>
          <text x="263" y="53" textAnchor="middle" fill="#1a242b" fontSize="8.3">
            {en ? '• Distance attenuation (log₁₀ R)' : '• Atenuasi jarak (log₁₀ R)'}
          </text>
          <text x="263" y="68" textAnchor="middle" fill="#1b5f82" fontSize="8.3" fontWeight="600">
            {en ? '• Soft soil amplifies MMI (+1.7)' : '• Tanah lunak naikkan MMI (+1,7)'}
          </text>
          <text x="263" y="83" textAnchor="middle" fill="#3d515c" fontSize="8">
            {en ? '• Measured from field impact & PGA' : '• Skala dampak bangunan & PGA'}
          </text>
        </svg>
      )}

      {/* Bab 13: Seismologi Gunung Api */}
      {type === 'volcano' && (
        <svg
          viewBox="0 0 360 112"
          className="w-full"
          role="img"
          aria-label={en ? 'Volcano internal magma conduit and seismic signal progression VT to Tremor' : 'Penampang dapur magma gunung api dan evolusi sinyal VT ke Tremor'}
        >
          <polygon points="35,96 105,22 175,96" fill="#475566" stroke="#2c3e48" />
          <ellipse cx="105" cy="84" rx="22" ry="12" fill="#c0392b" />
          <rect x="101" y="28" width="8" height="52" fill="#d97706" />
          <text x="105" y="15" textAnchor="middle" fill="#9e2a2b" fontSize="9" fontWeight="700">
            {en ? 'Magma Conduit' : 'Konduit Magma'}
          </text>

          <rect x="192" y="16" width="156" height="80" rx="5" fill="#e6e2d8" stroke="#c5bfb2" />
          <text x="202" y="33" fill="#9e2a2b" fontSize="8.5" fontWeight="700">1. VT (&gt;4 Hz): {en ? 'Rock Fracture' : 'Rekahan Batuan'}</text>
          <text x="202" y="50" fill="#b86327" fontSize="8.5" fontWeight="700">2. LP (~1 Hz): {en ? 'Fluid / Gas' : 'Resonansi Fluida'}</text>
          <text x="202" y="67" fill="#1b5f82" fontSize="8.5" fontWeight="700">3. Hybrid: {en ? 'Mixed Ascent' : 'Campuran Naik'}</text>
          <text x="202" y="84" fill="#1a242b" fontSize="8.5" fontWeight="700">4. Tremor: {en ? 'Continuous Eruption' : 'Menerus / Erupsi'}</text>
        </svg>
      )}

      {/* Bab 14: Pemrosesan Sinyal, Filter Bandpass & Hodogram */}
      {type === 'signal-filter' && (
        <svg
          viewBox="0 0 360 112"
          className="w-full"
          role="img"
          aria-label={en ? 'Bandpass frequency filtering and 3D particle polarization hodogram' : 'Penyaringan frekuensi bandpass dan hodogram polarisasi partikel 3D'}
        >
          {/* Raw noisy */}
          <path d="M 14 34 L 28 24 L 36 42 L 48 20 L 58 46 L 70 28 L 82 36 L 94 25 L 106 38" fill="none" stroke="#64748b" strokeWidth="1.5" />
          <text x="60" y="16" textAnchor="middle" fill="#3d515c" fontSize="8.5" fontWeight="600">
            {en ? 'Raw (0.14 + 4.8 Hz)' : 'Mentah (0,14 + 4,8 Hz)'}
          </text>

          <line x1="112" y1="34" x2="128" y2="34" stroke="#1b5f82" strokeWidth="2" />

          {/* Filter Box */}
          <rect x="128" y="18" width="76" height="32" rx="4" fill="#1b5f82" />
          <text x="166" y="33" textAnchor="middle" fill="#ffffff" fontSize="8.8" fontWeight="700">Bandpass</text>
          <text x="166" y="44" textAnchor="middle" fill="#bae6fd" fontSize="7.8">0.6 – 2.5 Hz</text>

          <line x1="204" y1="34" x2="220" y2="34" stroke="#1b5f82" strokeWidth="2" />

          {/* Clean signal */}
          <path d="M 222 34 L 242 34 L 250 18 L 258 48 L 266 22 L 274 44 L 282 34 L 308 34" fill="none" stroke="#b86327" strokeWidth="2" />
          <text x="265" y="13" textAnchor="middle" fill="#b86327" fontSize="8.5" fontWeight="700">
            {en ? 'Clean P / S' : 'P / S Bersih'}
          </text>

          {/* Bottom: Hodogram Z-N-E */}
          <rect x="14" y="64" width="332" height="36" rx="4" fill="#e6e2d8" stroke="#c5bfb2" />
          <text x="180" y="80" textAnchor="middle" fill="#16596b" fontSize="9" fontWeight="700">
            {en ? '3D Hodogram (Z–N–E Polarization)' : 'Hodogram 3D (Polarisasi Partikel Z–N–E)'}
          </text>
          <text x="180" y="93" textAnchor="middle" fill="#3d515c" fontSize="8.2">
            {en ? 'Linear P (rectilinear) vs Elliptical Rayleigh & Transverse S' : 'P Linear vs Geser S Transversal & Elips Rayleigh'}
          </text>
        </svg>
      )}

      {/* Bab 15: Tomografi Seismik 3D & Receiver Function */}
      {type === 'tomography' && (
        <svg
          viewBox="0 0 360 112"
          className="w-full"
          role="img"
          aria-label={en ? '3D seismic tomography slab vs magma anomalies and Moho Ps receiver function' : 'Tomografi seismik lempeng subduksi, kantong magma, dan konversi fase Moho Ps'}
        >
          {/* Kerak & Mantel */}
          <rect x="16" y="20" width="210" height="22" fill="#cbd5e1" stroke="#64748b" />
          <rect x="16" y="42" width="210" height="54" fill="#e6e2d8" stroke="#94a3b8" />
          <text x="24" y="34" fill="#1a242b" fontSize="8" fontWeight="600">Moho (~35 km)</text>

          {/* Lempeng subduksi cepat +Vp */}
          <polygon points="40,42 74,42 138,94 104,94" fill="#1b5f82" opacity="0.85" />
          <text x="72" y="75" fill="#ffffff" fontSize="8" fontWeight="700">+Vp</text>

          {/* Kantong magma lambat -Vp */}
          <ellipse cx="164" cy="64" rx="22" ry="13" fill="#b83238" opacity="0.85" />
          <text x="164" y="67" textAnchor="middle" fill="#ffffff" fontSize="8" fontWeight="700">−Vp</text>

          {/* Sinar silang tomografi */}
          <line x1="32" y1="94" x2="120" y2="20" stroke="#1e5f45" strokeWidth="1.4" strokeDasharray="3 2" />
          <line x1="198" y1="94" x2="88" y2="20" stroke="#b86327" strokeWidth="1.4" strokeDasharray="3 2" />

          {/* Keterangan kanan */}
          <rect x="236" y="20" width="114" height="76" rx="4" fill="#e6e2d8" stroke="#c5bfb2" />
          <text x="293" y="36" textAnchor="middle" fill="#1b5f82" fontSize="8.8" fontWeight="700">
            {en ? 'Cold Slab (+Vp)' : 'Lempeng (+Vp)'}
          </text>
          <text x="293" y="51" textAnchor="middle" fill="#9e2a2b" fontSize="8.8" fontWeight="700">
            {en ? 'Magma (−Vp)' : 'Magma (−Vp)'}
          </text>
          <text x="293" y="70" textAnchor="middle" fill="#1a242b" fontSize="8" fontWeight="600">Receiver Func.</text>
          <text x="293" y="83" textAnchor="middle" fill="#3d515c" fontSize="7.8">tPs − tP → Moho</text>
        </svg>
      )}

      {/* Bab 16: Bahaya Seismik & Resonansi H/V */}
      {type === 'hazard-hv' && (
        <svg
          viewBox="0 0 360 112"
          className="w-full"
          role="img"
          aria-label={en ? 'Soft soil Nakamura H/V resonance matching building height' : 'Resonansi tanah lunak Nakamura H/V terhadap ketinggian bangunan'}
        >
          {/* Tanah lunak */}
          <rect x="16" y="72" width="180" height="24" fill="#d6c5a9" stroke="#9e7f52" />
          <text x="106" y="88" textAnchor="middle" fill="#1a242b" fontSize="8.5" fontWeight="600">
            {en ? 'Soft Basin Sediment (Low f₀)' : 'Cekungan Tanah Lunak (f₀ Rendah)'}
          </text>

          {/* 3 Gedung */}
          <rect x="36" y="52" width="22" height="20" fill="#475569" />
          <rect x="86" y="38" width="24" height="34" fill="#1b5f82" />
          <rect x="142" y="18" width="26" height="54" fill="#b83238" />
          <text x="47" y="48" textAnchor="middle" fill="#3d515c" fontSize="7.5">5 Hz</text>
          <text x="98" y="34" textAnchor="middle" fill="#1b5f82" fontSize="7.5">1.5 Hz</text>
          <text x="155" y="14" textAnchor="middle" fill="#9e2a2b" fontSize="8" fontWeight="700">0.6 Hz!</text>

          {/* Kurva H/V kanan */}
          <rect x="208" y="16" width="140" height="80" rx="4" fill="#e6e2d8" stroke="#c5bfb2" />
          <path d="M 218 76 L 238 74 Q 256 26 274 72 L 336 76" fill="none" stroke="#b83238" strokeWidth="2.2" />
          <text x="278" y="30" textAnchor="middle" fill="#9e2a2b" fontSize="9" fontWeight="700">
            {en ? 'H/V Peak (f₀)' : 'Puncak H/V (f₀)'}
          </text>
          <text x="278" y="88" textAnchor="middle" fill="#3d515c" fontSize="8">
            {en ? 'PSHA & Site Amplification' : 'PSHA & Amplifikasi Situs'}
          </text>
        </svg>
      )}

      {/* Bab 17: Peringatan Dini EEWS (P vs S) & Tsunami */}
      {type === 'eews-tsunami' && (
        <svg
          viewBox="0 0 360 112"
          className="w-full"
          role="img"
          aria-label={en ? 'Earthquake Early Warning P-wave detection before S-wave and tsunami arrival' : 'Peringatan dini gempa deteksi P sebelum S dan gelombang tsunami'}
        >
          {/* Laut & Subduksi Kiri */}
          <rect x="12" y="54" width="136" height="36" fill="#0369a1" opacity="0.72" />
          <path d="M 18 54 Q 44 38 70 54 T 122 54 T 148 54" fill="none" stroke="#1b5f82" strokeWidth="2.2" />
          <circle cx="42" cy="82" r="5" fill="#d97706" stroke="#ffffff" />
          <text x="78" y="24" textAnchor="middle" fill="#1b5f82" fontSize="9" fontWeight="700">
            {en ? 'Tsunami (Mw≥7.5, h<70 km)' : 'Tsunami (Mw≥7,5, h<70 km)'}
          </text>

          {/* Sensor Pesisir */}
          <polygon points="154,54 166,54 166,42 154,42" fill="#1b5f82" />
          <text x="160" y="70" textAnchor="middle" fill="#1a242b" fontSize="8" fontWeight="700">EEWS</text>

          {/* Sinyal P cepat -> Kota */}
          <line x1="166" y1="45" x2="290" y2="45" stroke="#1e5f45" strokeWidth="2" strokeDasharray="4 2" />
          <text x="228" y="38" textAnchor="middle" fill="#1e5f45" fontSize="8.5" fontWeight="700">
            {en ? 'Fast P Alert → Siren' : 'Deteksi P → Sirine Kota'}
          </text>
          <text x="228" y="60" textAnchor="middle" fill="#9e2a2b" fontSize="8">
            {en ? 'Lead time before S wave' : 'Waktu jeda sebelum S tiba'}
          </text>

          {/* Gedung Kota Kanan */}
          <rect x="296" y="32" width="16" height="48" fill="#475569" />
          <rect x="316" y="22" width="20" height="58" fill="#334155" />
          <rect x="148" y="80" width="198" height="12" fill="#64748b" />
          <text x="316" y="103" textAnchor="middle" fill="#1a242b" fontSize="8" fontWeight="700">
            {en ? 'Coastal City' : 'Kota Pesisir'}
          </text>
        </svg>
      )}
    </div>
  );
}
