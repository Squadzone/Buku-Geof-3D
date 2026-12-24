import { CHAPTERS, type ChapterData } from './curriculum';
import type { Language } from '../i18n/LanguageContext';

export interface LocalizedChapterData extends Omit<ChapterData, 'level'> {
  level: string;
}

export const CHAPTERS_EN: LocalizedChapterData[] = [
  {
    id: 1,
    labGroup: 1,
    shortTitle: 'Ch. 1: Tectonics',
    fullTitle: 'Introduction to Seismology & Plate Tectonics',
    level: 'Basic',
    nmsopRef: 'NMSOP-2 Ch. 1',
    subtitle: 'Observatory history, plate tectonic dynamics, and earthquake energy release.',
    intro:
      'Earth’s crust consists of tectonic plates moving several centimeters per year. Along convergent (subduction), divergent (spreading), and transform (strike-slip) boundaries, friction locks rocks together so elastic energy accumulates for decades to centuries before releasing as an earthquake.',
    physicsPrinciples: [
      {
        title: 'Elastic Rebound Theory',
        body: 'Like a bent ruler, rocks flanking a fault deform elastically as tectonic stress grows. When stress exceeds shear strength, the fault slips abruptly and radiates strain energy as seismic waves.',
      },
      {
        title: 'Hypocenter, Epicenter & Fault Plane',
        body: 'The hypocenter (focus) is where rupture initiates at depth. The epicenter is its vertical projection on the surface. Rock above an inclined fault is the Hanging Wall; rock below is the Footwall.',
      },
      {
        title: 'Three Global Plate Boundary Types',
        body: 'Convergent subduction zones generate trenches and megathrust earthquakes; divergent ridges create shallow earthquakes as new crust rises; transform faults slide laterally.',
      },
    ],
    indonesiaContext: {
      title: 'Sunda Subduction & Great Sumatran Fault',
      body: 'The Indo-Australian Plate subducts obliquely beneath the Eurasian Plate along the Sunda Trench, forming both the offshore Megathrust system and the ~1,900 km right-lateral Great Sumatran Fault onshore.',
    },
    keyTakeaways: [
      'The vertical distance between epicenter and hypocenter always equals focal depth (h).',
      'Modern observatories reference WGS84 coordinates and UTC universal time.',
      'P waves always outrun S waves radiating from the hypocenter.',
    ],
    practiceSteps: [
      {
        title: 'Observe Elastic Rebound Before Rupture',
        instruction: 'Slide Elastic Stress from 0% toward 95% and watch the surface grid bend across the 3D block.',
        observation: 'The surface grid bends elastically near the fault plane prior to sudden slip release.',
      },
      {
        title: 'Compare Plate Boundary Types',
        instruction: 'Select 3D mode "2. Plate Boundaries" at the top of the viewport and orbit the camera.',
        observation: 'Subduction dives downward into the mantle, while divergent boundaries upwell magma at ridges.',
      },
      {
        title: 'Estimate Epicenter & Hypocenter',
        instruction: 'In mode "1. Fault Block", enable Guess Epicenter mode and click the top face; then enable Guess Hypocenter on the front cross-section.',
        observation: 'Compare the distance and depth error of your estimates against the true focal point.',
      },
    ],
    diagramType: 'faults',
  },
  {
    id: 2,
    labGroup: 2,
    shortTitle: 'Ch. 2: Waves',
    fullTitle: 'Seismic Wave Propagation & Earth Models',
    level: 'Basic',
    nmsopRef: 'NMSOP-2 Ch. 2',
    subtitle: "Body waves, surface waves, Snell's law refraction, and Earth's interior layers.",
    intro:
      'Every major earthquake illuminates Earth’s interior. Because seismic wave velocity rises with density and rigidity, ray paths curve upward in the mantle and reflect or refract at major internal discontinuities.',
    physicsPrinciples: [
      {
        title: 'Body Waves (P, S) vs Surface Waves (Love, Rayleigh)',
        body: 'Compressional P waves travel through both solids and liquids, while shear S waves only cross solids. Surface Love and Rayleigh waves travel near the surface with the largest destructive amplitudes.',
      },
      {
        title: 'Discontinuities & Shadow Zones',
        body: 'The Moho separates crust and mantle. At 2,891 km depth (CMB), the liquid outer core blocks direct S waves creating the S Shadow Zone (103°–180°) and refracts P into the P Shadow Zone (103°–142°).',
      },
      {
        title: 'Global Reference Earth Models',
        body: 'Standard IASPEI travel times rely on 1D velocity models such as PREM, IASP91, and AK135 mapping the crust, upper mantle (410/660 km), lower mantle, liquid outer core, and solid inner core.',
      },
    ],
    indonesiaContext: {
      title: 'pP Depth Phases in Indonesian Subduction Zones',
      body: 'For intermediate and deep earthquakes beneath the Banda Sea or south of Java, pP − P differential times tightly constrain focal depth even with sparse nearby station density.',
    },
    keyTakeaways: [
      'Absence of direct S waves beyond 103° proves Earth’s outer core is liquid.',
      'Rayleigh waves induce retrograde elliptical particle motion; Love waves shear horizontally.',
      'Past 142°, P waves reappear as core-refracted PKP and PKIKP phases.',
    ],
    practiceSteps: [
      {
        title: 'Trace the P and S Shadow Zones',
        instruction: 'Drag Station Angular Distance from 20° to 120° and inspect the rays inside the 3D Earth cutaway.',
        observation: 'Past 103°, direct P and S vanish before reappearing as core phases beyond 142°.',
      },
      {
        title: "Test Snell's Law at the Moho",
        instruction: 'Switch to 3D mode "2. Snell’s Law" to inspect reflection, critical Pn refraction, and P–S conversion.',
        observation: 'The crust–mantle velocity jump refracts head waves along the Moho interface.',
      },
      {
        title: 'Compare Surface Wave Dispersion',
        instruction: 'Open mode "3. Surface Waves" and switch particle motion among P, S, Rayleigh, and Love.',
        observation: 'Particle vibration shifts from longitudinal to transverse shear and surface ellipses.',
      },
    ],
    diagramType: 'earth-rays',
  },
  {
    id: 3,
    labGroup: 6,
    shortTitle: 'Ch. 3: Sources',
    fullTitle: 'Seismic Sources & Source Parameters',
    level: 'Intermediate',
    nmsopRef: 'NMSOP-2 Ch. 3',
    subtitle: 'Double-couple fault geometry, seismic moment, and magnitude scale saturation.',
    intro:
      'An earthquake source is physically described by rupture area, average slip, rock rigidity, and fault orientation (Strike, Dip, Rake). All magnitude scales and focal mechanisms derive from these parameters.',
    physicsPrinciples: [
      {
        title: 'Seismic Moment (M₀) & Moment Magnitude (Mw)',
        body: 'M₀ = μ · A · D measures physical rupture energy directly. Moment Magnitude (Mw) never saturates, even for giant Mw > 9.0 earthquakes.',
      },
      {
        title: 'Saturation of ML, mb, and Ms Scales',
        body: 'Empirical magnitude scales measure amplitude within narrow frequency bands. For great quakes, energy shifts to longer periods so ML (~6.8) and mb (~6.5) plateau despite surging energy.',
      },
      {
        title: 'Double-Couple Model & Beachball Diagrams',
        body: 'The focal sphere divides space around the hypocenter into compressional (+) and dilatational (−) quadrants bounded by orthogonal fault and auxiliary planes.',
      },
    ],
    indonesiaContext: {
      title: 'Why Sumatra–Andaman 2004 Must Be Reported in Mw',
      body: 'Rupturing over 1,200 km, the 2004 Aceh megathrust initially appeared near Ms ~8.5–8.8, whereas full seismic moment inversion confirmed Mw 9.1.',
    },
    keyTakeaways: [
      'A +1.0 increase in Mw multiplies radiated seismic energy by ~31.6×.',
      'Focal mechanism geometry is defined by Strike, Dip, and Rake angles.',
      'IASPEI recommends Mw for official reporting of strong and major earthquakes.',
    ],
    practiceSteps: [
      {
        title: 'Compare Fault Rupture Scaling',
        instruction: 'Inspect 3D mode "3. Magnitude Scale" and slide Mw Saturation Test from 5.0 to 9.0.',
        observation: 'Rupture area scales logarithmically while ML and mb flatten above Mw ~6.8.',
      },
      {
        title: 'Orbit the 3D Focal Sphere',
        instruction: 'Switch to "2. Beachball & Tomo" and adjust Strike, Dip, and Rake sliders.',
        observation: 'Red compressional and white dilatational quadrants rotate with the fault mechanism.',
      },
      {
        title: 'Inspect Locked Asperities',
        instruction: 'Open mode "3. Asperity Cycle" to observe how concentrated stress triggers slip.',
        observation: 'Locked patches accumulate high stress prior to releasing in one main rupture.',
      },
    ],
    diagramType: 'beachball',
  },
  {
    id: 4,
    labGroup: 3,
    shortTitle: 'Ch. 4: Noise',
    fullTitle: 'Seismic Noise',
    level: 'Intermediate',
    nmsopRef: 'NMSOP-2 Ch. 4',
    subtitle: 'Cultural noise, ocean microseisms, and atmospheric tilt evaluated via Peterson curves.',
    intro:
      'Earth is never truly silent. Even without earthquakes, sensitive seismometers continuously record background vibrations called seismic noise, which sets the smallest detectable earthquake threshold at each station.',
    physicsPrinciples: [
      {
        title: 'Cultural Noise (> 1–2 Hz)',
        body: 'Driven by traffic, rail lines, and industrial machinery. High-frequency noise decays rapidly with distance from roads or on hard bedrock.',
      },
      {
        title: 'Primary & Secondary Ocean Microseisms',
        body: 'Shallow-water wave shoaling and opposing ocean swells create prominent spectral peaks near ~14 s (primary) and ~6 s (secondary).',
      },
      {
        title: 'Peterson Reference Curves (NLNM / NHNM)',
        body: 'Station Power Spectral Density (PSD) is benchmarked between the New Low Noise Model (NLNM) and New High Noise Model (NHNM) in dB rel. (m/s²)²/Hz.',
      },
    ],
    indonesiaContext: {
      title: 'Archipelagic Microseism Challenge',
      body: 'Surrounded by the Indian and Pacific Oceans, Indonesian stations consistently exhibit strong 4–8 s ocean microseism peaks on PSD spectra year-round.',
    },
    keyTakeaways: [
      'Cultural noise (> 2 Hz) drops sharply away from busy highways.',
      'Ocean microseisms (~6 s) propagate hundreds of kilometers inland.',
      'Wind and temperature swings generate tilt noise above 20 s period.',
    ],
    practiceSteps: [
      {
        title: 'Evaluate the PSD Curve Below',
        instruction: 'Switch bedrock to Alluvial and drag road distance to 0.3 km and coast distance to 5 km.',
        observation: 'The active station PSD rises close to or above the red NHNM boundary.',
      },
      {
        title: 'Inspect Wind & Barometric Tilt',
        instruction: 'Select 3D mode "2. Wind Noise" to watch tree sway and pressure loading disturb sensors.',
        observation: 'Surface stations suffer far greater tilt noise than underground installations.',
      },
    ],
    diagramType: 'noise-sources',
  },
  {
    id: 5,
    labGroup: 4,
    shortTitle: 'Ch. 5: Sensors',
    fullTitle: 'Seismic Sensors & Calibration',
    level: 'Intermediate',
    nmsopRef: 'NMSOP-2 Ch. 5',
    subtitle: 'Inertial proof mass, critical damping, force-balance feedback, and 3-component polarity.',
    intro:
      'Seismometers operate through inertia. As ground and instrument frame shake, a suspended proof mass resists motion momentarily so its relative displacement converts into a proportional electrical voltage.',
    physicsPrinciples: [
      {
        title: 'Critical Damping Ratio (ζ = 0.707)',
        body: 'Without damping, a pendulum rings long after shaking ends. Critical damping suppresses spurious resonance while keeping sensitivity high.',
      },
      {
        title: 'Force-Balance Feedback & Poles/Zeros',
        body: 'Modern broadband sensors use electromagnetic feedback coils to hold the mass virtually motionless. Amplitude and phase response are encoded via Poles & Zeros.',
      },
      {
        title: '3-Component SEED Orientation & Calibration',
        body: 'Three orthogonal axes follow SEED conventions: Z+ (up), N+ (north), and E+ (east). Step, sine, or PRBS electrical pulses verify absolute gain.',
      },
    ],
    indonesiaContext: {
      title: 'Broadband & Strong-Motion Pairing in Cities',
      body: 'Observatories pair sensitive broadband seismometers (for distant quakes) with urban strong-motion accelerometers so nearby large earthquakes never clip.',
    },
    keyTakeaways: [
      'Under-damping (< 0.3) introduces artificial ringing in seismograms.',
      'Field north–south azimuth alignment tolerance is ≤ ±2°.',
      'Step-pulse tests verify sensor transfer function health periodically.',
    ],
    practiceSteps: [
      {
        title: 'Compare Under-Damped vs Critical Response',
        instruction: 'Slide Damping Ratio from 0.15 to 0.71 and watch both the 3D proof mass and blue seismogram trace.',
        observation: 'At 0.71, the sensor follows true ground motion cleanly without lingering oscillation.',
      },
      {
        title: 'Verify 3-Component SEED Axes',
        instruction: 'Switch to 3D mode "2. 3 Components" and orbit to inspect Z, N–S, and E–W orientation.',
        observation: 'Three orthogonal axes capture the complete 3D vibration vector.',
      },
      {
        title: 'Trigger Calibration Step Pulse',
        instruction: 'Toggle the Instrument Calibration Pulse checkbox in 3D Controls.',
        observation: 'A controlled transient step appears as the diagnostic sensor health reference.',
      },
    ],
    diagramType: 'seismometer',
  },
  {
    id: 6,
    labGroup: 4,
    shortTitle: 'Ch. 6: Acquisition',
    fullTitle: 'Data Acquisition & Digital Recording',
    level: 'Upper Intermediate',
    nmsopRef: 'NMSOP-2 Ch. 6',
    subtitle: '24-bit ADC digitization, Nyquist criterion, aliasing, and GNSS timing sync.',
    intro:
      'Analog voltage from a seismometer must be converted into digital samples by a digitizer before analysis and archiving. Waveform integrity relies on bit resolution, sampling rate, anti-aliasing filters, and satellite timestamps.',
    physicsPrinciples: [
      {
        title: 'Sampling Rate & Nyquist Criterion',
        body: 'The highest frequency captured faithfully is Nyquist (fN = fs / 2). Energy above fN folds downward into false low-frequency waves (aliasing).',
      },
      {
        title: '24-bit ADC Dynamic Range',
        body: 'Each extra bit adds ~6.02 dB of dynamic range. 24-bit Sigma-Delta digitizers resolve faint background microseisms and strong earthquakes on a single channel.',
      },
      {
        title: 'GNSS / GPS Time Synchronization',
        body: 'Just 1 second of timing error shifts epicentral locations by kilometers. Digitizers lock tightly to GNSS satellite atomic clocks (< 1 ms accuracy).',
      },
    ],
    indonesiaContext: {
      title: '100 Hz Standard Across Regional Stations',
      body: 'National stations typically sample at 100 sps (50 Hz Nyquist) with FIR anti-aliasing filters and solar battery backup for 24/7 continuity in remote areas.',
    },
    keyTakeaways: [
      'Nyquist frequency always equals half the sampling rate (fs / 2).',
      'Anti-aliasing filters must attenuate high frequencies prior to downsampling.',
      'Loss of GPS time lock severely degrades multi-station triangulation.',
    ],
    practiceSteps: [
      {
        title: 'Trace the 3D Digital Pipeline',
        instruction: 'Inspect 3D mode "1. Digital Chain" from analog sensor through 24-bit ADC, GNSS antenna, and MiniSEED storage.',
        observation: 'Each stage safeguards amplitude fidelity and precise UTC timestamps.',
      },
      {
        title: 'Trigger Aliasing Distortion Live',
        instruction: 'Lower Sampling Rate to 8 Hz (4 Hz Nyquist) and compare Reference vs Digital traces below.',
        observation: 'The 6.5 Hz signal component folds into a spurious low-frequency waveform.',
      },
    ],
    diagramType: 'seismometer',
  },
  {
    id: 7,
    labGroup: 3,
    shortTitle: 'Ch. 7: Vault & Site',
    fullTitle: 'Site Selection, Preparation & Station Installation',
    level: 'Upper Intermediate',
    nmsopRef: 'NMSOP-2 Ch. 7 · IS 7.1',
    subtitle: 'Geological site surveys, permanent vaults, decoupled concrete piers, and boreholes.',
    intro:
      'Long-term seismic data quality is largely decided on day one of site selection. Mounting on fresh bedrock inside a thermally isolated vault cuts noise by tens of decibels over standard building floors.',
    physicsPrinciples: [
      {
        title: 'Decoupled Bedrock Pier',
        body: 'Sensors sit on reinforced concrete piers tied directly to hard rock (granite/andesite), isolated by an expansion gap from surrounding walls and floors.',
      },
      {
        title: 'Thermal Insulation & Pressure Sealing',
        body: 'Layered mineral wool or styrofoam shrouds suppress air convection and keep daily temperature drift under < 0.5 °C/day, cutting long-period tilt noise.',
      },
      {
        title: 'Borehole Installations',
        body: 'In thick sedimentary basins or dense cities, sensors are lowered 30–120 m into boreholes to reach quieter underlying strata.',
      },
    ],
    indonesiaContext: {
      title: 'Tropical Humidity & Lightning Challenges',
      body: 'Highland Indonesian sites require proper drainage, silica-gel desiccant sealing, low-resistance grounding, and lightning surge arresters to safeguard digitizers.',
    },
    keyTakeaways: [
      'Site feasibility tests should record continuously for 48 hours to 1 week.',
      'Permanent stations ideally maintain 2–5 km clearance from major highways.',
      'Boreholes effectively suppress traffic and surface wind noise.',
    ],
    practiceSteps: [
      {
        title: 'Inspect Seismic Vault Anatomy (IS 7.1)',
        instruction: 'Orbit 3D mode "1. Vault Anatomy" to inspect the decoupled pier, thermal shroud, and bedrock.',
        observation: 'Outer wall vibrations do not transfer directly into the sensor pier.',
      },
      {
        title: 'Compare Vault Depth on PSD',
        instruction: 'Slide Vault/Borehole Depth from 0 m to 100 m while watching the PSD spectrum below.',
        observation: 'Both short- and long-period noise floors drop closer to the NLNM curve.',
      },
    ],
    diagramType: 'noise-sources',
  },
  {
    id: 8,
    labGroup: 5,
    shortTitle: 'Ch. 8: Networks',
    fullTitle: 'Seismic Networks',
    level: 'Advanced',
    nmsopRef: 'NMSOP-2 Ch. 8',
    subtitle: 'Station geometry design, Azimuthal Gap, and location error ellipses.',
    intro:
      'Seismic networks deploy dozens to hundreds of stations across local, regional, or global footprints to surround epicenters evenly and keep location uncertainty and detection thresholds (Mc) low.',
    physicsPrinciples: [
      {
        title: 'Azimuthal Gap',
        body: 'The widest angular gap between adjacent stations viewed from the epicenter governs constraint quality. Gaps above 180° elongate error ellipses severely.',
      },
      {
        title: 'Network Density & Completeness (Mc)',
        body: 'Closer inter-station spacing lowers the smallest earthquake magnitude consistently detected and located.',
      },
      {
        title: 'Real-Time Data Health Monitoring',
        body: 'Operators monitor availability, transmission gaps, and latency so automated alerts remain dependable.',
      },
    ],
    indonesiaContext: {
      title: 'Role of Outer Island Stations',
      body: 'Stations on Simeulue, Nias, Mentawai, Enggano, and Sumba drastically narrow azimuthal gaps for offshore megathrust quakes.',
    },
    keyTakeaways: [
      'Azimuthal gaps below 120° stabilize epicentral locations substantially.',
      'Every global network carries a unique 2-letter FDSN code.',
      'Cross-border data sharing reduces uncertainty for frontier events.',
    ],
    practiceSteps: [
      {
        title: 'Compare Even vs Skewed Station Geometry',
        instruction: 'Inspect 3D mode "1. Azimuthal Gap" to examine error ellipse elongation around the epicenter.',
        observation: 'Unbalanced station coverage stretches uncertainty away from the network.',
      },
      {
        title: 'Test Azimuth & Noise Coherence',
        instruction: 'Use Back-Azimuth Steering and Array Noise sliders inside 3D Controls.',
        observation: 'Well-distributed geometry preserves measurement stability from all source directions.',
      },
    ],
    diagramType: 'array-beam',
  },
  {
    id: 9,
    labGroup: 5,
    shortTitle: 'Ch. 9: Arrays',
    fullTitle: 'Seismic Arrays',
    level: 'Advanced',
    nmsopRef: 'NMSOP-2 Ch. 9',
    subtitle: 'Dense sensor clusters as wave antennas: Delay-and-Sum Beamforming, Slowness & F–K.',
    intro:
      'Unlike wide regional networks, seismic arrays cluster sensors closely (hundreds of meters to a few km) to act as coherent wave telescopes that pull weak signals out of random background noise.',
    physicsPrinciples: [
      {
        title: 'Delay-and-Sum Beamforming',
        body: 'Compensating plane-wave arrival lags across elements and summing traces reinforces coherent earthquake signals while canceling incoherent noise.',
      },
      {
        title: 'Slowness & Back-Azimuth',
        body: 'Slowness (s = 1/apparent velocity) measures wavefront steepness; combined with back-azimuth it immediately points toward distance and source direction.',
      },
      {
        title: 'F–K Analysis & Vespagram',
        body: 'Frequency–wavenumber (F–K) transforms and vespagrams separate overlapping phases arriving from deep inside Earth.',
      },
    ],
    indonesiaContext: {
      title: 'Detecting Weak Teleseismic Signals',
      body: 'Global monitoring frameworks (e.g., IMS/CTBTO) deploy arrays to uncover faint core phases, explosion signals, and regional microseismicity.',
    },
    keyTakeaways: [
      'Ideal SNR gain for N sensors is 10·log₁₀(N) dB (≈ 9.54 dB for N = 9).',
      'Element spacing limits the highest frequency before spatial aliasing occurs.',
      'Mis-steered beamforming actively cancels true signal amplitude.',
    ],
    practiceSteps: [
      {
        title: 'Observe Arrival Delays Across 9 Sensors',
        instruction: 'Watch the plane wavefront sweep across the concentric 9-sensor cluster in mode "1. 9-Sensor Array".',
        observation: 'Near-side elements trigger noticeably earlier than rear elements.',
      },
      {
        title: 'Align Back-Azimuth & Slowness Steering',
        instruction: 'Match Beam Steering Azimuth to the True Incoming Wave Azimuth.',
        observation: 'Coherence climbs toward 100%, SNR gain passes 9 dB, and the Beam channel pops sharply.',
      },
    ],
    diagramType: 'array-beam',
  },
  {
    id: 10,
    labGroup: 5,
    shortTitle: 'Ch. 10: Data Formats',
    fullTitle: 'Data Formats, Exchange & Archiving',
    level: 'Advanced',
    nmsopRef: 'NMSOP-2 Ch. 10',
    subtitle: 'MiniSEED, StationXML, QuakeML standards, and SeedLink telemetry protocols.',
    intro:
      'To merge waveforms from thousands of observatories in seconds, seismic time series, instrument metadata, and catalogs rely on FDSN international exchange standards.',
    physicsPrinciples: [
      {
        title: 'MiniSEED (Time-Series Data)',
        body: 'Stores compressed seismic samples (Steim-1/Steim-2) with compact headers specifying network, station, location, channel (e.g., BHZ/HHZ), and timestamps.',
      },
      {
        title: 'StationXML & QuakeML',
        body: 'StationXML documents exact coordinates, orientation, and Poles & Zeros response. QuakeML standardizes earthquake catalogs, picks, and focal mechanisms.',
      },
      {
        title: 'SeedLink Streaming & FDSN Web Services',
        body: 'SeedLink streams real-time packets over VSAT satellite, radio, or fiber links into central processing pipelines and open archives.',
      },
    ],
    indonesiaContext: {
      title: 'Multi-Path Telemetry Across Islands',
      body: 'Remote island stations rely on VSAT and digital radio paired with local ring buffers so data backfill cleanly after weather-related outages.',
    },
    keyTakeaways: [
      'MiniSEED carries waveforms; StationXML carries instrument calibration metadata.',
      'Channel codes (e.g., HHZ) denote sampling band, sensor type, and component axis.',
      'Permanent archiving lets past earthquakes be re-analyzed with modern methods.',
    ],
    practiceSteps: [
      {
        title: 'Trace the 3D FDSN Telemetry Path',
        instruction: 'Inspect "1. FDSN Telemetry" from field station to radio tower, VSAT satellite, and central archive.',
        observation: 'Standardized waveform packets stream continuously to observatory servers.',
      },
      {
        title: 'Compare with the Digitizer Pipeline',
        instruction: 'Switch to "2. Digital Chain" to inspect where MiniSEED packets form inside the digitizer.',
        observation: 'Combined GNSS timestamps and ADC samples produce SeedLink-ready packets.',
      },
    ],
    diagramType: 'array-beam',
  },
  {
    id: 11,
    labGroup: 6,
    shortTitle: 'Ch. 11: Interpretation',
    fullTitle: 'Data Analysis & Seismogram Interpretation',
    level: 'Advanced',
    nmsopRef: 'NMSOP-2 Ch. 11 · IS 11.1',
    subtitle: 'P/S onset picking, uncertainty weights, Wadati diagrams, and epicenter triangulation.',
    intro:
      'Daily observatory analysis translates waveforms into accurate earthquake parameters. Picking P and S phases across at least three stations resolves Origin Time and epicenter geometrically or iteratively.',
    physicsPrinciples: [
      {
        title: 'Impulsive (i) vs Emergent (e) Onset Picking',
        body: 'Sharp breaks receive "i" (low uncertainty, high weight); gradual rises buried in noise receive "e". Clear P first-motion polarity (+/−) feeds Beachball inversion.',
      },
      {
        title: 'Wadati Diagrams & Distance Triangulation',
        body: 'Arrival difference (tS − tP) grows linearly with distance: Δ ≈ (tS − tP)·(Vp·Vs)/(Vp − Vs). Intersecting circles from ≥ 3 stations pinpoint the epicenter.',
      },
      {
        title: '3D Hypocentral Depth Constraint',
        body: 'When surface reflection pP is visible, pP − P time tightly anchors focal depth alongside intersecting 3D distance spheres.',
      },
    ],
    indonesiaContext: {
      title: 'North Sumatra Case Study (MNSI, LHMI, BKNI, BSI)',
      body: 'This chapter uses four representative regional stations in North Sumatra–Aceh to locate an offshore earthquake west of Simeulue interactively.',
    },
    keyTakeaways: [
      'At least 3 dispersed stations are needed for a unique triangulation intersection.',
      'Use Horizontal Zoom to pick P and S onsets down to fractions of a second.',
      'Typical crustal Vp/Vs velocity ratios lie around 1.73–1.75.',
    ],
    practiceSteps: [
      {
        title: 'Pick P and S Across 4 Sumatra Stations',
        instruction: 'Choose Pick P, click each first onset in the console below, then switch to Pick S for the second large wave.',
        observation: 'Distance circles draw live and converge on the 3D North Sumatra map.',
      },
      {
        title: 'Inspect 3D Hypocenter Spheres',
        instruction: 'Switch to 3D mode "2. 3D & Wadati" to view four distance spheres meeting at depth.',
        observation: 'Focal depth clearly resolves below the surface inside the 3D volume.',
      },
    ],
    diagramType: 'triangulation',
  },
  {
    id: 12,
    labGroup: 8,
    shortTitle: 'Ch. 12: Intensity',
    fullTitle: 'Intensity & Macroseismology',
    level: 'Advanced',
    nmsopRef: 'NMSOP-2 Ch. 12 · IS 12.1',
    subtitle: 'MMI & EMS-98 scales, isoseismal/ShakeMap mapping, and soft-soil amplification.',
    intro:
      'Unlike magnitude (one energy number at the source), macroseismic intensity measures how strongly shaking is felt and damages structures at each site—forming the backbone of post-earthquake ShakeMaps.',
    physicsPrinciples: [
      {
        title: 'MMI (I–XII) & EMS-98 Scales',
        body: 'Grades shaking from not felt (I) to total destruction (XII); EMS-98 explicitly separates building vulnerability classes (A–F) and damage grades (1–5).',
      },
      {
        title: 'Soft Sediment Amplification',
        body: 'Soft basins trap seismic waves and reduce velocity, boosting shaking by 1–2 MMI levels above adjacent hard bedrock slopes.',
      },
      {
        title: 'Integrating Public Felt Reports (DYFI)',
        body: 'Rapid citizen questionnaires combine with recorded PGA/PGV to chart real impact distributions within minutes.',
      },
    ],
    indonesiaContext: {
      title: 'Lessons from the 2006 Yogyakarta Basin',
      body: 'Despite a moderate Mw 6.3, the 2006 Yogyakarta event devastated Bantul due to shallow depth, vulnerable masonry, and soft-sediment amplification.',
    },
    keyTakeaways: [
      'Light plaster cracking typically begins around MMI VI.',
      'Sites at equal epicentral distance can experience markedly different MMI due to soil.',
      'Intensity maps directly prioritize emergency response after major quakes.',
    ],
    practiceSteps: [
      {
        title: 'Test Soil Effects on Coastal MMI',
        instruction: 'Set Magnitude to 7.2 Mw and Depth to 30 km, then switch Basin Soil from Hard Rock to Soft Soil.',
        observation: 'Estimated coastal MMI, PGA (gal), and 3D ShakeMap intensity colors jump noticeably.',
      },
      {
        title: 'Compare with Building Resonance',
        instruction: 'Open mode "2. H/V Resonance" to watch soft soil amplify swaying in taller structures.',
        observation: 'Buildings oscillate dramatically when site resonance matches building height.',
      },
    ],
    diagramType: 'volcano-tsunami',
  },
  {
    id: 13,
    labGroup: 8,
    shortTitle: 'Ch. 13: Volcanoes',
    fullTitle: 'Volcano Seismology',
    level: 'Expert',
    nmsopRef: 'NMSOP-2 Ch. 13',
    subtitle: 'VT, LP, Hybrid, Rockfall, harmonic tremor signatures, and RSAM monitoring.',
    intro:
      'Around active volcanoes, magma pressure and hot fluids generate distinctive seismic waveforms markedly different from tectonic earthquakes—helping observatories recognize unrest before eruption.',
    physicsPrinciples: [
      {
        title: 'VT (Volcano-Tectonic) Earthquakes',
        body: 'Brittle fracturing of solid rock under magma intrusion stress. Displays crisp P/S onsets and high frequencies (3–10 Hz).',
      },
      {
        title: 'LP, Hybrid & Volcanic Tremor',
        body: 'Gas and magma movement inside conduits drives low-frequency LP events (~0.5–2 Hz) and continuous tremor. Hybrids pair brittle high-frequency onsets with resonant fluid codas.',
      },
      {
        title: 'Rockfall Signals & RSAM',
        body: 'Lava-dome collapses form emergent cigar-shaped envelopes. RSAM tracks real-time mean seismic amplitude to monitor eruption escalation.',
      },
    ],
    indonesiaContext: {
      title: 'Over 120 Active Indonesian Volcanoes',
      body: 'Volcano observatories combine flank seismometers with ground deformation and SO₂ gas measurements to assign alert tiers from Normal up to Watch/Warning.',
    },
    keyTakeaways: [
      'Transitioning from VT swarms to LP and continuous tremor suggests rising magma/gas.',
      'Rockfalls lack sharp P/S onsets typical of brittle tectonic quakes.',
      'Rapid RSAM surges frequently precede explosive eruptions.',
    ],
    practiceSteps: [
      {
        title: 'Track Volcanic Signal Evolution',
        instruction: 'Step through Activity Signal in order: Quiet → VT → LP → Hybrid → Rockfall → Tremor.',
        observation: 'Notice dramatic waveform and frequency shifts on the Volcano Station channel below.',
      },
      {
        title: 'Raise 3D Magma Level',
        instruction: 'Slide Magma Level near 100% on the 3D stratovolcano cutaway.',
        observation: 'The magma chamber expands upward along the conduit toward the glowing crater.',
      },
    ],
    diagramType: 'volcano-tsunami',
  },
  {
    id: 14,
    labGroup: 7,
    shortTitle: 'Ch. 14: Signals',
    fullTitle: 'Signal Processing in Seismology',
    level: 'Expert',
    nmsopRef: 'NMSOP-2 Ch. 14 · IS 14.1',
    subtitle: 'Digital Butterworth filters, baseline correction, deconvolution, and 3D polarization hodograms.',
    intro:
      'Before picking arrivals or modeling sources, digital waveforms require careful conditioning without shifting phase or introducing ringing. Three-component analysis further reveals wave type and direction via particle motion.',
    physicsPrinciples: [
      {
        title: 'Zero-Phase Bandpass / Lowpass / Highpass Filters',
        body: 'Reject energy outside the earthquake band. Zero-phase (forward–backward) filtering preserves exact onset timing unlike one-way causal filters.',
      },
      {
        title: 'Baseline Correction, Taper & Deconvolution',
        body: 'Removing mean, linear trend, and 2–5% edge tapers precedes FFT or water-level deconvolution to recover true ground motion.',
      },
      {
        title: 'Polarization Analysis & 3D Hodograms',
        body: 'Z–N–E particle trajectories distinguish linear P motion from transverse S swings and elliptical Rayleigh paths.',
      },
    ],
    indonesiaContext: {
      title: 'Filtering Coastal Microseisms on Regional Records',
      body: 'Applying a 0.5–4.0 Hz bandpass routinely cuts ocean-wave energy so regional P arrivals at coastal stations emerge sharply.',
    },
    keyTakeaways: [
      'Always remove mean, detrend, and taper before filtering waveforms.',
      'Avoid overly narrow passbands that distort true earthquake amplitude.',
      'Hodograms verify both wave type and sensor orientation.',
    ],
    practiceSteps: [
      {
        title: 'Inspect the 3D Polarization Hodogram',
        instruction: 'Explore 3D mode "1. 3D Hodogram" comparing linear P trajectories against transverse S loops.',
        observation: 'The particle trace directly reflects the physical vibration mode of each wave.',
      },
      {
        title: 'Extract Signals with Bandpass Filtering',
        instruction: 'Switch Filter Mode in 3D Controls from RAW to BANDPASS (0.6–2.5 Hz).',
        observation: 'Slow ocean swell and high-frequency city noise vanish, revealing crisp P and S onsets.',
      },
    ],
    diagramType: 'beachball',
  },
  {
    id: 15,
    labGroup: 7,
    shortTitle: 'Ch. 15: Tomography',
    fullTitle: 'Crustal & Upper Mantle Imaging',
    level: 'Expert',
    nmsopRef: 'NMSOP-2 Ch. 15',
    subtitle: 'Travel-time tomography, Receiver Functions (Ps conversion), and ambient noise imaging.',
    intro:
      'Thousands of seismic rays crisscrossing Earth act like a planetary CT scan—imaging Moho depth, cold subducting slabs, and hot magma pockets beneath volcanic arcs.',
    physicsPrinciples: [
      {
        title: 'P & S Travel-Time Tomography',
        body: 'Fast anomalies (blue) highlight cold, dense oceanic slabs; slow anomalies (red) indicate elevated heat, fluids, or partial melt.',
      },
      {
        title: 'Receiver Functions (P-to-S Conversion)',
        body: 'Teleseismic P waves crossing the Moho partially convert to S waves (Ps). The delay tPs − tP directly constrains crustal thickness and Vp/Vs ratio.',
      },
      {
        title: 'Ambient Noise Tomography & Anisotropy',
        body: 'Cross-correlating ambient noise maps shallow crust without waiting for earthquakes, while SKS shear-wave splitting charts mantle flow.',
      },
    ],
    indonesiaContext: {
      title: 'Imaging the Sunda Subduction & Volcanic Arc',
      body: 'Regional tomography across Sumatra–Java reveals the fast blue Indo-Australian slab dipping into the mantle beneath warm red magma anomalies.',
    },
    keyTakeaways: [
      'Negative travel-time residuals indicate waves traversed colder, faster rock.',
      'Receiver Functions constrain Moho depth even from a single broadband station.',
      'Ambient noise fills ray-coverage gaps in aseismic regions.',
    ],
    practiceSteps: [
      {
        title: 'Watch Ps Phase Conversion at the Moho',
        instruction: 'Inspect 3D mode "1. Receiver Func." as teleseismic P waves traverse the Moho discontinuity.',
        observation: 'Part of the energy converts into a slower, steeper-rising S phase (Ps).',
      },
      {
        title: 'Adjust Magma Chamber Anomaly Strength',
        instruction: 'Switch to "2. Beachball & Tomo" and slide Magma Anomaly Strength to 100%.',
        observation: 'Rays passing through hot magma slow down compared to cold slab paths.',
      },
    ],
    diagramType: 'beachball',
  },
  {
    id: 16,
    labGroup: 8,
    shortTitle: 'Ch. 16: Hazard',
    fullTitle: 'Seismic Hazard, Risk & Engineering Seismology',
    level: 'Expert & Applied',
    nmsopRef: 'NMSOP-2 Ch. 16',
    subtitle: 'PSHA/DSHA, GMPE attenuation curves, Nakamura H/V spectra, and building resonance.',
    intro:
      'Engineering seismology connects earthquake catalogs and site response to earthquake-resistant urban design—defining design ground accelerations so structures withstand maximum expected shaking.',
    physicsPrinciples: [
      {
        title: 'PSHA vs DSHA',
        body: 'Deterministic (DSHA) evaluates a single worst-case fault scenario, while probabilistic (PSHA) integrates all sources and uncertainties over 50-year exceedance curves.',
      },
      {
        title: 'Nakamura H/V Spectral Ratio',
        body: 'The horizontal-to-vertical spectrum of microtremors reveals dominant soil frequency (f₀), identifying potential resonance hazards.',
      },
      {
        title: 'Building Resonance & Liquefaction',
        body: 'Tall buildings sway at long periods and suffer sharply over deep basins; water-saturated sands risk liquefaction during prolonged shaking.',
      },
    ],
    indonesiaContext: {
      title: 'Urban Microzonation & Seismic Building Codes',
      body: 'National hazard maps govern design shear loads for high-rises, bridges, dams, and critical infrastructure across high-seismicity zones.',
    },
    keyTakeaways: [
      'Standard hazard curves reference 10% or 2% exceedance probabilities in 50 years.',
      'Resonance spikes when natural building frequency matches dominant soil frequency.',
      'Soft sediments extend shaking duration well beyond hard bedrock.',
    ],
    practiceSteps: [
      {
        title: 'Test Resonance Across 3 Building Heights',
        instruction: 'Inspect 3D mode "1. H/V Resonance", then switch soil among Hard Rock, Sediment, and Soft Soil.',
        observation: 'Each building’s sway amplitude shifts dramatically with soil stiffness.',
      },
      {
        title: 'Scale Earthquake Magnitude',
        instruction: 'Slide Magnitude from 5.0 Mw to 8.2 Mw to track escalating spectral response and ground acceleration.',
        observation: 'Estimated PGA (gal) and lateral structural deformation climb steeply.',
      },
    ],
    diagramType: 'volcano-tsunami',
  },
  {
    id: 17,
    labGroup: 8,
    shortTitle: 'Ch. 17: EEWS & Tsunami',
    fullTitle: 'Observatory Practice, EEWS & Tsunami Warning',
    level: 'Expert & Applied',
    nmsopRef: 'NMSOP-2 Ch. 17',
    subtitle: 'Automated STA/LTA triggering, P-wave early warning, and tectonic tsunami mitigation.',
    intro:
      'The ultimate mission of a seismological observatory is 24/7 life-saving operation. By spotting early P waves via STA/LTA triggers, EEWS buys precious seconds before destructive S waves arrive, while tsunami centers issue bulletins in minutes.',
    physicsPrinciples: [
      {
        title: 'Automated STA/LTA & Phase Association',
        body: 'Comparing short-term average energy (STA) to long-term background (LTA) triggers real-time P-wave detections across dense networks.',
      },
      {
        title: 'P-to-S Lead Time Principle (EEWS)',
        body: 'P waves travel nearly twice as fast as damaging S waves. Rapid analysis near the epicenter issues alerts ahead of S wave arrival in distant cities.',
      },
      {
        title: 'Three Tectonic Tsunami Criteria',
        body: 'High tsunami potential occurs for shallow (< 70 km) submarine earthquakes of large magnitude (≥ 7.0 Mw) causing vertical seafloor uplift.',
      },
    ],
    indonesiaContext: {
      title: 'Coastal Readiness for Short Tsunami Travel Times',
      body: 'Because subduction zones hug Sumatra’s west coast and Java’s south coast, waves can strike within 20–30 minutes—requiring bulletin dissemination under 3–5 minutes.',
    },
    keyTakeaways: [
      'The tS − tP gap defines the usable EEWS warning window for each city.',
      'Deep (> 100 km) or pure strike-slip quakes rarely lift ocean water substantially.',
      'Sea-level verification (buoys/tide gauges) confirms ongoing warning updates.',
    ],
    practiceSteps: [
      {
        title: 'Simulate Rapid 3D EEWS Alerting',
        instruction: 'Watch mode "1. Rapid EEWS" as the blue P-wave ring hits the coastal sensor ahead of the red S-wave ring.',
        observation: 'Alert telemetry activates city sirens seconds before destructive S waves arrive.',
      },
      {
        title: 'Trigger a Megathrust Tsunami Wave',
        instruction: 'Switch to "2. Volcano & Tsunami", set Mw ≥ 8.2 and Depth ≤ 35 km, then click Trigger Tsunami Wave.',
        observation: 'Tsunami potential flips to HIGH and the wave train propagates toward the coast.',
      },
    ],
    diagramType: 'volcano-tsunami',
  },
];

export function getLocalizedChapters(lang: Language): LocalizedChapterData[] {
  return lang === 'en' ? CHAPTERS_EN : CHAPTERS;
}
