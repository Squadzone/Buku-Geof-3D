import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { BeachballSvg } from './BeachballSvg';
import { ConceptDiagrams } from './ConceptDiagrams';
import { getLocalizedNmsop } from '../../data/nmsopCompleteEn';
import { getLocalizedChapters } from '../../data/curriculumEn';
import { useLanguage } from '../../i18n/LanguageContext';
import {
  translateFaultMechanism,
  translateMagnitudeNote,
  translatePsdLabel,
  translateShadowStatus,
  translateTsunamiReason,
} from '../../i18n/dynamicText';
import {
  classifyFaultMechanism,
  computeBeamformingMetrics,
  computeIaspeiArrivals,
  computeMagnitudes,
  computeMmiAndTsunami,
  computePetersonPsd,
  estimateDistanceKmFromTsTp,
  getShadowZoneStatus,
  SUMATRA_STATIONS,
  SUMATRA_TRUE_EVENT,
} from '../../physics/seismology';
import type {
  BedrockType,
  BookTab,
  ChapterId,
  FaultType,
  FilterMode,
  LabGroupId,
  LabState,
  VolcanoActivity,
  WaveParticleMode,
} from '../../types';

interface Props {
  chapter: ChapterId;
  labGroup: LabGroupId;
  activeTab: BookTab;
  onChangeTab: (t: BookTab) => void;
  onSelectChapter: (id: ChapterId) => void;
  labState: LabState;
  onUpdateState: (patch: Partial<LabState>) => void;
  onTriggerRupture: () => void;
  onResetBab1: () => void;
  onPickReset: () => void;
}

function SliderRow({
  id,
  label,
  value,
  min,
  max,
  step = 1,
  unit = '',
  onChange,
  formatVal,
}: {
  id: string;
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  unit?: string;
  onChange: (v: number) => void;
  formatVal?: (v: number) => string;
}) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between gap-2 text-xs">
        <label htmlFor={id} className="text-slate-300 font-medium">
          {label}
        </label>
        <span className="font-mono text-amber-300 tabular-nums">
          {formatVal ? formatVal(value) : value}
          {unit ? ` ${unit}` : ''}
        </span>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="obs-slider"
      />
    </div>
  );
}

export function BookPanel({
  chapter,
  labGroup,
  activeTab,
  onChangeTab,
  onSelectChapter,
  labState,
  onUpdateState,
  onTriggerRupture,
  onResetBab1,
  onPickReset,
}: Props) {
  const { lang } = useLanguage();
  const isEn = lang === 'en';
  const scrollRef = useRef<HTMLDivElement>(null);
  const chapters = getLocalizedChapters(lang);
  const { chapters: nmsopChapters, infoSheets } = getLocalizedNmsop(lang);
  const data = chapters.find((c) => c.id === chapter)!;

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  }, [chapter, activeTab]);

  const shadowInfo = chapter === 2 || labGroup === 2 ? getShadowZoneStatus(labState.stationDistanceDeg) : null;
  const iaspeiList = chapter === 2 || labGroup === 2 ? computeIaspeiArrivals(labState.stationDistanceDeg, 33).slice(0, 6) : [];
  const psdInfo =
    chapter === 4 || chapter === 7 || labGroup === 3
      ? computePetersonPsd(
          labState.bedrockType,
          labState.coastDistanceKm,
          labState.roadDistanceKm,
          labState.vaultDepthM
        )
      : null;
  const beamMetrics =
    chapter === 8 || chapter === 9 || labGroup === 5
      ? computeBeamformingMetrics(
          labState.arrayBackAzimuthDeg,
          labState.arraySlowness,
          labState.beamAzimuthDeg,
          labState.beamSlowness
        )
      : null;
  const magTable =
    chapter === 3 || chapter === 11 || chapter === 12 || chapter === 16 || chapter === 17 || labGroup === 6 || labGroup === 8
      ? computeMagnitudes(labState.quakeMagnitudeMw)
      : null;
  const mmiResult =
    chapter === 12 || chapter === 16 || chapter === 17 || labGroup === 8
      ? computeMmiAndTsunami(labState.quakeMagnitudeMw, labState.quakeDepthKm, 85, labState.basinSoil)
      : null;

  return (
    <aside className="flex h-full min-h-0 flex-col border-l border-[#d5d1c6] bg-[#f8f7f3]">
      {/* Kepala Bab */}
      <div className="shrink-0 border-b border-[#e1ddd3] bg-[#fcfbf8] px-5 py-3.5">
        <div className="flex flex-wrap items-center gap-2 text-[11px] font-medium text-[#5d6e78]">
          <span className="rounded bg-[#e8f1f3] px-1.5 py-0.5 font-mono font-semibold text-[#16596b]">
            {isEn ? `Ch. ${data.id} / 17` : `Bab ${data.id} / 17`}
          </span>
          <span aria-hidden="true">·</span>
          <span>{isEn ? `${data.level} Level` : `Tingkat ${data.level}`}</span>
          <span aria-hidden="true">·</span>
          <span className="text-[#b86327]">{data.nmsopRef}</span>
        </div>
        <h2 className="mt-1.5 font-display text-[17px] font-bold text-[#1a2830] leading-snug">
          {data.fullTitle}
        </h2>
        <p className="mt-0.5 text-[12px] text-[#52636d] leading-relaxed">{data.subtitle}</p>
      </div>

      {/* 3 Sub-tab Buku */}
      <div
        role="tablist"
        aria-label={isEn ? 'Study Book Tabs' : 'Sub-tab Buku Materi'}
        className="grid shrink-0 grid-cols-3 border-b border-[#d5d1c6] bg-[#efede7] p-1.5 gap-1.5"
      >
        {[
          { id: 'konsep', label: isEn ? '1. Concepts' : '1. Konsep & Teori' },
          { id: 'eksperimen', label: isEn ? '2. 3D Controls' : '2. Kontrol 3D' },
          { id: 'praktik', label: isEn ? '3. Practice' : '3. Latihan Praktik' },
        ].map((t) => {
          const active = activeTab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onChangeTab(t.id as BookTab)}
              className={`truncate rounded-md px-2 py-1.5 text-[11.5px] font-medium cursor-pointer ${
                active
                  ? 'border border-[#1e6f84] bg-[#fcfbf8] text-[#155363] font-semibold shadow-xs'
                  : 'border border-transparent text-[#4b5d67] hover:bg-[#e6e3da] hover:text-[#1f2b33]'
              }`}
            >
              {t.label}
            </button>
          );
        })}
      </div>

      {/* Konten Sub-Tab dengan jarak baca lega */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto px-5 py-5 space-y-6 text-[13px] leading-[1.68]">
        {activeTab === 'konsep' && (
          <>
            <p className="text-[13.5px] leading-[1.72] text-[#283740]">{data.intro}</p>

            <ConceptDiagrams type={data.diagramType} />

            <section className="space-y-3">
              <h3 className="font-display text-[13px] font-bold text-[#163a4a] border-l-3 border-[#1e6f84] pl-2.5">
                {isEn ? 'Core Physics Principles' : 'Prinsip Fisika Utama'}
              </h3>
              <div className="space-y-3.5 divide-y divide-[#e3dfd6]">
                {data.physicsPrinciples.map((p) => (
                  <div key={p.title} className="pt-3 first:pt-0">
                    <h4 className="text-[13px] font-semibold text-[#1a2830]">{p.title}</h4>
                    <p className="mt-1 text-[12.5px] leading-[1.68] text-[#3a4b55]">{p.body}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded border border-[#24344d] bg-[#0b1220] p-3.5">
              <h3 className="text-xs font-semibold text-sky-300">{data.indonesiaContext.title}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                {data.indonesiaContext.body}
              </p>
            </section>

            <section className="space-y-1.5">
              <h3 className="text-xs font-semibold text-slate-200">
                {isEn ? `Key Takeaways · ${data.nmsopRef}` : `Poin Kunci ${data.nmsopRef}`}
              </h3>
              <ul className="space-y-1.5 text-xs text-slate-300">
                {data.keyTakeaways.map((pt, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="font-mono text-amber-400 shrink-0">{i + 1}.</span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Cakupan Lengkap Bab NMSOP-2 & Information Sheets yang Terhubung */}
            {(() => {
              const linkedChapters = nmsopChapters.filter((entry) => entry.num === chapter);
              const linkedSheets = infoSheets.filter((sheet) => sheet.relatedChapter === chapter);
              if (linkedChapters.length === 0 && linkedSheets.length === 0) return null;
              return (
                <section className="space-y-3 border-t border-[#1f2d42] pt-4">
                  <h3 className="font-display text-xs font-semibold text-amber-300">
                    {isEn ? `Official NMSOP-2 Outline · Ch. ${chapter}` : `Rincian Resmi NMSOP-2 · Bab ${chapter}`}
                  </h3>

                  <div className="space-y-2.5">
                    {linkedChapters.map((entry) => (
                      <article
                        key={entry.num}
                        className="rounded border border-[#24344d] bg-[#0b1220] p-3 space-y-2"
                      >
                        <div>
                          <div className="flex items-baseline justify-between gap-2">
                            <span className="font-mono text-[11px] font-semibold text-amber-400">
                              {isEn ? `NMSOP-2 Ch. ${entry.num}` : `NMSOP-2 Bab ${entry.num}`}
                            </span>
                            <span className="text-[10px] text-slate-500 text-right truncate">
                              {entry.enTitle}
                            </span>
                          </div>
                          <h4 className="mt-0.5 text-xs font-semibold text-slate-100">
                            {entry.title}
                          </h4>
                        </div>
                        <p className="text-xs leading-relaxed text-slate-300">{entry.summary}</p>
                        <ul className="space-y-1 text-[11px] text-slate-300">
                          {entry.topics.map((topic, idx) => (
                            <li key={idx} className="flex gap-1.5">
                              <span className="text-sky-400 shrink-0">•</span>
                              <span>{topic}</span>
                            </li>
                          ))}
                        </ul>
                        <div className="border-t border-[#172235] pt-1.5 text-[10px] text-slate-400">
                          <span className="font-semibold text-slate-300">
                            {isEn ? 'Standard:' : 'Standar:'}
                          </span>{' '}
                          {entry.standards}
                        </div>
                      </article>
                    ))}
                  </div>

                  {linkedSheets.length > 0 && (
                    <div className="space-y-2">
                      <h4 className="text-[11px] font-semibold text-sky-300">
                        {isEn ? 'Related Information Sheets (IS)' : 'Information Sheets (IS) Terkait'}
                      </h4>
                      {linkedSheets.map((sheet) => (
                        <article
                          key={sheet.code}
                          className="rounded border border-[#1f2d42] bg-[#090f1a] p-3 space-y-2"
                        >
                          <div className="flex items-baseline justify-between gap-2">
                            <span className="font-mono text-[11px] font-semibold text-sky-300">
                              {sheet.code}
                            </span>
                            <span className="text-[10px] text-slate-500">
                              {isEn ? `Ch. ${sheet.relatedChapter}` : `Bab ${sheet.relatedChapter}`}
                            </span>
                          </div>
                          <div className="text-xs font-semibold text-slate-100">{sheet.title}</div>
                          <p className="text-[11px] leading-relaxed text-slate-300">
                            {sheet.purpose}
                          </p>
                          <ul className="space-y-1 text-[11px] text-slate-300">
                            {sheet.checklist.map((item, idx) => (
                              <li key={idx} className="flex gap-1.5">
                                <span className="font-mono text-emerald-400 shrink-0">
                                  {idx + 1}.
                                </span>
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                          {sheet.keyValues.length > 0 && (
                            <div className="grid grid-cols-2 gap-1.5 border-t border-[#172235] pt-2">
                              {sheet.keyValues.map((kv) => (
                                <div
                                  key={kv.label}
                                  className="rounded border border-[#172235] bg-[#0b1220] px-2 py-1"
                                >
                                  <div className="text-[9px] text-slate-400 truncate">
                                    {kv.label}
                                  </div>
                                  <div className="font-mono text-[10px] font-semibold text-amber-200 tabular-nums">
                                    {kv.value}
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}
                        </article>
                      ))}
                    </div>
                  )}
                </section>
              );
            })()}
          </>
        )}

        {activeTab === 'eksperimen' && (
          <div className="space-y-5">
            {/* BAB 1: Tektonik & Mekanisme Sesar */}
            {chapter === 1 && (
              <>
                <div className="space-y-2">
                  <span className="text-xs font-medium text-slate-300">
                    {isEn ? 'Fault Mechanism Type' : 'Jenis Mekanisme Sesar'}
                  </span>
                  <div className="grid grid-cols-2 gap-1.5">
                    {(
                      [
                        ['normal', isEn ? 'Normal Fault' : 'Sesar Turun'],
                        ['reverse', isEn ? 'Reverse / Thrust' : 'Sesar Naik / Anjak'],
                        ['strike-left', isEn ? 'Left-Lateral' : 'Geser Mengiri'],
                        ['strike-right', isEn ? 'Right-Lateral' : 'Geser Menganan'],
                        ['oblique', isEn ? 'Oblique Fault' : 'Sesar Miring'],
                      ] as Array<[FaultType, string]>
                    ).map(([id, label]) => (
                      <button
                        key={id}
                        type="button"
                        onClick={() => onUpdateState({ faultType: id, ruptureTriggered: false })}
                        className={`rounded border px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                          labState.faultType === id
                            ? 'border-amber-500 bg-amber-500/20 text-amber-200'
                            : 'border-[#1f2d42] bg-[#0b1220] text-slate-300 hover:border-slate-500'
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>

                <SliderRow
                  id="stress-slider"
                  label={isEn ? 'Elastic Stress Accumulation' : 'Akumulasi Tegangan Elastis'}
                  value={labState.stressLevel}
                  min={0}
                  max={100}
                  unit="%"
                  onChange={(v) => onUpdateState({ stressLevel: v })}
                />

                <SliderRow
                  id="hypo-depth-slider"
                  label={isEn ? 'Hypocenter Depth' : 'Kedalaman Hiposenter'}
                  value={labState.hypocenterDepthKm}
                  min={5}
                  max={50}
                  unit="km"
                  onChange={(v) => onUpdateState({ hypocenterDepthKm: v })}
                />

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={onTriggerRupture}
                    className="flex-1 rounded border border-amber-500 bg-amber-500/20 px-3 py-2 text-xs font-semibold text-amber-100 hover:bg-amber-500/30 cursor-pointer"
                  >
                    {isEn ? 'Trigger Earthquake Rupture' : 'Picu Patahan Gempa'}
                  </button>
                  <button
                    type="button"
                    onClick={onResetBab1}
                    className="rounded border border-[#2d415e] bg-[#0b1220] px-3 py-2 text-xs font-medium text-slate-300 hover:text-white cursor-pointer"
                  >
                    Reset
                  </button>
                </div>

                <div className="rounded border border-[#1f2d42] bg-[#0b1220] p-3 text-xs text-slate-300 space-y-1">
                  <div className="font-semibold text-slate-200">
                    {isEn ? 'Block Mechanics Status' : 'Status Mekanika Blok'}
                  </div>
                  <p>
                    {labState.ruptureTriggered
                      ? isEn
                        ? 'Rupture triggered! P waves (blue) and S waves (red) radiate outward from the hypocenter.'
                        : 'Patahan telah terjadi! Gelombang P (biru) dan S (merah) memancar ke segala arah dari hiposenter.'
                      : isEn
                        ? 'Fault is locked. Watch the elastic surface grid bend as stress approaches 100%.'
                        : 'Batuan masih terkunci. Perhatikan kelengkungan grid elastis saat tegangan mendekati 100%.'}
                  </p>
                </div>
              </>
            )}

            {/* BAB 2: Gelombang & Interior Bumi */}
            {chapter === 2 && (
              <>
                <SliderRow
                  id="station-dist-slider"
                  label={isEn ? 'Station Angular Distance (Δ)' : 'Jarak Sudut Stasiun (Δ)'}
                  value={labState.stationDistanceDeg}
                  min={5}
                  max={175}
                  unit="°"
                  onChange={(v) => onUpdateState({ stationDistanceDeg: v })}
                />

                {shadowInfo && (() => {
                  const sLoc = translateShadowStatus(shadowInfo, lang);
                  return (
                    <div className="rounded border border-[#1f2d42] bg-[#0b1220] p-3 space-y-1.5">
                      <div className="text-xs font-semibold text-amber-300">{sLoc.title}</div>
                      <p className="text-xs text-slate-300 leading-relaxed">{sLoc.description}</p>
                    </div>
                  );
                })()}

                <div className="space-y-2">
                  <span className="text-xs font-medium text-slate-300">
                    {isEn ? 'Rock Particle Microscope (6×6×6)' : 'Mikroskop Getaran Partikel Batuan (6×6×6)'}
                  </span>
                  <div className="grid grid-cols-2 gap-1.5">
                    {(['P', 'S', 'Rayleigh', 'Love'] as WaveParticleMode[]).map((mode) => (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => onUpdateState({ particleMode: mode })}
                        className={`rounded border px-2.5 py-1.5 text-xs font-medium cursor-pointer ${
                          labState.particleMode === mode
                            ? 'border-sky-500 bg-sky-500/20 text-sky-200'
                            : 'border-[#1f2d42] bg-[#0b1220] text-slate-300'
                        }`}
                      >
                        {isEn ? `${mode} Wave` : `Gelombang ${mode}`}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex gap-3 text-xs">
                  <label className="flex items-center gap-2 text-slate-300 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={labState.showCorePhases}
                      onChange={(e) => onUpdateState({ showCorePhases: e.target.checked })}
                      className="accent-amber-500"
                    />
                    {isEn ? 'Show Core Phases' : 'Tampilkan Fase Inti'}
                  </label>
                  <label className="flex items-center gap-2 text-slate-300 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={labState.showSurfaceWaves}
                      onChange={(e) => onUpdateState({ showSurfaceWaves: e.target.checked })}
                      className="accent-amber-500"
                    />
                    {isEn ? 'Surface Waves' : 'Gelombang Permukaan'}
                  </label>
                </div>

                <div className="rounded border border-[#1f2d42] bg-[#0b1220] p-3">
                  <div className="text-xs font-semibold text-slate-200 mb-2">
                    {isEn ? 'Earliest IASPEI Phase Arrivals' : 'Fase IASPEI Terdekat yang Tiba'}
                  </div>
                  <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-xs font-mono tabular-nums">
                    {iaspeiList.map((a) => (
                      <div key={a.name} className="flex justify-between">
                        <span style={{ color: a.color }}>{a.name}</span>
                        <span className="text-slate-300">
                          {a.timeSec.toFixed(0)} {isEn ? 's' : 'dtk'}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}

            {/* BAB 3: Sumber Gempa, Skala Magnitudo Mw & Mekanisme Fokus (Beachball) */}
            {chapter === 3 && magTable && (
              <>
                <div className="space-y-2">
                  <SliderRow
                    id="ch3-mw-slider"
                    label={isEn ? 'Magnitude Scale Saturation Test (Mw)' : 'Uji Saturasi Skala Magnitudo (Mw)'}
                    value={labState.quakeMagnitudeMw}
                    min={4.5}
                    max={9.2}
                    step={0.1}
                    unit="Mw"
                    formatVal={(v) => v.toFixed(1)}
                    onChange={(v) => onUpdateState({ quakeMagnitudeMw: v })}
                  />
                  <div className="grid grid-cols-4 gap-1.5 text-center font-mono tabular-nums">
                    {[
                      ['ML', magTable.ml],
                      ['mb', magTable.mb],
                      ['Ms', magTable.ms],
                      ['Mw', magTable.mw],
                    ].map(([k, v]) => (
                      <div key={String(k)} className="rounded border border-[#1f2d42] bg-[#0b1220] py-1.5">
                        <div className="text-[10px] text-slate-400">{k}</div>
                        <div className={`text-xs font-semibold ${k === 'Mw' ? 'text-amber-300' : 'text-slate-200'}`}>
                          {Number(v).toFixed(2)}
                        </div>
                      </div>
                    ))}
                  </div>
                  <p className="text-[11px] text-slate-400">
                    {translateMagnitudeNote(labState.quakeMagnitudeMw, magTable.note, lang)}
                  </p>
                </div>

                <div className="border-t border-[#1f2d42] pt-3 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-slate-200">
                      {isEn ? 'Focal Mechanism (2D Beachball)' : 'Mekanisme Fokus (Beachball 2D)'}
                    </span>
                    <span className="text-[11px] text-amber-300 text-right">
                      {translateFaultMechanism(labState.rakeDeg, classifyFaultMechanism(labState.rakeDeg), lang)}
                    </span>
                  </div>
                  <div className="flex justify-center rounded border border-[#1f2d42] bg-[#0b1220] py-3">
                    <BeachballSvg strikeDeg={labState.strikeDeg} dipDeg={labState.dipDeg} rakeDeg={labState.rakeDeg} size={156} />
                  </div>
                  <div className="flex gap-1.5">
                    {[
                      { label: isEn ? 'Thrust Fault' : 'Sesar Naik', s: 315, d: 35, r: 90 },
                      { label: isEn ? 'Normal Fault' : 'Sesar Turun', s: 12, d: 45, r: -90 },
                      { label: isEn ? 'Strike-Slip' : 'Sesar Geser', s: 0, d: 88, r: 0 },
                    ].map((pre) => (
                      <button
                        key={pre.label}
                        type="button"
                        onClick={() => onUpdateState({ strikeDeg: pre.s, dipDeg: pre.d, rakeDeg: pre.r })}
                        className="flex-1 rounded border border-[#1f2d42] bg-[#0b1220] px-2 py-1 text-[11px] text-slate-300 hover:border-amber-500/60 cursor-pointer"
                      >
                        {pre.label}
                      </button>
                    ))}
                  </div>
                  <SliderRow id="ch3-strike-sl" label="Strike" value={labState.strikeDeg} min={0} max={360} unit="°" onChange={(v) => onUpdateState({ strikeDeg: v })} />
                  <SliderRow id="ch3-dip-sl" label="Dip" value={labState.dipDeg} min={5} max={90} unit="°" onChange={(v) => onUpdateState({ dipDeg: v })} />
                  <SliderRow id="ch3-rake-sl" label="Rake" value={labState.rakeDeg} min={-180} max={180} unit="°" onChange={(v) => onUpdateState({ rakeDeg: v })} />
                </div>

                {labGroup === 1 && (
                  <div className="border-t border-[#1f2d42] pt-3 space-y-2.5">
                    <SliderRow
                      id="ch3-stress-slider"
                      label={isEn ? 'Asperity Elastic Stress' : 'Tegangan Elastis Asperity'}
                      value={labState.stressLevel}
                      min={0}
                      max={100}
                      unit="%"
                      onChange={(v) => onUpdateState({ stressLevel: v })}
                    />
                  </div>
                )}
              </>
            )}

            {/* BAB 4 & BAB 7: Derau Seismik (Bab 4) & Pemilihan Situs / Vault (Bab 7) */}
            {(chapter === 4 || chapter === 7) && (
              <>
                {chapter === 7 && (
                  <SliderRow
                    id="vault-depth-slider"
                    label={isEn ? 'Vault / Borehole Depth' : 'Kedalaman Ruang Vault / Borehole'}
                    value={labState.vaultDepthM}
                    min={0}
                    max={120}
                    unit="m"
                    onChange={(v) => onUpdateState({ vaultDepthM: v })}
                  />
                )}

                <div className="space-y-2">
                  <span className="text-xs font-medium text-slate-300">
                    {isEn ? 'Station Bedrock Type' : 'Jenis Batuan Dasar Stasiun'}
                  </span>
                  <div className="grid grid-cols-3 gap-1.5">
                    {(
                      [
                        ['granit', isEn ? 'Hard Granite' : 'Granit Keras'],
                        ['sedimen', isEn ? 'Sediment' : 'Sedimen'],
                        ['aluvial', isEn ? 'Soft Alluvial' : 'Aluvial Lunak'],
                      ] as Array<[BedrockType, string]>
                    ).map(([id, label]) => (
                      <button
                        key={id}
                        type="button"
                        onClick={() => onUpdateState({ bedrockType: id })}
                        className={`rounded border px-2 py-1.5 text-xs font-medium cursor-pointer ${
                          labState.bedrockType === id
                            ? 'border-amber-500 bg-amber-500/20 text-amber-200'
                            : 'border-[#1f2d42] bg-[#0b1220] text-slate-300'
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>

                <SliderRow
                  id="coast-dist-slider"
                  label={isEn ? 'Distance from Coast (Microseisms)' : 'Jarak dari Pantai (Mikroseismik)'}
                  value={labState.coastDistanceKm}
                  min={1}
                  max={120}
                  unit="km"
                  onChange={(v) => onUpdateState({ coastDistanceKm: v })}
                />
                <SliderRow
                  id="road-dist-slider"
                  label={isEn ? 'Distance from Highway (Cultural)' : 'Jarak dari Jalan Raya (Derau Budaya)'}
                  value={labState.roadDistanceKm}
                  min={0.2}
                  max={25}
                  step={0.2}
                  unit="km"
                  formatVal={(v) => v.toFixed(1)}
                  onChange={(v) => onUpdateState({ roadDistanceKm: v })}
                />

                {chapter === 4 && (
                  <SliderRow
                    id="vault-depth-slider-ch4"
                    label={isEn ? 'Vault / Borehole Depth' : 'Kedalaman Ruang Vault / Borehole'}
                    value={labState.vaultDepthM}
                    min={0}
                    max={120}
                    unit="m"
                    onChange={(v) => onUpdateState({ vaultDepthM: v })}
                  />
                )}

                <div className="rounded border border-[#1f2d42] bg-[#0b1220] p-3 text-xs space-y-1">
                  <div className="text-slate-400">
                    {isEn ? 'Peterson Standard Evaluation (NLNM / NHNM)' : 'Evaluasi Standar Peterson (NLNM / NHNM)'}
                  </div>
                  <div className="font-semibold text-amber-300">
                    {psdInfo ? translatePsdLabel(psdInfo.label, lang) : ''}
                  </div>
                  <p className="text-slate-400">
                    {isEn ? (
                      <>Open the <strong className="text-slate-200">PSD Spectrum</strong> tab below to compare the noise curve against NLNM and NHNM.</>
                    ) : (
                      <>Buka tab <strong className="text-slate-200">Spektrum PSD</strong> di panel bawah untuk melihat posisi kurva derau terhadap batas NLNM dan NHNM.</>
                    )}
                  </p>
                </div>
              </>
            )}

            {/* BAB 5 (Sensor) & BAB 6 (Akuisisi & Digitalisasi) */}
            {(chapter === 5 || chapter === 6) && (
              <>
                {chapter === 6 && (
                  <SliderRow
                    id="sr-slider-top"
                    label={isEn ? 'ADC Sampling Rate (fs)' : 'Laju Pencuplikan ADC (Sampling Rate)'}
                    value={labState.samplingRateHz}
                    min={5}
                    max={100}
                    step={1}
                    unit="Hz"
                    onChange={(v) => onUpdateState({ samplingRateHz: v })}
                  />
                )}

                <SliderRow
                  id="damping-slider"
                  label={isEn ? 'Damping Ratio (ζ)' : 'Rasio Redaman (ζ)'}
                  value={labState.dampingRatio}
                  min={0.1}
                  max={2.0}
                  step={0.05}
                  formatVal={(v) =>
                    isEn
                      ? `${v.toFixed(2)} ${v < 0.45 ? '(Under)' : v <= 0.9 ? '(Critical)' : '(Over)'}`
                      : `${v.toFixed(2)} ${v < 0.45 ? '(Kurang)' : v <= 0.9 ? '(Kritis)' : '(Berlebih)'}`
                  }
                  onChange={(v) => onUpdateState({ dampingRatio: v })}
                />
                <SliderRow
                  id="natfreq-slider"
                  label={isEn ? 'Natural Sensor Frequency (f₀)' : 'Frekuensi Alami Sensor (f₀)'}
                  value={labState.naturalFreqHz}
                  min={0.1}
                  max={2.0}
                  step={0.05}
                  unit="Hz"
                  formatVal={(v) => v.toFixed(2)}
                  onChange={(v) => onUpdateState({ naturalFreqHz: v })}
                />

                {chapter === 5 && (
                  <SliderRow
                    id="sr-slider"
                    label={isEn ? 'Sampling Rate' : 'Laju Pencuplikan (Sampling Rate)'}
                    value={labState.samplingRateHz}
                    min={5}
                    max={100}
                    step={1}
                    unit="Hz"
                    onChange={(v) => onUpdateState({ samplingRateHz: v })}
                  />
                )}

                <label className="flex items-center gap-2 rounded border border-[#1f2d42] bg-[#0b1220] p-3 text-xs text-slate-200 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={labState.calibrationPulseActive}
                    onChange={(e) => onUpdateState({ calibrationPulseActive: e.target.checked })}
                    className="accent-amber-500"
                  />
                  {isEn ? 'Enable Instrument Calibration Pulse (Step Test)' : 'Aktifkan Pulsa Kalibrasi Instrumen (Step Test)'}
                </label>

                <div className="rounded border border-[#1f2d42] bg-[#0b1220] p-3 text-xs space-y-1">
                  <div className="flex justify-between font-mono tabular-nums">
                    <span className="text-slate-400">
                      {isEn ? 'Nyquist Frequency (fN = fs/2)' : 'Frekuensi Nyquist (fN = fs/2)'}
                    </span>
                    <span className={labState.samplingRateHz / 2 < 6.5 ? 'text-rose-400 font-semibold' : 'text-emerald-400 font-semibold'}>
                      {(labState.samplingRateHz / 2).toFixed(1)} Hz
                    </span>
                  </div>
                  <p className="text-slate-300">
                    {labState.samplingRateHz / 2 < 6.5
                      ? isEn
                        ? 'Aliasing active: the 6.5 Hz component folds down into a false low-frequency wave.'
                        : 'Aliasing aktif: komponen sinyal 6,5 Hz terlipat menjadi gelombang palsu berfrekuensi rendah.'
                      : isEn
                        ? 'Safe from aliasing: the entire earthquake frequency band is faithfully captured.'
                        : 'Aman dari aliasing: seluruh pita frekuensi gempa terekam utuh.'}
                  </p>
                </div>
              </>
            )}

            {/* BAB 8: Jaringan Seismik & Celah Azimut */}
            {chapter === 8 && (() => {
              const spreadDeg = Math.max(45, Math.min(360, Math.abs(labState.beamAzimuthDeg - labState.arrayBackAzimuthDeg) * 2.2 + 90));
              const azGap = Math.round(360 - spreadDeg * 0.82);
              const poorGap = azGap > 180;
              return (
                <>
                  <SliderRow
                    id="net-spread-slider"
                    label={isEn ? 'Adjust Station Sector Azimuth' : 'Geser Sebaran Sudut Stasiun'}
                    value={labState.beamAzimuthDeg}
                    min={0}
                    max={360}
                    unit="°"
                    onChange={(v) => onUpdateState({ beamAzimuthDeg: v })}
                  />
                  <SliderRow
                    id="net-ref-slider"
                    label={isEn ? 'Reference Station Azimuth' : 'Azimut Referensi Jaringan'}
                    value={labState.arrayBackAzimuthDeg}
                    min={0}
                    max={360}
                    unit="°"
                    onChange={(v) => onUpdateState({ arrayBackAzimuthDeg: v })}
                  />

                  <div className="rounded border border-[#1f2d42] bg-[#0b1220] p-3 text-xs space-y-1.5">
                    <div className="flex justify-between font-mono tabular-nums">
                      <span className="text-slate-400">
                        {isEn ? 'Primary Azimuthal Gap' : 'Celah Azimut Maksimum'}
                      </span>
                      <span className={`font-bold ${poorGap ? 'text-rose-400' : 'text-emerald-400'}`}>
                        {azGap}° ({poorGap ? (isEn ? 'Poor Coverage' : 'Timpang') : (isEn ? 'Well Constrained' : 'Baik')})
                      </span>
                    </div>
                    <p className="text-slate-300 leading-relaxed">
                      {poorGap
                        ? isEn
                          ? 'Stations cluster on one side (>180° gap), stretching the epicenter error ellipse outward.'
                          : 'Stasiun menumpuk di satu sisi (celah >180°), membuat elips ketidakpastian episenter memanjang.'
                        : isEn
                          ? 'Stations surround the epicenter evenly (gap ≤180°), locking the error ellipse tightly.'
                          : 'Stasiun mengepung episenter dari berbagai arah (celah ≤180°) sehingga posisi episenter terkendali.'}
                    </p>
                  </div>
                </>
              );
            })()}

            {/* BAB 9: Array Seismik & Beamforming */}
            {chapter === 9 && beamMetrics && (
              <>
                <SliderRow
                  id="true-az-slider"
                  label={isEn ? 'True Incoming Wave Azimuth' : 'Arah Datang Gelombang Sebenarnya'}
                  value={labState.arrayBackAzimuthDeg}
                  min={0}
                  max={360}
                  unit="°"
                  onChange={(v) => onUpdateState({ arrayBackAzimuthDeg: v })}
                />
                <SliderRow
                  id="steer-az-slider"
                  label={isEn ? 'Beam Steering Back-Azimuth' : 'Kemudi Back-Azimuth Beam'}
                  value={labState.beamAzimuthDeg}
                  min={0}
                  max={360}
                  unit="°"
                  onChange={(v) => onUpdateState({ beamAzimuthDeg: v })}
                />
                <SliderRow
                  id="steer-slow-slider"
                  label={isEn ? 'Steering Slowness' : 'Kemudi Slowness'}
                  value={labState.beamSlowness}
                  min={0.06}
                  max={0.25}
                  step={0.005}
                  unit="s/km"
                  formatVal={(v) => v.toFixed(3)}
                  onChange={(v) => onUpdateState({ beamSlowness: v })}
                />
                <SliderRow
                  id="arr-noise-slider"
                  label={isEn ? 'Random Array Noise Level' : 'Tingkat Derau Acak Array'}
                  value={labState.arrayNoiseLevel}
                  min={0.2}
                  max={1.5}
                  step={0.1}
                  formatVal={(v) => v.toFixed(1)}
                  onChange={(v) => onUpdateState({ arrayNoiseLevel: v })}
                />

                <div className="grid grid-cols-2 gap-2 text-xs font-mono tabular-nums">
                  <div className="rounded border border-[#1f2d42] bg-[#0b1220] p-2.5">
                    <div className="text-[10px] text-slate-400">
                      {isEn ? 'Beam Coherence' : 'Koherensi Beam'}
                    </div>
                    <div className="mt-0.5 text-base font-semibold text-amber-300">
                      {(beamMetrics.coherence * 100).toFixed(0)}%
                    </div>
                  </div>
                  <div className="rounded border border-[#1f2d42] bg-[#0b1220] p-2.5">
                    <div className="text-[10px] text-slate-400">{isEn ? 'SNR Gain' : 'Penguatan SNR'}</div>
                    <div className="mt-0.5 text-base font-semibold text-emerald-300">
                      +{beamMetrics.snrGainDb.toFixed(1)} dB
                    </div>
                  </div>
                </div>
              </>
            )}

            {/* BAB 10: Format Data SEED, MiniSEED & Telemetri FDSN */}
            {chapter === 10 && (
              <>
                <SliderRow
                  id="ch10-sr-slider"
                  label={isEn ? 'MiniSEED Packet Sampling Rate' : 'Laju Sampel Paket MiniSEED'}
                  value={labState.samplingRateHz}
                  min={10}
                  max={100}
                  step={5}
                  unit="Hz"
                  onChange={(v) => onUpdateState({ samplingRateHz: v })}
                />

                <div className="rounded border border-[#1f2d42] bg-[#0b1220] p-3 text-xs space-y-2">
                  <div className="font-semibold text-slate-200">
                    {isEn ? 'FDSN Data Architecture & Compression' : 'Arsitektur Paket Data & Standar FDSN'}
                  </div>
                  <div className="grid grid-cols-2 gap-2 font-mono text-[11px] tabular-nums">
                    <div className="rounded border border-[#1f2d42] bg-[#0f1623] p-2">
                      <div className="text-[10px] text-slate-400">MiniSEED Steim-2</div>
                      <div className="font-semibold text-amber-300">
                        512 byte / {isEn ? 'record' : 'rekord'}
                      </div>
                    </div>
                    <div className="rounded border border-[#1f2d42] bg-[#0f1623] p-2">
                      <div className="text-[10px] text-slate-400">HHZ / BHZ / LHZ</div>
                      <div className="font-semibold text-emerald-400">
                        {labState.samplingRateHz} / 20 / 1 Hz
                      </div>
                    </div>
                  </div>
                  <p className="text-slate-300 leading-relaxed">
                    {isEn
                      ? 'Waveform blocks travel in real time over SeedLink TCP, paired with StationXML (instrument response) and QuakeML (earthquake catalog).'
                      : 'Blok gelombang dikirim real-time lewat protokol SeedLink TCP, dipadukan dengan StationXML (respon sensor) dan QuakeML (katalog gempa).'}
                  </p>
                </div>

                {labGroup === 4 && (
                  <label className="flex items-center gap-2 rounded border border-[#1f2d42] bg-[#0b1220] p-3 text-xs text-slate-200 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={labState.calibrationPulseActive}
                      onChange={(e) => onUpdateState({ calibrationPulseActive: e.target.checked })}
                      className="accent-amber-500"
                    />
                    {isEn ? 'Inject Test Calibration Signal' : 'Sisipkan Sinyal Uji Kalibrasi'}
                  </label>
                )}
              </>
            )}

            {/* BAB 11: Interpretasi, Picking Fase P & S, dan Triangulasi Episenter */}
            {chapter === 11 && magTable && (
              <>
                <div className="space-y-2">
                  <span className="text-xs font-medium text-slate-300">
                    {isEn ? 'Seismogram Phase Picking Tool' : 'Alat Penanda Fase Seismogram'}
                  </span>
                  <div className="grid grid-cols-3 gap-1.5">
                    {[
                      { id: 'P', label: isEn ? 'Pick P' : 'Tandai P' },
                      { id: 'S', label: isEn ? 'Pick S' : 'Tandai S' },
                      { id: 'none', label: isEn ? 'Navigate' : 'Navigasi' },
                    ].map((tool) => (
                      <button
                        key={tool.id}
                        type="button"
                        onClick={() => onUpdateState({ pickingTool: tool.id as LabState['pickingTool'] })}
                        className={`rounded border px-2 py-1.5 text-xs font-medium cursor-pointer ${
                          labState.pickingTool === tool.id
                            ? 'border-amber-500 bg-amber-500/20 text-amber-200'
                            : 'border-[#1f2d42] bg-[#0b1220] text-slate-300'
                        }`}
                      >
                        {tool.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => onUpdateState({ showTriangulationHint: !labState.showTriangulationHint })}
                    className="flex-1 rounded border border-sky-500/50 bg-sky-500/15 px-3 py-1.5 text-xs font-medium text-sky-200 cursor-pointer"
                  >
                    {labState.showTriangulationHint
                      ? isEn
                        ? 'Hide Hint'
                        : 'Sembunyikan Petunjuk'
                      : isEn
                        ? 'Show Reference Circles'
                        : 'Tampilkan Lingkaran Referensi'}
                  </button>
                  <button
                    type="button"
                    onClick={onPickReset}
                    className="rounded border border-[#2d415e] bg-[#0b1220] px-3 py-1.5 text-xs text-slate-300 cursor-pointer"
                  >
                    {isEn ? 'Clear Picks' : 'Hapus Tanda'}
                  </button>
                </div>

                <div className="rounded border border-[#1f2d42] bg-[#0b1220] p-3 text-xs space-y-2">
                  <div className="font-semibold text-slate-200">
                    {isEn ? 'Station Epicentral Distance Status' : 'Status Jarak Episenter Stasiun'}
                  </div>
                  <div className="divide-y divide-[#172235] font-mono text-[11px] tabular-nums">
                    {SUMATRA_STATIONS.map((st) => {
                      const p = labState.picks[st.id];
                      const hasPair = p?.pTime != null && p?.sTime != null && p.sTime > p.pTime;
                      const estKm = hasPair ? estimateDistanceKmFromTsTp(p!.sTime! - p!.pTime!) : null;
                      return (
                        <div key={st.id} className="flex items-center justify-between py-1.5">
                          <span className="text-sky-300 font-semibold">{st.id}</span>
                          <span className="text-slate-400">
                            P:{p?.pTime != null ? p.pTime.toFixed(1) : '—'} / S:{p?.sTime != null ? p.sTime.toFixed(1) : '—'}
                          </span>
                          <span className={estKm ? 'text-amber-300' : 'text-slate-500'}>
                            {estKm ? `${estKm.toFixed(0)} km` : isEn ? 'Incomplete' : 'Belum lengkap'}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-2 border-t border-[#1f2d42] pt-3">
                  <SliderRow
                    id="mw-compare-slider"
                    label={isEn ? 'Earthquake Magnitude Estimate (Mw)' : 'Estimasi Skala Magnitudo (Mw)'}
                    value={labState.quakeMagnitudeMw}
                    min={4.5}
                    max={9.2}
                    step={0.1}
                    unit="Mw"
                    formatVal={(v) => v.toFixed(1)}
                    onChange={(v) => onUpdateState({ quakeMagnitudeMw: v })}
                  />
                  <div className="grid grid-cols-4 gap-1.5 text-center font-mono tabular-nums">
                    {[
                      ['ML', magTable.ml],
                      ['mb', magTable.mb],
                      ['Ms', magTable.ms],
                      ['Mw', magTable.mw],
                    ].map(([k, v]) => (
                      <div key={String(k)} className="rounded border border-[#1f2d42] bg-[#0b1220] py-1.5">
                        <div className="text-[10px] text-slate-400">{k}</div>
                        <div className={`text-xs font-semibold ${k === 'Mw' ? 'text-amber-300' : 'text-slate-200'}`}>
                          {Number(v).toFixed(2)}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}

            {/* BAB 12: Intensitas Makroseismik (MMI) & ShakeMap */}
            {chapter === 12 && mmiResult && (
              <>
                <SliderRow
                  id="ch12-mw"
                  label={isEn ? 'Earthquake Magnitude (Mw)' : 'Magnitudo Gempa (Mw)'}
                  value={labState.quakeMagnitudeMw}
                  min={4.0}
                  max={9.0}
                  step={0.1}
                  unit="Mw"
                  formatVal={(v) => v.toFixed(1)}
                  onChange={(v) => onUpdateState({ quakeMagnitudeMw: v })}
                />
                <SliderRow
                  id="ch12-depth"
                  label={isEn ? 'Hypocenter Depth' : 'Kedalaman Hiposenter'}
                  value={labState.quakeDepthKm}
                  min={10}
                  max={150}
                  unit="km"
                  onChange={(v) => onUpdateState({ quakeDepthKm: v })}
                />

                <div className="space-y-2">
                  <span className="text-xs font-medium text-slate-300">
                    {isEn ? 'Coastal Basin Soil Condition' : 'Kondisi Tanah Cekungan Pesisir'}
                  </span>
                  <div className="grid grid-cols-3 gap-1.5">
                    {(['batuan', 'sedimen', 'lunak'] as const).map((soil) => (
                      <button
                        key={soil}
                        type="button"
                        onClick={() => onUpdateState({ basinSoil: soil })}
                        className={`rounded border px-2 py-1.5 text-xs font-medium cursor-pointer ${
                          labState.basinSoil === soil
                            ? 'border-sky-500 bg-sky-500/20 text-sky-200'
                            : 'border-[#1f2d42] bg-[#0b1220] text-slate-300'
                        }`}
                      >
                        {soil === 'batuan'
                          ? isEn
                            ? 'Hard Rock'
                            : 'Batuan Keras'
                          : soil === 'sedimen'
                            ? isEn
                              ? 'Sediment'
                              : 'Sedimen'
                            : isEn
                              ? 'Soft Soil'
                              : 'Tanah Lunak'}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="rounded border border-[#1f2d42] bg-[#0b1220] p-3 text-xs space-y-2">
                  <div className="flex justify-between font-mono tabular-nums">
                    <span className="text-slate-400">
                      {isEn ? 'Estimated ShakeMap Intensity' : 'Estimasi Intensitas ShakeMap'}
                    </span>
                    <span className="font-bold text-amber-300">MMI {mmiResult.mmiRoman} ({mmiResult.pgaGal} gal)</span>
                  </div>
                  <div className="flex justify-between font-mono tabular-nums">
                    <span className="text-slate-400">
                      {isEn ? 'Local Soil Amplification' : 'Faktor Amplifikasi Tanah'}
                    </span>
                    <span className="font-semibold text-sky-300">+{mmiResult.soilAmplification.toFixed(1)} MMI</span>
                  </div>
                  <p className="text-slate-300 leading-relaxed">
                    {isEn
                      ? 'Shallow hypocenters and soft alluvial basins amplify PGA and push macroseismic intensity higher on the MMI I–XII scale.'
                      : 'Hiposenter dangkal dan cekungan sedimen lunak memperbesar percepatan tanah (PGA) sehingga menaikkan skala kerusakan MMI I–XII.'}
                  </p>
                </div>
              </>
            )}

            {/* BAB 13: Seismologi Gunung Berapi */}
            {chapter === 13 && (
              <>
                <div className="space-y-2">
                  <span className="text-xs font-medium text-slate-300">
                    {isEn ? 'Volcanic Activity Signal' : 'Sinyal Aktivitas Gunung Berapi'}
                  </span>
                  <div className="grid grid-cols-3 gap-1.5">
                    {(
                      [
                        ['tenang', isEn ? 'Quiet' : 'Tenang'],
                        ['vt', isEn ? 'VT (Deep)' : 'VT (Dalam)'],
                        ['lp', isEn ? 'LP (Fluid)' : 'LP (Fluida)'],
                        ['hybrid', 'Hybrid'],
                        ['guguran', isEn ? 'Rockfall' : 'Guguran'],
                        ['tremor', 'Tremor'],
                      ] as Array<[VolcanoActivity, string]>
                    ).map(([id, label]) => (
                      <button
                        key={id}
                        type="button"
                        onClick={() => onUpdateState({ volcanoActivity: id })}
                        className={`rounded border px-2 py-1.5 text-xs font-medium cursor-pointer ${
                          labState.volcanoActivity === id
                            ? 'border-amber-500 bg-amber-500/20 text-amber-200'
                            : 'border-[#1f2d42] bg-[#0b1220] text-slate-300'
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>

                <SliderRow
                  id="magma-level"
                  label={isEn ? 'Magma Level / Ascent' : 'Kedalaman / Kenaikan Magma'}
                  value={labState.magmaLevel}
                  min={0}
                  max={100}
                  unit="%"
                  onChange={(v) => onUpdateState({ magmaLevel: v })}
                />

                {labGroup === 7 && (
                  <SliderRow
                    id="ch13-magma-anom"
                    label={isEn ? 'Magma Chamber Tomography Anomaly' : 'Anomali Kantong Magma Tomografi'}
                    value={labState.magmaAnomalyStrength}
                    min={10}
                    max={100}
                    unit="%"
                    onChange={(v) => onUpdateState({ magmaAnomalyStrength: v })}
                  />
                )}

                <div className="rounded border border-[#1f2d42] bg-[#0b1220] p-3 text-xs text-slate-300 space-y-1">
                  <div className="font-semibold text-amber-300">
                    {isEn ? 'Volcano Monitoring Interpretation' : 'Interpretasi Pemantauan Gunung Api'}
                  </div>
                  <p className="leading-relaxed">
                    {labState.volcanoActivity === 'vt'
                      ? isEn
                        ? 'Volcano-Tectonic (VT) high-frequency events mark brittle rock fracturing as magma pushes upward.'
                        : 'Gempa Vulkanik-Tektonik (VT) berfrekuensi tinggi menandai peretakan batuan akibat dorongan magma naik.'
                      : labState.volcanoActivity === 'lp'
                        ? isEn
                          ? 'Long-Period (LP) signals indicate resonance of pressurized magmatic fluids and gas inside fractures.'
                          : 'Sinyal Long-Period (LP) menunjukkan resonansi fluida magma dan gas bertekanan di dalam celah pipa magma.'
                        : labState.volcanoActivity === 'tremor'
                          ? isEn
                            ? 'Continuous harmonic tremor warns of sustained magma movement near the crater.'
                            : 'Tremor harmonik menerus menandakan pergerakan magma berkesinambungan mendekati kawah puncak.'
                          : isEn
                            ? 'Compare VT, LP, Hybrid, Rockfall, and Tremor waveforms on the seismogram console below.'
                            : 'Amati perbedaan pola gelombang VT, LP, Hybrid, Guguran, dan Tremor pada konsol seismogram di bawah.'}
                  </p>
                </div>
              </>
            )}

            {/* BAB 14: Pemrosesan Sinyal & Hodogram 3D */}
            {chapter === 14 && (
              <>
                <div className="space-y-2">
                  <span className="text-xs font-medium text-slate-300">
                    {isEn ? 'Seismogram Frequency Filter' : 'Penyaring Frekuensi Seismogram'}
                  </span>
                  <div className="grid grid-cols-4 gap-1">
                    {(['raw', 'bandpass', 'lowpass', 'highpass'] as FilterMode[]).map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => onUpdateState({ filterMode: m })}
                        className={`rounded border px-1.5 py-1.5 text-[11px] font-medium uppercase cursor-pointer ${
                          labState.filterMode === m
                            ? 'border-amber-500 bg-amber-500/20 text-amber-200'
                            : 'border-[#1f2d42] bg-[#0b1220] text-slate-400'
                        }`}
                      >
                        {m}
                      </button>
                    ))}
                  </div>
                  <div className="grid grid-cols-2 gap-3 pt-1">
                    <SliderRow
                      id="flt-low"
                      label={isEn ? 'Low Corner' : 'Batas Bawah'}
                      value={labState.filterLowHz}
                      min={0.1}
                      max={2.0}
                      step={0.1}
                      unit="Hz"
                      formatVal={(v) => v.toFixed(1)}
                      onChange={(v) => onUpdateState({ filterLowHz: Math.min(v, labState.filterHighHz - 0.2) })}
                    />
                    <SliderRow
                      id="flt-high"
                      label={isEn ? 'High Corner' : 'Batas Atas'}
                      value={labState.filterHighHz}
                      min={0.8}
                      max={5.0}
                      step={0.1}
                      unit="Hz"
                      formatVal={(v) => v.toFixed(1)}
                      onChange={(v) => onUpdateState({ filterHighHz: Math.max(v, labState.filterLowHz + 0.2) })}
                    />
                  </div>
                </div>

                <div className="rounded border border-[#1f2d42] bg-[#0b1220] p-3 text-xs text-slate-300 space-y-1.5">
                  <div className="font-semibold text-sky-300">
                    {isEn ? '3D Particle Polarization (Hodogram Z–N–E)' : 'Polarisasi Partikel 3D (Hodogram Z–N–E)'}
                  </div>
                  <p className="leading-relaxed">
                    {isEn
                      ? 'The 3D Hodogram isolates linear P polarization (blue) from transverse S & Rayleigh ellipses (red). Switch the bandpass filter above to suppress 0.14 Hz ocean swell and 4.8 Hz cultural noise.'
                      : 'Hodogram 3D memisahkan polarisasi linear gelombang P (biru) dari gerak geser S & elips Rayleigh (merah). Aktifkan filter Bandpass (0,6–2,5 Hz) di atas untuk membersihkan derau laut (0,14 Hz) dan kota (4,8 Hz).'}
                  </p>
                </div>
              </>
            )}

            {/* BAB 15: Tomografi Seismik 3D & Receiver Function */}
            {chapter === 15 && (
              <>
                <SliderRow
                  id="magma-anom"
                  label={isEn ? 'Tomography Magma Chamber Anomaly' : 'Anomali Kantong Magma Tomografi (−Vp)'}
                  value={labState.magmaAnomalyStrength}
                  min={10}
                  max={100}
                  unit="%"
                  onChange={(v) => onUpdateState({ magmaAnomalyStrength: v })}
                />
                <label className="flex items-center gap-2 rounded border border-[#1f2d42] bg-[#0b1220] p-3 text-xs text-slate-200 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={labState.showTomographyRays}
                    onChange={(e) => onUpdateState({ showTomographyRays: e.target.checked })}
                    className="accent-amber-500"
                  />
                  {isEn ? 'Show 3D Tomography Rays' : 'Tampilkan Sinar Tomografi 3D'}
                </label>

                <div className="rounded border border-[#1f2d42] bg-[#0b1220] p-3 text-xs space-y-1.5">
                  <div className="flex justify-between font-mono tabular-nums">
                    <span className="text-slate-400">
                      {isEn ? 'Travel-Time Delay (Δt Magma)' : 'Perlatusan Waktu Tempuh (Δt Magma)'}
                    </span>
                    <span className="font-semibold text-amber-300">
                      +{(1.2 + (labState.magmaAnomalyStrength / 100) * 4.5).toFixed(1)} {isEn ? 's' : 'dtk'}
                    </span>
                  </div>
                  <p className="text-slate-300 leading-relaxed">
                    {isEn
                      ? 'Cold subducted lithosphere (+Vp fast) accelerates teleseismic P rays, while hot partial melt (−Vp slow) delays arrivals. In Receiver Function view, the tPs − tP delay maps Moho crustal thickness.'
                      : 'Lempeng subduksi dingin (+Vp cepat) mempercepat rambat sinar P, sedangkan kantong magma panas (−Vp lambat) memperlambat tiba gelombang. Pada mode Receiver Function, jeda tPs − tP memetakan ketebalan kerak hingga batas Moho.'}
                  </p>
                </div>
              </>
            )}

            {/* BAB 16: Penilaian Bahaya Seismik & Resonansi H/V */}
            {chapter === 16 && mmiResult && (
              <>
                <div className="space-y-2">
                  <span className="text-xs font-medium text-slate-300">
                    {isEn ? 'Basin Soil Type (Controls H/V Frequency f₀)' : 'Jenis Tanah Cekungan (Penentu Frekuensi H/V f₀)'}
                  </span>
                  <div className="grid grid-cols-3 gap-1.5">
                    {(['batuan', 'sedimen', 'lunak'] as const).map((soil) => (
                      <button
                        key={soil}
                        type="button"
                        onClick={() => onUpdateState({ basinSoil: soil })}
                        className={`rounded border px-2 py-1.5 text-xs font-medium cursor-pointer ${
                          labState.basinSoil === soil
                            ? 'border-sky-500 bg-sky-500/20 text-sky-200'
                            : 'border-[#1f2d42] bg-[#0b1220] text-slate-300'
                        }`}
                      >
                        {soil === 'batuan'
                          ? isEn
                            ? 'Hard Rock'
                            : 'Batuan Keras'
                          : soil === 'sedimen'
                            ? isEn
                              ? 'Sediment'
                              : 'Sedimen'
                            : isEn
                              ? 'Soft Soil'
                              : 'Tanah Lunak'}
                      </button>
                    ))}
                  </div>
                </div>

                <SliderRow
                  id="ch16-mw"
                  label={isEn ? 'Scenario Magnitude (Mw)' : 'Magnitudo Skenario (Mw)'}
                  value={labState.quakeMagnitudeMw}
                  min={4.0}
                  max={9.0}
                  step={0.1}
                  unit="Mw"
                  formatVal={(v) => v.toFixed(1)}
                  onChange={(v) => onUpdateState({ quakeMagnitudeMw: v })}
                />
                <SliderRow
                  id="ch16-depth"
                  label={isEn ? 'Hypocenter Depth' : 'Kedalaman Hiposenter'}
                  value={labState.quakeDepthKm}
                  min={10}
                  max={150}
                  unit="km"
                  onChange={(v) => onUpdateState({ quakeDepthKm: v })}
                />

                <div className="rounded border border-[#1f2d42] bg-[#0b1220] p-3 text-xs space-y-1.5">
                  <div className="flex justify-between font-mono tabular-nums">
                    <span className="text-slate-400">
                      {isEn ? 'Dominant Resonance Target' : 'Target Resonansi Dominan'}
                    </span>
                    <span className="font-bold text-amber-300">
                      {labState.basinSoil === 'lunak'
                        ? isEn
                          ? '~0.6 Hz (12-Fl High-Rise)'
                          : '~0,6 Hz (Gedung 12 Lantai)'
                        : labState.basinSoil === 'sedimen'
                          ? isEn
                            ? '~1.5 Hz (6-Fl Mid-Rise)'
                            : '~1,5 Hz (Gedung 6 Lantai)'
                          : isEn
                            ? '~4–6 Hz (2-Fl Low-Rise)'
                            : '~4–6 Hz (Gedung 2 Lantai)'}
                    </span>
                  </div>
                  <div className="flex justify-between font-mono tabular-nums">
                    <span className="text-slate-400">
                      {isEn ? 'Estimated Intensity / PGA' : 'Estimasi Intensitas / PGA'}
                    </span>
                    <span className="font-semibold text-sky-300">
                      MMI {mmiResult.mmiRoman} ({mmiResult.pgaGal} gal)
                    </span>
                  </div>
                </div>
              </>
            )}

            {/* BAB 17: Sistem Peringatan Dini EEWS & Tsunami */}
            {chapter === 17 && mmiResult && (
              <>
                <SliderRow
                  id="ch17-mw"
                  label={isEn ? 'Earthquake Magnitude (Mw)' : 'Magnitudo Gempa (Mw)'}
                  value={labState.quakeMagnitudeMw}
                  min={4.0}
                  max={9.0}
                  step={0.1}
                  unit="Mw"
                  formatVal={(v) => v.toFixed(1)}
                  onChange={(v) => onUpdateState({ quakeMagnitudeMw: v })}
                />
                <SliderRow
                  id="ch17-depth"
                  label={isEn ? 'Hypocenter Depth' : 'Kedalaman Hiposenter'}
                  value={labState.quakeDepthKm}
                  min={10}
                  max={150}
                  unit="km"
                  onChange={(v) => onUpdateState({ quakeDepthKm: v })}
                />
                <div className="grid grid-cols-3 gap-1.5">
                  {(['batuan', 'sedimen', 'lunak'] as const).map((soil) => (
                    <button
                      key={soil}
                      type="button"
                      onClick={() => onUpdateState({ basinSoil: soil })}
                      className={`rounded border px-2 py-1.5 text-xs font-medium cursor-pointer ${
                        labState.basinSoil === soil
                          ? 'border-sky-500 bg-sky-500/20 text-sky-200'
                          : 'border-[#1f2d42] bg-[#0b1220] text-slate-300'
                      }`}
                    >
                      {soil === 'batuan'
                        ? isEn
                          ? 'Hard Rock'
                          : 'Batuan Keras'
                        : soil === 'sedimen'
                          ? isEn
                            ? 'Sediment'
                            : 'Sedimen'
                          : isEn
                            ? 'Soft Soil'
                            : 'Tanah Lunak'}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => onUpdateState({ tsunamiTriggered: !labState.tsunamiTriggered })}
                  className={`w-full rounded border px-3 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                    labState.tsunamiTriggered
                      ? 'border-sky-400 bg-sky-500/25 text-sky-100'
                      : 'border-amber-500 bg-amber-500/20 text-amber-100 hover:bg-amber-500/30'
                  }`}
                >
                  {labState.tsunamiTriggered
                    ? isEn
                      ? 'Stop Tsunami Simulation'
                      : 'Hentikan Simulasi Tsunami'
                    : isEn
                      ? 'Trigger Tsunami Wave'
                      : 'Picu Gelombang Tsunami'}
                </button>

                <div className="rounded border border-[#1f2d42] bg-[#0b1220] p-3 text-xs space-y-1.5">
                  <div className="flex justify-between font-mono tabular-nums">
                    <span className="text-slate-400">
                      {isEn ? 'Estimated Coastal Intensity' : 'Estimasi Intensitas Pesisir'}
                    </span>
                    <span className="font-bold text-amber-300">MMI {mmiResult.mmiRoman} ({mmiResult.pgaGal} gal)</span>
                  </div>
                  <div className="flex justify-between font-mono tabular-nums">
                    <span className="text-slate-400">{isEn ? 'Tsunami Potential' : 'Potensi Tsunami'}</span>
                    <span
                      className={
                        mmiResult.tsunamiPotential === 'tinggi'
                          ? 'font-bold text-rose-400'
                          : mmiResult.tsunamiPotential === 'waspada'
                            ? 'font-bold text-amber-300'
                            : 'font-bold text-emerald-400'
                      }
                    >
                      {mmiResult.tsunamiPotential === 'tinggi'
                        ? `${isEn ? 'HIGH' : 'TINGGI'} (~${mmiResult.waveHeightM} m)`
                        : mmiResult.tsunamiPotential === 'waspada'
                          ? `${isEn ? 'WATCH' : 'WASPADA'} (~${mmiResult.waveHeightM} m)`
                          : isEn
                            ? 'LOW / NONE'
                            : 'RENDAH / TIDAK'}
                    </span>
                  </div>
                  <p className="text-slate-300 leading-relaxed">
                    {translateTsunamiReason(mmiResult.tsunamiPotential, mmiResult.tsunamiReason, lang)}
                  </p>
                </div>
              </>
            )}
          </div>
        )}

        {activeTab === 'praktik' && (
          <div className="space-y-4">
            <p className="text-xs text-slate-300">
              {isEn
                ? 'Follow these self-guided explorations directly on the 3D model and seismogram console. There are no grades or exams—focus on observing physical cause and effect.'
                : 'Ikuti panduan eksplorasi mandiri berikut langsung pada model 3D dan konsol seismogram. Tidak ada skor maupun ujian—fokuslah mengamati hubungan sebab-akibat fisiknya.'}
            </p>

            {/* Alat Interaktif Tebak Hiposenter/Episenter khusus Lab 1 */}
            {labGroup === 1 && (
              <div className="rounded border border-[#24344d] bg-[#0b1220] p-3 space-y-2.5">
                <div className="text-xs font-semibold text-amber-300">
                  {isEn ? '3D Click Activity: Guess Epicenter & Hypocenter' : 'Aktivitas Klik 3D: Tebak Episenter & Hiposenter'}
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  <button
                    type="button"
                    onClick={() => onUpdateState({ guessMode: labState.guessMode === 'episenter' ? 'off' : 'episenter' })}
                    className={`rounded border px-2 py-1.5 text-xs font-medium cursor-pointer ${
                      labState.guessMode === 'episenter'
                        ? 'border-emerald-500 bg-emerald-500/20 text-emerald-200'
                        : 'border-[#1f2d42] bg-[#141d2e] text-slate-300'
                    }`}
                  >
                    {isEn ? 'Guess Epicenter Mode' : 'Mode Tebak Episenter'}
                  </button>
                  <button
                    type="button"
                    onClick={() => onUpdateState({ guessMode: labState.guessMode === 'hiposenter' ? 'off' : 'hiposenter' })}
                    className={`rounded border px-2 py-1.5 text-xs font-medium cursor-pointer ${
                      labState.guessMode === 'hiposenter'
                        ? 'border-amber-500 bg-amber-500/20 text-amber-200'
                        : 'border-[#1f2d42] bg-[#141d2e] text-slate-300'
                    }`}
                  >
                    {isEn ? 'Guess Hypocenter Mode' : 'Mode Tebak Hiposenter'}
                  </button>
                </div>
                {(labState.epicenterGuess || labState.hypocenterGuess) && (
                  <div className="space-y-1 text-xs font-mono tabular-nums text-slate-300 pt-1">
                    {labState.epicenterGuess && (
                      <div>
                        {isEn ? 'Epicenter offset from (0,0): ' : 'Selisih Episenter dari pusat (0,0): '}
                        <span className="text-emerald-300">
                          {(Math.hypot(labState.epicenterGuess.x, labState.epicenterGuess.z) * 3.5).toFixed(1)} km
                        </span>
                      </div>
                    )}
                    {labState.hypocenterGuess && (
                      <div>
                        {isEn ? 'Your depth estimate: ' : 'Perkiraan Kedalaman Anda: '}
                        <span className="text-amber-300">{labState.hypocenterGuess.depthKm.toFixed(1)} km</span>{' '}
                        ({isEn ? 'Actual' : 'Aktual'}: {labState.hypocenterDepthKm} km)
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* Info singkat kemajuan triangulasi khusus Bab 11 */}
            {chapter === 11 && (
              <div className="rounded border border-[#24344d] bg-[#0b1220] p-3 text-xs text-slate-300 space-y-1">
                <div className="font-semibold text-sky-300">
                  {isEn ? 'North Sumatra Case Study Target' : 'Target Studi Kasus Sumatra Utara'}
                </div>
                <p>
                  {isEn ? (
                    <>
                      True origin time: <span className="font-mono text-amber-300">{SUMATRA_TRUE_EVENT.originTimeSec.toFixed(1)} s</span> · Depth: <span className="font-mono text-amber-300">{SUMATRA_TRUE_EVENT.depthKm} km</span>.
                      Pick at least 3 stations on the seismogram console below to reveal the epicenter on the 3D map.
                    </>
                  ) : (
                    <>
                      Waktu asal gempa sebenarnya: <span className="font-mono text-amber-300">{SUMATRA_TRUE_EVENT.originTimeSec.toFixed(1)} dtk</span> · Kedalaman: <span className="font-mono text-amber-300">{SUMATRA_TRUE_EVENT.depthKm} km</span>.
                      Tandai minimal 3 stasiun pada konsol seismogram bawah agar episenter terbuka otomatis di peta 3D.
                    </>
                  )}
                </p>
              </div>
            )}

            <div className="space-y-3 divide-y divide-[#1f2d42]">
              {data.practiceSteps.map((step, i) => (
                <div key={step.title} className="pt-3 first:pt-0 space-y-1.5">
                  <h3 className="text-xs font-semibold text-slate-100">
                    {isEn ? `Step ${i + 1}: ${step.title}` : `Langkah ${i + 1}: ${step.title}`}
                  </h3>
                  <p className="text-xs leading-relaxed text-slate-300">{step.instruction}</p>
                  <div className="rounded border border-[#1f2d42] bg-[#0b1220] px-2.5 py-2 text-[11px] leading-relaxed text-emerald-200/90">
                    {isEn ? `Observe: ${step.observation}` : `Amati: ${step.observation}`}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Navigasi Bawah Layaknya Membuka Halaman Buku */}
      <div className="flex shrink-0 items-center justify-between gap-2 border-t border-[#d5d1c6] bg-[#efede7] px-4 py-2 text-xs">
        <button
          type="button"
          disabled={chapter <= 1}
          onClick={() => onSelectChapter(Math.max(1, chapter - 1) as ChapterId)}
          className="flex items-center gap-1 rounded-md border border-[#c9c4b8] bg-[#fcfbf8] px-2.5 py-1.5 font-medium text-[#2c3e48] transition-colors hover:border-[#1e6f84] hover:text-[#155363] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
        >
          <ChevronLeft className="h-3.5 w-3.5" />
          <span>{isEn ? 'Previous' : 'Sebelumnya'}</span>
        </button>

        <span className="font-mono text-[11px] font-semibold text-[#4c5e68] tabular-nums">
          {isEn ? `Chapter ${chapter} of 17` : `Bab ${chapter} dari 17`}
        </span>

        <button
          type="button"
          disabled={chapter >= 17}
          onClick={() => onSelectChapter(Math.min(17, chapter + 1) as ChapterId)}
          className="flex items-center gap-1 rounded-md border border-[#1e6f84] bg-[#1e6f84] px-2.5 py-1.5 font-medium text-[#ffffff] transition-colors hover:bg-[#155363] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
        >
          <span>{isEn ? 'Next' : 'Selanjutnya'}</span>
          <ChevronRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </aside>
  );
}
