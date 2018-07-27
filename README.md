# astro-qc

[Español](#español) · [English](#english)

---

## Español

Herramienta de control de calidad para archivos FITS astronómicos. Extrae métricas de imagen, las evalúa contra reglas configurables y guarda el historial en una base SQLite local.

### Qué mide

- Integridad FITS (`CHECKSUM`/`DATASUM`, dimensiones `NAXIS` y encabezados).
- Fondo de cielo (mediana y desviación estándar mediante `sigma_clipped_stats`).
- PSF (FWHM y elipticidad mediana con `photutils`).
- Artefactos (fracción de píxeles saturados y píxeles no finitos `NaN`/`Inf`).
- WCS (presencia de solución celeste y error *roundtrip* en el centro).

### Instalación

Requiere Python >= 3.12 y `uv`:

```bash
uv sync
```

### Uso

```bash
uv run astro-qc quick imagen.fits
uv run astro-qc batch ./directorio_fits/
uv run astro-qc json-export imagen.fits
uv run astro-qc trend
uv run astro-qc ui
```

Los comandos interactivos (`quick`, `batch`, `trend`, `ui`) aceptan `--lang es|en` (español por defecto).

El repositorio incluye también una interfaz web estática sin dependencias CDN (`index.html`) y un módulo analítico en JavaScript (`js/qc-engine.js`) para perfiles PSF (Gaussiano y Moffat), MAD, SNR y evaluación de umbrales por perfil científico.

### Tests

```bash
uv run pytest
node tests/test_qc_engine.js
```

### Licencia

Obra original dedicada al dominio público bajo [CC0 1.0 Universal](https://creativecommons.org/publicdomain/zero/1.0/) (ver [LICENSE](LICENSE)). Las dependencias externas de Python conservan sus licencias originales.

---

## English

Quality control tool for astronomical FITS files. It extracts image metrics, evaluates them against configurable rules, and stores history in a local SQLite database.

### What it measures

- FITS integrity (`CHECKSUM`/`DATASUM`, `NAXIS` dimensions, and headers).
- Sky background (median and standard deviation via `sigma_clipped_stats`).
- PSF (median FWHM and ellipticity with `photutils`).
- Artifacts (saturated pixel fraction and non-finite `NaN`/`Inf` pixels).
- WCS (presence of a celestial solution and roundtrip error at the image center).

### Installation

Requires Python >= 3.12 and `uv`:

```bash
uv sync
```

### Usage

```bash
uv run astro-qc quick image.fits
uv run astro-qc batch ./fits_directory/
uv run astro-qc json-export image.fits
uv run astro-qc trend
uv run astro-qc ui
```

Interactive commands (`quick`, `batch`, `trend`, `ui`) accept `--lang es|en` (Spanish by default).

The repository also includes a zero-CDN static web interface (`index.html`) and a JavaScript analytical module (`js/qc-engine.js`) for PSF profiles (Gaussian and Moffat), MAD, SNR, and science-profile threshold evaluation.

### Tests

```bash
uv run pytest
node tests/test_qc_engine.js
```

### License

Original work dedicated to the public domain under [CC0 1.0 Universal](https://creativecommons.org/publicdomain/zero/1.0/) (see [LICENSE](LICENSE)). External Python dependencies retain their original licenses.
