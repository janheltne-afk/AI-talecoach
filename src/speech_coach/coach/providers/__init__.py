"""Coach-leverandører: manual, openai, anthropic, ollama."""

from __future__ import annotations

from ...errors import ProviderError
from ..base import CoachProvider


def get_provider(name: str, model: str | None = None) -> CoachProvider:
    name = name.lower().strip()
    if name == "manual":
        from .manual_provider import ManualProvider

        return ManualProvider(model)
    if name == "openai":
        from .openai_provider import OpenAIProvider

        return OpenAIProvider(model)
    if name == "anthropic":
        from .anthropic_provider import AnthropicProvider

        return AnthropicProvider(model)
    if name == "ollama":
        from .ollama_provider import OllamaProvider

        return OllamaProvider(model)
    raise ProviderError(
        f"Ukjent leverandør: '{name}'. Gyldige valg: manual, openai, anthropic, ollama."
    )
