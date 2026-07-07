"""Talemetrikk: ordtelling, taletempo (WPM), mulige fyllord og pauser."""

from __future__ import annotations

import re

from .config import DEFAULT_FILLER_WORDS, DEFAULT_PAUSE_THRESHOLD

_WORD_RE = re.compile(r"[\wæøåÆØÅ]+(?:['-][\wæøåÆØÅ]+)*", re.UNICODE)


def count_words(text: str) -> int:
    return len(_WORD_RE.findall(text))


def words_per_minute(word_count: int, duration_seconds: float) -> float:
    if duration_seconds <= 0:
        return 0.0
    return round(word_count / duration_seconds * 60.0, 1)


def find_fillers(text: str, filler_words: list[str] | None = None) -> list[str]:
    """Finner mulige fyllord i teksten (også flerords-uttrykk som «på en måte»).

    Returnerer hvert funn (med gjentakelser), i den rekkefølgen de står i teksten.
    NB: «ja» og «da» er ofte helt normale ord — dette er MULIGE fyllord.
    """
    fillers = filler_words if filler_words is not None else DEFAULT_FILLER_WORDS
    lowered = text.lower()
    found: list[tuple[int, str]] = []
    consumed: list[tuple[int, int]] = []

    # Lengste uttrykk først, slik at «på en måte» ikke også treffer som «på».
    for filler in sorted(fillers, key=len, reverse=True):
        pattern = re.compile(
            r"(?<![\wæøåÆØÅ])" + re.escape(filler.lower()) + r"(?![\wæøåÆØÅ])"
        )
        for match in pattern.finditer(lowered):
            span = (match.start(), match.end())
            if any(span[0] < c_end and span[1] > c_start for c_start, c_end in consumed):
                continue  # allerede dekket av et lengre uttrykk
            consumed.append(span)
            found.append((match.start(), filler))

    return [filler for _, filler in sorted(found)]


def build_speech_event(
    start: float, end: float, text: str, filler_words: list[str] | None = None
) -> dict:
    """Bygger et speech-event slik det skal ligge i tidslinjen."""
    duration = round(end - start, 3)
    word_count = count_words(text)
    fillers = find_fillers(text, filler_words)
    return {
        "type": "speech",
        "start": round(start, 3),
        "end": round(end, 3),
        "duration": duration,
        "text": text,
        "word_count": word_count,
        "wpm": words_per_minute(word_count, duration),
        "filler_count": len(fillers),
        "fillers": fillers,
    }


def detect_pauses(
    segments: list[dict], threshold: float = DEFAULT_PAUSE_THRESHOLD
) -> list[dict]:
    """Finner pauser mellom talesegmenter som varer >= threshold sekunder.

    `segments` må ha "start" og "end" og være (eller bli) sortert på start.
    """
    events: list[dict] = []
    ordered = sorted(segments, key=lambda s: s["start"])
    for prev, nxt in zip(ordered, ordered[1:]):
        gap = nxt["start"] - prev["end"]
        if gap >= threshold:
            events.append(
                {
                    "type": "pause",
                    "start": round(prev["end"], 3),
                    "end": round(nxt["start"], 3),
                    "duration": round(gap, 3),
                }
            )
    return events


def summarize(
    speech_events: list[dict],
    pause_events: list[dict],
    frame_events: list[dict],
) -> dict:
    """Beregner summary_metrics for timeline.json."""
    total_words = sum(e["word_count"] for e in speech_events)
    total_speech_time = round(sum(e["duration"] for e in speech_events), 1)
    return {
        "total_words": total_words,
        "total_speech_time": total_speech_time,
        "average_wpm": words_per_minute(total_words, total_speech_time),
        "total_fillers": sum(e["filler_count"] for e in speech_events),
        "number_of_long_pauses": len(pause_events),
        "number_of_frames": len(frame_events),
    }
