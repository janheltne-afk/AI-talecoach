"""Tester for prompt-bygging (manuell prompt og API-prompt)."""

from pathlib import Path

from speech_coach.coach.base import SessionData
from speech_coach.coach.prompt_builder import SYSTEM_PROMPT, build_user_prompt
from speech_coach.prompts import build_manual_prompt


class TestManualPrompt:
    def test_contains_key_sections(self, sample_timeline):
        prompt = build_manual_prompt(sample_timeline, "# Timeline\ninnhold her")
        assert "timeline.md" in prompt
        assert "frames/" in prompt or "frame_" in prompt
        assert "talecoach" in prompt.lower()

    def test_asks_for_all_required_outputs(self, sample_timeline):
        prompt = build_manual_prompt(sample_timeline, "md")
        for needle in (
            "punchline",
            "åpning",
            "avslutning",
            "sceneanvisning",
            "kroppsspråk",
            "hånd",
            "Treningsplan",
            "omskrevet",
        ):
            assert needle.lower() in prompt.lower(), f"mangler: {needle}"

    def test_includes_summary_numbers(self, sample_timeline):
        prompt = build_manual_prompt(sample_timeline, "md")
        total = sample_timeline["summary_metrics"]["total_words"]
        assert str(total) in prompt

    def test_warns_about_still_images(self, sample_timeline):
        prompt = build_manual_prompt(sample_timeline, "md")
        assert "stillbilder" in prompt.lower() or "Basert på bildene" in prompt


class TestApiPrompt:
    def test_system_prompt_demands_json(self):
        assert "JSON" in SYSTEM_PROMPT
        assert "punchline" in SYSTEM_PROMPT.lower()

    def test_user_prompt_includes_timeline(self, session_dir: Path):
        session = SessionData.load(session_dir)
        prompt = build_user_prompt(session, vision=True)
        assert "timeline" in prompt.lower() or "tidslinje" in prompt.lower()
        assert '"total_words"' in prompt
        assert "improved_full_script" in prompt  # skjemaet er med

    def test_text_only_mode_is_flagged(self, session_dir: Path):
        session = SessionData.load(session_dir)
        prompt = build_user_prompt(session, vision=False)
        assert "IKKE bilder" in prompt

    def test_vision_mode_warns_still_images(self, session_dir: Path):
        session = SessionData.load(session_dir)
        prompt = build_user_prompt(session, vision=True)
        assert "stillbilder" in prompt.lower()


class TestSessionData:
    def test_load_selects_frames(self, session_dir: Path):
        session = SessionData.load(session_dir)
        assert len(session.frame_paths) == 3
        names, payloads = zip(*session.frames_base64())
        assert all(n.startswith("frame_") for n in names)
        assert all(len(p) > 0 for p in payloads)

    def test_missing_session_raises(self, tmp_path: Path):
        import pytest

        from speech_coach.errors import SessionNotFoundError

        with pytest.raises(SessionNotFoundError):
            SessionData.load(tmp_path / "finnes_ikke")
