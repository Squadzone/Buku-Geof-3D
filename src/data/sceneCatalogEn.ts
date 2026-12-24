import { CHAPTER_SCENE_CHOICES, SCENE_CATALOG, type ChapterSceneChoice, type SceneVariantIndex } from './sceneCatalog';
import type { Language } from '../i18n/LanguageContext';
import type { ChapterId, LabGroupId } from '../types';

const SCENE_LABELS_EN: Record<
  LabGroupId,
  [
    { shortLabel: string; title: string; description: string },
    { shortLabel: string; title: string; description: string },
    { shortLabel: string; title: string; description: string },
  ]
> = {
  1: [
    {
      shortLabel: 'Fault Block',
      title: 'Fault Mechanics & Elastic Rebound',
      description: 'Layered crustal deformation, fault types, and click-to-guess hypocenter/epicenter.',
    },
    {
      shortLabel: 'Plate Boundaries',
      title: 'Subduction, Ridge & Transform',
      description: 'Three major plate boundary types with trench, rising magma, and strike-slip fault.',
    },
    {
      shortLabel: 'Asperity Cycle',
      title: 'Fault Locking & Earthquake Cycle',
      description: 'Locked asperity patch turns crimson as stress climbs before releasing elastic slip.',
    },
  ],
  2: [
    {
      shortLabel: 'Earth & IASPEI',
      title: 'PREM Cutaway & Core Phase Paths',
      description: 'P, S, PcP, PKP waves, shadow zones, and 6×6×6 particle motion microscope.',
    },
    {
      shortLabel: "Snell's Law",
      title: 'Reflection, Critical Pn & P–S Conversion',
      description: 'Seismic ray refraction at the crust–mantle boundary (Moho) due to velocity contrast.',
    },
    {
      shortLabel: 'Surface Waves',
      title: 'Rayleigh & Love Wave Dispersion',
      description: 'Retrograde elliptical Rayleigh motion and transverse horizontal Love motion in sediment.',
    },
  ],
  3: [
    {
      shortLabel: 'Site Comparison',
      title: 'Ocean, City, Vault & Borehole Noise',
      description: 'Compare vibration levels at the coast, highway, granite hill, and deep borehole.',
    },
    {
      shortLabel: 'Vault Anatomy',
      title: 'Permanent Seismic Vault Design (IS 7.1)',
      description: 'Decoupled concrete pier, layered thermal insulation, pressure seal, and drainage.',
    },
    {
      shortLabel: 'Wind Noise',
      title: 'Wind, Trees & Barometric Tilt',
      description: 'Swaying trees transmit tilt noise into surface sensors compared to underground sites.',
    },
  ],
  4: [
    {
      shortLabel: 'Sensor Cutaway',
      title: 'Force-Balance Broadband Seismometer',
      description: 'Inertial proof mass, suspension spring, critical damping, and electrical feedback coil.',
    },
    {
      shortLabel: '3 Components',
      title: 'Z, N–S, E–W Orientation & SEED Polarity',
      description: 'Standard orthogonal SEED axes responding to 3D incoming wave vectors.',
    },
    {
      shortLabel: 'Digital Chain',
      title: '24-bit ADC, Anti-Aliasing & GNSS',
      description: 'Analog signal pipeline into digitization, satellite timestamps, and MiniSEED.',
    },
  ],
  5: [
    {
      shortLabel: '9-Sensor Array',
      title: 'Beamforming & Plane Wavefront',
      description: 'Steer back-azimuth and slowness to maximize coherence and SNR gain.',
    },
    {
      shortLabel: 'Azimuthal Gap',
      title: 'Azimuthal Gap & Error Ellipse',
      description: 'Effect of even vs uneven station geometry on earthquake location uncertainty.',
    },
    {
      shortLabel: 'FDSN Telemetry',
      title: 'Radio, VSAT Satellite & Archive Flow',
      description: 'Real-time SeedLink packet streaming to observatory centers (StationXML/QuakeML).',
    },
  ],
  6: [
    {
      shortLabel: 'Map Triangulation',
      title: 'North Sumatra Regional Case Study',
      description: 'Intersecting ts–tp distance circles from MNSI, LHMI, BKNI, and BSI stations.',
    },
    {
      shortLabel: '3D & Wadati',
      title: '3D Hypocentral Distance Spheres',
      description: 'Four distance spheres converging on one focal point beneath the surface.',
    },
    {
      shortLabel: 'Magnitude Scale',
      title: 'Fault Area & Mw Energy Comparison',
      description: 'Logarithmic scaling of Mw 5, Mw 7, and Mw 8.5+ showing ML/mb saturation.',
    },
  ],
  7: [
    {
      shortLabel: 'Beachball & Tomo',
      title: '3D Focal Sphere & Subduction Tomography',
      description: 'P-wave polarity on the focal sphere plus cold slab and hot magma anomalies.',
    },
    {
      shortLabel: '3D Hodogram',
      title: 'Z–N–E Particle Polarization (P, S, Rayleigh)',
      description: '3D particle path distinguishing linear P polarization from shear S motion.',
    },
    {
      shortLabel: 'Receiver Func.',
      title: 'Moho Mapping & Ps Phase Conversion',
      description: 'Teleseismic P waves convert to S at the Moho to constrain crustal thickness.',
    },
  ],
  8: [
    {
      shortLabel: 'Volcano & Tsunami',
      title: 'Stratovolcano, MMI ShakeMap & Tsunami',
      description: 'Active volcano cutaway, magma chamber, coastal intensity, and tsunami propagation.',
    },
    {
      shortLabel: 'H/V Resonance',
      title: 'Building & Soft-Soil Spectrum (Nakamura)',
      description: 'Three buildings of different heights resonate differently with soil stiffness and Mw.',
    },
    {
      shortLabel: 'Rapid EEWS',
      title: 'Early Warning P vs S Lead Time',
      description: 'Coastal sensors detect fast P waves first to trigger city sirens before destructive S.',
    },
  ],
};

export function getLocalizedSceneMeta(labGroup: LabGroupId, variant: SceneVariantIndex, lang: Language) {
  const base = SCENE_CATALOG[labGroup][variant];
  if (lang === 'id') return base;
  const en = SCENE_LABELS_EN[labGroup][variant];
  return { ...base, ...en };
}

export function getLocalizedChapterSceneChoices(chapter: ChapterId, lang: Language): ChapterSceneChoice[] {
  const list = CHAPTER_SCENE_CHOICES[chapter];
  if (lang === 'id') return list;
  return list.map((item) => {
    const en = SCENE_LABELS_EN[item.labGroup][item.variant];
    return {
      ...item,
      shortLabel: en.shortLabel,
      title: en.title,
    };
  });
}
