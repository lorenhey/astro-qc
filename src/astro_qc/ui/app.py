"""Interfaz web Streamlit para tendencias de astro-qc / Streamlit web UI for astro-qc trends."""

import os
import streamlit as st
import pandas as pd
import altair as alt
from astro_qc.trending.db import get_trend_data

st.set_page_config(
    page_title="astro-qc — Control de calidad / Quality Control",
    layout="wide",
)

UI_TEXT = {
    "ES": {
        "title": "astro-qc: Control de calidad",
        "empty_warn": "No hay datos de QC disponibles. Ejecutá `astro-qc quick <archivo>` primero.",
        "trend_subheader": "Análisis de tendencias ({count} registros)",
        "fwhm_heading": "### Tendencia de FWHM",
        "fwhm_y": "FWHM (píxeles)",
        "no_fwhm": "Sin datos de FWHM.",
        "bg_heading": "### Tendencia de fondo",
        "bg_y": "Fondo (ADU)",
        "no_bg": "Sin datos de fondo.",
        "raw_heading": "### Datos crudos",
        "db_error": "Error al cargar la base de datos de QC: {err}",
    },
    "EN": {
        "title": "astro-qc: Quality Control",
        "empty_warn": "No QC data available. Run `astro-qc quick <file>` first.",
        "trend_subheader": "Trend Analysis ({count} records)",
        "fwhm_heading": "### FWHM Trend",
        "fwhm_y": "FWHM (pixels)",
        "no_fwhm": "No FWHM data.",
        "bg_heading": "### Background Trend",
        "bg_y": "Background (ADU)",
        "no_bg": "No Background data.",
        "raw_heading": "### Raw Data",
        "db_error": "Failed to load QC database: {err}",
    },
}

default_lang_idx = 1 if os.environ.get("ASTRO_QC_LANG", "es").strip().lower().startswith("en") else 0

top_left, top_right = st.columns([6, 1])
with top_right:
    lang = st.radio(
        "Idioma / Language",
        options=["ES", "EN"],
        index=default_lang_idx,
        horizontal=True,
    )

tx = UI_TEXT[lang]

with top_left:
    st.title(tx["title"])

try:
    df = get_trend_data()
    if df.empty:
        st.warning(tx["empty_warn"])
    else:
        st.subheader(tx["trend_subheader"].format(count=len(df)))

        # Convert generated_at to datetime
        df["generated_at"] = pd.to_datetime(df["generated_at"])

        col1, col2 = st.columns(2)

        with col1:
            st.markdown(tx["fwhm_heading"])
            if "image.psf.fwhm_median" in df.columns:
                chart = alt.Chart(df).mark_line(point=True).encode(
                    x="generated_at:T",
                    y=alt.Y("image.psf.fwhm_median:Q", title=tx["fwhm_y"]),
                    tooltip=["product_id", "generated_at", "image.psf.fwhm_median"],
                ).interactive()
                st.altair_chart(chart, use_container_width=True)
            else:
                st.info(tx["no_fwhm"])

        with col2:
            st.markdown(tx["bg_heading"])
            if "image.background.median" in df.columns:
                chart2 = alt.Chart(df).mark_line(point=True, color="orange").encode(
                    x="generated_at:T",
                    y=alt.Y("image.background.median:Q", title=tx["bg_y"]),
                    tooltip=["product_id", "generated_at", "image.background.median"],
                ).interactive()
                st.altair_chart(chart2, use_container_width=True)
            else:
                st.info(tx["no_bg"])

        st.markdown(tx["raw_heading"])
        st.dataframe(df.sort_values("generated_at", ascending=False))
except Exception as e:
    st.error(tx["db_error"].format(err=e))
