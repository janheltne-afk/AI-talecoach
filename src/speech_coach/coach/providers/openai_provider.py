"""OpenAI-leverandøren: sender transkript, metrikk og bilder til en GPT-modell."""

from __future__ import annotations

import os

from ...errors import ApiKeyMissingError, ProviderError
from ..base import CoachProvider, SessionData
from ..feedback_schema import extract_json, validate_feedback
from ..prompt_builder import SYSTEM_PROMPT, build_user_prompt

DEFAULT_MODEL = "gpt-4o"


class OpenAIProvider(CoachProvider):
    name = "openai"
    supports_vision = True

    def get_feedback(self, session: SessionData) -> dict:
        if not os.environ.get("OPENAI_API_KEY"):
            raise ApiKeyMissingError(
                "OPENAI_API_KEY er ikke satt. Sett den slik:\n"
                "  export OPENAI_API_KEY=sk-...\n"
                "eller bruk --provider manual (gratis, uten nøkkel)."
            )
        try:
            from openai import (
                APIConnectionError,
                APIStatusError,
                AuthenticationError,
                NotFoundError,
                OpenAI,
            )
        except ImportError as exc:
            raise ProviderError(
                "openai-pakken er ikke installert. Kjør: pip install openai"
            ) from exc

        model = self.model or DEFAULT_MODEL
        content: list[dict] = [
            {"type": "text", "text": build_user_prompt(session, vision=bool(session.frame_paths))}
        ]
        for _filename, b64 in session.frames_base64():
            content.append(
                {
                    "type": "image_url",
                    "image_url": {"url": f"data:image/jpeg;base64,{b64}"},
                }
            )

        client = OpenAI()
        try:
            response = client.chat.completions.create(
                model=model,
                messages=[
                    {"role": "system", "content": SYSTEM_PROMPT},
                    {"role": "user", "content": content},
                ],
            )
        except AuthenticationError as exc:
            raise ApiKeyMissingError(
                "OpenAI avviste API-nøkkelen. Sjekk at OPENAI_API_KEY er riktig."
            ) from exc
        except NotFoundError as exc:
            raise ProviderError(
                f"Modellen '{model}' finnes ikke hos OpenAI, eller kontoen mangler tilgang."
            ) from exc
        except APIConnectionError as exc:
            raise ProviderError(
                f"Fikk ikke kontakt med OpenAI API-et: {exc}. Sjekk nettverket."
            ) from exc
        except APIStatusError as exc:
            raise ProviderError(f"OpenAI API-feil ({exc.status_code}): {exc.message}") from exc

        text = response.choices[0].message.content or ""
        if not text:
            raise ProviderError("OpenAI returnerte et tomt svar. Prøv igjen.")
        return validate_feedback(extract_json(text))
