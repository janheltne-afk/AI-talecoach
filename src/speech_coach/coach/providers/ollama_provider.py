"""Ollama-leverandøren: bruker en lokal modell via http://localhost:11434.

Tekst-først: transkript og metrikk sendes alltid. Hvis modellen støtter bilder
(f.eks. llava), sendes de utvalgte bildene også — hvis ikke, ignorerer Ollama dem
eller vi faller tilbake til ren tekst.
"""

from __future__ import annotations

import json
import os

import requests

from ...errors import ProviderError
from ..base import CoachProvider, SessionData
from ..feedback_schema import extract_json, validate_feedback
from ..prompt_builder import SYSTEM_PROMPT, build_user_prompt

DEFAULT_MODEL = "llama3.1"
OLLAMA_URL = os.environ.get("OLLAMA_URL", "http://localhost:11434")


class OllamaProvider(CoachProvider):
    name = "ollama"
    supports_vision = False  # tekst er hovedmodus; bilder sendes best-effort

    def get_feedback(self, session: SessionData) -> dict:
        model = self.model or DEFAULT_MODEL
        url = f"{OLLAMA_URL}/api/chat"
        payload = {
            "model": model,
            "stream": False,
            "messages": [
                {"role": "system", "content": SYSTEM_PROMPT},
                {
                    "role": "user",
                    "content": build_user_prompt(session, vision=False),
                    # Vision-modeller (llava m.fl.) leser images; tekstmodeller
                    # ignorerer feltet.
                    "images": [b64 for _name, b64 in session.frames_base64()],
                },
            ],
        }
        try:
            response = requests.post(url, json=payload, timeout=1800)
        except requests.ConnectionError as exc:
            raise ProviderError(
                f"Fikk ikke kontakt med Ollama på {OLLAMA_URL}.\n"
                "Sjekk at Ollama kjører:  ollama serve\n"
                f"og at modellen er lastet ned:  ollama pull {model}"
            ) from exc
        except requests.Timeout as exc:
            raise ProviderError(
                "Ollama brukte for lang tid. Prøv en mindre modell, "
                "f.eks. --model llama3.2."
            ) from exc

        if response.status_code == 404:
            raise ProviderError(
                f"Ollama fant ikke modellen '{model}'. Last den ned først:\n"
                f"  ollama pull {model}"
            )
        if response.status_code != 200:
            raise ProviderError(
                f"Ollama-feil ({response.status_code}): {response.text[:300]}"
            )

        try:
            data = response.json()
            text = data["message"]["content"]
        except (json.JSONDecodeError, KeyError) as exc:
            raise ProviderError(f"Uventet svar fra Ollama: {response.text[:300]}") from exc

        if not text:
            raise ProviderError("Ollama returnerte et tomt svar. Prøv igjen.")
        return validate_feedback(extract_json(text))
