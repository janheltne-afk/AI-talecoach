"""Tester for ordtelling, WPM og fyllorddeteksjon."""

from speech_coach import metrics


class TestCountWords:
    def test_simple_sentence(self):
        assert metrics.count_words("I dag skal jeg snakke om AI") == 7

    def test_norwegian_characters(self):
        assert metrics.count_words("Blåbær er kjempegodt på en øy") == 6

    def test_empty_string(self):
        assert metrics.count_words("") == 0

    def test_punctuation_ignored(self):
        assert metrics.count_words("Hei, verden! Dette... er en test.") == 6

    def test_hyphenated_word_counts_once(self):
        assert metrics.count_words("e-post er kjekt") == 3


class TestWpm:
    def test_basic(self):
        # 30 ord på 10 sekunder = 180 ord/min
        assert metrics.words_per_minute(30, 10.0) == 180.0

    def test_zero_duration(self):
        assert metrics.words_per_minute(10, 0.0) == 0.0

    def test_rounding(self):
        assert metrics.words_per_minute(15, 4.6) == 195.7


class TestFindFillers:
    def test_single_filler(self):
        assert metrics.find_fillers("Ehm, i dag skal jeg snakke") == ["ehm"]

    def test_multiword_filler(self):
        found = metrics.find_fillers("Det er på en måte vanskelig")
        assert found == ["på en måte"]

    def test_multiword_does_not_double_count(self):
        # «på en måte» skal ikke også treffe som «på»
        found = metrics.find_fillers("på en måte")
        assert found == ["på en måte"]

    def test_ja_and_da_counted_as_possible(self):
        found = metrics.find_fillers("Ja, det er sant da")
        assert "ja" in found
        assert "da" in found

    def test_no_partial_word_match(self):
        # «eh» skal ikke treffe inne i andre ord
        assert metrics.find_fillers("sjekk denne") == []
        assert metrics.find_fillers("jaja neida") == []

    def test_repeated_fillers_all_counted(self):
        found = metrics.find_fillers("eh eh eh")
        assert found == ["eh", "eh", "eh"]

    def test_case_insensitive(self):
        assert metrics.find_fillers("ALTSÅ, hør her") == ["altså"]


class TestBuildSpeechEvent:
    def test_full_event(self):
        event = metrics.build_speech_event(
            3.2, 7.8, "I dag skal jeg snakke om, ehm, kvalitet"
        )
        assert event["type"] == "speech"
        assert event["start"] == 3.2
        assert event["end"] == 7.8
        assert event["duration"] == 4.6
        assert event["word_count"] == 8
        assert event["wpm"] == metrics.words_per_minute(8, 4.6)
        assert event["filler_count"] == 1
        assert event["fillers"] == ["ehm"]


class TestSummarize:
    def test_summary_totals(self):
        speech = [
            metrics.build_speech_event(0.0, 10.0, "en to tre fire fem seks syv åtte ni ti"),
            metrics.build_speech_event(12.0, 22.0, "ehm en to tre fire"),
        ]
        pauses = [{"type": "pause", "start": 10.0, "end": 12.0, "duration": 2.0}]
        frames = [{"type": "frame", "time": 0.0, "file": "frames/frame_0000.jpg"}]
        summary = metrics.summarize(speech, pauses, frames)
        assert summary["total_words"] == 15
        assert summary["total_speech_time"] == 20.0
        assert summary["average_wpm"] == 45.0
        assert summary["total_fillers"] == 1
        assert summary["number_of_long_pauses"] == 1
        assert summary["number_of_frames"] == 1
