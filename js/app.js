/**
 * app.js — Interfaz web local para astro-qc (sin dependencias CDN externas)
 * / Local web interface for astro-qc (zero external CDN dependencies)
 */

const THEME_STORAGE_KEY = 'astro-qc-theme';
const LANG_STORAGE_KEY = 'astro-qc-lang';

const I18N = {
  es: {
    pageTitle: 'astro-qc — Control de calidad para datos astronómicos',
    mastheadSub: 'Control de calidad para datos astronómicos · FITS / PSF / MAD / perfiles científicos',
    themeAria: 'Tema de color',
    themeSystem: 'Sistema',
    themeDark: 'Oscuro',
    themeLight: 'Claro',
    githubRepo: 'Repositorio GitHub',
    railAria: 'Índice de secciones',
    railHeading: 'Índice',
    navProfile: '1. Perfil y umbrales',
    navSession: '2. Auditoría de sesión',
    navTrend: '3. Serie temporal',
    navPsf: '4. PSF, forma y MAD',
    navReference: '5. Referencia y CLI',
    metaVersion: 'Versión',
    metaEngine: 'Motor web',
    metaDataset: 'Datos en tabla',
    metaDatasetVal: 'Muestra sintética (20 exp.)',
    metaCdn: 'Dependencias CDN',
    metaCdnVal: 'Ninguna (local)',
    metaLicense: 'Dominio público',
    sec1Legend: '1. Perfil científico y umbrales de aceptación',
    profileLabel: 'Perfil de evaluación',
    resetBtn: 'Restaurar muestra y umbrales',
    exportBtn: 'Exportar JSON',
    ruleFwhmLabel: 'FWHM máx. (")',
    ruleFwhmHint: 'Rechazo automático > 1.25× umbral.',
    ruleEllipLabel: 'Elipticidad máx. (e)',
    ruleEllipHint: 'e = 1 − b/a. Rechazo > 1.30× umbral.',
    ruleBgLabel: 'Fondo máx. (ADU)',
    ruleBgHint: 'Rechazo > 1.40× umbral (cirros / Luna).',
    ruleSnrLabel: 'SNR mín.',
    ruleSnrHint: 'Rechazo < 0.70× umbral.',
    sec2Title: '2. Auditoría de sesión (muestra de 20 exposiciones)',
    sec2Sub: 'Medir primero, juzgar según el perfil activo',
    sec2Note: 'Serie sintética de referencia (filtro L, 300 s por exposición) para inspeccionar cómo cambia la clasificación <code>PASS</code> / <code>CONDITIONAL</code> / <code>REJECT</code> al modificar el perfil científico o los umbrales. La columna <strong>Peso W<sub>i</sub></strong> es un factor relativo opcional para apilado y no sustituye las métricas individuales.',
    summaryAria: 'Resumen de la sesión evaluada',
    statAccepted: 'Aceptadas / Total',
    statIntegration: 'Integración válida',
    statMeanFwhm: 'FWHM medio (acept.)',
    statMeanEllip: 'Elipt. media (acept.)',
    statGrades: 'Estados (P / C / R)',
    filterLabel: 'Filtrar por estado:',
    filterAll: 'Todas las exposiciones',
    filterPass: 'Solo PASS',
    filterCond: 'Solo CONDITIONAL',
    filterReject: 'Solo REJECT',
    thInc: 'Inc.',
    thIncTitle: 'Incluir en integración',
    thExposure: 'Exposición',
    thTime: 'Hora',
    thFilter: 'Filtro',
    thAirmass: 'Airmass',
    thEllip: 'Elipt. (e)',
    thBg: 'Fondo (ADU)',
    thWeight: 'Peso W<sub>i</sub>',
    thGrade: 'Estado QC',
    thNotes: 'Observaciones',
    sec3Title: '3. Serie temporal: FWHM y elipticidad',
    sec3Sub: 'Evolución de seeing y guiado con líneas de umbral del perfil activo',
    trendSvgAria: 'Serie temporal de FWHM y elipticidad a lo largo de la sesión',
    sec3Caption: 'Línea continua: FWHM en segundos de arco (eje izquierdo). Línea punteada: elipticidad <i>e</i> = 1 &minus; <i>b</i>/<i>a</i> (eje derecho). Las horizontales marcan el umbral de advertencia y el límite de rechazo (1.25×) de FWHM del perfil seleccionado.',
    sec4Title: '4. Modelo analítico de PSF, forma estelar y fondo MAD',
    sec4Sub: 'Cálculos determinísticos ejecutados con <code>js/qc-engine.js</code>',
    simSeeingLabel: 'FWHM de referencia (" a 1"/px)',
    simBetaLabel: 'Exponente Moffat (&beta;)',
    beta25: '2.5 (alas muy extendidas)',
    beta35: '3.5 (turbulencia moderada)',
    beta4765: '4.765 (Kolmogorov clásico)',
    beta80: '8.0 (próximo a Gaussiano)',
    psfSvgAria: 'Comparación analítica entre perfil radial Moffat y Gaussiano de igual FWHM',
    sec4Caption: 'Comparación analítica exacta para <i>I</i><sub>0</sub> = 3500 ADU y fondo <i>B</i> = 500 ADU. A igual FWHM, el perfil Moffat (línea continua) conserva alas más extensas que el Gaussiano (línea punteada), reproduciendo la dispersión atmosférica Kolmogorov.',
    shapeTitle: 'Forma estelar: elipticidad vs. excentricidad',
    shapeMajorLabel: 'FWHM mayor <i>a</i> (px)',
    shapeMinorLabel: 'FWHM menor <i>b</i> (px)',
    outRatioLabel: 'Relación b/a',
    outEllipLabel: 'Elipticidad (e)',
    outEccLabel: 'Excentricidad (&epsilon;)',
    bgTitle: 'Fondo robusto (MAD) y SNR puntual',
    bgSamplesLabel: 'Muestra de píxeles de fondo (ADU, separados por coma)',
    snrPeakLabel: 'Pico <i>I</i><sub>pico</sub> (ADU)',
    snrGainLabel: 'Ganancia (e<sup>&minus;</sup>/ADU)',
    snrReadLabel: 'Ruido lectura (e<sup>&minus;</sup>)',
    outBgMedianLabel: 'Mediana (B)',
    outBgStdLabel: '&sigma;<sub>robusto</sub>',
    sec5Title: '5. Referencia matemática y CLI de Python',
    sec5Sub: 'Definiciones exactas implementadas en el motor web y el paquete FITS',
    ref1Title: 'Estimador robusto de dispersión de fondo (MAD)',
    ref1Note: 'Insensible a rayos cósmicos y estrellas saturadas; el factor 1.4826 equipara la escala a la desviación estándar normal.',
    ref1Formula: '&sigma;<sub>robusto</sub> = 1.4826 &middot; Mediana(|x<sub>i</sub> &minus; Mediana(X)|)',
    ref2Title: 'Ancho a mitad de altura (FWHM) Gaussiano y Moffat',
    ref3Title: 'Convención de elipticidad frente a excentricidad',
    ref3Note: 'Ambas miden elongación con semiejes <i>a</i> &ge; <i>b</i>, pero tienen distinta escala numérica y no deben intercambiarse en reglas.',
    ref4Title: 'Relación señal/ruido (SNR) puntual',
    ref4Formula: 'SNR = (I<sub>pico</sub> &minus; B) / &radic;((I<sub>pico</sub> &minus; B)/G + &sigma;<sub>B</sub><sup>2</sup> + (&sigma;<sub>lectura</sub> / G)<sup>2</sup>)',
    ref5Title: 'Peso relativo opcional de apilado (<i>Stacking Weight</i>)',
    ref5Note: 'Fórmula transparente y reproducible para ponderación de integración; nunca sustituye la evaluación por métrica individual.',
    cliSummary: 'Uso del motor Python sobre archivos FITS reales (CLI)',
    cliNote: 'Esta página ejecuta el módulo analítico de reglas y perfiles en el navegador. Para auditar archivos <code>.fits</code> reales (integridad HDU, checksums, WCS roundtrip, fondo por sigma-clipping, PSF con Photutils y base SQLite de tendencias), usá la CLI Python del repositorio:',
    footerPrimary: '<strong>astro-qc</strong> — Obra original dedicada al dominio público bajo <a href="https://creativecommons.org/publicdomain/zero/1.0/" target="_blank" rel="noopener noreferrer">Public Domain — CC0 1.0 Universal</a> (<a href="LICENSE">texto legal completo</a>).',
    footerSecondary: 'Las dependencias externas del paquete Python (Astropy, Photutils, SciPy, NumPy, Pydantic, etc.) conservan sus licencias originales.',
    unknownValue: 'DESCONOCIDO',
    overrideDefault: 'Podés tildar o destildar manualmente cualquier exposición.',
    overrideActive: n => `${n} ajuste(s) manual(es) activo(s) sobre la clasificación del perfil.`,
    emptyFilterRow: g => `No hay exposiciones con estado ${g} bajo el perfil actual.`,
    manualExcluded: 'Excluida manualmente',
    manualIncluded: 'Incluida manualmente',
    manualTitle: 'Modificada manualmente',
    includeAria: id => `Incluir ${id}`,
    trendFwhmMax: v => `FWHM máx ${v}"`,
    trendReject: v => `Rechazo ${v}"`,
    trendEllipWord: 'Elipticidad',
    trendYRight: 'Elipticidad (e)',
    trendXLabel: 'Hora de observación (UTC / local muestra)',
    psfYTitle: 'Intensidad I(r) [ADU]',
    psfXLabel: 'Radio desde el centroide r (píxeles)',
    psfGaussian: s => `Gaussiano (&sigma;=${s})`
  },
  en: {
    pageTitle: 'astro-qc — Quality control for astronomical data',
    mastheadSub: 'Astronomical data quality control · FITS / PSF / MAD / science profiles',
    themeAria: 'Color theme',
    themeSystem: 'System',
    themeDark: 'Dark',
    themeLight: 'Light',
    githubRepo: 'GitHub Repository',
    railAria: 'Section index',
    railHeading: 'Contents',
    navProfile: '1. Profile & thresholds',
    navSession: '2. Session audit',
    navTrend: '3. Time series',
    navPsf: '4. PSF, shape & MAD',
    navReference: '5. Reference & CLI',
    metaVersion: 'Version',
    metaEngine: 'Web engine',
    metaDataset: 'Table dataset',
    metaDatasetVal: 'Synthetic sample (20 exp.)',
    metaCdn: 'CDN dependencies',
    metaCdnVal: 'None (local)',
    metaLicense: 'Public domain',
    sec1Legend: '1. Science profile and acceptance thresholds',
    profileLabel: 'Evaluation profile',
    resetBtn: 'Reset sample and thresholds',
    exportBtn: 'Export JSON',
    ruleFwhmLabel: 'Max FWHM (")',
    ruleFwhmHint: 'Auto-reject > 1.25× threshold.',
    ruleEllipLabel: 'Max ellipticity (e)',
    ruleEllipHint: 'e = 1 − b/a. Reject > 1.30× threshold.',
    ruleBgLabel: 'Max background (ADU)',
    ruleBgHint: 'Reject > 1.40× threshold (cirrus / Moon).',
    ruleSnrLabel: 'Min SNR',
    ruleSnrHint: 'Reject < 0.70× threshold.',
    sec2Title: '2. Session audit (20-exposure sample)',
    sec2Sub: 'Measure first, judge against the active profile',
    sec2Note: 'Synthetic reference series (L filter, 300 s per exposure) to inspect how the <code>PASS</code> / <code>CONDITIONAL</code> / <code>REJECT</code> classification responds to changes in the science profile or thresholds. The <strong>Weight W<sub>i</sub></strong> column is an optional relative stacking factor and does not replace individual metrics.',
    summaryAria: 'Evaluated session summary',
    statAccepted: 'Accepted / Total',
    statIntegration: 'Valid integration',
    statMeanFwhm: 'Mean FWHM (accept.)',
    statMeanEllip: 'Mean ellip. (accept.)',
    statGrades: 'Grades (P / C / R)',
    filterLabel: 'Filter by grade:',
    filterAll: 'All exposures',
    filterPass: 'PASS only',
    filterCond: 'CONDITIONAL only',
    filterReject: 'REJECT only',
    thInc: 'Inc.',
    thIncTitle: 'Include in integration',
    thExposure: 'Exposure',
    thTime: 'Time',
    thFilter: 'Filter',
    thAirmass: 'Airmass',
    thEllip: 'Ellip. (e)',
    thBg: 'Background (ADU)',
    thWeight: 'Weight W<sub>i</sub>',
    thGrade: 'QC Grade',
    thNotes: 'Notes',
    sec3Title: '3. Time series: FWHM and ellipticity',
    sec3Sub: 'Seeing and guiding evolution with active profile threshold lines',
    trendSvgAria: 'FWHM and ellipticity time series across the session',
    sec3Caption: 'Solid line: FWHM in arcseconds (left axis). Dashed line: ellipticity <i>e</i> = 1 &minus; <i>b</i>/<i>a</i> (right axis). Horizontal lines mark the warning threshold and rejection limit (1.25×) for the selected profile&#39;s FWHM.',
    sec4Title: '4. Analytical PSF model, star shape, and MAD background',
    sec4Sub: 'Deterministic calculations executed with <code>js/qc-engine.js</code>',
    simSeeingLabel: 'Reference FWHM (" at 1"/px)',
    simBetaLabel: 'Moffat exponent (&beta;)',
    beta25: '2.5 (very extended wings)',
    beta35: '3.5 (moderate turbulence)',
    beta4765: '4.765 (classical Kolmogorov)',
    beta80: '8.0 (near-Gaussian)',
    psfSvgAria: 'Analytical comparison between Moffat and Gaussian radial profiles of equal FWHM',
    sec4Caption: 'Exact analytical comparison for <i>I</i><sub>0</sub> = 3500 ADU and background <i>B</i> = 500 ADU. At equal FWHM, the Moffat profile (solid line) retains more extended wings than the Gaussian profile (dashed line), reproducing Kolmogorov atmospheric scattering.',
    shapeTitle: 'Star shape: ellipticity vs. eccentricity',
    shapeMajorLabel: 'Major FWHM <i>a</i> (px)',
    shapeMinorLabel: 'Minor FWHM <i>b</i> (px)',
    outRatioLabel: 'Axis ratio b/a',
    outEllipLabel: 'Ellipticity (e)',
    outEccLabel: 'Eccentricity (&epsilon;)',
    bgTitle: 'Robust background (MAD) and point-source SNR',
    bgSamplesLabel: 'Background pixel sample (ADU, comma-separated)',
    snrPeakLabel: 'Peak <i>I</i><sub>peak</sub> (ADU)',
    snrGainLabel: 'Gain (e<sup>&minus;</sup>/ADU)',
    snrReadLabel: 'Read noise (e<sup>&minus;</sup>)',
    outBgMedianLabel: 'Median (B)',
    outBgStdLabel: '&sigma;<sub>robust</sub>',
    sec5Title: '5. Mathematical reference and Python CLI',
    sec5Sub: 'Exact definitions implemented in the web engine and the FITS package',
    ref1Title: 'Robust background dispersion estimator (MAD)',
    ref1Note: 'Insensitive to cosmic rays and saturated stars; the 1.4826 factor matches the scale to the normal standard deviation.',
    ref1Formula: '&sigma;<sub>robust</sub> = 1.4826 &middot; Median(|x<sub>i</sub> &minus; Median(X)|)',
    ref2Title: 'Gaussian and Moffat Full Width at Half Maximum (FWHM)',
    ref3Title: 'Ellipticity vs. eccentricity convention',
    ref3Note: 'Both measure elongation with semi-axes <i>a</i> &ge; <i>b</i>, but have different numerical scales and must not be swapped in QC rules.',
    ref4Title: 'Point-source signal-to-noise ratio (SNR)',
    ref4Formula: 'SNR = (I<sub>peak</sub> &minus; B) / &radic;((I<sub>peak</sub> &minus; B)/G + &sigma;<sub>B</sub><sup>2</sup> + (&sigma;<sub>read</sub> / G)<sup>2</sup>)',
    ref5Title: 'Optional relative stacking weight',
    ref5Note: 'Transparent, reproducible formula for integration weighting; it never replaces individual metric evaluation.',
    cliSummary: 'Using the Python engine on real FITS files (CLI)',
    cliNote: 'This page runs the analytical rules and profiles module in the browser. To audit real <code>.fits</code> files (HDU integrity, checksums, WCS roundtrip, sigma-clipped background, Photutils PSF, and SQLite trending database), use the repository&#39;s Python CLI:',
    footerPrimary: '<strong>astro-qc</strong> — Original work dedicated to the public domain under <a href="https://creativecommons.org/publicdomain/zero/1.0/" target="_blank" rel="noopener noreferrer">Public Domain — CC0 1.0 Universal</a> (<a href="LICENSE">full legal text</a>).',
    footerSecondary: 'External Python package dependencies (Astropy, Photutils, SciPy, NumPy, Pydantic, etc.) retain their original licenses.',
    unknownValue: 'UNKNOWN',
    overrideDefault: 'You can manually check or uncheck any exposure.',
    overrideActive: n => `${n} manual override(s) active over the profile classification.`,
    emptyFilterRow: g => `No exposures with grade ${g} under the current profile.`,
    manualExcluded: 'Manually excluded',
    manualIncluded: 'Manually included',
    manualTitle: 'Manually overridden',
    includeAria: id => `Include ${id}`,
    trendFwhmMax: v => `Max FWHM ${v}"`,
    trendReject: v => `Reject ${v}"`,
    trendEllipWord: 'Ellipticity',
    trendYRight: 'Ellipticity (e)',
    trendXLabel: 'Observation time (UTC / sample local)',
    psfYTitle: 'Intensity I(r) [ADU]',
    psfXLabel: 'Radius from centroid r (pixels)',
    psfGaussian: s => `Gaussian (&sigma;=${s})`
  }
};

// Muestra sintética de referencia: 20 exposiciones de 300 s en filtro L
// Synthetic reference sample: 20 exposures of 300 s in L filter
const DEFAULT_SUBFRAMES = [
  { id: "LIGHT_0001", time: "21:15", filter: "L", exp: 300, airmass: 1.55, fwhmArcsec: 2.35, ellipticity: 0.08, backgroundAdu: 820, snr: 34.2 },
  { id: "LIGHT_0002", time: "21:21", filter: "L", exp: 300, airmass: 1.48, fwhmArcsec: 2.28, ellipticity: 0.07, backgroundAdu: 815, snr: 35.5 },
  { id: "LIGHT_0003", time: "21:27", filter: "L", exp: 300, airmass: 1.42, fwhmArcsec: 2.19, ellipticity: 0.06, backgroundAdu: 810, snr: 36.8 },
  { id: "LIGHT_0004", time: "21:33", filter: "L", exp: 300, airmass: 1.36, fwhmArcsec: 2.12, ellipticity: 0.07, backgroundAdu: 818, snr: 37.1 },
  { id: "LIGHT_0005", time: "21:39", filter: "L", exp: 300, airmass: 1.31, fwhmArcsec: 2.08, ellipticity: 0.08, backgroundAdu: 825, snr: 37.9 },
  { id: "LIGHT_0006", time: "21:45", filter: "L", exp: 300, airmass: 1.27, fwhmArcsec: 3.45, ellipticity: 0.28, backgroundAdu: 830, snr: 22.4 },
  { id: "LIGHT_0007", time: "21:51", filter: "L", exp: 300, airmass: 1.23, fwhmArcsec: 2.05, ellipticity: 0.07, backgroundAdu: 820, snr: 38.5 },
  { id: "LIGHT_0008", time: "21:57", filter: "L", exp: 300, airmass: 1.20, fwhmArcsec: 1.98, ellipticity: 0.06, backgroundAdu: 815, snr: 39.2 },
  { id: "LIGHT_0009", time: "22:03", filter: "L", exp: 300, airmass: 1.18, fwhmArcsec: 1.95, ellipticity: 0.07, backgroundAdu: 822, snr: 39.8 },
  { id: "LIGHT_0010", time: "22:09", filter: "L", exp: 300, airmass: 1.16, fwhmArcsec: 1.92, ellipticity: 0.05, backgroundAdu: 820, snr: 40.5 },
  { id: "LIGHT_0011", time: "22:15", filter: "L", exp: 300, airmass: 1.15, fwhmArcsec: 1.94, ellipticity: 0.06, backgroundAdu: 830, snr: 40.1 },
  { id: "LIGHT_0012", time: "22:21", filter: "L", exp: 300, airmass: 1.16, fwhmArcsec: 2.02, ellipticity: 0.08, backgroundAdu: 840, snr: 39.0 },
  { id: "LIGHT_0013", time: "22:27", filter: "L", exp: 300, airmass: 1.18, fwhmArcsec: 2.65, ellipticity: 0.09, backgroundAdu: 1450, snr: 28.5 },
  { id: "LIGHT_0014", time: "22:33", filter: "L", exp: 300, airmass: 1.21, fwhmArcsec: 2.15, ellipticity: 0.07, backgroundAdu: 850, snr: 37.2 },
  { id: "LIGHT_0015", time: "22:39", filter: "L", exp: 300, airmass: 1.25, fwhmArcsec: 2.22, ellipticity: 0.08, backgroundAdu: 845, snr: 36.4 },
  { id: "LIGHT_0016", time: "22:45", filter: "L", exp: 300, airmass: 1.30, fwhmArcsec: 2.30, ellipticity: 0.09, backgroundAdu: 855, snr: 35.8 },
  { id: "LIGHT_0017", time: "22:51", filter: "L", exp: 300, airmass: 1.35, fwhmArcsec: 3.85, ellipticity: 0.35, backgroundAdu: 860, snr: 20.1 },
  { id: "LIGHT_0018", time: "22:57", filter: "L", exp: 300, airmass: 1.41, fwhmArcsec: 2.42, ellipticity: 0.10, backgroundAdu: 865, snr: 34.5 },
  { id: "LIGHT_0019", time: "23:03", filter: "L", exp: 300, airmass: 1.48, fwhmArcsec: 2.55, ellipticity: 0.11, backgroundAdu: 870, snr: 33.2 },
  { id: "LIGHT_0020", time: "23:09", filter: "L", exp: 300, airmass: 1.56, fwhmArcsec: 2.68, ellipticity: 0.12, backgroundAdu: 880, snr: 32.0 }
];

// Copia inmutable de los perfiles iniciales para restaurar umbrales limpiamente
const INITIAL_PROFILES = JSON.parse(JSON.stringify(ScienceProfiles.PROFILES));

let sessionSubframes = cloneDefaultSubframes();
let activeProfileKey = "deep_sky";
let activeGradeFilter = "ALL";
let activeLang = "es";

function t(key) {
  const dict = I18N[activeLang] || I18N.es;
  return dict[key] !== undefined ? dict[key] : I18N.es[key];
}

function cloneDefaultSubframes() {
  return DEFAULT_SUBFRAMES.map(f => ({
    ...f,
    accepted: true,
    manualOverride: null
  }));
}

document.addEventListener('DOMContentLoaded', () => {
  initThemeToggle();
  initProfileSelector();
  attachEventListeners();
  initLanguageToggle();
});

/* ---------------- IDIOMA: ES / EN (ES POR DEFECTO) ---------------- */

function getSavedLang() {
  try {
    const val = localStorage.getItem(LANG_STORAGE_KEY);
    if (val === 'en' || val === 'es') return val;
  } catch (e) {}
  return 'es';
}

function applyLanguage(lang) {
  activeLang = (lang === 'en') ? 'en' : 'es';
  document.documentElement.setAttribute('lang', activeLang);
  document.title = t('pageTitle');
  try {
    localStorage.setItem(LANG_STORAGE_KEY, activeLang);
  } catch (e) {}

  document.querySelectorAll('[data-lang-value]').forEach(btn => {
    const active = btn.getAttribute('data-lang-value') === activeLang;
    btn.setAttribute('aria-pressed', active ? 'true' : 'false');
  });

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    const val = t(key);
    if (typeof val === 'string') el.textContent = val;
  });

  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    const key = el.getAttribute('data-i18n-html');
    const val = t(key);
    if (typeof val === 'string') el.innerHTML = val;
  });

  document.querySelectorAll('[data-i18n-aria]').forEach(el => {
    const key = el.getAttribute('data-i18n-aria');
    const val = t(key);
    if (typeof val === 'string') el.setAttribute('aria-label', val);
  });

  document.querySelectorAll('[data-i18n-title]').forEach(el => {
    const key = el.getAttribute('data-i18n-title');
    const val = t(key);
    if (typeof val === 'string') el.setAttribute('title', val);
  });

  populateProfileOptions();
  syncProfileInputs();
  recalculateSession();
  updatePsfSection();
  updateShapeCalculator();
  updateBackgroundCalculator();
}

function initLanguageToggle() {
  const initial = getSavedLang();
  applyLanguage(initial);

  document.querySelectorAll('[data-lang-value]').forEach(btn => {
    btn.addEventListener('click', () => {
      applyLanguage(btn.getAttribute('data-lang-value'));
    });
  });
}

/* ---------------- TEMA: SISTEMA / OSCURO / CLARO ---------------- */

function getSavedTheme() {
  try {
    const val = localStorage.getItem(THEME_STORAGE_KEY);
    if (val === 'light' || val === 'dark' || val === 'system') return val;
  } catch (e) {}
  return 'system';
}

function applyTheme(mode) {
  const safeMode = (mode === 'light' || mode === 'dark' || mode === 'system') ? mode : 'system';
  document.documentElement.setAttribute('data-theme', safeMode);
  try {
    localStorage.setItem(THEME_STORAGE_KEY, safeMode);
  } catch (e) {}

  document.querySelectorAll('[data-theme-value]').forEach(btn => {
    const active = btn.getAttribute('data-theme-value') === safeMode;
    btn.setAttribute('aria-pressed', active ? 'true' : 'false');
  });
}

function initThemeToggle() {
  const initial = getSavedTheme();
  applyTheme(initial);

  document.querySelectorAll('[data-theme-value]').forEach(btn => {
    btn.addEventListener('click', () => {
      applyTheme(btn.getAttribute('data-theme-value'));
    });
  });
}

/* ---------------- PERFILES Y UMBRALES ---------------- */

function populateProfileOptions() {
  const sel = document.getElementById('profile-selector');
  if (!sel) return;
  sel.innerHTML = Object.keys(ScienceProfiles.PROFILES).map(k => {
    const text = ScienceProfiles.getProfileText(k, activeLang);
    return `<option value="${k}" ${k === activeProfileKey ? 'selected' : ''}>${escapeHtml(text.name)}</option>`;
  }).join('');
}

function initProfileSelector() {
  const sel = document.getElementById('profile-selector');
  if (!sel) return;
  populateProfileOptions();

  sel.addEventListener('change', (e) => {
    activeProfileKey = e.target.value;
    // Al cambiar de perfil, se limpian overrides manuales previos para evaluar según el nuevo criterio
    sessionSubframes.forEach(f => { f.manualOverride = null; });
    syncProfileInputs();
    recalculateSession();
  });

  syncProfileInputs();
}

function syncProfileInputs() {
  const prof = ScienceProfiles.PROFILES[activeProfileKey];
  if (!prof) return;
  const text = ScienceProfiles.getProfileText(activeProfileKey, activeLang);
  document.getElementById('profile-desc').textContent = text.description;
  document.getElementById('rule-fwhm-max').value = prof.rules.fwhmArcsecMax;
  document.getElementById('rule-ellip-max').value = prof.rules.ellipticityMax;
  document.getElementById('rule-bg-max').value = prof.rules.backgroundAduMax;
  document.getElementById('rule-snr-min').value = prof.rules.snrMin;
}

function attachEventListeners() {
  const ruleBindings = [
    ['rule-fwhm-max', 'fwhmArcsecMax'],
    ['rule-ellip-max', 'ellipticityMax'],
    ['rule-bg-max', 'backgroundAduMax'],
    ['rule-snr-min', 'snrMin']
  ];

  ruleBindings.forEach(([inputId, ruleKey]) => {
    document.getElementById(inputId)?.addEventListener('input', (e) => {
      const num = Number(e.target.value);
      if (Number.isFinite(num) && num > 0) {
        ScienceProfiles.PROFILES[activeProfileKey].rules[ruleKey] = num;
        recalculateSession();
      }
    });
  });

  document.getElementById('grade-filter')?.addEventListener('change', (e) => {
    activeGradeFilter = e.target.value;
    renderSessionTable();
  });

  document.getElementById('reset-batch-btn')?.addEventListener('click', () => {
    // Restaura umbrales del perfil activo y la muestra sin overrides
    ScienceProfiles.PROFILES[activeProfileKey].rules = JSON.parse(
      JSON.stringify(INITIAL_PROFILES[activeProfileKey].rules)
    );
    sessionSubframes = cloneDefaultSubframes();
    activeGradeFilter = 'ALL';
    const filterEl = document.getElementById('grade-filter');
    if (filterEl) filterEl.value = 'ALL';
    syncProfileInputs();
    recalculateSession();
  });

  document.getElementById('export-qc-btn')?.addEventListener('click', exportQcJson);

  // Controles de perfil radial PSF
  document.getElementById('sim-seeing')?.addEventListener('input', updatePsfSection);
  document.getElementById('sim-beta')?.addEventListener('change', updatePsfSection);

  // Calculadora de forma estelar
  ['shape-major', 'shape-minor'].forEach(id => {
    document.getElementById(id)?.addEventListener('input', updateShapeCalculator);
  });

  // Calculadora de fondo MAD y SNR
  ['bg-samples', 'snr-peak', 'snr-gain', 'snr-read'].forEach(id => {
    document.getElementById(id)?.addEventListener('input', updateBackgroundCalculator);
  });
}

/* ---------------- EVALUACIÓN DE SESIÓN ---------------- */

function recalculateSession() {
  const minFwhm = Math.min(...sessionSubframes.map(f => f.fwhmArcsec));
  const minEllip = Math.min(...sessionSubframes.map(f => f.ellipticity));
  const maxSnr = Math.max(...sessionSubframes.map(f => f.snr));

  let acceptedCount = 0;
  let acceptedExposureSec = 0;
  let passCount = 0;
  let condCount = 0;
  let rejectCount = 0;
  let overrideCount = 0;

  sessionSubframes.forEach(frame => {
    const evalRes = ScienceProfiles.evaluateFrame(frame, activeProfileKey, activeLang);
    frame.evaluation = evalRes;
    frame.weight = ScienceProfiles.calculateStackWeight(frame, minFwhm, minEllip, maxSnr);

    if (evalRes.overallGrade === 'PASS') passCount++;
    else if (evalRes.overallGrade === 'CONDITIONAL') condCount++;
    else rejectCount++;

    const autoAccepted = evalRes.overallGrade !== 'REJECT';
    frame.accepted = (frame.manualOverride !== null) ? frame.manualOverride : autoAccepted;
    if (frame.manualOverride !== null) overrideCount++;

    if (frame.accepted) {
      acceptedCount++;
      acceptedExposureSec += frame.exp;
    }
  });

  const total = sessionSubframes.length;
  const effPct = total > 0 ? Math.round((acceptedCount / total) * 100) : 0;

  document.getElementById('stat-accepted-frames').textContent = `${acceptedCount} / ${total} (${effPct} %)`;
  document.getElementById('stat-total-time').textContent = `${(acceptedExposureSec / 3600).toFixed(2)} h (${acceptedExposureSec} s)`;
  document.getElementById('stat-grade-breakdown').textContent = `${passCount} / ${condCount} / ${rejectCount}`;

  const acceptedFrames = sessionSubframes.filter(f => f.accepted);
  if (acceptedFrames.length > 0) {
    const meanFwhm = acceptedFrames.reduce((acc, f) => acc + f.fwhmArcsec, 0) / acceptedFrames.length;
    const meanEllip = acceptedFrames.reduce((acc, f) => acc + f.ellipticity, 0) / acceptedFrames.length;
    document.getElementById('stat-mean-fwhm').textContent = `${meanFwhm.toFixed(2)}"`;
    document.getElementById('stat-mean-ellip').textContent = meanEllip.toFixed(3);
  } else {
    document.getElementById('stat-mean-fwhm').textContent = t('unknownValue');
    document.getElementById('stat-mean-ellip').textContent = t('unknownValue');
  }

  const overrideEl = document.getElementById('override-status');
  if (overrideEl) {
    overrideEl.textContent = overrideCount > 0
      ? t('overrideActive')(overrideCount)
      : t('overrideDefault');
  }

  renderSessionTable();
  renderTrendSvg();
}

function metricValueClass(grade) {
  if (grade === 'REJECT') return 'val-reject';
  if (grade === 'WARNING') return 'val-warn';
  return '';
}

function overallGradeClass(grade) {
  if (grade === 'REJECT') return 'grade-reject';
  if (grade === 'CONDITIONAL') return 'grade-conditional';
  return 'grade-pass';
}

function renderSessionTable() {
  const tbody = document.getElementById('session-tbody');
  if (!tbody) return;
  tbody.innerHTML = '';

  const visibleFrames = sessionSubframes
    .map((f, idx) => ({ f, idx }))
    .filter(({ f }) => activeGradeFilter === 'ALL' || f.evaluation?.overallGrade === activeGradeFilter);

  if (visibleFrames.length === 0) {
    const tr = document.createElement('tr');
    tr.innerHTML = `<td colspan="12" style="padding: 10px; color: var(--fg-muted);">${escapeHtml(t('emptyFilterRow')(activeGradeFilter))}</td>`;
    tbody.appendChild(tr);
    return;
  }

  visibleFrames.forEach(({ f, idx }) => {
    const tr = document.createElement('tr');
    if (!f.accepted) tr.className = 'row-excluded';

    const grades = f.evaluation?.grades || {};
    const overall = f.evaluation?.overallGrade || 'PASS';
    const notes = [...(f.evaluation?.issues || [])];
    if (f.manualOverride === false) notes.push(t('manualExcluded'));
    if (f.manualOverride === true && overall === 'REJECT') notes.push(t('manualIncluded'));

    const manualMarker = f.manualOverride !== null ? `<span class="override-tag" title="${escapeHtml(t('manualTitle'))}">[M]</span>` : '';

    tr.innerHTML = `
      <td class="col-center">
        <input type="checkbox" class="frame-toggle" data-idx="${idx}" ${f.accepted ? 'checked' : ''} aria-label="${escapeHtml(t('includeAria')(f.id))}">
      </td>
      <td class="frame-id">${escapeHtml(f.id)}${manualMarker}</td>
      <td class="num">${escapeHtml(f.time)}</td>
      <td class="mono">${escapeHtml(f.filter)}</td>
      <td class="col-num">${f.airmass.toFixed(2)}</td>
      <td class="col-num ${metricValueClass(grades.fwhm)}">${f.fwhmArcsec.toFixed(2)}&quot;</td>
      <td class="col-num ${metricValueClass(grades.ellipticity)}">${f.ellipticity.toFixed(3)}</td>
      <td class="col-num ${metricValueClass(grades.background)}">${f.backgroundAdu}</td>
      <td class="col-num ${metricValueClass(grades.snr)}">${f.snr.toFixed(1)}</td>
      <td class="col-num">${f.weight !== undefined ? f.weight.toFixed(3) : '--'}</td>
      <td><span class="grade-token ${overallGradeClass(overall)}">${escapeHtml(overall)}</span></td>
      <td class="col-issues">${notes.length > 0 ? escapeHtml(notes.join('; ')) : '&mdash;'}</td>
    `;
    tbody.appendChild(tr);
  });

  tbody.querySelectorAll('.frame-toggle').forEach(chk => {
    chk.addEventListener('change', (e) => {
      const idx = Number(e.target.dataset.idx);
      const frame = sessionSubframes[idx];
      const autoAccepted = frame.evaluation?.overallGrade !== 'REJECT';
      const checked = e.target.checked;
      frame.manualOverride = (checked === autoAccepted) ? null : checked;
      recalculateSession();
    });
  });
}

/* ---------------- GRÁFICO SVG: SERIE TEMPORAL ---------------- */

function renderTrendSvg() {
  const svg = document.getElementById('trend-svg');
  if (!svg) return;

  const W = 880;
  const H = 280;
  const pad = { top: 28, right: 64, bottom: 42, left: 56 };
  const plotW = W - pad.left - pad.right;
  const plotH = H - pad.top - pad.bottom;

  const rules = ScienceProfiles.PROFILES[activeProfileKey].rules;
  const n = sessionSubframes.length;

  const fwhmMaxData = Math.max(...sessionSubframes.map(f => f.fwhmArcsec), rules.fwhmArcsecMax * 1.3, 4.2);
  const fwhmMin = 1.0;
  const fwhmMax = Math.ceil(fwhmMaxData * 2) / 2;

  const ellipMin = 0.0;
  const ellipMax = 0.45;

  const xPos = i => pad.left + (n > 1 ? (i / (n - 1)) * plotW : plotW / 2);
  const yFwhm = v => pad.top + plotH - ((v - fwhmMin) / (fwhmMax - fwhmMin)) * plotH;
  const yEllip = v => pad.top + plotH - ((Math.min(ellipMax, v) - ellipMin) / (ellipMax - ellipMin)) * plotH;

  let parts = [];

  // Rejilla horizontal (eje FWHM)
  const fwhmTicks = 5;
  for (let tIdx = 0; tIdx <= fwhmTicks; tIdx++) {
    const val = fwhmMin + (tIdx / fwhmTicks) * (fwhmMax - fwhmMin);
    const y = yFwhm(val);
    parts.push(`<line x1="${pad.left}" y1="${y.toFixed(1)}" x2="${W - pad.right}" y2="${y.toFixed(1)}" class="svg-grid"/>`);
    parts.push(`<text x="${pad.left - 8}" y="${(y + 4).toFixed(1)}" text-anchor="end" class="svg-label">${val.toFixed(1)}</text>`);
  }

  // Etiquetas eje derecho (Elipticidad)
  const ellipTicks = [0.0, 0.15, 0.30, 0.45];
  ellipTicks.forEach(val => {
    const y = yEllip(val);
    parts.push(`<text x="${W - pad.right + 8}" y="${(y + 4).toFixed(1)}" text-anchor="start" class="svg-label">${val.toFixed(2)}</text>`);
  });

  // Ejes principales
  parts.push(`<line x1="${pad.left}" y1="${pad.top}" x2="${pad.left}" y2="${pad.top + plotH}" class="svg-axis"/>`);
  parts.push(`<line x1="${W - pad.right}" y1="${pad.top}" x2="${W - pad.right}" y2="${pad.top + plotH}" class="svg-axis"/>`);
  parts.push(`<line x1="${pad.left}" y1="${pad.top + plotH}" x2="${W - pad.right}" y2="${pad.top + plotH}" class="svg-axis"/>`);

  // Etiquetas de tiempo en eje X (espaciado regular sin solapar el último punto)
  sessionSubframes.forEach((f, i) => {
    const isRegularTick = (i % 3 === 0) && (n - 1 - i >= 2);
    if (isRegularTick || i === n - 1) {
      const x = xPos(i);
      parts.push(`<line x1="${x.toFixed(1)}" y1="${pad.top + plotH}" x2="${x.toFixed(1)}" y2="${pad.top + plotH + 4}" class="svg-axis"/>`);
      parts.push(`<text x="${x.toFixed(1)}" y="${pad.top + plotH + 17}" text-anchor="middle" class="svg-label">${escapeHtml(f.time)}</text>`);
    }
  });

  // Líneas de umbral de FWHM del perfil activo
  const warnY = yFwhm(rules.fwhmArcsecMax);
  if (warnY >= pad.top && warnY <= pad.top + plotH) {
    parts.push(`<line x1="${pad.left}" y1="${warnY.toFixed(1)}" x2="${W - pad.right}" y2="${warnY.toFixed(1)}" class="svg-thresh-warn"/>`);
    parts.push(`<text x="${W - pad.right - 4}" y="${(warnY - 4).toFixed(1)}" text-anchor="end" class="svg-label">${escapeHtml(t('trendFwhmMax')(rules.fwhmArcsecMax.toFixed(1)))}</text>`);
  }

  const rejVal = rules.fwhmArcsecMax * 1.25;
  const rejY = yFwhm(rejVal);
  if (rejY >= pad.top && rejY <= pad.top + plotH) {
    parts.push(`<line x1="${pad.left}" y1="${rejY.toFixed(1)}" x2="${W - pad.right}" y2="${rejY.toFixed(1)}" class="svg-thresh-reject"/>`);
    parts.push(`<text x="${W - pad.right - 4}" y="${(rejY - 4).toFixed(1)}" text-anchor="end" class="svg-label">${escapeHtml(t('trendReject')(rejVal.toFixed(2)))}</text>`);
  }

  // Polilíneas
  const fwhmPts = sessionSubframes.map((f, i) => `${xPos(i).toFixed(1)},${yFwhm(f.fwhmArcsec).toFixed(1)}`).join(' ');
  const ellipPts = sessionSubframes.map((f, i) => `${xPos(i).toFixed(1)},${yEllip(f.ellipticity).toFixed(1)}`).join(' ');
  parts.push(`<polyline points="${ellipPts}" class="svg-line-secondary"/>`);
  parts.push(`<polyline points="${fwhmPts}" class="svg-line-primary"/>`);

  // Marcadores con tooltips accesibles
  sessionSubframes.forEach((f, i) => {
    const x = xPos(i);
    const yf = yFwhm(f.fwhmArcsec);
    const ye = yEllip(f.ellipticity);
    const grade = f.evaluation?.overallGrade || 'PASS';
    const ptClass = grade === 'REJECT' ? 'svg-pt-reject' : (grade === 'CONDITIONAL' ? 'svg-pt-warn' : 'svg-pt-pass');

    parts.push(`<rect x="${(x - 2.6).toFixed(1)}" y="${(ye - 2.6).toFixed(1)}" width="5.2" height="5.2" class="svg-pt-ellip"><title>${escapeHtml(f.id)} (${escapeHtml(f.time)}) · ${escapeHtml(t('trendEllipWord'))} e=${f.ellipticity.toFixed(3)}</title></rect>`);
    parts.push(`<circle cx="${x.toFixed(1)}" cy="${yf.toFixed(1)}" r="3.6" class="${ptClass}"><title>${escapeHtml(f.id)} (${escapeHtml(f.time)}) · FWHM=${f.fwhmArcsec.toFixed(2)}&quot; · e=${f.ellipticity.toFixed(3)} · ${escapeHtml(grade)}</title></circle>`);
  });

  // Títulos de ejes y leyenda sobria en cabecera del gráfico
  parts.push(`<text x="${pad.left}" y="16" class="svg-axis-title">FWHM (&quot;)</text>`);
  parts.push(`<text x="${W - pad.right}" y="16" text-anchor="end" class="svg-axis-title">${escapeHtml(t('trendYRight'))}</text>`);
  parts.push(`<text x="${pad.left + plotW / 2}" y="${H - 6}" text-anchor="middle" class="svg-label">${escapeHtml(t('trendXLabel'))}</text>`);

  // Leyenda compacta centrada arriba
  const legX = pad.left + 130;
  parts.push(`<line x1="${legX}" y1="12" x2="${legX + 20}" y2="12" class="svg-line-primary"/>`);
  parts.push(`<text x="${legX + 26}" y="16" class="svg-label">FWHM (&quot;)</text>`);
  parts.push(`<line x1="${legX + 108}" y1="12" x2="${legX + 128}" y2="12" class="svg-line-secondary"/>`);
  parts.push(`<text x="${legX + 134}" y="16" class="svg-label">${escapeHtml(t('trendYRight'))}</text>`);

  svg.innerHTML = parts.join('');
}

/* ---------------- SECCIÓN 4: PSF RADIAL ANALÍTICA + CALCULADORAS ---------------- */

function updatePsfSection() {
  const seeingInput = document.getElementById('sim-seeing');
  const betaSelect = document.getElementById('sim-beta');
  if (!seeingInput || !betaSelect) return;

  const fwhm = Number(seeingInput.value);
  const beta = Number(betaSelect.value);

  document.getElementById('sim-seeing-val').textContent = `${fwhm.toFixed(1)}"`;

  const sigma = PsfEngine.fwhmToSigma(fwhm);
  const alpha = fwhm / (2 * Math.sqrt(Math.pow(2, 1 / beta) - 1));
  const fwhmCheck = PsfEngine.moffatFwhm(alpha, beta);

  document.getElementById('psf-gauss-sigma').textContent = sigma.toFixed(3);
  document.getElementById('psf-moffat-alpha').textContent = alpha.toFixed(3);
  document.getElementById('psf-moffat-check').textContent = fwhmCheck.toFixed(3);

  renderPsfSvg(fwhm, sigma, alpha, beta);
}

function renderPsfSvg(fwhm, sigma, alpha, beta) {
  const svg = document.getElementById('psf-svg');
  if (!svg) return;

  const W = 880;
  const H = 260;
  const pad = { top: 26, right: 24, bottom: 40, left: 62 };
  const plotW = W - pad.left - pad.right;
  const plotH = H - pad.top - pad.bottom;

  const i0 = 3500;
  const bg = 500;
  const rMax = 8.0;
  const yMin = 0;
  const yMax = 4500;

  const xPos = r => pad.left + (r / rMax) * plotW;
  const yPos = v => pad.top + plotH - ((v - yMin) / (yMax - yMin)) * plotH;

  let parts = [];

  // Rejilla Y
  [0, 500, 1500, 2500, 3500, 4500].forEach(val => {
    const y = yPos(val);
    parts.push(`<line x1="${pad.left}" y1="${y.toFixed(1)}" x2="${W - pad.right}" y2="${y.toFixed(1)}" class="svg-grid"/>`);
    parts.push(`<text x="${pad.left - 8}" y="${(y + 4).toFixed(1)}" text-anchor="end" class="svg-label">${val}</text>`);
  });

  // Rejilla X
  for (let r = 0; r <= rMax; r += 1) {
    const x = xPos(r);
    parts.push(`<line x1="${x.toFixed(1)}" y1="${pad.top}" x2="${x.toFixed(1)}" y2="${pad.top + plotH}" class="svg-grid"/>`);
    parts.push(`<text x="${x.toFixed(1)}" y="${pad.top + plotH + 16}" text-anchor="middle" class="svg-label">${r}</text>`);
  }

  // Ejes
  parts.push(`<line x1="${pad.left}" y1="${pad.top}" x2="${pad.left}" y2="${pad.top + plotH}" class="svg-axis"/>`);
  parts.push(`<line x1="${pad.left}" y1="${pad.top + plotH}" x2="${W - pad.right}" y2="${pad.top + plotH}" class="svg-axis"/>`);

  // Nivel de mitad de altura (B + I0/2) y radio r = FWHM/2
  const halfY = yPos(bg + i0 / 2);
  const halfR = fwhm / 2;
  const halfX = xPos(halfR);
  parts.push(`<line x1="${pad.left}" y1="${halfY.toFixed(1)}" x2="${halfX.toFixed(1)}" y2="${halfY.toFixed(1)}" class="svg-thresh-warn"/>`);
  parts.push(`<line x1="${halfX.toFixed(1)}" y1="${halfY.toFixed(1)}" x2="${halfX.toFixed(1)}" y2="${pad.top + plotH}" class="svg-thresh-warn"/>`);
  parts.push(`<text x="${(halfX + 6).toFixed(1)}" y="${(halfY - 4).toFixed(1)}" class="svg-label">r = FWHM/2 = ${halfR.toFixed(2)} px</text>`);

  // Curvas determinísticas (sin ruido aleatorio inventado)
  const gaussPts = [];
  const moffatPts = [];
  for (let r = 0; r <= rMax + 1e-6; r += 0.1) {
    const g = PsfEngine.gaussianRadialProfile(r, i0, sigma, bg);
    const m = PsfEngine.moffatRadialProfile(r, i0, alpha, beta, bg);
    gaussPts.push(`${xPos(r).toFixed(1)},${yPos(g).toFixed(1)}`);
    moffatPts.push(`${xPos(r).toFixed(1)},${yPos(m).toFixed(1)}`);
  }

  parts.push(`<polyline points="${gaussPts.join(' ')}" class="svg-line-secondary"/>`);
  parts.push(`<polyline points="${moffatPts.join(' ')}" class="svg-line-primary"/>`);

  // Títulos y leyenda
  parts.push(`<text x="${pad.left}" y="15" class="svg-axis-title">${escapeHtml(t('psfYTitle'))}</text>`);
  parts.push(`<text x="${pad.left + plotW / 2}" y="${H - 6}" text-anchor="middle" class="svg-label">${escapeHtml(t('psfXLabel'))}</text>`);

  const legX = W - pad.right - 340;
  parts.push(`<line x1="${legX}" y1="12" x2="${legX + 22}" y2="12" class="svg-line-primary"/>`);
  parts.push(`<text x="${legX + 28}" y="15" class="svg-label">Moffat (&beta;=${beta})</text>`);
  parts.push(`<line x1="${legX + 160}" y1="12" x2="${legX + 182}" y2="12" class="svg-line-secondary"/>`);
  parts.push(`<text x="${legX + 188}" y="15" class="svg-label">${t('psfGaussian')(sigma.toFixed(2))}</text>`);

  svg.innerHTML = parts.join('');
}

function updateShapeCalculator() {
  const a = Number(document.getElementById('shape-major')?.value);
  const b = Number(document.getElementById('shape-minor')?.value);
  if (!Number.isFinite(a) || !Number.isFinite(b) || a <= 0 || b <= 0) {
    document.getElementById('out-axis-ratio').textContent = t('unknownValue');
    document.getElementById('out-ellipticity').textContent = t('unknownValue');
    document.getElementById('out-eccentricity').textContent = t('unknownValue');
    return;
  }
  const res = PsfEngine.calculateEllipticity(a, b);
  document.getElementById('out-axis-ratio').textContent = res.axisRatio.toFixed(3);
  document.getElementById('out-ellipticity').textContent = res.ellipticity.toFixed(3);
  document.getElementById('out-eccentricity').textContent = res.eccentricity.toFixed(3);
}

function updateBackgroundCalculator() {
  const raw = document.getElementById('bg-samples')?.value || '';
  const values = raw
    .split(/[\s,;]+/)
    .map(s => Number(s.trim()))
    .filter(n => Number.isFinite(n));

  if (values.length === 0) {
    document.getElementById('out-bg-median').textContent = t('unknownValue');
    document.getElementById('out-bg-mad').textContent = t('unknownValue');
    document.getElementById('out-bg-std').textContent = t('unknownValue');
    document.getElementById('out-snr').textContent = t('unknownValue');
    return;
  }

  const stats = BackgroundEngine.computeStats(values);
  const peak = Number(document.getElementById('snr-peak')?.value);
  const gain = Number(document.getElementById('snr-gain')?.value);
  const readNoise = Number(document.getElementById('snr-read')?.value);

  document.getElementById('out-bg-median').textContent = `${stats.median.toFixed(2)} ADU`;
  document.getElementById('out-bg-mad').textContent = `${stats.mad.toFixed(2)} ADU`;
  document.getElementById('out-bg-std').textContent = `${stats.std.toFixed(2)} ADU`;

  if (Number.isFinite(peak) && Number.isFinite(gain) && gain > 0 && Number.isFinite(readNoise) && readNoise >= 0) {
    const snr = BackgroundEngine.calculateSNR(peak, stats.median, stats.std, gain, readNoise);
    document.getElementById('out-snr').textContent = snr.toFixed(1);
  } else {
    document.getElementById('out-snr').textContent = t('unknownValue');
  }
}

/* ---------------- EXPORTACIÓN JSON ---------------- */

function exportQcJson() {
  const accepted = sessionSubframes.filter(f => f.accepted).length;
  const report = {
    generator: "astro-qc v0.7.0",
    timestamp: new Date().toISOString(),
    dataset: "synthetic_reference_run_20",
    profile: ScienceProfiles.PROFILES[activeProfileKey],
    summary: {
      totalFrames: sessionSubframes.length,
      acceptedFrames: accepted,
      acceptanceRate: `${Math.round((accepted / sessionSubframes.length) * 100)}%`
    },
    subframes: sessionSubframes
  };

  const blob = new Blob([JSON.stringify(report, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `astro_qc_session_report_${activeProfileKey}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
