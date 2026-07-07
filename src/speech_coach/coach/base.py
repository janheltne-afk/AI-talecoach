"""Basisklasser for AI-coach-leverandører."""

from __future__ import annotations

import base64
from abc import ABC, abstractmethod
from dataclasses import dataclass, field
from pathlib import Path

from ..config import MAX_VISION_FRAMES
from ..errors import SessionNotFoundError
from ..timeline import load_timeline


@dataclass
class SessionData:
    """Alt en leverandør trenger fra en analysert sesjonsmappe."""

    session_dir: Path
    timeline: dict
    timeline_md: str
    frame_paths: list[Path] = field(default_factory=list)

    @classmethod
    def load(cls, session_dir: Path) -> "SessionData":
        session_dir = Path(session_dir)
        if not session_dir.is_dir():
            raise SessionNotFoundError(
                f"Sesjonsmappen {session_dir} finnes ikke. Kjør analyze først."
            )
        timeline = load_timeline(session_dir)
        md_path = session_dir / "timeline.md"
        timeline_md = md_path.read_text(encoding="utf-8") if md_path.exists() else ""

        frames = sorted((session_dir / "frames").glob("frame_*.jpg"))
        # Jevnt utvalg av bilder til vision-modeller
        if len(frames) > MAX_VISION_FRAMES:
            step = len(frames) / MAX_VISION_FRAMES
            frames = [frames[int(i * step)] for i in range(MAX_VISION_FRAMES)]
        return cls(
            session_dir=session_dir,
            timeline=timeline,
            timeline_md=timeline_md,
            frame_paths=frames,
        )

    def frames_base64(self) -> list[tuple[str, str]]:
        """[(filnavn, base64-jpeg), ...] for de utvalgte bildene."""
        result = []
        for path in self.frame_paths:
            data = base64.standard_b64encode(path.read_bytes()).decode("utf-8")
            result.append((path.name, data))
        return result


class CoachProvider(ABC):
    """En leverandør tar sesjonsdata og returnerer validert feedback (dict)."""

    name: str = "base"
    supports_vision: bool = False

    def __init__(self, model: str | None = None):
        self.model = model

    @abstractmethod
    def get_feedback(self, session: SessionData) -> dict:
        """Returnerer et feedback-objekt som følger feedback_schema."""

    def analysis_mode_note(self, session: SessionData) -> str:
        if self.supports_vision and session.frame_paths:
            return (
                f"Analysen brukte transkript, metrikk og {len(session.frame_paths)} "
                "stillbilder fra videoen."
            )
        return (
            "Analysen brukte KUN tekst (transkript og metrikk) — ingen bilder ble sendt. "
            "Råd om kroppsspråk og hender er derfor generelle."
        )
