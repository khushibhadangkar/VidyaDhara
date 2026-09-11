"""Google Gemini API client for question generation and evaluation."""

from __future__ import annotations

import json
import logging
import os
from pathlib import Path
import re
from typing import Any
import urllib.error
import urllib.request

try:
    from dotenv import load_dotenv
    # Attempt to load .env from ai_engine and workspace root
    _cur_dir = Path(__file__).resolve().parent
    for _env_file in (_cur_dir / ".env", _cur_dir.parent / ".env"):
        if _env_file.exists():
            load_dotenv(_env_file, override=False)
except ImportError:
    pass

try:
    from ai_engine.config import DEFAULT_CONFIG, AIConfig
except ImportError:
    from config import DEFAULT_CONFIG, AIConfig

try:
    from ai_engine.pii_sanitizer import sanitize_and_verify_prompt, BLOCKED_PII_RESPONSE
except ImportError:
    from pii_sanitizer import sanitize_and_verify_prompt, BLOCKED_PII_RESPONSE

logger = logging.getLogger(__name__)

# Fallback Gemini models
SUPPORTED_GEMINI_MODELS = [
    "gemini-3.6-flash",
    "gemini-2.0-flash",
    "gemini-1.5-flash",
]


class GeminiUnavailableError(Exception):
    """Raised when Gemini API key is missing or API is unreachable."""


class GeminiResponseError(Exception):
    """Raised when Gemini returns empty or unparseable output."""


# Aliases for backward compatibility with Ollama error handlers
OllamaUnavailableError = GeminiUnavailableError
OllamaResponseError = GeminiResponseError


def get_gemini_api_key(config: AIConfig = DEFAULT_CONFIG) -> str:
    """Retrieve Gemini API key from config or environment."""
    key = config.gemini_api_key or os.getenv("GEMINI_API_KEY", "") or os.getenv("GOOGLE_API_KEY", "")
    return key.strip()


def check_gemini_available(config: AIConfig = DEFAULT_CONFIG) -> tuple[bool, str]:
    """Check if Gemini API is configured."""
    key = get_gemini_api_key(config)
    if not key:
        return False, "GEMINI_API_KEY is not set in environment or .env file"
    return True, "GEMINI_API_KEY configured"


def list_installed_models(config: AIConfig = DEFAULT_CONFIG) -> list[str]:
    """Return available Gemini models only if API key is configured."""
    key = get_gemini_api_key(config)
    if not key:
        return []
    return list(SUPPORTED_GEMINI_MODELS)


def resolve_model(preferred: str | None = None, config: AIConfig = DEFAULT_CONFIG) -> str:
    """Resolve the Gemini model to use."""
    if preferred and "qwen" not in preferred.lower():
        if "2.5" in preferred:
            return "gemini-3.6-flash"
        return preferred
    chosen = config.model_generation or "gemini-3.6-flash"
    if "2.5" in chosen:
        return "gemini-3.6-flash"
    return chosen


def extract_json_block(text: str) -> Any:
    """Extract and parse JSON object or array from LLM output."""
    text = text.strip()
    if not text:
        raise GeminiResponseError("Empty response from model")

    # Strip thinking tags if any model outputs them
    text = re.sub(r"<think>[\s\S]*?</think>", "", text, flags=re.DOTALL).strip()
    if "/think>" in text:
        text = text.split("/think>", 1)[-1].strip()
    if "<think>" in text:
        text = text.split("<think>", 1)[0].strip()

    # Direct parse
    try:
        return json.loads(text)
    except json.JSONDecodeError:
        pass

    # Markdown fenced code block (```json ... ``` or ``` ...)
    fence = re.search(r"```(?:json)?\s*([\s\S]*?)```", text)
    if fence:
        try:
            return json.loads(fence.group(1).strip())
        except json.JSONDecodeError:
            pass

    # First JSON object or array in text
    for pattern in (r"(\{[\s\S]*\})", r"(\[[\s\S]*\])"):
        match = re.search(pattern, text)
        if match:
            try:
                return json.loads(match.group(1))
            except json.JSONDecodeError:
                continue

    raise GeminiResponseError(f"Could not parse JSON from response: {text[:200]}")


def _call_gemini_sdk(
    prompt: str,
    *,
    model: str,
    api_key: str,
    system: str | None = None,
    temperature: float = 0.3,
    num_predict: int = 8192,
) -> str:
    """Call Gemini using the official google-genai SDK."""
    from google import genai
    from google.genai import types

    client = genai.Client(api_key=api_key)
    config_kwargs: dict[str, Any] = {
        "system_instruction": system if system else None,
        "temperature": temperature,
        "max_output_tokens": min(num_predict, 8192),
    }
    try:
        config_kwargs["automatic_function_calling"] = types.AutomaticFunctionCallingConfig(disable=True)
    except Exception:
        pass

    config = types.GenerateContentConfig(**config_kwargs)

    response = client.models.generate_content(
        model=model,
        contents=prompt,
        config=config,
    )

    if not response or not response.text:
        raise GeminiResponseError("Gemini SDK returned empty response text")
    return response.text.strip()


def _call_gemini_rest(
    prompt: str,
    *,
    model: str,
    api_key: str,
    system: str | None = None,
    temperature: float = 0.3,
    num_predict: int = 8192,
    timeout: float = 60.0,
) -> str:
    """Fallback: Call Gemini REST API directly using urllib."""
    url = f"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent?key={api_key}"

    payload: dict[str, Any] = {
        "contents": [
            {
                "parts": [{"text": prompt}]
            }
        ],
        "generationConfig": {
            "temperature": temperature,
            "maxOutputTokens": min(num_predict, 8192),
        },
    }

    if system:
        payload["systemInstruction"] = {
            "parts": [{"text": system}]
        }

    data = json.dumps(payload).encode("utf-8")
    req = urllib.request.Request(
        url,
        data=data,
        headers={"Content-Type": "application/json"},
        method="POST",
    )

    try:
        with urllib.request.urlopen(req, timeout=timeout) as resp:
            resp_data = json.loads(resp.read().decode("utf-8"))
    except urllib.error.HTTPError as exc:
        err_msg = exc.read().decode("utf-8") if hasattr(exc, "read") else str(exc)
        if exc.code == 400 and "API_KEY_INVALID" in err_msg:
            raise GeminiUnavailableError("Gemini API key is invalid.") from exc
        if exc.code == 429:
            raise GeminiUnavailableError("Gemini rate limit exceeded. Please try again shortly.") from exc
        raise GeminiResponseError(f"Gemini HTTP {exc.code} error: {err_msg}") from exc
    except Exception as exc:
        raise GeminiUnavailableError(f"Gemini network request failed: {exc}") from exc

    candidates = resp_data.get("candidates", [])
    if not candidates:
        feedback = resp_data.get("promptFeedback", {})
        raise GeminiResponseError(f"No response candidate returned by Gemini. Feedback: {feedback}")

    parts = candidates[0].get("content", {}).get("parts", [])
    if not parts:
        raise GeminiResponseError("Gemini candidate content contains no text parts")

    text = "".join(part.get("text", "") for part in parts).strip()
    if not text:
        raise GeminiResponseError("Gemini returned empty text candidate")
    return text


def generate(
    prompt: str,
    *,
    model: str | None = None,
    system: str | None = None,
    temperature: float = 0.3,
    num_predict: int = 8192,
    config: AIConfig = DEFAULT_CONFIG,
) -> tuple[str, str]:
    """Call Google Gemini to generate content.

    Returns (response_text, model_used).
    """
    import time
    api_key = get_gemini_api_key(config)
    if not api_key:
        raise GeminiUnavailableError(
            "GEMINI_API_KEY is not set. Please define GEMINI_API_KEY in your .env file or environment."
        )

    chosen_model = resolve_model(model or config.model_generation, config)

    # Clean system prompt if it contains legacy Qwen tags
    clean_system = system or ""
    if "/no_think" in clean_system:
        clean_system = clean_system.replace("/no_think", "").strip()

    sanitized_prompt = sanitize_and_verify_prompt(prompt)
    if sanitized_prompt == BLOCKED_PII_RESPONSE:
        logger.warning("Security Warning: Unmasked PII detected and blocked in prompt.")
        return BLOCKED_PII_RESPONSE, "blocked"
    prompt = sanitized_prompt

    if clean_system:
        sanitized_system = sanitize_and_verify_prompt(clean_system)
        if sanitized_system == BLOCKED_PII_RESPONSE:
            logger.warning("Security Warning: Unmasked PII detected and blocked in system prompt.")
            return BLOCKED_PII_RESPONSE, "blocked"
        clean_system = sanitized_system

    max_retries = 3
    for attempt in range(max_retries):
        try:
            # Try official SDK first
            try:
                text = _call_gemini_sdk(
                    prompt,
                    model=chosen_model,
                    api_key=api_key,
                    system=clean_system or None,
                    temperature=temperature,
                    num_predict=num_predict,
                )
                return text, chosen_model
            except (GeminiUnavailableError, GeminiResponseError) as e:
                if "rate limit" not in str(e).lower() and "429" not in str(e):
                    raise
                raise  # Let outer try catch rate limits to fallback or retry
            except Exception as sdk_err:
                if "429" in str(sdk_err):
                    logger.warning("SDK rate limit hit, retrying...")
                else:
                    logger.info("google-genai SDK call failed (%s); attempting direct REST fallback", sdk_err)

            # Fallback to direct REST API
            text = _call_gemini_rest(
                prompt,
                model=chosen_model,
                api_key=api_key,
                system=clean_system or None,
                temperature=temperature,
                num_predict=num_predict,
                timeout=config.request_timeout,
            )
            return text, chosen_model
        except Exception as e:
            if "rate limit" in str(e).lower() or "429" in str(e) or "exhausted" in str(e).lower():
                if attempt < max_retries - 1:
                    sleep_time = 3 ** attempt
                    logger.warning(f"Rate limit hit. Retrying in {sleep_time}s...")
                    time.sleep(sleep_time)
                    continue
            raise
