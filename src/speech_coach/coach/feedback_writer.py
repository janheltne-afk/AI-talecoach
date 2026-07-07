"""Skriver feedback-filene: json, md, html, manus og treningsplan."""

from __future__ import annotations

import html
import json
from pathlib import Path

from .feedback_schema import SCORE_KEYS


def _md_list(items: list, empty: str = "- (ingen)") -> list[str]:
    return [f"- {item}" for item in items] if items else [empty]


def render_feedback_md(feedback: dict, mode_note: str) -> str:
    lines: list[str] = ["# AI Speech Coach Feedback", ""]

    lines += ["## Main Message", "", feedback["main_message"] or "(ikke oppgitt)", ""]
    lines += ["## Overall Impression", "", feedback["overall_summary"] or "(ikke oppgitt)", ""]

    lines += ["## Scores", ""]
    lines.append("| Kategori | Poeng (0–10) |")
    lines.append("|---|---|")
    for key in SCORE_KEYS:
        lines.append(f"| {key} | {feedback['scores'].get(key, 0)} |")
    lines.append("")

    lines += ["## Top 3 Fixes", ""]
    for i, item in enumerate(feedback["top_improvements"][:3], 1):
        lines.append(f"{i}. {item}")
    if not feedback["top_improvements"]:
        lines.append("- (ingen)")
    lines.append("")

    lines += ["## Strengths", ""] + _md_list(feedback["strengths"]) + [""]
    lines += ["## Weaknesses", ""] + _md_list(feedback["weaknesses"]) + [""]

    lines += ["## Script Changes", ""]
    for change in feedback["script_changes"]:
        lines.append(f"### {change.get('section', 'ukjent del')}")
        lines.append("")
        lines.append(f"- **Original:** {change.get('original', '')}")
        lines.append(f"- **Problem:** {change.get('problem', '')}")
        lines.append(f"- **Forbedret:** {change.get('improved_version', '')}")
        lines.append(f"- **Hvorfor:** {change.get('reason', '')}")
        lines.append("")
    if not feedback["script_changes"]:
        lines += ["- (ingen)", ""]

    lines += ["## Body Language Changes", ""]
    for change in feedback["body_language_changes"]:
        lines.append(f"### {change.get('timestamp', '–')}")
        lines.append("")
        lines.append(f"- **Observasjon:** {change.get('observation', '')}")
        lines.append(f"- **Endring:** {change.get('recommended_change', '')}")
        lines.append(f"- **Hvorfor:** {change.get('reason', '')}")
        lines.append(f"- **Øvelse:** {change.get('practice_drill', '')}")
        lines.append("")
    if not feedback["body_language_changes"]:
        lines += ["- (ingen)", ""]

    lines += ["## Hand Usage Changes", ""]
    for change in feedback["hand_usage_changes"]:
        lines.append(f"### {change.get('timestamp', '–')}")
        lines.append("")
        lines.append(f"- **Observasjon:** {change.get('observation', '')}")
        lines.append(f"- **Endring:** {change.get('recommended_change', '')}")
        lines.append(f"- **Eksempel:** {change.get('example', '')}")
        lines.append("")
    if not feedback["hand_usage_changes"]:
        lines += ["- (ingen)", ""]

    lines += ["## Timestamp Coaching", ""]
    for item in feedback["timestamp_feedback"]:
        lines.append(f"### {item.get('start', '?')}–{item.get('end', '?')} · {item.get('category', '')}")
        lines.append("")
        lines.append(f"- **Original:** «{item.get('original_text', '')}»")
        lines.append(f"- **Problem:** {item.get('issue', '')}")
        lines.append(f"- **Hvorfor det betyr noe:** {item.get('why_it_matters', '')}")
        lines.append(f"- **Omskrevet:** «{item.get('script_rewrite', '')}»")
        for label, key in [
            ("Levering", "delivery_instruction"),
            ("Kroppsspråk", "body_language_instruction"),
            ("Hender", "hand_usage_instruction"),
            ("Pause", "pause_instruction"),
            ("Energi", "energy_instruction"),
        ]:
            if item.get(key):
                lines.append(f"- **{label}:** {item[key]}")
        lines.append("")
    if not feedback["timestamp_feedback"]:
        lines += ["- (ingen)", ""]

    lines += ["## Better Opening Options", ""] + _md_list(feedback["better_openings"]) + [""]
    lines += ["## Punchline Options", ""] + _md_list(feedback["punchlines"]) + [""]
    lines += ["## Better Closing Options", ""] + _md_list(feedback["better_closings"]) + [""]

    lines += ["## Improved Full Script", "", feedback["improved_full_script"] or "(ikke oppgitt)", ""]
    lines += ["## Script With Stage Directions", "",
              feedback["stage_directions_script"] or "(ikke oppgitt)", ""]

    lines += ["## Next Practice Plan", ""]
    for i, drill in enumerate(feedback["next_practice_plan"], 1):
        lines.append(f"{i}. {drill}")
    if not feedback["next_practice_plan"]:
        lines.append("- (ingen)")
    lines.append("")

    lines += [
        "## Limitations",
        "",
        f"- {mode_note}",
        "- Kroppsspråk- og håndanalyse er basert på stillbilder, ikke faktisk bevegelse.",
        "- «Mulige fyllord» inkluderer ord som «ja» og «da» som ofte er helt normale.",
        "- AI-tilbakemelding er forslag — bruk skjønn og behold din egen stemme.",
        "",
    ]
    return "\n".join(lines)


_HTML_STYLE = """
body { font-family: -apple-system, 'Segoe UI', Roboto, sans-serif; max-width: 960px;
       margin: 2rem auto; padding: 0 1rem; color: #1a1a2e; line-height: 1.55; }
h1 { border-bottom: 3px solid #2e8b57; padding-bottom: .3rem; }
h2 { color: #2e8b57; margin-top: 2rem; }
.scores { display: flex; flex-wrap: wrap; gap: .8rem; }
.score { background: #f0f7f2; border-radius: 8px; padding: .7rem 1rem; min-width: 110px;
         text-align: center; }
.score b { display: block; font-size: 1.6rem; color: #2e8b57; }
.fix { background: #fff7e8; border-left: 4px solid #d9822b; padding: .6rem 1rem;
       margin: .5rem 0; border-radius: 0 8px 8px 0; }
.item { border-left: 4px solid #2e8b57; background: #fafdfb; margin: 1rem 0;
        padding: .6rem 1rem; border-radius: 0 8px 8px 0; }
.item .head { font-weight: 700; color: #2e8b57; }
pre.script { background: #f4f5fb; border-radius: 8px; padding: 1rem;
             white-space: pre-wrap; font-family: Georgia, serif; font-size: 1.02rem; }
pre.script .dir { color: #b3541e; font-family: monospace; }
img.frame { max-width: 160px; border-radius: 6px; margin: .3rem .3rem 0 0; }
.note { background: #fff7e8; border: 1px solid #f0d9a8; border-radius: 8px;
        padding: .6rem 1rem; font-size: .9rem; }
"""


def _esc(value) -> str:
    return html.escape(str(value or ""))


def render_feedback_html(feedback: dict, mode_note: str, frame_files: list[str]) -> str:
    p: list[str] = [
        "<!DOCTYPE html>",
        '<html lang="no"><head><meta charset="utf-8">',
        "<title>AI Speech Coach — tilbakemelding</title>",
        f"<style>{_HTML_STYLE}</style></head><body>",
        "<h1>AI Speech Coach — tilbakemelding</h1>",
        f"<h2>Hovedbudskap</h2><p>{_esc(feedback['main_message'])}</p>",
        f"<h2>Helhetsinntrykk</h2><p>{_esc(feedback['overall_summary'])}</p>",
        "<h2>Poengsummer</h2>",
        '<div class="scores">',
    ]
    for key in SCORE_KEYS:
        p.append(f'<div class="score"><b>{feedback["scores"].get(key, 0)}</b>{_esc(key)}</div>')
    p.append("</div>")

    p.append("<h2>Topp 3 å fikse</h2>")
    for i, fix in enumerate(feedback["top_improvements"][:3], 1):
        p.append(f'<div class="fix"><b>{i}.</b> {_esc(fix)}</div>')

    for title, key in [("Styrker", "strengths"), ("Svakheter", "weaknesses")]:
        p.append(f"<h2>{title}</h2><ul>")
        p += [f"<li>{_esc(item)}</li>" for item in feedback[key]] or ["<li>(ingen)</li>"]
        p.append("</ul>")

    p.append("<h2>Tidsstemplet coaching</h2>")
    for item in feedback["timestamp_feedback"]:
        p.append(
            '<div class="item">'
            f'<div class="head">{_esc(item.get("start"))}–{_esc(item.get("end"))} · '
            f'{_esc(item.get("category"))}</div>'
            f"<p><i>«{_esc(item.get('original_text'))}»</i></p>"
            f"<p><b>Problem:</b> {_esc(item.get('issue'))}<br>"
            f"<b>Hvorfor:</b> {_esc(item.get('why_it_matters'))}<br>"
            f"<b>Omskrevet:</b> «{_esc(item.get('script_rewrite'))}»<br>"
            f"<b>Levering:</b> {_esc(item.get('delivery_instruction'))}<br>"
            f"<b>Kroppsspråk:</b> {_esc(item.get('body_language_instruction'))}<br>"
            f"<b>Hender:</b> {_esc(item.get('hand_usage_instruction'))}</p></div>"
        )

    p.append("<h2>Manusendringer</h2>")
    for change in feedback["script_changes"]:
        p.append(
            '<div class="item">'
            f'<div class="head">{_esc(change.get("section"))}</div>'
            f"<p><b>Original:</b> {_esc(change.get('original'))}<br>"
            f"<b>Problem:</b> {_esc(change.get('problem'))}<br>"
            f"<b>Forbedret:</b> {_esc(change.get('improved_version'))}<br>"
            f"<b>Hvorfor:</b> {_esc(change.get('reason'))}</p></div>"
        )

    p.append("<h2>Kroppsspråk</h2>")
    for change in feedback["body_language_changes"]:
        p.append(
            '<div class="item">'
            f'<div class="head">{_esc(change.get("timestamp"))}</div>'
            f"<p><b>Observasjon:</b> {_esc(change.get('observation'))}<br>"
            f"<b>Endring:</b> {_esc(change.get('recommended_change'))}<br>"
            f"<b>Hvorfor:</b> {_esc(change.get('reason'))}<br>"
            f"<b>Øvelse:</b> {_esc(change.get('practice_drill'))}</p></div>"
        )

    p.append("<h2>Håndbruk</h2>")
    for change in feedback["hand_usage_changes"]:
        p.append(
            '<div class="item">'
            f'<div class="head">{_esc(change.get("timestamp"))}</div>'
            f"<p><b>Observasjon:</b> {_esc(change.get('observation'))}<br>"
            f"<b>Endring:</b> {_esc(change.get('recommended_change'))}<br>"
            f"<b>Eksempel:</b> {_esc(change.get('example'))}</p></div>"
        )

    for title, key in [
        ("Bedre åpninger", "better_openings"),
        ("Punchline-alternativer", "punchlines"),
        ("Bedre avslutninger", "better_closings"),
    ]:
        p.append(f"<h2>{title}</h2><ul>")
        p += [f"<li>{_esc(item)}</li>" for item in feedback[key]] or ["<li>(ingen)</li>"]
        p.append("</ul>")

    if frame_files:
        p.append("<h2>Utvalgte bilder</h2><div>")
        p += [f'<img class="frame" src="{_esc(f)}" alt="{_esc(f)}">' for f in frame_files]
        p.append("</div>")

    p.append("<h2>Forbedret manus</h2>")
    p.append(f'<pre class="script">{_esc(feedback["improved_full_script"])}</pre>')

    p.append("<h2>Manus med sceneanvisninger</h2>")
    stage = _esc(feedback["stage_directions_script"])
    stage = stage.replace("[", '<span class="dir">[').replace("]", "]</span>")
    p.append(f'<pre class="script">{stage}</pre>')

    p.append("<h2>Treningsplan</h2><ol>")
    p += [f"<li>{_esc(d)}</li>" for d in feedback["next_practice_plan"]]
    p.append("</ol>")

    p.append(f'<p class="note">{_esc(mode_note)} Kroppsspråkråd er basert på stillbilder — '
             "ikke faktisk bevegelsesanalyse.</p>")
    p.append("</body></html>")
    return "\n".join(p)


def write_feedback_files(
    feedback: dict,
    session_dir: Path,
    mode_note: str,
    frame_files: list[str] | None = None,
) -> list[Path]:
    """Skriver alle utdatafiler og returnerer stiene."""
    written: list[Path] = []

    def write(name: str, content: str) -> None:
        path = session_dir / name
        path.write_text(content, encoding="utf-8")
        written.append(path)

    write("feedback.json", json.dumps(feedback, ensure_ascii=False, indent=2))
    write("feedback.md", render_feedback_md(feedback, mode_note))
    write("feedback.html", render_feedback_html(feedback, mode_note, frame_files or []))
    write(
        "improved_script.md",
        "# Forbedret manus\n\n" + (feedback["improved_full_script"] or "(ikke oppgitt)") + "\n",
    )
    write(
        "stage_directions_script.md",
        "# Manus med sceneanvisninger\n\n"
        + (feedback["stage_directions_script"] or "(ikke oppgitt)")
        + "\n",
    )
    plan_lines = [f"{i}. {d}" for i, d in enumerate(feedback["next_practice_plan"], 1)]
    write(
        "next_practice_plan.md",
        "# Treningsplan til neste opptak\n\n" + ("\n".join(plan_lines) or "(ingen)") + "\n",
    )
    return written
