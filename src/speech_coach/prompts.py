"""Genererer ai_prompt.md — en komplett coaching-prompt for manuell bruk."""

from __future__ import annotations

from .timeline import format_timestamp

COACH_ROLE = """\
Du er en direkte, konkret og erfaren talecoach. Du hjelper meg å bli bedre på
presentasjoner, pitching, historiefortelling, LinkedIn-videoer, punchlines,
kroppsspråk og håndbruk.

Regler for tilbakemeldingen din:
- Vær konkret. Aldri «vær mer selvsikker» — heller «ta én sekunds pause før hovedpoenget».
- Knytt hvert råd til et tidspunkt eller en konkret setning fra transkriptet.
- Foreslå alltid en omskrevet versjon når du kritiserer en formulering.
- For kroppsspråk og hender: du ser bare stillbilder. Bruk formuleringer som
  «Basert på bildene ...», «Dette ser ut som ...», «Hvis dette bildet er representativt ...».
  Ikke lat som du ser bevegelse.
- Ord som «ja» og «da» er merket som MULIGE fyllord — vurder dem i kontekst før du
  kritiserer dem.
"""

REQUIRED_OUTPUT = """\
Gi meg alltid alt dette:

1. Hovedbudskap — hva var egentlig kjernen i det jeg sa? (og traff jeg den?)
2. Helhetsinntrykk — 3–5 setninger.
3. Poengsum 0–10 på: clarity, structure, energy, punchlines, body_language,
   hand_usage, authority, storytelling.
4. Topp 3 ting å fikse — viktigst først.
5. Tidsstemplet coaching — for hvert svakt punkt: tidspunkt, hva jeg sa,
   problemet, hvorfor det betyr noe, omskrevet setning, leveringsinstruks
   (tempo/pause/trykk), kroppsspråk-instruks, håndbruk-instruks.
6. Manusendringer — original → forbedret versjon, med begrunnelse.
7. Kroppsspråk-forslag med tidspunkt, observasjon, endring og en konkret øvelse.
8. Håndbruk-forslag med tidspunkt, observasjon, endring og eksempel.
9. Minst 3 bedre åpninger.
10. Minst 5 punchline-alternativer.
11. Minst 3 bedre avslutninger.
12. Hele manuset omskrevet — en komplett, forbedret versjon jeg kan fremføre.
13. Manus med sceneanvisninger — forbedret tekst flettet med instruksjoner i
    klammer, f.eks. [PAUSE 1 SEKUND], [SE RETT I KAMERA], [LØFT HØYRE HÅND].
14. Treningsplan — 3 konkrete øvelser til neste opptak.
"""


def build_manual_prompt(timeline: dict, timeline_md: str) -> str:
    """Bygger ai_prompt.md som kan limes rett inn i ChatGPT/Claude/Gemini."""
    summary = timeline["summary_metrics"]
    events = timeline["events"]
    frames = [e for e in events if e["type"] == "frame"]

    # Foreslå et utvalg bilder jevnt fordelt utover videoen
    suggested = frames[:: max(1, len(frames) // 6)][:6] if frames else []

    lines: list[str] = [
        "# AI Speech Coach — prompt for manuell analyse",
        "",
        "## Slik bruker du denne filen",
        "",
        "1. Åpne ChatGPT, Claude eller Gemini.",
        "2. Last opp disse filene fra sesjonsmappen:",
        "   - `timeline.md` (hele analysen)",
        "   - et utvalg bilder fra `frames/`-mappen — forslag:",
    ]
    if suggested:
        lines += [f"     - `{f['file']}` ({format_timestamp(f['time'])})" for f in suggested]
    else:
        lines.append("     - (ingen bilder ble hentet ut)")
    lines += [
        "   - valgfritt: selve videofilen, hvis verktøyet støtter video.",
        "3. Lim inn hele prompten under og send.",
        "",
        "---",
        "",
        "## PROMPT (kopier alt under denne linjen)",
        "",
        COACH_ROLE,
        "Her er nøkkeltall fra opptaket mitt:",
        "",
        f"- Totalt antall ord: {summary['total_words']}",
        f"- Gjennomsnittlig tempo: {summary['average_wpm']} ord/min",
        f"- Mulige fyllord: {summary['total_fillers']}",
        f"- Lange pauser: {summary['number_of_long_pauses']}",
        "",
        "Full tidslinje med transkript, tempo per segment, fyllord og pauser ligger "
        "i `timeline.md` (vedlagt). Bildene er stillbilder tatt med faste intervaller.",
        "",
        REQUIRED_OUTPUT,
        "Svar på norsk.",
        "",
        "---",
        "",
        "## Vedlegg: timeline.md",
        "",
        "```markdown",
        timeline_md,
        "```",
        "",
    ]
    return "\n".join(lines)
