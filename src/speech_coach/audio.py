"""Lydekstraksjon fra video med ffmpeg."""

from __future__ import annotations

import shutil
import subprocess
from pathlib import Path

from .errors import FfmpegMissingError, SpeechCoachError


def ensure_ffmpeg() -> None:
    if shutil.which("ffmpeg") is None:
        raise FfmpegMissingError(
            "ffmpeg ble ikke funnet. Installer det først:\n"
            "  macOS:   brew install ffmpeg\n"
            "  Ubuntu:  sudo apt install ffmpeg\n"
            "  Windows: winget install ffmpeg  (eller last ned fra ffmpeg.org)"
        )


def extract_audio(video_path: Path, out_wav: Path) -> Path:
    """Ekstraherer mono 16 kHz WAV (formatet faster-whisper forventer)."""
    ensure_ffmpeg()
    out_wav.parent.mkdir(parents=True, exist_ok=True)
    cmd = [
        "ffmpeg",
        "-y",
        "-i",
        str(video_path),
        "-vn",
        "-acodec",
        "pcm_s16le",
        "-ar",
        "16000",
        "-ac",
        "1",
        str(out_wav),
    ]
    result = subprocess.run(cmd, capture_output=True, text=True)
    if result.returncode != 0:
        raise SpeechCoachError(
            f"ffmpeg klarte ikke å hente lyd fra {video_path.name}.\n"
            f"Sjekk at filen er en gyldig videofil med lydspor.\n"
            f"ffmpeg sa: {result.stderr.strip().splitlines()[-1] if result.stderr else 'ukjent feil'}"
        )
    return out_wav


def probe_duration(media_path: Path) -> float:
    """Varighet i sekunder via ffprobe."""
    ensure_ffmpeg()
    cmd = [
        "ffprobe",
        "-v",
        "error",
        "-show_entries",
        "format=duration",
        "-of",
        "default=noprint_wrappers=1:nokey=1",
        str(media_path),
    ]
    result = subprocess.run(cmd, capture_output=True, text=True)
    try:
        return float(result.stdout.strip())
    except ValueError:
        raise SpeechCoachError(f"Klarte ikke å lese varigheten til {media_path.name}.")
