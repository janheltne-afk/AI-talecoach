"""Bygging og lagring av tidslinjen (timeline.json / timeline.jsonl)."""

from __future__ import annotations

import json
from datetime import datetime, timezone
from pathlib import Path

from .errors import SessionNotFoundError


def format_timestamp(seconds: float) -> str:
    """72.5 -> «01:12». Over en time: «1:01:12»."""
    total = int(round(seconds))
    h, rest = divmod(total, 3600)
    m, s = divmod(rest, 60)
    if h:
        return f"{h}:{m:02d}:{s:02d}"
    return f"{m:02d}:{s:02d}"


def merge_events(
    speech_events: list[dict],
    pause_events: list[dict],
    frame_events: list[dict],
) -> list[dict]:
    """Fletter alle events kronologisk (frames bruker "time" som starttid)."""

    def sort_key(event: dict) -> float:
        return event.get("start", event.get("time", 0.0))

    return sorted(speech_events + pause_events + frame_events, key=sort_key)


def build_timeline(
    video_file: str,
    events: list[dict],
    summary_metrics: dict,
    *,
    language: str,
    model: str,
    frame_interval: float,
    pause_threshold: float,
) -> dict:
    return {
        "metadata": {
            "video_file": video_file,
            "created_at": datetime.now(timezone.utc).isoformat(),
            "language": language,
            "model": model,
            "frame_interval": frame_interval,
            "pause_threshold": pause_threshold,
        },
        "summary_metrics": summary_metrics,
        "events": events,
    }


def write_timeline(timeline: dict, out_dir: Path) -> None:
    (out_dir / "timeline.json").write_text(
        json.dumps(timeline, ensure_ascii=False, indent=2), encoding="utf-8"
    )
    with (out_dir / "timeline.jsonl").open("w", encoding="utf-8") as f:
        for event in timeline["events"]:
            f.write(json.dumps(event, ensure_ascii=False) + "\n")


def load_timeline(session_dir: Path) -> dict:
    path = session_dir / "timeline.json"
    if not path.exists():
        raise SessionNotFoundError(
            f"Fant ingen timeline.json i {session_dir}.\n"
            f"Kjør analyze først:\n"
            f"  python -m speech_coach.cli analyze input/min_video.mp4 --out {session_dir}"
        )
    try:
        return json.loads(path.read_text(encoding="utf-8"))
    except json.JSONDecodeError as exc:
        raise SessionNotFoundError(
            f"timeline.json i {session_dir} er korrupt ({exc}). Kjør analyze på nytt."
        ) from exc


def nearest_frame(events: list[dict], time_point: float) -> dict | None:
    frames = [e for e in events if e.get("type") == "frame"]
    if not frames:
        return None
    return min(frames, key=lambda f: abs(f["time"] - time_point))
