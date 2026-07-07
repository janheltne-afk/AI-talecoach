"""Felles feilklasser med brukervennlige meldinger."""

from __future__ import annotations


class SpeechCoachError(Exception):
    """Basisfeil — meldingen vises direkte til brukeren."""


class VideoNotFoundError(SpeechCoachError):
    pass


class FfmpegMissingError(SpeechCoachError):
    pass


class OutputNotWritableError(SpeechCoachError):
    pass


class TranscriptionError(SpeechCoachError):
    pass


class SessionNotFoundError(SpeechCoachError):
    pass


class ProviderError(SpeechCoachError):
    pass


class ApiKeyMissingError(ProviderError):
    pass
