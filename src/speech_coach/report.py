"""Rapporter: timeline.md (Markdown) og report.html (HTML)."""

from __future__ import annotations

import html
from pathlib import Path

from .config import DEFAULT_FAST_WPM, DEFAULT_SLOW_WPM
from .timeline import format_timestamp, nearest_frame


def _initial_observations(summary: dict, speech_events: list[dict]) -> list[str]:
    obs: list[str] = []
    avg = summary["average_wpm"]
    if avg == 0:
        obs.append("Fant ingen tale i videoen — sjekk at lydsporet er med.")
        return obs

    if avg > DEFAULT_FAST_WPM:
        obs.append(
            f"Taletempoet er høyt ({avg} ord/min). Vurder å senke tempoet på hovedpoengene."
        )
    elif avg < DEFAULT_SLOW_WPM:
        obs.append(
            f"Taletempoet er lavt ({avg} ord/min). Det kan være rolig og trygt — "
            "men sjekk om energien holder."
        )
    else:
        obs.append(f"Taletempoet ligger i et normalt område ({avg} ord/min).")

    total_words = summary["total_words"]
    fillers = summary["total_fillers"]
    if total_words:
        ratio = fillers / total_words * 100
        if ratio > 8:
            obs.append(
                f"Mange mulige fyllord ({fillers} stk, ~{ratio:.0f}% av ordene). "
                "NB: «ja» og «da» telles med og kan være helt normale."
            )
        elif fillers:
            obs.append(
                f"{fillers} mulige fyllord totalt (~{ratio:.0f}% av ordene) — "
                "innenfor det vanlige, men sjekk segmentene under."
            )
        else:
            obs.append("Ingen av de vanlige fyllordene ble funnet.")

    pauses = summary["number_of_long_pauses"]
    if pauses == 0:
        obs.append(
            "Ingen lange pauser ble funnet. Bevisste pauser før hovedpoeng kan gi mer tyngde."
        )
    else:
        obs.append(
            f"{pauses} lengre pauser. Sjekk om de er bevisste (bra) eller nøling (kan strammes opp)."
        )

    fast = [e for e in speech_events if e["wpm"] > DEFAULT_FAST_WPM]
    if fast:
        obs.append(f"{len(fast)} segmenter går raskere enn {DEFAULT_FAST_WPM:.0f} ord/min.")
    return obs


def render_timeline_md(timeline: dict, video_file: str) -> str:
    summary = timeline["summary_metrics"]
    events = timeline["events"]
    speech = [e for e in events if e["type"] == "speech"]
    pauses = [e for e in events if e["type"] == "pause"]

    lines: list[str] = ["# Speech Coach Timeline", "", "## Summary", ""]
    lines += [
        f"- Video: `{video_file}`",
        f"- Total words: {summary['total_words']}",
        f"- Average speed: {summary['average_wpm']} ord/min",
        f"- Possible filler words: {summary['total_fillers']}",
        f"- Long pauses: {summary['number_of_long_pauses']}",
        f"- Number of frames: {summary['number_of_frames']}",
        "",
        "## Initial Observations",
        "",
    ]
    lines += [f"- {o}" for o in _initial_observations(summary, speech)]
    lines += ["", "## Timeline", ""]

    for event in speech:
        start = format_timestamp(event["start"])
        end = format_timestamp(event["end"])
        lines.append(f"### {start}–{end}")
        lines.append("")
        lines.append("Text:")
        lines.append(f'"{event["text"]}"')
        lines.append("")
        lines.append("Metrics:")
        lines.append(f"- Words: {event['word_count']}")
        lines.append(f"- WPM: {event['wpm']}")
        fillers = ", ".join(event["fillers"]) if event["fillers"] else "ingen"
        lines.append(f"- Possible filler words: {event['filler_count']} ({fillers})")
        frame = nearest_frame(events, (event["start"] + event["end"]) / 2)
        if frame:
            lines.append("")
            lines.append("Nearest frame:")
            lines.append(f"`{frame['file']}`")
        lines.append("")

    lines += ["## Long Pauses", ""]
    if pauses:
        for p in pauses:
            lines.append(
                f"- {format_timestamp(p['start'])}–{format_timestamp(p['end'])}: "
                f"{p['duration']:.1f} sek stillhet"
            )
    else:
        lines.append("- Ingen pauser over terskelen ble funnet.")
    lines.append("")

    lines += ["## Fast Segments", ""]
    fast = [e for e in speech if e["wpm"] > DEFAULT_FAST_WPM]
    if fast:
        for e in fast:
            lines.append(
                f"- {format_timestamp(e['start'])}–{format_timestamp(e['end'])}: "
                f"{e['wpm']} ord/min — \"{e['text'][:80]}\""
            )
    else:
        lines.append(f"- Ingen segmenter over {DEFAULT_FAST_WPM:.0f} ord/min.")
    lines.append("")

    lines += ["## Filler Word Segments", ""]
    with_fillers = [e for e in speech if e["filler_count"] > 0]
    if with_fillers:
        for e in with_fillers:
            lines.append(
                f"- {format_timestamp(e['start'])}–{format_timestamp(e['end'])}: "
                f"{', '.join(e['fillers'])} — \"{e['text'][:80]}\""
            )
        lines.append("")
        lines.append(
            "> NB: Dette er *mulige* fyllord. Ord som «ja» og «da» er ofte helt "
            "naturlige — vurder hvert tilfelle i kontekst."
        )
    else:
        lines.append("- Ingen mulige fyllord funnet.")
    lines.append("")

    return "\n".join(lines)


_HTML_STYLE = """
body { font-family: -apple-system, 'Segoe UI', Roboto, sans-serif; max-width: 960px;
       margin: 2rem auto; padding: 0 1rem; color: #1a1a2e; line-height: 1.55; }
h1 { border-bottom: 3px solid #4a5fc1; padding-bottom: .3rem; }
h2 { color: #4a5fc1; margin-top: 2rem; }
.summary { display: flex; flex-wrap: wrap; gap: .8rem; }
.card { background: #f4f5fb; border-radius: 8px; padding: .8rem 1.2rem; min-width: 130px; }
.card b { display: block; font-size: 1.5rem; color: #4a5fc1; }
.segment { border-left: 4px solid #4a5fc1; background: #fafbff; margin: 1rem 0;
           padding: .6rem 1rem; border-radius: 0 8px 8px 0; }
.segment .time { font-weight: 700; color: #4a5fc1; }
.segment .meta { font-size: .85rem; color: #555; }
.pause { border-left-color: #d9822b; }
.fillers { color: #b3541e; }
img.frame { max-width: 180px; border-radius: 6px; margin: .4rem .4rem 0 0; }
.note { background: #fff7e8; border: 1px solid #f0d9a8; border-radius: 8px;
        padding: .6rem 1rem; font-size: .9rem; }
"""


def render_report_html(timeline: dict, video_file: str) -> str:
    summary = timeline["summary_metrics"]
    events = timeline["events"]
    speech = [e for e in events if e["type"] == "speech"]
    obs = _initial_observations(summary, speech)

    parts: list[str] = [
        "<!DOCTYPE html>",
        '<html lang="no"><head><meta charset="utf-8">',
        f"<title>Speech Coach — {html.escape(Path(video_file).name)}</title>",
        f"<style>{_HTML_STYLE}</style></head><body>",
        "<h1>Speech Coach — råanalyse</h1>",
        f"<p>Video: <code>{html.escape(video_file)}</code></p>",
        '<div class="summary">',
        f'<div class="card"><b>{summary["total_words"]}</b>ord totalt</div>',
        f'<div class="card"><b>{summary["average_wpm"]}</b>ord/min snitt</div>',
        f'<div class="card"><b>{summary["total_fillers"]}</b>mulige fyllord</div>',
        f'<div class="card"><b>{summary["number_of_long_pauses"]}</b>lange pauser</div>',
        f'<div class="card"><b>{summary["number_of_frames"]}</b>bilder</div>',
        "</div>",
        "<h2>Første observasjoner</h2><ul>",
    ]
    parts += [f"<li>{html.escape(o)}</li>" for o in obs]
    parts.append("</ul>")
    parts.append(
        '<p class="note">NB: «Mulige fyllord» inkluderer ord som «ja» og «da», '
        "som ofte er helt normale. Vurder hvert tilfelle i kontekst.</p>"
    )
    parts.append("<h2>Tidslinje</h2>")

    for event in events:
        if event["type"] == "speech":
            fillers = (
                f'<span class="fillers"> · mulige fyllord: {html.escape(", ".join(event["fillers"]))}</span>'
                if event["fillers"]
                else ""
            )
            parts.append(
                '<div class="segment">'
                f'<span class="time">{format_timestamp(event["start"])}–{format_timestamp(event["end"])}</span> '
                f'<span class="meta">{event["word_count"]} ord · {event["wpm"]} ord/min{fillers}</span>'
                f"<p>«{html.escape(event['text'])}»</p></div>"
            )
        elif event["type"] == "pause":
            parts.append(
                '<div class="segment pause">'
                f'<span class="time">{format_timestamp(event["start"])}</span> '
                f'<span class="meta">Pause — {event["duration"]:.1f} sekunder</span></div>'
            )

    frames = [e for e in events if e["type"] == "frame"]
    if frames:
        parts.append("<h2>Bilder fra videoen</h2><div>")
        for f in frames:
            parts.append(
                f'<img class="frame" src="{html.escape(f["file"])}" '
                f'alt="Bilde ved {format_timestamp(f["time"])}" '
                f'title="{format_timestamp(f["time"])}">'
            )
        parts.append("</div>")

    parts.append("</body></html>")
    return "\n".join(parts)


def write_reports(timeline: dict, out_dir: Path, video_file: str) -> None:
    (out_dir / "timeline.md").write_text(
        render_timeline_md(timeline, video_file), encoding="utf-8"
    )
    (out_dir / "report.html").write_text(
        render_report_html(timeline, video_file), encoding="utf-8"
    )
