import type { Language } from '../i18n/LanguageContext';

export interface BibliographyEntry {
  id: string;
  group: 'primary' | 'chapters' | 'references';
  citation: string;
  year: string;
  doiOrCode: string;
  url?: string;
  noteId: string;
  noteEn: string;
}

export const NMSOP2_BIBLIOGRAPHY: BibliographyEntry[] = [
  // 1. Edisi Utama & Repositori Resmi NMSOP / NMSOP-2
  {
    id: 'nmsop2-main',
    group: 'primary',
    citation:
      'Bormann, P. (Ed.) (2012). New Manual of Seismological Observatory Practice 2 (NMSOP-2). IASPEI, Deutsches GeoForschungsZentrum GFZ (GFZ German Research Centre for Geosciences), Potsdam.',
    year: '2012',
    doiOrCode: 'DOI: 10.2312/GFZ.NMSOP-2',
    url: 'https://doi.org/10.2312/GFZ.NMSOP-2',
    noteId:
      'Rujukan utama seluruh kurikulum, standar prosedur observatorium, Information Sheets, dan metodologi aplikasi.',
    noteEn:
      'Primary source for the entire curriculum, observatory standard procedures, Information Sheets, and application methodology.',
  },
  {
    id: 'nmsop1-2002',
    group: 'primary',
    citation:
      'Bormann, P. (Ed.) (2002). IASPEI New Manual of Seismological Observatory Practice (NMSOP), Volume 1 & 2. GeoForschungsZentrum Potsdam, Germany.',
    year: '2002',
    doiOrCode: 'GeoForschungsZentrum Potsdam',
    url: 'https://gfzpublic.gfz-potsdam.de',
    noteId:
      'Edisi cetak pertama yang diterbitkan oleh GeoForschungsZentrum Potsdam bekerja sama dengan IASPEI.',
    noteEn:
      'First printed edition published by GeoForschungsZentrum Potsdam in cooperation with IASPEI.',
  },
  {
    id: 'iaspei-is33',
    group: 'primary',
    citation:
      'Bormann, P., & Dewey, J. W. (2014). The new IASPEI standards for determining magnitudes from digital data and their relation to classical magnitudes (Information Sheet IS 3.3, NMSOP-2). GFZ German Research Centre for Geosciences, Potsdam.',
    year: '2014',
    doiOrCode: 'DOI: 10.2312/GFZ.NMSOP-2_IS_3.3',
    url: 'https://doi.org/10.2312/GFZ.NMSOP-2_IS_3.3',
    noteId:
      'Standar resmi IASPEI untuk perhitungan magnitudo ML, mb, mB_BB, Ms_20, Ms_BB, dan Mw.',
    noteEn:
      'Official IASPEI standards for computing ML, mb, mB_BB, Ms_20, Ms_BB, and Mw magnitudes.',
  },

  // 2. Kontribusi Penulis Resmi per Bab dalam NMSOP-2
  {
    id: 'ch1',
    group: 'chapters',
    citation:
      'Bormann, P. (2012). Chapter 1: Aim and Scope of the IASPEI New Manual of Seismological Observatory Practice. In: P. Bormann (Ed.), NMSOP-2, GFZ Potsdam.',
    year: '2012',
    doiOrCode: 'DOI: 10.2312/GFZ.NMSOP-2_ch1',
    url: 'https://doi.org/10.2312/GFZ.NMSOP-2_ch1',
    noteId: 'Pengantar seismologi observatorium, tektonik lempeng, dan peran jaringan global.',
    noteEn: 'Introduction to observatory seismology, plate tectonics, and global networks.',
  },
  {
    id: 'ch2',
    group: 'chapters',
    citation:
      'Bormann, P., Engdahl, E. R., & Kind, R. (2012). Chapter 2: Seismic Wave Propagation and Earth Models. In: P. Bormann (Ed.), NMSOP-2, GFZ Potsdam.',
    year: '2012',
    doiOrCode: 'DOI: 10.2312/GFZ.NMSOP-2_ch2',
    url: 'https://doi.org/10.2312/GFZ.NMSOP-2_ch2',
    noteId: 'Gelombang badan (P, S), gelombang permukaan (Love, Rayleigh), hukum Snellius, dan model Bumi.',
    noteEn: 'Body waves (P, S), surface waves (Love, Rayleigh), Snell’s law, and Earth velocity models.',
  },
  {
    id: 'ch3',
    group: 'chapters',
    citation:
      'Bormann, P., Baumbach, M., Bock, G., Grosser, H., Choy, G. L., & Boatwright, J. (2013). Chapter 3: Seismic Sources and Source Parameters. In: P. Bormann (Ed.), NMSOP-2, GFZ Potsdam.',
    year: '2013',
    doiOrCode: 'DOI: 10.2312/GFZ.NMSOP-2_ch3',
    url: 'https://doi.org/10.2312/GFZ.NMSOP-2_ch3',
    noteId: 'Geometri sesar, mekanisme fokus (beachball), momen tensor, dan parameter spektral sumber.',
    noteEn: 'Fault geometry, focal mechanisms (beachball), moment tensors, and source spectral parameters.',
  },
  {
    id: 'ch4',
    group: 'chapters',
    citation:
      'Bormann, P. (2012). Chapter 4: Seismic Signals and Noise. In: P. Bormann (Ed.), NMSOP-2, GFZ Potsdam.',
    year: '2012',
    doiOrCode: 'DOI: 10.2312/GFZ.NMSOP-2_ch4',
    url: 'https://doi.org/10.2312/GFZ.NMSOP-2_ch4',
    noteId: 'Karakteristik sinyal gempa, derau budaya, mikroseismik laut, dan PSD (NLNM/NHNM).',
    noteEn: 'Earthquake signal characteristics, cultural noise, ocean microseisms, and PSD (NLNM/NHNM).',
  },
  {
    id: 'ch5',
    group: 'chapters',
    citation:
      'Wielandt, E. (2012). Chapter 5: Seismic Sensors and their Calibration. In: P. Bormann (Ed.), NMSOP-2, GFZ Potsdam.',
    year: '2012',
    doiOrCode: 'DOI: 10.2312/GFZ.NMSOP-2_ch5',
    url: 'https://doi.org/10.2312/GFZ.NMSOP-2_ch5',
    noteId: 'Seismometer force-balance, fungsi transfer (Poles & Zeros), redaman kritis, dan kalibrasi.',
    noteEn: 'Force-balance seismometers, transfer functions (Poles & Zeros), critical damping, and calibration.',
  },
  {
    id: 'ch6',
    group: 'chapters',
    citation:
      'Asch, G. (2012). Chapter 6: Seismic Recording Systems. In: P. Bormann (Ed.), NMSOP-2, GFZ Potsdam.',
    year: '2012',
    doiOrCode: 'DOI: 10.2312/GFZ.NMSOP-2_ch6',
    url: 'https://doi.org/10.2312/GFZ.NMSOP-2_ch6',
    noteId: 'Digitizer Sigma-Delta 24-bit, filter anti-aliasing FIR, rentang dinamis, dan sinkronisasi GNSS.',
    noteEn: '24-bit Sigma-Delta digitizers, FIR anti-aliasing filters, dynamic range, and GNSS timing.',
  },
  {
    id: 'ch7',
    group: 'chapters',
    citation:
      'Trnkoczy, A., Bormann, P., Hanka, W., Holcomb, L. G., Nigbor, R. L., Shinohara, M., Suyehiro, K., & Shiobara, H. (2012). Chapter 7: Site Selection, Preparation and Installation of Seismic Stations. In: P. Bormann (Ed.), NMSOP-2, GFZ Potsdam.',
    year: '2012',
    doiOrCode: 'DOI: 10.2312/GFZ.NMSOP-2_ch7',
    url: 'https://doi.org/10.2312/GFZ.NMSOP-2_ch7',
    noteId: 'Survei tapak, desain vault beton terisolasi termal, serta instalasi lubang bor (borehole).',
    noteEn: 'Site surveys, thermally insulated concrete vault design, and borehole station installation.',
  },
  {
    id: 'ch8',
    group: 'chapters',
    citation:
      'Havskov, J., Ottemöller, L., Trnkoczy, A., & Bormann, P. (2012). Chapter 8: Seismic Networks. In: P. Bormann (Ed.), NMSOP-2, GFZ Potsdam.',
    year: '2012',
    doiOrCode: 'DOI: 10.2312/GFZ.NMSOP-2_ch8',
    url: 'https://doi.org/10.2312/GFZ.NMSOP-2_ch8',
    noteId: 'Perancangan jaringan stasiun, celah azimut (azimuthal gap), dan ambang deteksi gempa.',
    noteEn: 'Seismic network geometry, azimuthal gap effects, and magnitude of completeness.',
  },
  {
    id: 'ch9',
    group: 'chapters',
    citation:
      'Schweitzer, J., Fyen, J., Mykkeltveit, S., Gibbons, S. J., Pirli, M., Kühn, D., & Kværna, T. (2012). Chapter 9: Seismic Arrays. In: P. Bormann (Ed.), NMSOP-2, GFZ Potsdam.',
    year: '2012',
    doiOrCode: 'DOI: 10.2312/GFZ.NMSOP-2_ch9',
    url: 'https://doi.org/10.2312/GFZ.NMSOP-2_ch9',
    noteId: 'Beamforming, slowness, vespagram, dan analisis frekuensi–bilangan gelombang (F–K).',
    noteEn: 'Beamforming, slowness vectors, vespagrams, and frequency–wavenumber (F–K) analysis.',
  },
  {
    id: 'ch10',
    group: 'chapters',
    citation:
      'Dost, B., Zednik, J., Havskov, J., Willemann, R. J., & Bormann, P. (2012). Chapter 10: Seismic Data Formats, Exchange and Archiving. In: P. Bormann (Ed.), NMSOP-2, GFZ Potsdam.',
    year: '2012',
    doiOrCode: 'DOI: 10.2312/GFZ.NMSOP-2_ch10',
    url: 'https://doi.org/10.2312/GFZ.NMSOP-2_ch10',
    noteId: 'Format MiniSEED, metadata StationXML, QuakeML, serta protokol streaming SeedLink.',
    noteEn: 'MiniSEED format, StationXML metadata, QuakeML catalogs, and SeedLink streaming.',
  },
  {
    id: 'ch11',
    group: 'chapters',
    citation:
      'Bormann, P., Klinge, K., & Wendt, S. (2012). Chapter 11: Data Analysis and Seismogram Interpretation. In: P. Bormann (Ed.), NMSOP-2, GFZ Potsdam.',
    year: '2012',
    doiOrCode: 'DOI: 10.2312/GFZ.NMSOP-2_ch11',
    url: 'https://doi.org/10.2312/GFZ.NMSOP-2_ch11',
    noteId: 'Picking fase P/S rutin, diagram Wadati, dan penentuan hiposenter gempa.',
    noteEn: 'Routine P/S phase picking, Wadati diagrams, and hypocenter location.',
  },
  {
    id: 'ch12',
    group: 'chapters',
    citation:
      'Musson, R. M. W., & Cecić, I. (2012). Chapter 12: Intensity and Intensity Scales. In: P. Bormann (Ed.), NMSOP-2, GFZ Potsdam.',
    year: '2012',
    doiOrCode: 'DOI: 10.2312/GFZ.NMSOP-2_ch12',
    url: 'https://doi.org/10.2312/GFZ.NMSOP-2_ch12',
    noteId: 'Makroseismologi, skala intensitas MMI & EMS-98, serta pemetaan dampak guncangan.',
    noteEn: 'Macroseismology, MMI & EMS-98 intensity scales, and shaking impact mapping.',
  },
  {
    id: 'ch13',
    group: 'chapters',
    citation:
      'Wassermann, J. (2012). Chapter 13: Volcano Seismology. In: P. Bormann (Ed.), NMSOP-2, GFZ Potsdam.',
    year: '2012',
    doiOrCode: 'DOI: 10.2312/GFZ.NMSOP-2_ch13',
    url: 'https://doi.org/10.2312/GFZ.NMSOP-2_ch13',
    noteId: 'Gempa vulkano-tektonik (VT), periode panjang (LP), tremor harmonik, dan pemantauan gunung api.',
    noteEn: 'Volcano-tectonic (VT), long-period (LP) events, harmonic tremor, and volcano monitoring.',
  },
  {
    id: 'ch14',
    group: 'chapters',
    citation:
      'Parolai, S. (2012). Chapter 14: Investigation of Site Response in Urban Areas by Using Earthquake Data and Seismic Noise. In: P. Bormann (Ed.), NMSOP-2, GFZ Potsdam.',
    year: '2012',
    doiOrCode: 'DOI: 10.2312/GFZ.NMSOP-2_ch14',
    url: 'https://doi.org/10.2312/GFZ.NMSOP-2_ch14',
    noteId: 'Amplifikasi tanah lunak, rasio spektral H/V (HVSR), dan resonansi struktur bangunan.',
    noteEn: 'Soft-soil amplification, H/V spectral ratio (HVSR), and building resonance.',
  },
  {
    id: 'ch16',
    group: 'chapters',
    citation:
      'Küperkoch, L., Meier, T., & Diehl, T. (2012). Chapter 16: Automated Event and Phase Identification. In: P. Bormann (Ed.), NMSOP-2, GFZ Potsdam.',
    year: '2012',
    doiOrCode: 'DOI: 10.2312/GFZ.NMSOP-2_ch16',
    url: 'https://doi.org/10.2312/GFZ.NMSOP-2_ch16',
    noteId: 'Algoritma deteksi otomatis (STA/LTA, AIC picker) dan pemrosesan sinyal real-time.',
    noteEn: 'Automated detection algorithms (STA/LTA, AIC pickers) and real-time signal processing.',
  },
  {
    id: 'ch17-ctbto',
    group: 'chapters',
    citation:
      'Coyne, J., Bobrov, D., Bormann, P., Duran, E., Grenard, P., Haralabus, G., Kitov, I., & Starovoit, Y. (2012). CTBTO: Goals, Networks, Data Analysis and Data Availability. In: P. Bormann (Ed.), NMSOP-2, GFZ Potsdam.',
    year: '2012',
    doiOrCode: 'DOI: 10.2312/GFZ.NMSOP-2_ch17',
    url: 'https://doi.org/10.2312/GFZ.NMSOP-2_ch17',
    noteId: 'Jaringan pemantauan internasional (IMS), stasiun seismik/hidroakustik, dan pusat data IDC.',
    noteEn: 'International Monitoring System (IMS), seismic/hydroacoustic networks, and IDC processing.',
  },

  // 3. Pustaka Ilmiah Kunci & Standar Referensi di Balik NMSOP-2
  {
    id: 'aki-richards',
    group: 'references',
    citation:
      'Aki, K., & Richards, P. G. (2002). Quantitative Seismology (2nd ed.). University Science Books, Sausalito, CA.',
    year: '2002',
    doiOrCode: 'ISBN: 978-0-935702-96-5',
    noteId: 'Landasan teori elastodinamika, radiasi double-couple, dan tensor momen seismik.',
    noteEn: 'Foundational text for elastodynamics, double-couple radiation, and seismic moment tensors.',
  },
  {
    id: 'allen-kanamori-2003',
    group: 'references',
    citation:
      'Allen, R. M., & Kanamori, H. (2003). The potential for earthquake early warning in Southern California. Science, 300(5620), 786–789.',
    year: '2003',
    doiOrCode: 'DOI: 10.1126/science.1080912',
    url: 'https://doi.org/10.1126/science.1080912',
    noteId: 'Konsep peringatan dini gempa bumi (EEWS) berbasis deteksi cepat gelombang P.',
    noteEn: 'Earthquake Early Warning System (EEWS) concepts based on rapid P-wave detection.',
  },
  {
    id: 'prem-1981',
    group: 'references',
    citation:
      'Dziewonski, A. M., & Anderson, D. L. (1981). Preliminary reference Earth model (PREM). Physics of the Earth and Planetary Interiors, 25(4), 297–356.',
    year: '1981',
    doiOrCode: 'DOI: 10.1016/0031-9201(81)90046-7',
    url: 'https://doi.org/10.1016/0031-9201(81)90046-7',
    noteId: 'Model kecepatan gelombang seismik dan densitas interior Bumi 1D standar (PREM).',
    noteEn: 'Standard 1D seismic velocity and density model of Earth’s interior (PREM).',
  },
  {
    id: 'ems98',
    group: 'references',
    citation:
      'Grünthal, G. (Ed.) (1998). European Macroseismic Scale 1998 (EMS-98). Cahiers du Centre Européen de Géodynamique et de Séismologie, Vol. 15, Luxembourg.',
    year: '1998',
    doiOrCode: 'ECGS Vol. 15',
    noteId: 'Acuan klasifikasi kerentanan bangunan (A–F) dan intensitas makroseismik modern.',
    noteEn: 'Standard reference for building vulnerability classes (A–F) and macroseismic intensity.',
  },
  {
    id: 'hanks-kanamori-1979',
    group: 'references',
    citation:
      'Hanks, T. C., & Kanamori, H. (1979). A moment magnitude scale. Journal of Geophysical Research, 84(B5), 2348–2350.',
    year: '1979',
    doiOrCode: 'DOI: 10.1029/JB084iB05p02348',
    url: 'https://doi.org/10.1029/JB084iB05p02348',
    noteId: 'Perumusan skala Magnitudo Momen (Mw) yang tidak jenuh pada gempa besar.',
    noteEn: 'Formulation of the non-saturating Moment Magnitude scale (Mw) for great earthquakes.',
  },
  {
    id: 'havskov-ottemoller-2010',
    group: 'references',
    citation:
      'Havskov, J., & Ottemöller, L. (2010). Routine Data Processing in Earthquake Seismology. Springer, Dordrecht.',
    year: '2010',
    doiOrCode: 'DOI: 10.1007/978-90-481-8697-6',
    url: 'https://doi.org/10.1007/978-90-481-8697-6',
    noteId: 'Panduan praktis pemrosesan sinyal digital, picking fase, lokasi hiposenter, dan magnitudo.',
    noteEn: 'Practical guide to digital signal processing, phase picking, location, and magnitudes.',
  },
  {
    id: 'iasp91',
    group: 'references',
    citation:
      'Kennett, B. L. N., & Engdahl, E. R. (1991). Traveltimes for global earthquake location and phase identification. Geophysical Journal International, 105(2), 429–465.',
    year: '1991',
    doiOrCode: 'DOI: 10.1111/j.1365-246X.1991.tb06724.x',
    url: 'https://doi.org/10.1111/j.1365-246X.1991.tb06724.x',
    noteId: 'Model kecepatan referensi global IASP91 dan kurva waktu tempuh fase seismik.',
    noteEn: 'IASP91 global velocity reference model and seismic phase travel-time tables.',
  },
  {
    id: 'ak135',
    group: 'references',
    citation:
      'Kennett, B. L. N., Engdahl, E. R., & Buland, R. (1995). Constraints on seismic velocities in the Earth from traveltimes. Geophysical Journal International, 122(1), 108–124.',
    year: '1995',
    doiOrCode: 'DOI: 10.1111/j.1365-246X.1995.tb03540.x',
    url: 'https://doi.org/10.1111/j.1365-246X.1995.tb03540.x',
    noteId: 'Model kecepatan bumi global AK135 yang dipakai sebagai standar waktu tempuh inti dan mantel.',
    noteEn: 'AK135 global velocity model used as the standard for mantle and core travel times.',
  },
  {
    id: 'mcnamara-buland-2004',
    group: 'references',
    citation:
      'McNamara, D. E., & Buland, R. P. (2004). Ambient noise levels in the continental United States. Bulletin of the Seismological Society of America, 94(4), 1517–1527.',
    year: '2004',
    doiOrCode: 'DOI: 10.1785/012003001',
    url: 'https://doi.org/10.1785/012003001',
    noteId: 'Metode Probability Density Function (PSD-PDF / PQLX) untuk pemantauan kualitas stasiun.',
    noteEn: 'Probability Density Function (PSD-PDF / PQLX) method for station quality monitoring.',
  },
  {
    id: 'peterson-1993',
    group: 'references',
    citation:
      'Peterson, J. (1993). Observations and modeling of seismic background noise. U.S. Geological Survey Open-File Report 93-322, Albuquerque, New Mexico.',
    year: '1993',
    doiOrCode: 'USGS OFR 93-322',
    url: 'https://doi.org/10.3133/ofr93322',
    noteId: 'Sumber asli model batas derau rendah (NLNM) dan tinggi (NHNM) global pada Bab 4.',
    noteEn: 'Original source of the global New Low Noise Model (NLNM) and New High Noise Model (NHNM).',
  },
  {
    id: 'reid-1910',
    group: 'references',
    citation:
      'Reid, H. F. (1910). The Mechanics of the Earthquake. In: The California Earthquake of April 18, 1906, Report of the State Earthquake Investigation Commission, Vol. 2, Carnegie Institution of Washington.',
    year: '1910',
    doiOrCode: 'Carnegie Inst. Pub. 87',
    noteId: 'Rumusan asli Teori Pelentingan Elastis (Elastic Rebound Theory) siklus gempa bumi.',
    noteEn: 'Original formulation of Elastic Rebound Theory for the earthquake cycle.',
  },
  {
    id: 'richter-1935',
    group: 'references',
    citation:
      'Richter, C. F. (1935). An instrumental earthquake magnitude scale. Bulletin of the Seismological Society of America, 25(1), 1–32.',
    year: '1935',
    doiOrCode: 'BSSA Vol. 25',
    noteId: 'Skala magnitudo lokal instrumental pertama (ML) dengan seismograf torsi Wood–Anderson.',
    noteEn: 'First instrumental local magnitude scale (ML) calibrated on Wood–Anderson torsion seismographs.',
  },
  {
    id: 'storchak-2003',
    group: 'references',
    citation:
      'Storchak, D. A., Schweitzer, J., & Bormann, P. (2003). The IASPEI standard seismic phase list. Seismological Research Letters, 74(6), 761–772.',
    year: '2003',
    doiOrCode: 'DOI: 10.1785/gssrl.74.6.761',
    url: 'https://doi.org/10.1785/gssrl.74.6.761',
    noteId: 'Standar resmi nomenklatur kode fase seismik IASPEI yang digunakan lintas observatorium dunia.',
    noteEn: 'Official IASPEI standard seismic phase nomenclature used across observatories worldwide.',
  },
  {
    id: 'wood-neumann-1931',
    group: 'references',
    citation:
      'Wood, H. O., & Neumann, F. (1931). Modified Mercalli Intensity Scale of 1931. Bulletin of the Seismological Society of America, 21(4), 277–283.',
    year: '1931',
    doiOrCode: 'BSSA Vol. 21',
    noteId: 'Definisi Skala Intensitas Mercalli Termodifikasi (MMI I–XII) untuk dampak guncangan.',
    noteEn: 'Definition of the Modified Mercalli Intensity (MMI I–XII) shaking scale.',
  },
  {
    id: 'fdsn-seed',
    group: 'references',
    citation:
      'IRIS & FDSN (2012–2023). SEED Reference Manual (Standard for the Exchange of Earthquake Data, v2.4), FDSN StationXML, and QuakeML Specifications. International Federation of Digital Seismograph Networks.',
    year: '2012–2023',
    doiOrCode: 'FDSN Standards',
    url: 'https://www.fdsn.org/standards/',
    noteId: 'Standar internasional format gelombang MiniSEED, metadata stasiun, dan kode kanal 3 huruf (BHZ/HHZ).',
    noteEn: 'International standards for MiniSEED waveforms, station metadata, and 3-letter channel codes.',
  },
];

export function getBibliographyGroupMeta(lang: Language) {
  const en = lang === 'en';
  return [
    {
      id: 'primary' as const,
      title: en ? 'Primary NMSOP-2 Book & Official Editions' : 'Sumber Utama Buku NMSOP-2 & Edisi Resmi',
      subtitle: en
        ? 'Published by Deutsches GeoForschungsZentrum GFZ Potsdam & IASPEI'
        : 'Diterbitkan oleh GeoForschungsZentrum Potsdam (GFZ) & IASPEI',
    },
    {
      id: 'chapters' as const,
      title: en ? 'NMSOP-2 Chapter Authors & DOIs' : 'Daftar Bab & Penulis Resmi NMSOP-2',
      subtitle: en
        ? 'Individual chapter citations authored by international observatory experts'
        : 'Sitasi resmi masing-masing bab oleh para ahli observatorium seismologi dunia',
    },
    {
      id: 'references' as const,
      title: en ? 'Foundational References & Standards Cited in NMSOP-2' : 'Pustaka Ilmiah Utama & Standar yang Dirujuk NMSOP-2',
      subtitle: en
        ? 'Classic papers, Earth models, noise curves, and international data formats'
        : 'Makalah klasik, model interior Bumi, kurva derau, dan standar format data internasional',
    },
  ];
}
