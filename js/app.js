/**
 * app.js — Interfaz web local para astro-qc (sin dependencias CDN externas)
 */

const THEME_STORAGE_KEY = 'astro-qc-theme';

// Muestra sintética de referencia: 20 exposiciones de 300 s en filtro L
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
  recalculateSession();
  updatePsfSection();
  updateShapeCalculator();
  updateBackgroundCalculator();
});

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

function initProfileSelector() {
  const sel = document.getElementById('profile-selector');
  if (!sel) return;
  sel.innerHTML = Object.keys(ScienceProfiles.PROFILES).map(k => (
    `<option value="${k}" ${k === activeProfileKey ? 'selected' : ''}>${escapeHtml(ScienceProfiles.PROFILES[k].name)}</option>`
  )).join('');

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
  document.getElementById('profile-desc').textContent = prof.description;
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
    const evalRes = ScienceProfiles.evaluateFrame(frame, activeProfileKey);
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
    document.getElementById('stat-mean-fwhm').textContent = 'UNKNOWN';
    document.getElementById('stat-mean-ellip').textContent = 'UNKNOWN';
  }

  const overrideEl = document.getElementById('override-status');
  if (overrideEl) {
    overrideEl.textContent = overrideCount > 0
      ? `${overrideCount} ajuste(s) manual(es) activo(s) sobre la clasificación del perfil.`
      : 'Podés tildar o destildar manualmente cualquier exposición.';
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
    tr.innerHTML = `<td colspan="12" style="padding: 10px; color: var(--fg-muted);">No hay exposiciones con estado ${escapeHtml(activeGradeFilter)} bajo el perfil actual.</td>`;
    tbody.appendChild(tr);
    return;
  }

  visibleFrames.forEach(({ f, idx }) => {
    const tr = document.createElement('tr');
    if (!f.accepted) tr.className = 'row-excluded';

    const grades = f.evaluation?.grades || {};
    const overall = f.evaluation?.overallGrade || 'PASS';
    const notes = [...(f.evaluation?.issues || [])];
    if (f.manualOverride === false) notes.push('Excluida manualmente');
    if (f.manualOverride === true && overall === 'REJECT') notes.push('Incluida manualmente');

    const manualMarker = f.manualOverride !== null ? '<span class="override-tag" title="Modificada manualmente">[M]</span>' : '';

    tr.innerHTML = `
      <td class="col-center">
        <input type="checkbox" class="frame-toggle" data-idx="${idx}" ${f.accepted ? 'checked' : ''} aria-label="Incluir ${escapeHtml(f.id)}">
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
  for (let t = 0; t <= fwhmTicks; t++) {
    const val = fwhmMin + (t / fwhmTicks) * (fwhmMax - fwhmMin);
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
    parts.push(`<text x="${W - pad.right - 4}" y="${(warnY - 4).toFixed(1)}" text-anchor="end" class="svg-label">FWHM máx ${rules.fwhmArcsecMax.toFixed(1)}&quot;</text>`);
  }

  const rejVal = rules.fwhmArcsecMax * 1.25;
  const rejY = yFwhm(rejVal);
  if (rejY >= pad.top && rejY <= pad.top + plotH) {
    parts.push(`<line x1="${pad.left}" y1="${rejY.toFixed(1)}" x2="${W - pad.right}" y2="${rejY.toFixed(1)}" class="svg-thresh-reject"/>`);
    parts.push(`<text x="${W - pad.right - 4}" y="${(rejY - 4).toFixed(1)}" text-anchor="end" class="svg-label">Rechazo ${rejVal.toFixed(2)}&quot;</text>`);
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

    parts.push(`<rect x="${(x - 2.6).toFixed(1)}" y="${(ye - 2.6).toFixed(1)}" width="5.2" height="5.2" class="svg-pt-ellip"><title>${escapeHtml(f.id)} (${escapeHtml(f.time)}) · Elipticidad e=${f.ellipticity.toFixed(3)}</title></rect>`);
    parts.push(`<circle cx="${x.toFixed(1)}" cy="${yf.toFixed(1)}" r="3.6" class="${ptClass}"><title>${escapeHtml(f.id)} (${escapeHtml(f.time)}) · FWHM=${f.fwhmArcsec.toFixed(2)}&quot; · e=${f.ellipticity.toFixed(3)} · ${escapeHtml(grade)}</title></circle>`);
  });

  // Títulos de ejes y leyenda sobria en cabecera del gráfico
  parts.push(`<text x="${pad.left}" y="16" class="svg-axis-title">FWHM (&quot;)</text>`);
  parts.push(`<text x="${W - pad.right}" y="16" text-anchor="end" class="svg-axis-title">Elipticidad (e)</text>`);
  parts.push(`<text x="${pad.left + plotW / 2}" y="${H - 6}" text-anchor="middle" class="svg-label">Hora de observación (UTC / local muestra)</text>`);

  // Leyenda compacta centrada arriba
  const legX = pad.left + 130;
  parts.push(`<line x1="${legX}" y1="12" x2="${legX + 20}" y2="12" class="svg-line-primary"/>`);
  parts.push(`<text x="${legX + 26}" y="16" class="svg-label">FWHM (&quot;)</text>`);
  parts.push(`<line x1="${legX + 108}" y1="12" x2="${legX + 128}" y2="12" class="svg-line-secondary"/>`);
  parts.push(`<text x="${legX + 134}" y="16" class="svg-label">Elipticidad (e)</text>`);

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
  parts.push(`<text x="${pad.left}" y="15" class="svg-axis-title">Intensidad I(r) [ADU]</text>`);
  parts.push(`<text x="${pad.left + plotW / 2}" y="${H - 6}" text-anchor="middle" class="svg-label">Radio desde el centroide r (píxeles)</text>`);

  const legX = W - pad.right - 340;
  parts.push(`<line x1="${legX}" y1="12" x2="${legX + 22}" y2="12" class="svg-line-primary"/>`);
  parts.push(`<text x="${legX + 28}" y="15" class="svg-label">Moffat (&beta;=${beta})</text>`);
  parts.push(`<line x1="${legX + 160}" y1="12" x2="${legX + 182}" y2="12" class="svg-line-secondary"/>`);
  parts.push(`<text x="${legX + 188}" y="15" class="svg-label">Gaussiano (&sigma;=${sigma.toFixed(2)})</text>`);

  svg.innerHTML = parts.join('');
}

function updateShapeCalculator() {
  const a = Number(document.getElementById('shape-major')?.value);
  const b = Number(document.getElementById('shape-minor')?.value);
  if (!Number.isFinite(a) || !Number.isFinite(b) || a <= 0 || b <= 0) {
    document.getElementById('out-axis-ratio').textContent = 'UNKNOWN';
    document.getElementById('out-ellipticity').textContent = 'UNKNOWN';
    document.getElementById('out-eccentricity').textContent = 'UNKNOWN';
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
    document.getElementById('out-bg-median').textContent = 'UNKNOWN';
    document.getElementById('out-bg-mad').textContent = 'UNKNOWN';
    document.getElementById('out-bg-std').textContent = 'UNKNOWN';
    document.getElementById('out-snr').textContent = 'UNKNOWN';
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
    document.getElementById('out-snr').textContent = 'UNKNOWN';
  }
}

/* ---------------- EXPORTACIÓN JSON ---------------- */

function exportQcJson() {
  const accepted = sessionSubframes.filter(f => f.accepted).length;
  const report = {
    generator: "astro-qc v2.0.0",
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
