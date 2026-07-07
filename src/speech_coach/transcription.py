"""Transkribering med faster-whisper."""

from __future__ import annotations

from pathlib import Path

from .errors import TranscriptionError


def transcribe(
    audio_path: Path, model_name: str = "small", language: str = "no"
) -> list[dict]:
    """Transkriberer WAV-fil og returnerer råsegmenter:

    [{"start": 3.2, "end": 7.8, "text": "..."}, ...]
    """
    try:
        from faster_whisper import WhisperModel
    except ImportError as exc:
        raise TranscriptionError(
            "faster-whisper er ikke installert. Kjør: pip install -r requirements.txt"
        ) from exc

    try:
        model = WhisperModel(model_name, device="cpu", compute_type="int8")
    except Exception as exc:
        raise TranscriptionError(
            f"Klarte ikke å laste whisper-modellen '{model_name}'. "
            f"Sjekk internettforbindelsen (modellen lastes ned første gang) "
            f"og at modellnavnet er gyldig (tiny/base/small/medium/large-v3).\n"
            f"Feil: {exc}"
        ) from exc

    try:
        segments, _info = model.transcribe(
            str(audio_path),
            language=language,
            vad_filter=True,
        )
        result = []
        for seg in segments:
            text = seg.text.strip()
            if not text:
                continue
            result.append(
                {
                    "start": round(float(seg.start), 3),
                    "end": round(float(seg.end), 3),
                    "text": text,
                }
            )
        return result
    except Exception as exc:
        raise TranscriptionError(f"Transkriberingen feilet: {exc}") from exc
