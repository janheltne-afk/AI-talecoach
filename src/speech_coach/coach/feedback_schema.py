"""Skjema for strukturert tilbakemelding fra AI-coachen."""

from __future__ import annotations

import json
import re

from ..errors import ProviderError

SCORE_KEYS = [
    "clarity",
    "structure",
    "energy",
    "punchlines",
    "body_language",
    "hand_usage",
    "authority",
    "storytelling",
]

TIMESTAMP_FEEDBACK_KEYS = [
    "start",
    "end",
    "category",
    "original_text",
    "issue",
    "why_it_matters",
    "script_rewrite",
    "delivery_instruction",
    "body_language_instruction",
    "hand_usage_instruction",
    "pause_instruction",
    "energy_instruction",
]


def empty_feedback() -> dict:
    """Et komplett, tomt feedback-objekt med alle nøkler på plass."""
    return {
        "overall_summary": "",
        "main_message": "",
        "scores": {key: 0 for key in SCORE_KEYS},
        "strengths": [],
        "weaknesses": [],
        "top_improvements": [],
        "timestamp_feedback": [],
        "script_changes": [],
        "body_language_changes": [],
        "hand_usage_changes": [],
        "better_openings": [],
        "punchlines": [],
        "better_closings": [],
        "improved_full_script": "",
        "stage_directions_script": "",
        "next_practice_plan": [],
    }


def extract_json(text: str) -> dict:
    """Henter ut første JSON-objekt fra en modellrespons.

    Tåler ```json-blokker og tekst før/etter objektet.
    """
    stripped = text.strip()
    fence = re.search(r"```(?:json)?\s*(\{.*?\})\s*```", stripped, re.DOTALL)
    if fence:
        stripped = fence.group(1)
    else:
        start = stripped.find("{")
        end = stripped.rfind("}")
        if start == -1 or end == -1 or end <= start:
            raise ProviderError(
                "AI-svaret inneholdt ikke gyldig JSON. "
                "Prøv igjen, eller bruk --provider manual og lim inn prompten selv."
            )
        stripped = stripped[start : end + 1]
    try:
        parsed = json.loads(stripped)
    except json.JSONDecodeError as exc:
        raise ProviderError(
            f"Klarte ikke å tolke JSON fra AI-svaret ({exc}). "
            "Prøv igjen, eller bruk --provider manual."
        ) from exc
    if not isinstance(parsed, dict):
        raise ProviderError("AI-svaret var gyldig JSON, men ikke et objekt.")
    return parsed


def validate_feedback(raw: dict) -> dict:
    """Normaliserer et AI-svar mot skjemaet.

    Manglende nøkler fylles inn med tomme verdier, scores klippes til 0–10,
    og feil typer rettes der det er trygt. Ukjente nøkler beholdes ikke.
    """
    result = empty_feedback()

    for key in ("overall_summary", "main_message", "improved_full_script",
                "stage_directions_script"):
        value = raw.get(key, "")
        result[key] = value if isinstance(value, str) else str(value or "")

    scores = raw.get("scores") or {}
    if isinstance(scores, dict):
        for score_key in SCORE_KEYS:
            value = scores.get(score_key, 0)
            try:
                result["scores"][score_key] = max(0, min(10, int(round(float(value)))))
            except (TypeError, ValueError):
                result["scores"][score_key] = 0

    for key in ("strengths", "weaknesses", "top_improvements", "better_openings",
                "punchlines", "better_closings", "next_practice_plan"):
        value = raw.get(key, [])
        if isinstance(value, list):
            result[key] = [v if isinstance(v, str) else json.dumps(v, ensure_ascii=False)
                           for v in value]

    for key in ("timestamp_feedback", "script_changes", "body_language_changes",
                "hand_usage_changes"):
        value = raw.get(key, [])
        if isinstance(value, list):
            result[key] = [item for item in value if isinstance(item, dict)]

    return result
