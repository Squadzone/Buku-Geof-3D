import { useEffect, useRef, useState } from 'react';
import { BookOpen, ChevronLeft, ChevronRight, Eye, EyeOff, List, X } from 'lucide-react';
import { getLocalizedChapters } from '../../data/curriculumEn';
import { FlagEN, FlagID, useLanguage } from '../../i18n/LanguageContext';
import type { ChapterId } from '../../types';

interface Props {
  activeChapter: ChapterId;
  onSelectChapter: (id: ChapterId) => void;
  showLabels: boolean;
  onToggleLabels: () => void;
  onOpenGlossary: () => void;
}

const CHAPTER_GROUPS_ID: Array<{ title: string; subtitle: string; range: [number, number] }> = [
  { title: 'Dasar & Model Bumi', subtitle: 'Fondasi tektonik dan gelombang seismik', range: [1, 2] },
  { title: 'Sumber, Derau & Instrumen', subtitle: 'Mekanisme, survei tapak, sensor & digitalisasi', range: [3, 7] },
  { title: 'Jaringan, Array & Analisis', subtitle: 'Akuisisi multi-stasiun, format data & triangulasi', range: [8, 11] },
  { title: 'Ahli, Vulkanologi & Mitigasi', subtitle: 'Intensitas, gunung api, sinyal, tomografi, bahaya & EEWS', range: [12, 17] },
];

const CHAPTER_GROUPS_EN: Array<{ title: string; subtitle: string; range: [number, number] }> = [
  { title: 'Foundations & Earth Models', subtitle: 'Plate tectonics and seismic wave fundamentals', range: [1, 2] },
  { title: 'Sources, Noise & Instruments', subtitle: 'Mechanisms, site surveys, sensors & digitization', range: [3, 7] },
  { title: 'Networks, Arrays & Analysis', subtitle: 'Multi-station acquisition, formats & triangulation', range: [8, 11] },
  { title: 'Advanced, Volcanoes & Mitigation', subtitle: 'Intensity, volcanoes, signals, tomography, hazard & EEWS', range: [12, 17] },
];

export function Header({
  activeChapter,
  onSelectChapter,
  showLabels,
  onToggleLabels,
  onOpenGlossary,
}: Props) {
  const { lang, setLang } = useLanguage();
  const chapters = getLocalizedChapters(lang);
  const groups = lang === 'en' ? CHAPTER_GROUPS_EN : CHAPTER_GROUPS_ID;
  const navRef = useRef<HTMLElement>(null);
  const activeBtnRef = useRef<HTMLButtonElement>(null);
  const [indexOpen, setIndexOpen] = useState(false);

  useEffect(() => {
    activeBtnRef.current?.scrollIntoView({
      inline: 'nearest',
      block: 'nearest',
      behavior: 'smooth',
    });
  }, [activeChapter]);

  // Tutup panel daftar bab saat menekan Escape
  useEffect(() => {
    if (!indexOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIndexOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [indexOpen]);

  const scrollNav = (dir: -1 | 1) => {
    navRef.current?.scrollBy({ left: dir * 320, behavior: 'smooth' });
  };

  return (
    <>
      <header className="obs-header shrink-0">
        {/* Baris Atas: Judul, ID/EN selalu di pojok kanan atas, dan utilitas tersusun rapi & tidak berubah saat ganti bahasa */}
        <div className="obs-header-top grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-2.5 gap-y-2 px-3 py-2.5 lg:flex lg:flex-nowrap lg:justify-between lg:gap-3 lg:px-6">
          <div className="flex min-w-0 items-center gap-2.5 lg:gap-3">
            <img
              src="/app-icon.svg"
              alt={lang === 'en' ? 'Buku Geof 3D icon' : 'Ikon Buku Geof 3D'}
              className="h-9 w-9 shrink-0 rounded-lg border border-[#346f88] shadow-xs"
            />
            <div className="min-w-0">
              <h1 className="font-display text-[17px] font-bold tracking-tight text-[#f6f8f7] whitespace-nowrap leading-tight">
                Buku Geof 3D
              </h1>
              <p className="text-[11px] sm:text-[11.5px] text-[#bfd0d7] whitespace-nowrap truncate leading-snug">
                {lang === 'en'
                  ? 'Interactive Seismology Encyclopedia · NMSOP-2'
                  : 'Ensiklopedia Seismologi Interaktif · NMSOP-2'}
              </p>
            </div>
          </div>

          <div className="col-span-2 grid grid-cols-3 gap-1.5 lg:order-2 lg:col-span-1 lg:ml-auto lg:flex lg:flex-nowrap lg:items-center lg:gap-2">
            {/* Tombol Daftar Lengkap 17 Bab (akses cepat satu klik) */}
            <button
              type="button"
              onClick={() => setIndexOpen(true)}
              className="flex items-center justify-center gap-1.5 rounded-md border border-[#346f88] bg-[#204c5f] px-2 lg:px-3 py-1.5 text-[11.5px] lg:text-xs font-medium text-[#f1f5f6] whitespace-nowrap shrink-0 hover:bg-[#285e75] transition-colors cursor-pointer"
            >
              <List className="h-3.5 w-3.5 shrink-0 text-[#f0b47c]" />
              <span className="truncate lg:hidden">{lang === 'en' ? 'Chapters' : 'Daftar Bab'}</span>
              <span className="hidden lg:inline">{lang === 'en' ? 'All Chapters' : 'Daftar Bab'}</span>
            </button>

            {/* Toggle Anotasi 3D */}
            <button
              type="button"
              onClick={onToggleLabels}
              className={`flex items-center justify-center gap-1.5 rounded-md border px-2 lg:px-2.5 py-1.5 text-[11.5px] lg:text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                showLabels
                  ? 'border-[#3e859c] bg-[#24687d] text-[#f5fafb]'
                  : 'border-[#346f88] bg-transparent text-[#c8d8df] hover:bg-[#204c5f] hover:text-white'
              }`}
              aria-label={
                showLabels
                  ? lang === 'en'
                    ? 'Hide 3D labels'
                    : 'Sembunyikan label 3D'
                  : lang === 'en'
                    ? 'Show 3D labels'
                    : 'Tampilkan label 3D'
              }
            >
              {showLabels ? <Eye className="h-3.5 w-3.5 shrink-0" /> : <EyeOff className="h-3.5 w-3.5 shrink-0" />}
              <span className="truncate">{lang === 'en' ? '3D Labels' : 'Label 3D'}</span>
            </button>

            {/* Modal Referensi Lengkap NMSOP-2 */}
            <button
              type="button"
              onClick={onOpenGlossary}
              className="flex items-center justify-center gap-1.5 rounded-md border border-[#d68849] bg-[#b86327] px-2 lg:px-3 py-1.5 text-[11.5px] lg:text-xs font-semibold text-[#fffaf5] whitespace-nowrap shrink-0 hover:bg-[#c96f30] transition-colors cursor-pointer"
            >
              <BookOpen className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate lg:hidden">{lang === 'en' ? 'Reference' : 'Referensi'}</span>
              <span className="hidden lg:inline">{lang === 'en' ? 'NMSOP-2 Reference' : 'Referensi NMSOP-2'}</span>
            </button>
          </div>

          {/* Tombol Bahasa ID / EN dengan logo bendera selalu di pojok kanan atas */}
          <div
            role="group"
            aria-label={lang === 'en' ? 'Select language' : 'Pilih bahasa'}
            className="row-start-1 col-start-2 justify-self-end lg:order-3 inline-flex items-center rounded-md border border-[#346f88] bg-[#102d3a] p-0.5 shrink-0"
            data-testid="lang-switcher"
          >
            <button
              type="button"
              onClick={() => setLang('id')}
              aria-pressed={lang === 'id'}
              aria-label="Bahasa Indonesia"
              data-testid="lang-btn-id"
              className={`flex items-center gap-1 lg:gap-1.5 rounded px-1.5 lg:px-2 py-1 text-[11px] font-semibold tracking-wide transition-colors cursor-pointer ${
                lang === 'id'
                  ? 'bg-[#24687d] text-white shadow-xs'
                  : 'text-[#bdd0d8] hover:text-white'
              }`}
            >
              <FlagID className="h-3 w-[18px]" />
              <span>ID</span>
            </button>
            <button
              type="button"
              onClick={() => setLang('en')}
              aria-pressed={lang === 'en'}
              aria-label="English"
              data-testid="lang-btn-en"
              className={`flex items-center gap-1 lg:gap-1.5 rounded px-1.5 lg:px-2 py-1 text-[11px] font-semibold tracking-wide transition-colors cursor-pointer ${
                lang === 'en'
                  ? 'bg-[#24687d] text-white shadow-xs'
                  : 'text-[#bdd0d8] hover:text-white'
              }`}
            >
              <FlagEN className="h-3 w-[18px]" />
              <span>EN</span>
            </button>
          </div>
        </div>

        {/* Baris Navigasi Cepat 17 Bab */}
        <div className="obs-header-strip flex items-center gap-1.5 px-2 py-1.5 lg:px-5">
          <span className="hidden sm:inline-flex shrink-0 items-center rounded bg-[#1b4658] px-2 py-1 font-mono text-[11px] font-semibold text-[#f3cfa9] tabular-nums whitespace-nowrap">
            {activeChapter} / 17
          </span>

          <button
            type="button"
            onClick={() => scrollNav(-1)}
            aria-label={lang === 'en' ? 'Scroll chapters left' : 'Geser daftar bab ke kiri'}
            className="shrink-0 rounded p-1 text-[#c2d4db] hover:bg-[#1e4b5f] hover:text-white transition-colors cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <nav
            ref={navRef}
            aria-label={lang === 'en' ? 'NMSOP-2 chapter navigation' : 'Navigasi Kurikulum NMSOP-2'}
            className="chapter-strip flex min-w-0 flex-1 items-center gap-1 overflow-x-auto pb-0.5"
          >
            {chapters.map((ch) => {
              const active = ch.id === activeChapter;
              return (
                <button
                  key={ch.id}
                  ref={active ? activeBtnRef : undefined}
                  type="button"
                  onClick={() => onSelectChapter(ch.id)}
                  aria-current={active ? 'page' : undefined}
                  title={`${lang === 'en' ? 'Ch.' : 'Bab'} ${ch.id}: ${ch.fullTitle}`}
                  className={`shrink-0 whitespace-nowrap rounded-md px-2.5 py-1 text-xs font-medium transition-all border cursor-pointer ${
                    active
                      ? 'border-[#5aa5bb] bg-[#1e6f84] text-[#ffffff] shadow-sm'
                      : 'border-transparent text-[#c8d8df] hover:bg-[#1d485b] hover:text-[#ffffff]'
                  }`}
                >
                  {ch.shortTitle}
                </button>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={() => scrollNav(1)}
            aria-label={lang === 'en' ? 'Scroll chapters right' : 'Geser daftar bab ke kanan'}
            className="shrink-0 rounded p-1 text-[#c2d4db] hover:bg-[#1e4b5f] hover:text-white transition-colors cursor-pointer"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </header>

      {/* Panel Overlay Daftar Isi 17 Bab (navigasi cepat & nyaman) */}
      {indexOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0d222c]/60 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={lang === 'en' ? 'Table of Contents — NMSOP-2' : 'Daftar Isi NMSOP-2'}
          onClick={() => setIndexOpen(false)}
        >
          <div
            className="flex max-h-[86vh] w-full max-w-4xl flex-col overflow-hidden rounded-xl border border-[#d5d1c6] bg-[#f8f7f3] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex shrink-0 items-center justify-between gap-3 border-b border-[#e1ddd3] bg-[#163a4a] px-4 py-3.5 sm:px-6 sm:py-4 text-[#f6f8f7]">
              <div className="min-w-0">
                <h2 className="font-display text-[15px] sm:text-base font-bold leading-snug">
                  {lang === 'en'
                    ? 'Curriculum Contents (NMSOP-2)'
                    : 'Daftar Isi Kurikulum (NMSOP-2)'}
                </h2>
                <p className="mt-0.5 text-[11px] sm:text-xs leading-snug text-[#bfd0d7]">
                  {lang === 'en'
                    ? 'Pick any chapter to read its guide and explore the linked 3D simulations.'
                    : 'Pilih bab mana saja untuk langsung membaca materi dan menjelajahi simulasi 3D terkait.'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIndexOpen(false)}
                aria-label={lang === 'en' ? 'Close table of contents' : 'Tutup daftar isi'}
                className="shrink-0 rounded-md border border-[#346f88] bg-[#204c5f] p-1.5 text-[#f1f5f6] hover:bg-[#2a627a] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
              {groups.map((group) => {
                const items = chapters.filter((c) => c.id >= group.range[0] && c.id <= group.range[1]);
                return (
                  <section key={group.title} className="space-y-2.5">
                    <div className="border-b border-[#e1ddd3] pb-1.5">
                      <h3 className="font-display text-sm font-bold text-[#163a4a]">{group.title}</h3>
                      <p className="text-xs text-[#5d6e78]">{group.subtitle}</p>
                    </div>
                    <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                      {items.map((ch) => {
                        const active = ch.id === activeChapter;
                        return (
                          <button
                            key={ch.id}
                            type="button"
                            onClick={() => {
                              onSelectChapter(ch.id);
                              setIndexOpen(false);
                            }}
                            className={`flex flex-col items-start rounded-lg border p-3 text-left transition-all cursor-pointer ${
                              active
                                ? 'border-[#1e6f84] bg-[#e6f1f4] shadow-xs'
                                : 'border-[#d8d4c9] bg-[#fcfbf8] hover:border-[#1e6f84]/70 hover:bg-[#f2f6f7]'
                            }`}
                          >
                            <div className="flex w-full items-center justify-between gap-2 text-[11px]">
                              <span
                                className={`font-mono font-semibold ${
                                  active ? 'text-[#155363]' : 'text-[#b86327]'
                                }`}
                              >
                                {lang === 'en' ? `Chapter ${ch.id}` : `Bab ${ch.id}`}
                              </span>
                              <span className="text-[#5d6e78]">{ch.level}</span>
                            </div>
                            <span className="mt-1 font-display text-[13px] font-semibold leading-snug text-[#1f2b33]">
                              {ch.fullTitle}
                            </span>
                            <span className="mt-1 line-clamp-2 text-[11.5px] leading-relaxed text-[#4f606a]">
                              {ch.subtitle}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </section>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
