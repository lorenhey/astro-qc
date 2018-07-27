/**
 * qc-engine.js - Motor de Control de Calidad Científica de Datos Astronómicos (astro-qc)
 * / Scientific Quality Control Engine for Astronomical Data (astro-qc)
 * Modela perfiles PSF (Gaussiano y Moffat), fondo MAD, elipticidad, SNR y reglas de decisión.
 * / Models PSF profiles (Gaussian and Moffat), MAD background, ellipticity, SNR, and QC rules.
 */

class PsfEngine {
  /**
   * Conversión de sigma a FWHM para perfil Gaussiano / Sigma-to-FWHM conversion for Gaussian profile
   * FWHM = 2 * sqrt(2 * ln(2)) * sigma ≈ 2.354820045 * sigma
   */
  static sigmaToFwhm(sigma) {
    return Number(sigma) * 2.354820045;
  }

  static fwhmToSigma(fwhm) {
    return Number(fwhm) / 2.354820045;
  }

  /**
   * FWHM para perfil Moffat / Moffat profile FWHM: FWHM = 2 * alpha * sqrt(2^(1/beta) - 1)
   * Beta típico atmosférico / Typical atmospheric beta = 4.765 (Trujillo et al.)
   */
  static moffatFwhm(alpha, beta = 4.765) {
    const factor = Math.sqrt(Math.pow(2, 1 / beta) - 1);
    return 2 * Number(alpha) * factor;
  }

  /**
   * Cálculo de elipticidad y excentricidad / Ellipticity and eccentricity calculation
   * a: semi-eje mayor / semi-major axis, b: semi-eje menor / semi-minor axis (a >= b)
   * Ellipticity e = 1 - b/a
   * Eccentricity eps = sqrt(1 - (b/a)^2)
   */
  static calculateEllipticity(fwhmMajor, fwhmMinor) {
    const a = Math.max(Number(fwhmMajor), Number(fwhmMinor));
    const b = Math.min(Number(fwhmMajor), Number(fwhmMinor));
    if (a <= 0) return { ellipticity: 0, eccentricity: 0, axisRatio: 1.0 };

    const ratio = b / a;
    const ellipticity = 1.0 - ratio;
    const eccentricity = Math.sqrt(Math.max(0, 1.0 - Math.pow(ratio, 2)));

    return {
      major: a,
      minor: b,
      axisRatio: Math.round(ratio * 1000) / 1000,
      ellipticity: Math.round(ellipticity * 1000) / 1000,
      eccentricity: Math.round(eccentricity * 1000) / 1000
    };
  }

  /**
   * Perfil radial Gaussiano 1D / 1D Gaussian radial profile: I(r) = B + I_0 * exp( - r² / (2 * sigma²) )
   */
  static gaussianRadialProfile(r, i0, sigma, bg = 0) {
    return bg + i0 * Math.exp(-Math.pow(r, 2) / (2 * Math.pow(sigma, 2)));
  }

  /**
   * Perfil radial Moffat 1D / 1D Moffat radial profile: I(r) = B + I_0 * [ 1 + (r / alpha)² ]^(-beta)
   */
  static moffatRadialProfile(r, i0, alpha, beta = 4.765, bg = 0) {
    return bg + i0 * Math.pow(1 + Math.pow(r / alpha, 2), -beta);
  }
}

class BackgroundEngine {
  /**
   * Estimador robusto de fondo y ruido mediante Mediana y MAD / Robust background & noise estimator via Median and MAD
   * sigma_mad = 1.4826 * MAD
   */
  static computeStats(values) {
    if (!values || values.length === 0) return { median: 0, std: 0, mad: 0 };
    const sorted = [...values].sort((a, b) => a - b);
    const n = sorted.length;
    const median = n % 2 === 0 ? (sorted[n / 2 - 1] + sorted[n / 2]) / 2 : sorted[Math.floor(n / 2)];

    const diffs = sorted.map(v => Math.abs(v - median)).sort((a, b) => a - b);
    const mad = n % 2 === 0 ? (diffs[n / 2 - 1] + diffs[n / 2]) / 2 : diffs[Math.floor(n / 2)];
    const sigmaRobust = 1.4826 * mad;

    return {
      median: Math.round(median * 100) / 100,
      mad: Math.round(mad * 100) / 100,
      std: Math.round(sigmaRobust * 100) / 100
    };
  }

  /**
   * Cálculo de Relación Señal/Ruido (SNR) de una fuente puntual / Point-source Signal-to-Noise Ratio (SNR)
   * SNR = (I_peak - B) / sqrt( (I_peak - B)/Gain + sigma_bg² + (sigma_read / Gain)² )
   */
  static calculateSNR(fluxPeak, bgMedian, bgSigma, gainEPerAdu = 1.0, readNoiseE = 2.0) {
    const signal = Math.max(0, fluxPeak - bgMedian);
    if (signal <= 0) return 0;

    // Varianza de Poisson del flujo (electrones) + ruido de fondo + ruido de lectura
    const noiseVar = (signal / gainEPerAdu) + Math.pow(bgSigma, 2) + Math.pow(readNoiseE / gainEPerAdu, 2);
    const snr = signal / Math.sqrt(Math.max(1e-4, noiseVar));
    return Math.round(snr * 10) / 10;
  }
}

class ScienceProfiles {
  static PROFILES = {
    deep_sky: {
      id: "deep_sky",
      name: "Espacio profundo (DSO)",
      nameEn: "Deep Sky (DSO)",
      description: "Equilibrio entre FWHM moderado, baja elipticidad y relación señal/ruido en cielo oscuro.",
      descriptionEn: "Balance between moderate FWHM, low ellipticity, and signal-to-noise ratio under dark skies.",
      rules: {
        fwhmArcsecMax: 2.8,
        ellipticityMax: 0.16,
        backgroundAduMax: 1200,
        snrMin: 18.0,
        saturationFractionMax: 0.0005 // 0.05%
      }
    },
    photometry: {
      id: "photometry",
      name: "Fotometría diferencial (tránsitos y variables)",
      nameEn: "Differential photometry (transits & variables)",
      description: "Tolerancia estricta a saturación, estabilidad de flujo y fondo homogéneo para fotometría precisa.",
      descriptionEn: "Strict saturation tolerance, flux stability, and uniform background for precise photometry.",
      rules: {
        fwhmArcsecMax: 3.5,
        ellipticityMax: 0.22,
        backgroundAduMax: 2000,
        snrMin: 45.0,
        saturationFractionMax: 0.00005 // 0.005%
      }
    },
    astrometry: {
      id: "astrometry",
      name: "Astrometría y seguimiento (asteroides / NEO)",
      nameEn: "Astrometry & follow-up (asteroids / NEOs)",
      description: "Exigencia estricta de simetría estelar (elipticidad baja) para reducir sesgos sistemáticos de centroide.",
      descriptionEn: "Strict stellar symmetry requirement (low ellipticity) to minimize systematic centroid bias.",
      rules: {
        fwhmArcsecMax: 2.4,
        ellipticityMax: 0.10,
        backgroundAduMax: 2500,
        snrMin: 12.0,
        saturationFractionMax: 0.001
      }
    },
    lucky_imaging: {
      id: "lucky_imaging",
      name: "Alta resolución / Lucky Imaging",
      nameEn: "High resolution / Lucky Imaging",
      description: "Umbral estricto de FWHM para conservar únicamente exposiciones con mínima degradación por seeing.",
      descriptionEn: "Strict FWHM threshold to retain only exposures with minimal seeing degradation.",
      rules: {
        fwhmArcsecMax: 1.8,
        ellipticityMax: 0.12,
        backgroundAduMax: 3000,
        snrMin: 25.0,
        saturationFractionMax: 0.0002
      }
    }
  };

  /**
   * Devuelve nombre y descripción localizados para el perfil / Returns localized name and description for a profile
   */
  static getProfileText(profileKey = "deep_sky", lang = "es") {
    const profile = this.PROFILES[profileKey] || this.PROFILES.deep_sky;
    const isEn = lang === "en";
    return {
      name: isEn && profile.nameEn ? profile.nameEn : profile.name,
      description: isEn && profile.descriptionEn ? profile.descriptionEn : profile.description
    };
  }

  /**
   * Evalúa un subframe individual contra un perfil científico / Evaluates a single subframe against a science profile
   */
  static evaluateFrame(frameMetrics, profileKey = "deep_sky", lang = "es") {
    const profile = this.PROFILES[profileKey] || this.PROFILES.deep_sky;
    const profileText = this.getProfileText(profileKey, lang);
    const isEn = lang === "en";
    const r = profile.rules;
    const issues = [];

    // FWHM
    let fwhmGrade = "PASS";
    if (frameMetrics.fwhmArcsec > r.fwhmArcsecMax * 1.25) {
      fwhmGrade = "REJECT";
      issues.push(
        isEn
          ? `Excessive FWHM (${frameMetrics.fwhmArcsec.toFixed(2)}" > ${r.fwhmArcsecMax}")`
          : `FWHM excesivo (${frameMetrics.fwhmArcsec.toFixed(2)}" > ${r.fwhmArcsecMax}")`
      );
    } else if (frameMetrics.fwhmArcsec > r.fwhmArcsecMax) {
      fwhmGrade = "WARNING";
      issues.push(
        isEn
          ? `Marginal FWHM (${frameMetrics.fwhmArcsec.toFixed(2)}" > ${r.fwhmArcsecMax}")`
          : `FWHM marginal (${frameMetrics.fwhmArcsec.toFixed(2)}" > ${r.fwhmArcsecMax}")`
      );
    }

    // Elipticidad / Ellipticity
    let ellipGrade = "PASS";
    if (frameMetrics.ellipticity > r.ellipticityMax * 1.3) {
      ellipGrade = "REJECT";
      issues.push(
        isEn
          ? `Elongated stars / guiding error (e=${frameMetrics.ellipticity.toFixed(3)} > ${r.ellipticityMax})`
          : `Estrellas elongadas / error de guiado (e=${frameMetrics.ellipticity.toFixed(3)} > ${r.ellipticityMax})`
      );
    } else if (frameMetrics.ellipticity > r.ellipticityMax) {
      ellipGrade = "WARNING";
      issues.push(
        isEn
          ? `Borderline ellipticity (e=${frameMetrics.ellipticity.toFixed(3)})`
          : `Elipticidad al límite (e=${frameMetrics.ellipticity.toFixed(3)})`
      );
    }

    // Fondo / Background
    let bgGrade = "PASS";
    if (frameMetrics.backgroundAdu > r.backgroundAduMax * 1.4) {
      bgGrade = "REJECT";
      issues.push(
        isEn
          ? `Excessive background (${frameMetrics.backgroundAdu} > ${Math.round(r.backgroundAduMax * 1.4)} ADU)`
          : `Fondo excesivo (${frameMetrics.backgroundAdu} > ${Math.round(r.backgroundAduMax * 1.4)} ADU)`
      );
    } else if (frameMetrics.backgroundAdu > r.backgroundAduMax) {
      bgGrade = "WARNING";
      issues.push(
        isEn
          ? `Elevated background (${frameMetrics.backgroundAdu} > ${r.backgroundAduMax} ADU)`
          : `Fondo elevado (${frameMetrics.backgroundAdu} > ${r.backgroundAduMax} ADU)`
      );
    }

    // SNR
    let snrGrade = "PASS";
    if (frameMetrics.snr < r.snrMin * 0.7) {
      snrGrade = "REJECT";
      issues.push(
        isEn
          ? `Insufficient SNR (${frameMetrics.snr.toFixed(1)} < ${r.snrMin})`
          : `SNR insuficiente (${frameMetrics.snr.toFixed(1)} < ${r.snrMin})`
      );
    } else if (frameMetrics.snr < r.snrMin) {
      snrGrade = "WARNING";
      issues.push(
        isEn
          ? `Marginal SNR (${frameMetrics.snr.toFixed(1)} < ${r.snrMin})`
          : `SNR marginal (${frameMetrics.snr.toFixed(1)} < ${r.snrMin})`
      );
    }

    // Veredicto final / Final verdict
    let overallGrade = "PASS";
    if (fwhmGrade === "REJECT" || ellipGrade === "REJECT" || bgGrade === "REJECT" || snrGrade === "REJECT") {
      overallGrade = "REJECT";
    } else if (fwhmGrade === "WARNING" || ellipGrade === "WARNING" || bgGrade === "WARNING" || snrGrade === "WARNING") {
      overallGrade = "CONDITIONAL";
    }

    return {
      profile: profileText.name,
      overallGrade,
      issues,
      grades: {
        fwhm: fwhmGrade,
        ellipticity: ellipGrade,
        background: bgGrade,
        snr: snrGrade
      }
    };
  }

  /**
   * Ponderación de apilado (Stacking Weight):
   * Weight = 0.45 * (FWHM_min / FWHM_i)^2 + 0.35 * ((1 - e_i) / (1 - e_min)) + 0.20 * (SNR_i / SNR_max)
   */
  static calculateStackWeight(frame, minFwhm, minEllip, maxSnr) {
    const fwhmRatio = minFwhm > 0 ? Math.pow(minFwhm / Math.max(0.1, frame.fwhmArcsec), 2) : 1;
    const ellipRatio = (1 - frame.ellipticity) / Math.max(0.1, 1 - minEllip);
    const snrRatio = maxSnr > 0 ? frame.snr / maxSnr : 1;

    const w = 0.45 * fwhmRatio + 0.35 * ellipRatio + 0.20 * snrRatio;
    return Math.round(w * 1000) / 1000;
  }
}

// Exportación compatible Node y Navegador / Node and browser compatible export
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { PsfEngine, BackgroundEngine, ScienceProfiles };
}
