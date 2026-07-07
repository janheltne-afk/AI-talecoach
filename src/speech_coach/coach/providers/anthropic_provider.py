"""Anthropic-leverandøren: sender transkript, metrikk og bilder til Claude."""

from __future__ import annotations

import os

from ...errors import ApiKeyMissingError, ProviderError
from ..base import CoachProvider, SessionData
from ..feedback_schema import extract_json, validate_feedback
from ..prompt_builder import SYSTEM_PROMPT, build_user_prompt

DEFAULT_MODEL = "claude-opus-4-8"


class AnthropicProvider(CoachProvider):
    name = "anthropic"
    supports_vision = True

    def get_feedback(self, session: SessionData) -> dict:
        if not os.environ.get("ANTHROPIC_API_KEY"):
            raise ApiKeyMissingError(
                "ANTHROPIC_API_KEY er ikke satt. Sett den slik:\n"
                "  export ANTHROPIC_API_KEY=sk-ant-...\n"
                "eller bruk --provider manual (gratis, uten nøkkel)."
            )
        try:
            import anthropic
        except ImportError as exc:
            raise ProviderError(
                "anthropic-pakken er ikke installert. Kjør: pip install anthropic"
            ) from exc

        model = self.model or DEFAULT_MODEL
        content: list[dict] = []
        for filename, b64 in session.frames_base64():
            content.append(
                {
                    "type": "image",
                    "source": {
                        "type": "base64",
                        "media_type": "image/jpeg",
                        "data": b64,
                    },
                }
            )
        content.append(
            {
                "type": "text",
                "text": build_user_prompt(session, vision=bool(session.frame_paths)),
            }
        )

        client = anthropic.Anthropic()
        try:
            # Streaming fordi svaret er langt (fullt manus + sceneanvisninger).
            with client.messages.stream(
                model=model,
                max_tokens=64000,
                system=SYSTEM_PROMPT,
                messages=[{"role": "user", "content": content}],
            ) as stream:
                response = stream.get_final_message()
        except anthropic.AuthenticationError as exc:
            raise ApiKeyMissingError(
                "Anthropic avviste API-nøkkelen. Sjekk at ANTHROPIC_API_KEY er riktig."
            ) from exc
        except anthropic.NotFoundError as exc:
            raise ProviderError(
                f"Modellen '{model}' finnes ikke hos Anthropic. "
                "Prøv f.eks. --model claude-opus-4-8 eller --model claude-sonnet-5."
            ) from exc
        except anthropic.APIConnectionError as exc:
            raise ProviderError(
                f"Fikk ikke kontakt med Anthropic API-et: {exc}. Sjekk nettverket."
            ) from exc
        except anthropic.APIStatusError as exc:
            raise ProviderError(f"Anthropic API-feil ({exc.status_code}): {exc.message}") from exc

        if response.stop_reason == "refusal":
            raise ProviderError(
                "Claude avslo forespørselen (safety refusal). Prøv igjen, "
                "eller bruk en annen leverandør."
            )

        text = "".join(block.text for block in response.content if block.type == "text")
        if not text:
            raise ProviderError("Claude returnerte et tomt svar. Prøv igjen.")
        return validate_feedback(extract_json(text))
