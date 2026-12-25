import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, ExternalLink, X } from 'lucide-react';
import { getBibliographyGroupMeta, NMSOP2_BIBLIOGRAPHY } from '../../data/bibliography';
import { getLocalizedGlossary } from '../../data/glossaryEn';
import { getLocalizedNmsop } from '../../data/nmsopCompleteEn';
import { useLanguage } from '../../i18n/LanguageContext';
import { computePetersonPsd } from '../../physics/seismology';
import type { ChapterId } from '../../types';

type ModalTab = 'bab17' | 'is' | 'glosarium' | 'fase' | 'rumus' | 'peterson' | 'mmi' | 'pustaka';

interface Props {
  open: boolean;
  onClose: () => void;
  onJumpToChapter: (id: ChapterId) => void;
}

export function GlossaryModal({ open, onClose, onJumpToChapter }: Props) {
  const { lang } = useLanguage();
  const isEn = lang === 'en';
  const [tab, setTab] = useState<ModalTab>('bab17');
  const [query, setQuery] = useState('');

  const { chapters: nmsopChapters, infoSheets } = getLocalizedNmsop(lang);
  const { glossary, phases, formulas, mmi } = getLocalizedGlossary(lang);

  const peterson = useMemo(() => computePetersonPsd('granit', 60, 12, 50), []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const q = query.trim().toLowerCase();
  const filteredChapters = nmsopChapters.filter(
    (c) =>
      !q ||
      `bab ${c.num}`.includes(q) ||
      `ch ${c.num}`.includes(q) ||
      `chapter ${c.num}`.includes(q) ||
      c.title.toLowerCase().includes(q) ||
      c.enTitle.toLowerCase().includes(q) ||
      c.summary.toLowerCase().includes(q) ||
      c.topics.some((t) => t.toLowerCase().includes(q))
  );
  const filteredGlossary = glossary.filter(
    (g) =>
      !q ||
      g.term.toLowerCase().includes(q) ||
      g.enTerm.toLowerCase().includes(q) ||
      g.definition.toLowerCase().includes(q)
  );
  const filteredBibliography = NMSOP2_BIBLIOGRAPHY.filter(
    (b) =>
      !q ||
      b.citation.toLowerCase().includes(q) ||
      b.doiOrCode.toLowerCase().includes(q) ||
      b.noteId.toLowerCase().includes(q) ||
      b.noteEn.toLowerCase().includes(q)
  );
  const bibliographyGroups = getBibliographyGroupMeta(lang);

  const mapX = (period: number) => 48 + ((Math.log10(period) + 1) / 4) * 520;
  const mapY = (db: number) => 22 + ((-80 - db) / 115) * 210;
  const toPath = (vals: number[]) =>
    vals.map((v, i) => `${i === 0 ? 'M' : 'L'} ${mapX(peterson.periods[i]).toFixed(1)} ${mapY(v).toFixed(1)}`).join(' ');

  const openLab = (id: ChapterId) => {
    onJumpToChapter(id);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0d222c]/60 p-4"
      role="dialog"
      aria-modal="true"
      aria-label={isEn ? 'Complete NMSOP-2 Reference and IASPEI Dictionary' : 'Referensi Lengkap NMSOP-2 dan Kamus IASPEI'}
      onClick={onClose}
    >
      <div
        className="flex max-h-[88vh] w-full max-w-5xl flex-col overflow-hidden rounded-xl border border-[#d5d1c6] bg-[#f8f7f3] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex shrink-0 items-center justify-between gap-3 border-b border-[#235064] bg-[#163a4a] px-4 py-3.5 sm:px-6 sm:py-4 text-[#f6f8f7]">
          <div className="min-w-0">
            <h2 className="font-display text-[15px] sm:text-base font-bold leading-snug text-[#f6f8f7]">
              {isEn ? 'Complete NMSOP-2 Encyclopedia & IASPEI Standards' : 'Ensiklopedia Lengkap NMSOP-2 & Standar IASPEI'}
            </h2>
            <p className="mt-0.5 text-[11px] sm:text-xs leading-snug text-[#bfd0d7]">
              {isEn
                ? 'Core Chapters · 8 Information Sheets · Glossary · Phase Nomenclature · Peterson Curves · MMI/EMS-98 · Bibliography'
                : 'Bab Utama · 8 Information Sheets · Glosarium · Nomenklatur Fase · Kurva Peterson · Skala MMI/EMS-98 · Daftar Pustaka'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={isEn ? 'Close NMSOP-2 reference' : 'Tutup referensi NMSOP-2'}
            className="shrink-0 rounded-md border border-[#346f88] bg-[#204c5f] p-1.5 text-[#f1f5f6] hover:bg-[#2a627a] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="chapter-strip flex shrink-0 items-center gap-1.5 overflow-x-auto border-b border-[#1f2d42] bg-[#0b1220] px-3 py-2 sm:px-4">
          {[
            { id: 'bab17', label: 'NMSOP-2' },
            { id: 'is', label: 'Information Sheets (IS)' },
            { id: 'glosarium', label: isEn ? 'IASPEI Glossary' : 'Glosarium IASPEI' },
            { id: 'fase', label: isEn ? 'Phase Table' : 'Tabel Fase' },
            { id: 'rumus', label: isEn ? 'Practical Formulas' : 'Rumus Praktis' },
            { id: 'peterson', label: isEn ? 'Peterson Curves' : 'Kurva Peterson' },
            { id: 'mmi', label: isEn ? 'MMI & EMS-98 Scale' : 'Skala MMI & EMS-98' },
            { id: 'pustaka', label: isEn ? 'Bibliography' : 'Daftar Pustaka' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id as ModalTab)}
              className={`shrink-0 whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium leading-tight transition-colors cursor-pointer ${
                tab === t.id
                  ? 'border border-amber-500/50 bg-amber-500/20 text-amber-200'
                  : 'border border-transparent text-slate-400 hover:text-slate-100'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="flex-1 overflow-y-auto p-5 text-sm">
          {tab === 'bab17' && (
            <div className="space-y-4">
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  isEn
                    ? 'Filter NMSOP-2 chapters (e.g., array, borehole, calibration, tsunami, receiver)...'
                    : 'Saring bab NMSOP-2 (mis. array, borehole, kalibrasi, tsunami, receiver)...'
                }
                className="w-full rounded border border-[#1f2d42] bg-[#0b1220] px-3 py-2 text-xs text-slate-100 placeholder:text-slate-500 focus:border-amber-500 focus:outline-none"
              />
              <div className="grid gap-3 md:grid-cols-2">
                {filteredChapters.map((ch) => (
                  <article
                    key={ch.num}
                    className="flex flex-col justify-between rounded border border-[#1f2d42] bg-[#0b1220] p-3.5 space-y-2.5"
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="text-[11px] font-mono text-amber-400">
                            {isEn ? `Ch. ${ch.num}` : `Bab ${ch.num}`} · {ch.enTitle}
                          </div>
                          <h3 className="text-sm font-semibold text-slate-100">{ch.title}</h3>
                        </div>
                        <button
                          type="button"
                          onClick={() => openLab(ch.num as ChapterId)}
                          className="flex shrink-0 items-center gap-1 rounded border border-sky-500/50 bg-sky-500/10 px-2 py-1 text-[11px] font-medium text-sky-300 hover:bg-sky-500/20 whitespace-nowrap cursor-pointer"
                        >
                          <span>{isEn ? `Ch. ${ch.num}` : `Bab ${ch.num}`}</span>
                          <ArrowRight className="h-3 w-3" />
                        </button>
                      </div>
                      <p className="text-xs leading-relaxed text-slate-300">{ch.summary}</p>
                      <ul className="space-y-0.5 text-[11px] text-slate-400">
                        {ch.topics.map((tp) => (
                          <li key={tp}>• {tp}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="border-t border-[#172235] pt-2 text-[11px] text-amber-200/80">
                      {isEn ? 'Standard:' : 'Standar:'} {ch.standards}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}

          {tab === 'is' && (
            <div className="grid gap-3 md:grid-cols-2">
              {infoSheets.map((sheet) => (
                <article
                  key={sheet.code}
                  className="flex flex-col justify-between rounded border border-[#1f2d42] bg-[#0b1220] p-3.5 space-y-2.5"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="text-[11px] font-mono text-sky-400">
                          {sheet.code} · {isEn ? `Related Ch. ${sheet.relatedChapter} NMSOP-2` : `Terkait Bab ${sheet.relatedChapter} NMSOP-2`}
                        </div>
                        <h3 className="text-sm font-semibold text-slate-100">{sheet.title}</h3>
                      </div>
                      <button
                        type="button"
                        onClick={() => openLab(sheet.relatedChapter as ChapterId)}
                        className="shrink-0 rounded border border-amber-500/50 bg-amber-500/10 px-2 py-1 text-[11px] font-medium text-amber-200 hover:bg-amber-500/20 whitespace-nowrap cursor-pointer"
                      >
                        {isEn ? `Open Ch. ${sheet.relatedChapter}` : `Buka Bab ${sheet.relatedChapter}`}
                      </button>
                    </div>
                    <p className="text-xs text-slate-300">{sheet.purpose}</p>
                    <ul className="space-y-1 text-[11px] text-slate-400 leading-relaxed">
                      {sheet.checklist.map((item, i) => (
                        <li key={i}>
                          <span className="font-mono text-emerald-400 mr-1.5">{i + 1}.</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="grid grid-cols-3 gap-1.5 border-t border-[#172235] pt-2">
                    {sheet.keyValues.map((kv) => (
                      <div key={kv.label} className="text-[10px]">
                        <div className="text-slate-500">{kv.label}</div>
                        <div className="font-mono text-slate-200 tabular-nums">{kv.value}</div>
                      </div>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          )}

          {tab === 'glosarium' && (
            <div className="space-y-4">
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  isEn
                    ? 'Search seismology terms (e.g., Moho, Beachball, Poles & Zeros, PSHA)...'
                    : 'Cari istilah seismologi (mis. Moho, Beachball, Poles & Zeros, PSHA)...'
                }
                className="w-full rounded border border-[#1f2d42] bg-[#0b1220] px-3 py-2 text-xs text-slate-100 placeholder:text-slate-500 focus:border-amber-500 focus:outline-none"
              />
              <div className="divide-y divide-[#1f2d42]">
                {filteredGlossary.map((item) => (
                  <div key={item.term} className="py-3">
                    <div className="flex flex-wrap items-baseline gap-2">
                      <span className="font-semibold text-slate-100">{item.term}</span>
                      <span className="text-xs text-slate-400">· {item.enTerm}</span>
                      <span className="text-xs text-amber-400/90">· {item.category}</span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-slate-300">{item.definition}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'fase' && (
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-[#2d415e] text-slate-400">
                    <th className="py-2 pr-3 font-medium">{isEn ? 'Code' : 'Kode'}</th>
                    <th className="py-2 pr-3 font-medium">{isEn ? 'Category' : 'Kategori'}</th>
                    <th className="py-2 pr-3 font-medium">{isEn ? 'Ray Path' : 'Lintasan'}</th>
                    <th className="py-2 pr-3 font-medium">{isEn ? 'Distance Δ' : 'Jarak Δ'}</th>
                    <th className="py-2 font-medium">{isEn ? 'Observatory Notes' : 'Catatan Observatorium'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1f2d42]">
                  {phases.map((row) => (
                    <tr key={row.code}>
                      <td className="py-2.5 pr-3 font-mono font-semibold text-sky-300 whitespace-nowrap">{row.code}</td>
                      <td className="py-2.5 pr-3 text-slate-300 whitespace-nowrap">{row.category}</td>
                      <td className="py-2.5 pr-3 text-slate-300">{row.path}</td>
                      <td className="py-2.5 pr-3 font-mono text-amber-300 whitespace-nowrap tabular-nums">{row.distanceRange}</td>
                      <td className="py-2.5 text-slate-400">{row.notes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {tab === 'rumus' && (
            <div className="grid gap-4 md:grid-cols-2">
              {formulas.map((f) => (
                <div key={f.name} className="rounded border border-[#1f2d42] bg-[#0b1220] p-3.5">
                  <h3 className="text-xs font-semibold text-amber-300">{f.name}</h3>
                  <div className="mt-2 rounded border border-[#172235] bg-[#070b12] px-3 py-2 font-mono text-xs text-sky-200 tabular-nums">
                    {f.formula}
                  </div>
                  <p className="mt-2 text-[11px] text-slate-400">{f.variables}</p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-300">{f.usage}</p>
                </div>
              ))}
            </div>
          )}

          {tab === 'peterson' && (
            <div className="space-y-3">
              <p className="text-xs leading-relaxed text-slate-300">
                {isEn
                  ? 'The Peterson (1993) reference noise curves benchmark seismic station quality. The horizontal axis shows period (seconds) on a log scale, and the vertical axis shows acceleration power spectral density in dB relative to (m/s²)²/Hz.'
                  : 'Kurva referensi model derau Peterson (1993) menjadi patokan kualitas lokasi stasiun seismik. Sumbu datar menunjukkan periode (detik) dalam skala logaritmik, sedangkan sumbu tegak menunjukkan daya kerapatan spektral percepatan dalam dB relatif terhadap (m/s²)²/Hz.'}
              </p>
              <div className="rounded border border-[#1f2d42] bg-[#070b12] p-3">
                <svg viewBox="0 0 600 265" className="w-full" role="img" aria-label={isEn ? 'Peterson NLNM and NHNM noise curves' : 'Kurva Model Derau Peterson NLNM dan NHNM'}>
                  {[-90, -110, -130, -150, -170, -190].map((db) => (
                    <g key={db}>
                      <line x1="48" x2="568" y1={mapY(db)} y2={mapY(db)} stroke="#b9c6cb" strokeWidth="1" />
                      <text x="42" y={mapY(db) + 3} textAnchor="end" fill="#3a4c57" fontSize="9" fontFamily="IBM Plex Mono">
                        {db}
                      </text>
                    </g>
                  ))}
                  {[0.1, 1, 10, 100, 1000].map((per) => (
                    <g key={per}>
                      <line x1={mapX(per)} x2={mapX(per)} y1="22" y2="232" stroke="#b9c6cb" strokeWidth="1" />
                      <text x={mapX(per)} y="248" textAnchor="middle" fill="#3a4c57" fontSize="9" fontFamily="IBM Plex Mono">
                        {per} s
                      </text>
                    </g>
                  ))}
                  <path d={toPath(peterson.nhnmDb)} fill="none" stroke="#9e2a2b" strokeWidth="2" />
                  <path d={toPath(peterson.nlnmDb)} fill="none" stroke="#1b5f82" strokeWidth="2" />
                  <path d={toPath(peterson.stationDb)} fill="none" stroke="#1a242b" strokeWidth="2" strokeDasharray="5 3" />
                  <text x="562" y="42" textAnchor="end" fill="#9e2a2b" fontSize="10" fontFamily="IBM Plex Mono">
                    {isEn ? 'NHNM (High Noise)' : 'NHNM (Batas Tinggi)'}
                  </text>
                  <text x="562" y="218" textAnchor="end" fill="#1b5f82" fontSize="10" fontFamily="IBM Plex Mono">
                    {isEn ? 'NLNM (Low Noise)' : 'NLNM (Batas Rendah)'}
                  </text>
                  <text x="562" y="182" textAnchor="end" fill="#1a242b" fontSize="10" fontFamily="IBM Plex Mono">
                    {isEn ? 'Sample Granite Vault' : 'Contoh Vault Granit'}
                  </text>
                </svg>
              </div>
            </div>
          )}

          {tab === 'mmi' && (
            <div className="divide-y divide-[#1f2d42]">
              {mmi.map((m) => (
                <div key={m.roman} className="flex items-start gap-3 py-2.5 text-xs">
                  <div
                    className="flex h-7 w-10 shrink-0 items-center justify-center rounded font-mono font-bold text-slate-950"
                    style={{ backgroundColor: m.color }}
                  >
                    {m.roman}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline gap-2">
                      <span className="font-semibold text-slate-100">{m.label}</span>
                      <span className="font-mono text-[11px] text-slate-400 tabular-nums">· PGA {m.pgaRange}</span>
                    </div>
                    <p className="mt-0.5 text-slate-300">{m.description}</p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {tab === 'pustaka' && (
            <div className="space-y-5">
              <div className="rounded border border-[#1f2d42] bg-[#0b1220] p-3.5 text-xs leading-relaxed text-slate-300">
                <span className="font-semibold text-slate-100">
                  {isEn ? 'Source Verification & Provenance:' : 'Sumber Utama & Keaslian Rujukan:'}
                </span>{' '}
                {isEn
                  ? 'All chapters, phase tables, noise curves, magnitude procedures, and observatory practices in Buku Geof 3D are adapted from the IASPEI New Manual of Seismological Observatory Practice (NMSOP-2), edited by Peter Bormann and published by GeoForschungsZentrum Potsdam (GFZ).'
                  : 'Seluruh bab, tabel fase, kurva derau, prosedur magnitudo, dan standar praktik observatorium pada Buku Geof 3D disusun berdasarkan IASPEI New Manual of Seismological Observatory Practice (NMSOP-2), editor Peter Bormann, diterbitkan oleh GeoForschungsZentrum Potsdam (GFZ).'}
              </div>

              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  isEn
                    ? 'Filter bibliography (e.g., Bormann, Wielandt, Peterson, AK135, 10.2312)...'
                    : 'Cari daftar pustaka (mis. Bormann, Wielandt, Peterson, AK135, 10.2312)...'
                }
                className="w-full rounded border border-[#1f2d42] bg-[#0b1220] px-3 py-2 text-xs text-slate-100 placeholder:text-slate-500 focus:border-amber-500 focus:outline-none"
              />

              <div className="space-y-6">
                {bibliographyGroups.map((group) => {
                  const entries = filteredBibliography.filter((b) => b.group === group.id);
                  if (entries.length === 0) return null;
                  return (
                    <section key={group.id} className="space-y-2.5">
                      <div className="border-b border-[#1f2d42] pb-1.5">
                        <h3 className="font-display text-sm font-bold text-slate-100">{group.title}</h3>
                        <p className="text-[11px] text-slate-400">{group.subtitle}</p>
                      </div>
                      <div className="space-y-2.5">
                        {entries.map((entry, idx) => (
                          <article
                            key={entry.id}
                            className="rounded border border-[#1f2d42] bg-[#0b1220] p-3.5 text-xs space-y-1.5"
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span className="font-mono text-[11px] font-semibold text-amber-400">
                                [{idx + 1}] {entry.doiOrCode}
                              </span>
                              {entry.url && (
                                <a
                                  href={entry.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 rounded border border-sky-500/50 bg-sky-500/10 px-2 py-0.5 text-[11px] font-medium text-sky-300 hover:bg-sky-500/20"
                                >
                                  <span>{isEn ? 'Open Source' : 'Buka Sumber'}</span>
                                  <ExternalLink className="h-3 w-3" />
                                </a>
                              )}
                            </div>
                            <p className="leading-relaxed text-slate-100">{entry.citation}</p>
                            <p className="text-[11px] leading-relaxed text-slate-400">
                              {isEn ? entry.noteEn : entry.noteId}
                            </p>
                          </article>
                        ))}
                      </div>
                    </section>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
