"""Manual-leverandøren: lager en høykvalitets prompt i stedet for å kalle et API.

Dette er standardmodusen og fungerer alltid, uten API-nøkler.
"""

from __future__ import annotations

from ...prompts import build_manual_prompt
from ..base import CoachProvider, SessionData


class ManualProvider(CoachProvider):
    name = "manual"
    supports_vision = False

    def get_feedback(self, session: SessionData) -> dict:  # pragma: no cover - ikke brukt
        raise NotImplementedError(
            "ManualProvider genererer en prompt, ikke feedback. Bruk write_prompt()."
        )

    def write_prompt(self, session: SessionData) -> str:
        """Skriver (forbedret) ai_prompt.md til sesjonsmappen og returnerer stien."""
        prompt = build_manual_prompt(session.timeline, session.timeline_md)
        out_path = session.session_dir / "ai_prompt.md"
        out_path.write_text(prompt, encoding="utf-8")
        return str(out_path)
