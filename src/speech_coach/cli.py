"""Kommandolinje for AI Speech Coach.

Bruk:
  python -m speech_coach.cli analyze input/min_video.mp4 --out output/sesjon_01
  python -m speech_coach.cli coach output/sesjon_01 --provider manual
  python -m speech_coach.cli render output/sesjon_01
"""

from __future__ import annotations

import json
import os
import sys
from pathlib import Path

import typer
from rich.console import Console
from rich.table import Table

from .config import (
    DEFAULT_FRAME_INTERVAL,
    DEFAULT_LANGUAGE,
    DEFAULT_PAUSE_THRESHOLD,
    DEFAULT_WHISPER_MODEL,
)
from .errors import (
    OutputNotWritableError,
    SpeechCoachError,
    VideoNotFoundError,
)

app = typer.Typer(
    add_completion=False,
    help="Lokal AI-talecoach: analyser treningsvideoer og få konkret tilbakemelding.",
)
console = Console()

PRIVACY_NOTE = (
    "[dim]Husk: verktøyet er kun for dine egne treningsvideoer, eller opptak der "
    "alle vet at de blir filmet.[/dim]"
)


def _fail(error: Exception) -> None:
    console.print(f"[bold red]Feil:[/bold red] {error}")
    raise typer.Exit(code=1)


def _check_writable(out_dir: Path) -> None:
    try:
        out_dir.mkdir(parents=True, exist_ok=True)
        probe = out_dir / ".write_test"
        probe.write_text("ok")
        probe.unlink()
    except OSError as exc:
        raise OutputNotWritableError(
            f"Kan ikke skrive til {out_dir}: {exc}. "
            "Sjekk rettigheter, eller velg en annen mappe med --out."
        ) from exc


@app.command()
def analyze(
    video: Path = typer.Argument(..., help="Videofil, f.eks. input/my_speech.mp4"),
    out: Path = typer.Option(..., "--out", help="Utmappe, f.eks. output/session_01"),
    frame_interval: float = typer.Option(
        DEFAULT_FRAME_INTERVAL, "--frame-interval", help="Sekunder mellom hvert bilde."
    ),
    model: str = typer.Option(
        DEFAULT_WHISPER_MODEL, "--model", help="Whisper-modell: tiny/base/small/medium/large-v3."
    ),
    language: str = typer.Option(
        DEFAULT_LANGUAGE, "--language", help="Språkkode for transkribering, f.eks. no, en."
    ),
    pause_threshold: float = typer.Option(
        DEFAULT_PAUSE_THRESHOLD, "--pause-threshold", help="Minste stillhet (sek) som telles som pause."
    ),
):
    """Analyser en video: lyd, transkript, metrikk, bilder, tidslinje og rapporter."""
    from . import audio as audio_mod
    from . import metrics, prompts, report, timeline as timeline_mod, transcription, video as video_mod

    try:
        console.print(PRIVACY_NOTE)
        if not video.exists():
            raise VideoNotFoundError(
                f"Fant ikke videofilen: {video}\n"
                "Legg videoen i input/-mappen og sjekk stavemåten."
            )
        _check_writable(out)
        audio_mod.ensure_ffmpeg()

        console.print(f"[bold]1/6[/bold] Henter lyd fra [cyan]{video.name}[/cyan] ...")
        wav_path = audio_mod.extract_audio(video, out / "audio.wav")

        console.print(f"[bold]2/6[/bold] Transkriberer med whisper-modell "
                      f"[cyan]{model}[/cyan] (språk: {language}) ...")
        raw_segments = transcription.transcribe(wav_path, model_name=model, language=language)
        if not raw_segments:
            console.print("[yellow]Advarsel: fant ingen tale i lydsporet.[/yellow]")

        console.print(f"[bold]3/6[/bold] Henter bilder hvert {frame_interval:g}. sekund ...")
        frame_events = video_mod.extract_frames(video, out / "frames", frame_interval)

        console.print("[bold]4/6[/bold] Beregner metrikk og pauser ...")
        speech_events = [
            metrics.build_speech_event(s["start"], s["end"], s["text"]) for s in raw_segments
        ]
        pause_events = metrics.detect_pauses(speech_events, threshold=pause_threshold)
        summary = metrics.summarize(speech_events, pause_events, frame_events)

        console.print("[bold]5/6[/bold] Skriver tidslinje ...")
        events = timeline_mod.merge_events(speech_events, pause_events, frame_events)
        timeline = timeline_mod.build_timeline(
            str(video),
            events,
            summary,
            language=language,
            model=model,
            frame_interval=frame_interval,
            pause_threshold=pause_threshold,
        )
        timeline_mod.write_timeline(timeline, out)

        console.print("[bold]6/6[/bold] Skriver rapporter og AI-prompt ...")
        report.write_reports(timeline, out, str(video))
        timeline_md = (out / "timeline.md").read_text(encoding="utf-8")
        (out / "ai_prompt.md").write_text(
            prompts.build_manual_prompt(timeline, timeline_md), encoding="utf-8"
        )

        table = Table(title="Oppsummering", show_header=False)
        table.add_row("Ord totalt", str(summary["total_words"]))
        table.add_row("Snitt-tempo", f"{summary['average_wpm']} ord/min")
        table.add_row("Mulige fyllord", str(summary["total_fillers"]))
        table.add_row("Lange pauser", str(summary["number_of_long_pauses"]))
        table.add_row("Bilder", str(summary["number_of_frames"]))
        console.print(table)
        console.print(f"\n[green]Ferdig![/green] Alt ligger i [cyan]{out}/[/cyan]")
        console.print(f"Neste steg:  python -m speech_coach.cli coach {out} --provider manual")
    except SpeechCoachError as exc:
        _fail(exc)


@app.command()
def coach(
    session: Path = typer.Argument(..., help="Sesjonsmappe fra analyze, f.eks. output/session_01"),
    provider: str = typer.Option("manual", "--provider", help="manual | openai | anthropic | ollama"),
    model: str = typer.Option(None, "--model", help="Modellnavn hos valgt leverandør."),
):
    """Kjør AI-coachen på en analysert sesjon."""
    from .coach.base import SessionData
    from .coach.feedback_writer import write_feedback_files
    from .coach.providers import get_provider

    try:
        session_data = SessionData.load(session)
        provider_obj = get_provider(provider, model)

        if provider_obj.name == "manual":
            path = provider_obj.write_prompt(session_data)
            console.print(f"[green]Ferdig![/green] Forbedret prompt skrevet til [cyan]{path}[/cyan]")
            console.print(
                "Åpne filen, følg instruksjonene øverst, og lim prompten inn i "
                "ChatGPT, Claude eller Gemini sammen med timeline.md og noen bilder."
            )
            return

        console.print(
            f"Sender analysen til [cyan]{provider_obj.name}[/cyan]"
            + (f" (modell: {model})" if model else "")
            + " ... dette kan ta et par minutter."
        )
        feedback = provider_obj.get_feedback(session_data)
        mode_note = provider_obj.analysis_mode_note(session_data)
        frame_files = [f"frames/{p.name}" for p in session_data.frame_paths]
        written = write_feedback_files(feedback, session_data.session_dir, mode_note, frame_files)

        console.print("[green]Ferdig![/green] Skrev:")
        for path in written:
            console.print(f"  - [cyan]{path}[/cyan]")
        console.print(f"\nÅpne [cyan]{session_data.session_dir / 'feedback.html'}[/cyan] i nettleseren.")
    except SpeechCoachError as exc:
        _fail(exc)


@app.command()
def render(
    session: Path = typer.Argument(..., help="Sesjonsmappe fra analyze, f.eks. output/session_01"),
):
    """Regenerer rapporter (timeline.md, report.html, ai_prompt.md og ev. feedback-filer)."""
    from . import prompts, report
    from .coach.base import SessionData
    from .coach.feedback_schema import validate_feedback
    from .coach.feedback_writer import write_feedback_files
    from .timeline import load_timeline

    try:
        session = Path(session)
        timeline = load_timeline(session)
        video_file = timeline["metadata"].get("video_file", "ukjent")
        report.write_reports(timeline, session, video_file)
        timeline_md = (session / "timeline.md").read_text(encoding="utf-8")
        (session / "ai_prompt.md").write_text(
            prompts.build_manual_prompt(timeline, timeline_md), encoding="utf-8"
        )
        console.print("Regenererte timeline.md, report.html og ai_prompt.md.")

        feedback_path = session / "feedback.json"
        if feedback_path.exists():
            feedback = validate_feedback(json.loads(feedback_path.read_text(encoding="utf-8")))
            session_data = SessionData.load(session)
            frame_files = [f"frames/{p.name}" for p in session_data.frame_paths]
            write_feedback_files(
                feedback,
                session,
                "Regenerert fra eksisterende feedback.json.",
                frame_files,
            )
            console.print("Regenererte feedback.md, feedback.html og manusfilene.")
        console.print(f"[green]Ferdig![/green] Se {session}/")
    except SpeechCoachError as exc:
        _fail(exc)


if __name__ == "__main__":
    app()
