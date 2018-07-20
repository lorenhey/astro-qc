# astro-qc

Control de calidad (QC) para datos astronómicos: medición reproducible de métricas, evaluación por perfiles científicos explícitos y seguimiento temporal.

Sitio publicado en GitHub Pages: [https://lorenhey.github.io/astro-qc/](https://lorenhey.github.io/astro-qc/)

## Filosofía

La calidad de una exposición astronómica no es un número universal: una misma imagen puede ser útil para fotometría diferencial, marginal para morfología e inutilizable para astrometría fina. `astro-qc` separa la medición de la decisión:

1. Extrae métricas reproducibles con unidad y procedencia (FITS, fondo robusto, FWHM, elipticidad, artefactos, WCS).
2. Evalúa cada métrica contra umbrales explícitos de un perfil científico (`PASS`, `WARNING`, `CONDITIONAL`, `REJECT` / `FAIL`, `NOT_EVALUABLE`).
3. Conserva las causas de advertencia o rechazo en lugar de ocultarlas detrás de un puntaje compuesto opaco.

## Componentes del repositorio

### 1. Motor Python y CLI (`src/astro_qc/`)

Opera sobre archivos FITS reales con `astropy`, `photutils` y `pydantic`:

- Integridad FITS (`CHECKSUM`/`DATASUM`, dimensiones `NAXIS`, extracción de headers estándar).
- Fondo de cielo robusto por `sigma_clipped_stats`.
- Detección de fuentes y morfología PSF (FWHM y elipticidad mediana con `photutils`).
- Artefactos (fracción de saturación y píxeles no finitos `NaN`/`Inf`).
- Validación WCS estructural y error residual de ida y vuelta (*roundtrip*).
- Base local SQLite para registro y seguimiento de tendencias (`.astro_qc_trend.db`) e interfaz local opcional en Streamlit.

```bash
uv sync
uv run astro-qc quick exposure.fits
uv run astro-qc batch ./sesiones/
uv run astro-qc json-export exposure.fits
uv run astro-qc trend
uv run astro-qc ui
```

### 2. Hoja web estática (`index.html`, `css/style.css`, `js/qc-engine.js`, `js/app.js`)

Ejecuta localmente en el navegador sin dependencias CDN externas (HTML, CSS, JS y gráficos SVG propios, con selector de tema `Sistema / Oscuro / Claro`):

- **Perfiles científicos editables** (`deep_sky`, `photometry`, `astrometry`, `lucky_imaging`) con umbrales ajustables de FWHM, elipticidad, fondo y SNR.
- **Auditoría de sesión sobre muestra sintética de 20 exposiciones** con estado por métrica, listado de observaciones por exposición, exclusión/inclusión manual y exportación a JSON.
- **Serie temporal SVG** de FWHM y elipticidad con líneas de referencia de advertencia y rechazo del perfil activo.
- **Modelo analítico 1D de PSF (Moffat vs. Gaussiano)** y calculadoras directas de elipticidad/excentricidad (`e` vs. `ε`), fondo robusto MAD (`σ_robusto = 1.4826 · MAD`) y SNR puntual.

## Pruebas

```bash
# Suite JavaScript del motor analítico
node tests/test_qc_engine.js
# Alternativa con Deno:
# deno run --unstable-detect-cjs --allow-read tests/test_qc_engine.js

# Suite Python (genera un FITS sintético y valida el pipeline completo)
uv run pytest
```

## Licencia y dedicación al dominio público

**Public Domain — CC0 1.0 Universal**

Toda la obra original de este repositorio (código fuente Python y JavaScript, hoja web estática, pruebas, generador sintético y documentación) está dedicada al dominio público mediante [CC0 1.0 Universal](https://creativecommons.org/publicdomain/zero/1.0/). El texto legal íntegro se encuentra en [`LICENSE`](LICENSE).

Las dependencias externas instaladas a través del gestor de paquetes de Python (`astropy`, `photutils`, `numpy`, `scipy`, `pandas`, `pydantic`, `matplotlib`, `streamlit`, `typer`, `rich`, `jinja2`, `pytest`, etc.) no forman parte de esta dedicación y conservan sus respectivas licencias originales.
