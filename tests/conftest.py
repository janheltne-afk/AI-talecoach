"""Delte fixtures for testene."""

import json
from pathlib import Path

import pytest

from speech_coach import metrics
from speech_coach.timeline import build_timeline, merge_events, write_timeline


@pytest.fixture
def sample_timeline() -> dict:
    speech = [
        metrics.build_speech_event(
            3.2, 7.8, "I dag skal jeg snakke om hvorfor AI ikke hjelper hvis "
            "datagrunnlaget er, ehm, rotete"
        ),
        metrics.build_speech_event(9.5, 14.0, "Altså, det viktigste er på en måte kvalitet"),
    ]
    pauses = metrics.detect_pauses(speech, threshold=1.2)
    frames = [
        {"type": "frame", "time": 0.0, "file": "frames/frame_0000.jpg"},
        {"type": "frame", "time": 2.0, "file": "frames/frame_0002.jpg"},
        {"type": "frame", "time": 4.0, "file": "frames/frame_0004.jpg"},
    ]
    events = merge_events(speech, pauses, frames)
    summary = metrics.summarize(speech, pauses, frames)
    return build_timeline(
        "input/my_speech.mp4",
        events,
        summary,
        language="no",
        model="small",
        frame_interval=2.0,
        pause_threshold=1.2,
    )


@pytest.fixture
def session_dir(tmp_path: Path, sample_timeline: dict) -> Path:
    """En minimal, gyldig sesjonsmappe på disk."""
    write_timeline(sample_timeline, tmp_path)
    (tmp_path / "timeline.md").write_text("# Speech Coach Timeline\n(test)", encoding="utf-8")
    frames = tmp_path / "frames"
    frames.mkdir()
    # Liten gyldig JPEG for base64-testing
    import cv2
    import numpy as np

    ok, buf = cv2.imencode(".jpg", np.zeros((8, 8, 3), dtype=np.uint8))
    assert ok
    for name in ("frame_0000.jpg", "frame_0002.jpg", "frame_0004.jpg"):
        (frames / name).write_bytes(buf.tobytes())
    return tmp_path
