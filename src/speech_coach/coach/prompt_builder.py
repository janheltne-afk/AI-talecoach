"""Bygger system- og brukerprompt for API-baserte coach-leverandører."""

from __future__ import annotations

import json

from ..prompts import COACH_ROLE
from .base import SessionData
from .feedback_schema import empty_feedback

SYSTEM_PROMPT = (
    COACH_ROLE
    + """
Du svarer ALLTID med ett enkelt JSON-objekt og ingenting annet — ingen
innledning, ingen forklaring, ingen markdown utenfor JSON.

Kvalitetskrav til innholdet:
- «top_improvements»: nøyaktig de 3 viktigste tingene å fikse, viktigst først.
- «timestamp_feedback»: minst 3 innslag, hver knyttet til et faktisk tidspunkt
  og en faktisk setning fra transkriptet.
- «punchlines»: minst 5 alternativer.
- «better_openings» og «better_closings»: minst 3 hver.
- «next_practice_plan»: nøyaktig 3 konkrete øvelser.
- «improved_full_script»: et komplett manus, klar til fremføring.
- «stage_directions_script»: samme manus med sceneanvisninger i klammer på egne
  linjer, f.eks. [PAUSE 1 SEKUND], [SE RETT I KAMERA], [LØFT HØYRE HÅND LITT].
- Alle tekster på norsk.
"""
)


def build_user_prompt(session: SessionData, vision: bool) -> str:
    """Tekstdelen av brukermeldingen til modellen."""
    schema_example = json.dumps(empty_feedback(), ensure_ascii=False, indent=2)
    summary = session.timeline["summary_metrics"]

    frame_note = (
        "Vedlagt er stillbilder fra videoen, tatt med faste intervaller. "
        "Bruk dem til kroppsspråk- og håndbruk-rådene, men husk: det er stillbilder "
        "— ikke lat som du ser bevegelse. Bruk formuleringer som «Basert på bildene ...»."
        if vision
        else "Du får IKKE bilder — kun transkript og metrikk. Merk rådene om "
        "kroppsspråk/hender som generelle, og si eksplisitt at analysen var tekstbasert."
    )

    return f"""Her er analysen av taleopptaket mitt.

Nøkkeltall:
{json.dumps(summary, ensure_ascii=False, indent=2)}

{frame_note}

Full tidslinje (transkript, tempo, mulige fyllord, pauser):

{session.timeline_md}

Rå tidslinjedata (JSON):

```json
{json.dumps(session.timeline, ensure_ascii=False)}
```

Svar med ETT JSON-objekt med nøyaktig denne strukturen (fyll inn ekte innhold):

```json
{schema_example}
```"""
