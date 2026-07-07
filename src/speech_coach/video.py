"""Bildeekstraksjon fra video med OpenCV."""

from __future__ import annotations

from pathlib import Path

from .errors import SpeechCoachError


def extract_frames(
    video_path: Path, frames_dir: Path, interval: float = 2.0
) -> list[dict]:
    """Lagrer ett bilde hvert `interval` sekund som frames/frame_XXXX.jpg.

    Filnavnet er tidspunktet i hele sekunder, null-paddet til 4 siffer
    (frame_0000.jpg, frame_0002.jpg, ...). Returnerer frame-events for tidslinjen.
    """
    import cv2  # importert her så resten av pakken virker uten OpenCV

    cap = cv2.VideoCapture(str(video_path))
    if not cap.isOpened():
        raise SpeechCoachError(
            f"OpenCV klarte ikke å åpne {video_path.name}. "
            "Sjekk at filen er en gyldig videofil (mp4/mov/webm)."
        )

    fps = cap.get(cv2.CAP_PROP_FPS) or 0.0
    frame_count = cap.get(cv2.CAP_PROP_FRAME_COUNT) or 0.0
    duration = frame_count / fps if fps > 0 else 0.0

    frames_dir.mkdir(parents=True, exist_ok=True)
    events: list[dict] = []
    t = 0.0
    while duration == 0.0 or t <= duration:
        cap.set(cv2.CAP_PROP_POS_MSEC, t * 1000.0)
        ok, frame = cap.read()
        if not ok:
            break
        filename = f"frame_{int(round(t)):04d}.jpg"
        cv2.imwrite(str(frames_dir / filename), frame)
        events.append({"type": "frame", "time": round(t, 3), "file": f"frames/{filename}"})
        t += interval
        if duration == 0.0 and len(events) > 10000:
            break  # sikkerhetsventil hvis varighet ikke kunne leses
    cap.release()

    if not events:
        raise SpeechCoachError(
            f"Fikk ikke hentet noen bilder fra {video_path.name}. "
            "Videoen kan være tom eller i et format OpenCV ikke støtter."
        )
    return events
