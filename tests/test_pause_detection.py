"""Tester for pausedeteksjon."""

from speech_coach import metrics


def seg(start: float, end: float) -> dict:
    return {"start": start, "end": end}


class TestDetectPauses:
    def test_pause_above_threshold(self):
        pauses = metrics.detect_pauses([seg(0.0, 7.8), seg(9.5, 12.0)], threshold=1.2)
        assert pauses == [{"type": "pause", "start": 7.8, "end": 9.5, "duration": 1.7}]

    def test_gap_below_threshold_ignored(self):
        pauses = metrics.detect_pauses([seg(0.0, 5.0), seg(6.0, 10.0)], threshold=1.2)
        assert pauses == []

    def test_gap_exactly_at_threshold_counts(self):
        pauses = metrics.detect_pauses([seg(0.0, 5.0), seg(6.2, 10.0)], threshold=1.2)
        assert len(pauses) == 1
        assert pauses[0]["duration"] == 1.2

    def test_multiple_pauses(self):
        segments = [seg(0.0, 2.0), seg(4.0, 6.0), seg(6.5, 8.0), seg(11.0, 12.0)]
        pauses = metrics.detect_pauses(segments, threshold=1.2)
        assert len(pauses) == 2
        assert pauses[0]["start"] == 2.0
        assert pauses[1]["start"] == 8.0

    def test_unsorted_input_is_sorted(self):
        pauses = metrics.detect_pauses([seg(9.5, 12.0), seg(0.0, 7.8)], threshold=1.2)
        assert len(pauses) == 1
        assert pauses[0]["start"] == 7.8

    def test_empty_and_single_segment(self):
        assert metrics.detect_pauses([], threshold=1.2) == []
        assert metrics.detect_pauses([seg(0.0, 5.0)], threshold=1.2) == []

    def test_custom_threshold(self):
        segments = [seg(0.0, 5.0), seg(5.5, 10.0)]
        assert metrics.detect_pauses(segments, threshold=0.4) != []
        assert metrics.detect_pauses(segments, threshold=1.2) == []
