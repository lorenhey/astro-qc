"""Interfaz de línea de comandos para astro-qc / Command-line interface for astro-qc."""

import json
import os
import pandas as pd
import typer
from rich.console import Console
from rich.table import Table

from astro_qc.core.pipeline import analyze_file

app = typer.Typer(
    help="astro-qc: Control de calidad para datos astronómicos / Quality control for astronomical data"
)
console = Console()

CLI_TEXT = {
    "es": {
        "analyzing": "Analizando {filepath}...",
        "product": "PRODUCTO",
        "fits_integrity": "Integridad FITS",
        "metrics_title": "Métricas",
        "col_metric": "Métrica",
        "col_value": "Valor",
        "col_unit": "Unidad",
        "rule_evals": "Evaluación de reglas",
        "overall_grade": "Calificación general",
        "no_fits": "No se encontraron archivos FITS en {directory}",
        "analyzing_batch": "Analizando {count} archivo(s)...",
        "batch_done": "Lote completado. Resultados guardados en la base de tendencias.",
        "no_trend": "No hay datos de tendencias disponibles.",
        "loaded_records": "Se cargaron {count} registro(s).",
        "trend_title": "Tendencia reciente de FWHM",
        "col_product": "Producto",
        "col_date": "Fecha",
        "col_fwhm": "FWHM (px)",
        "launching_ui": "Iniciando interfaz web: {script}",
    },
    "en": {
        "analyzing": "Analyzing {filepath}...",
        "product": "PRODUCT",
        "fits_integrity": "FITS Integrity",
        "metrics_title": "Metrics",
        "col_metric": "Metric",
        "col_value": "Value",
        "col_unit": "Unit",
        "rule_evals": "Rule Evaluations",
        "overall_grade": "Overall Grade",
        "no_fits": "No FITS files found in {directory}",
        "analyzing_batch": "Analyzing {count} file(s)...",
        "batch_done": "Batch completed. Results saved to trending database.",
        "no_trend": "No trend data available.",
        "loaded_records": "Loaded {count} record(s).",
        "trend_title": "Recent FWHM Trend",
        "col_product": "Product",
        "col_date": "Date",
        "col_fwhm": "FWHM (px)",
        "launching_ui": "Launching UI: {script}",
    },
}


def _normalize_lang(lang: str) -> str:
    return "en" if lang.strip().lower().startswith("en") else "es"


@app.command()
def quick(
    filepath: str = typer.Argument(
        ..., help="Ruta al archivo FITS / Path to the FITS file"
    ),
    lang: str = typer.Option(
        "es", "--lang", help="Idioma de salida (es|en) / Output language (es|en)"
    ),
):
    """Ejecutar QC rápido sobre un archivo FITS / Run quick QC on a FITS file"""
    tx = CLI_TEXT[_normalize_lang(lang)]
    with console.status(tx["analyzing"].format(filepath=filepath)):
        result = analyze_file(filepath)

    console.print(f"\n[bold blue]{tx['product']}[/bold blue]\n{result.product_id}\n")

    # File QC
    file_status = "[green]PASS[/green]" if result.file_qc.integrity_pass else "[red]FAIL[/red]"
    console.print(f"{tx['fits_integrity']}    {file_status}")

    # Print metrics nicely
    table = Table(title=tx["metrics_title"])
    table.add_column(tx["col_metric"], style="cyan")
    table.add_column(tx["col_value"], style="magenta")
    table.add_column(tx["col_unit"], style="green")

    for metric_id, metric in result.metrics.items():
        val_str = f"{metric.value:.4f}" if isinstance(metric.value, float) else str(metric.value)
        table.add_row(metric_id, val_str, metric.definition.unit)

    console.print(table)

    # Print rule results
    console.print(f"\n[bold blue]{tx['rule_evals']}[/bold blue]")
    for rule_res in result.rule_results:
        color = "green" if rule_res.status == "PASS" else ("yellow" if rule_res.status == "WARNING" else "red")
        console.print(f"[{color}]{rule_res.status}[/{color}] - {rule_res.rule.description}")

    console.print(f"\n{tx['overall_grade']}: [bold]{result.overall_grade}[/bold]")


@app.command()
def json_export(
    filepath: str = typer.Argument(
        ..., help="Ruta al archivo FITS / Path to the FITS file"
    ),
):
    """Exportar el resultado de QC como JSON / Output QC result as JSON"""
    result = analyze_file(filepath)
    print(result.model_dump_json(indent=2))


@app.command()
def batch(
    directory: str = typer.Argument(
        ..., help="Directorio con archivos FITS / Directory containing FITS files"
    ),
    lang: str = typer.Option(
        "es", "--lang", help="Idioma de salida (es|en) / Output language (es|en)"
    ),
):
    """Ejecutar QC sobre un directorio de archivos FITS / Run QC on a directory of FITS files"""
    from pathlib import Path

    tx = CLI_TEXT[_normalize_lang(lang)]
    p = Path(directory)
    files = list(p.glob("*.fits")) + list(p.glob("*.fit"))
    if not files:
        console.print(tx["no_fits"].format(directory=directory))
        return

    console.print(tx["analyzing_batch"].format(count=len(files)))
    for f in files:
        # Silently analyze and save to DB
        analyze_file(str(f))
    console.print(tx["batch_done"])


@app.command()
def trend(
    lang: str = typer.Option(
        "es", "--lang", help="Idioma de salida (es|en) / Output language (es|en)"
    ),
):
    """Mostrar tendencia simple en texto de las métricas / Show simple text-based trending of metrics"""
    from astro_qc.trending.db import get_trend_data

    tx = CLI_TEXT[_normalize_lang(lang)]
    df = get_trend_data()
    if df.empty:
        console.print(tx["no_trend"])
        return

    console.print(tx["loaded_records"].format(count=len(df)))
    table = Table(title=tx["trend_title"])
    table.add_column(tx["col_product"], style="cyan")
    table.add_column(tx["col_date"], style="magenta")
    table.add_column(tx["col_fwhm"], style="green")

    for _, row in df.tail(10).iterrows():
        val = row.get("image.psf.fwhm_median")
        val_str = f"{val:.2f}" if val is not None and not pd.isna(val) else "N/A"
        table.add_row(row["product_id"], row["generated_at"], val_str)

    console.print(table)


@app.command()
def ui(
    lang: str = typer.Option(
        "es", "--lang", help="Idioma inicial de la interfaz (es|en) / Initial UI language (es|en)"
    ),
):
    """Iniciar la interfaz web interactiva / Launch the interactive web UI"""
    import subprocess
    import sys
    from pathlib import Path

    lang_code = _normalize_lang(lang)
    tx = CLI_TEXT[lang_code]
    ui_script = Path(__file__).parent.parent / "ui" / "app.py"
    console.print(tx["launching_ui"].format(script=ui_script))
    env = os.environ.copy()
    env["ASTRO_QC_LANG"] = lang_code
    subprocess.run([sys.executable, "-m", "streamlit", "run", str(ui_script)], env=env)


if __name__ == "__main__":
    app()
