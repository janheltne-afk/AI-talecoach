"""Tester for feedback-skjemaet: JSON-uthenting og validering."""

import pytest

from speech_coach.coach.feedback_schema import (
    SCORE_KEYS,
    empty_feedback,
    extract_json,
    validate_feedback,
)
from speech_coach.errors import ProviderError


class TestExtractJson:
    def test_plain_json(self):
        assert extract_json('{"a": 1}') == {"a": 1}

    def test_json_in_code_fence(self):
        text = 'Her er svaret:\n```json\n{"a": 1}\n```\nHåper det hjelper!'
        assert extract_json(text) == {"a": 1}

    def test_json_with_surrounding_text(self):
        assert extract_json('bla bla {"a": {"b": 2}} etterpå') == {"a": {"b": 2}}

    def test_invalid_raises(self):
        with pytest.raises(ProviderError):
            extract_json("ingen json her")

    def test_non_object_raises(self):
        with pytest.raises(ProviderError):
            extract_json("[1, 2, 3]")


class TestValidateFeedback:
    def test_empty_input_gives_complete_skeleton(self):
        result = validate_feedback({})
        assert set(result.keys()) == set(empty_feedback().keys())
        assert set(result["scores"].keys()) == set(SCORE_KEYS)

    def test_scores_clamped_to_range(self):
        result = validate_feedback({"scores": {"clarity": 15, "energy": -3, "authority": "7"}})
        assert result["scores"]["clarity"] == 10
        assert result["scores"]["energy"] == 0
        assert result["scores"]["authority"] == 7

    def test_invalid_score_becomes_zero(self):
        result = validate_feedback({"scores": {"clarity": "høy"}})
        assert result["scores"]["clarity"] == 0

    def test_string_fields_coerced(self):
        result = validate_feedback({"main_message": None, "overall_summary": "Bra!"})
        assert result["main_message"] == ""
        assert result["overall_summary"] == "Bra!"

    def test_list_fields_kept(self):
        result = validate_feedback({"punchlines": ["en", "to"], "strengths": ["klar tale"]})
        assert result["punchlines"] == ["en", "to"]
        assert result["strengths"] == ["klar tale"]

    def test_non_dict_entries_dropped_from_structured_lists(self):
        result = validate_feedback(
            {"timestamp_feedback": [{"start": "00:12"}, "bare en streng", 42]}
        )
        assert result["timestamp_feedback"] == [{"start": "00:12"}]

    def test_wrong_type_for_list_ignored(self):
        result = validate_feedback({"punchlines": "ikke en liste"})
        assert result["punchlines"] == []
