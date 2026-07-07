"""Konfigurasjon og standardverdier for speech_coach."""

from __future__ import annotations

from dataclasses import dataclass, field

DEFAULT_LANGUAGE = "no"
DEFAULT_WHISPER_MODEL = "small"
DEFAULT_FRAME_INTERVAL = 2.0  # sekunder mellom hvert bilde
DEFAULT_PAUSE_THRESHOLD = 1.2  # sekunder stillhet som regnes som pause
DEFAULT_FAST_WPM = 170.0  # over dette regnes segmentet som raskt
DEFAULT_SLOW_WPM = 90.0  # under dette regnes segmentet som tregt
MAX_VISION_FRAMES = 6  # maks antall bilder som sendes til AI-leverandører

# Mulige norske fyllord. NB: "ja" og "da" er ofte helt normale ord —
# de telles bare som MULIGE fyllord og skal aldri presenteres som feil i seg selv.
DEFAULT_FILLER_WORDS: list[str] = [
    "eh",
    "ehm",
    "øh",
    "altså",
    "liksom",
    "på en måte",
    "ikke sant",
    "sånn",
    "egentlig",
    "ja",
    "okei",
    "vel",
    "da",
]


@dataclass
class AnalyzeConfig:
    """Innstillinger for `analyze`-kommandoen."""

    language: str = DEFAULT_LANGUAGE
    whisper_model: str = DEFAULT_WHISPER_MODEL
    frame_interval: float = DEFAULT_FRAME_INTERVAL
    pause_threshold: float = DEFAULT_PAUSE_THRESHOLD
    filler_words: list[str] = field(default_factory=lambda: list(DEFAULT_FILLER_WORDS))
