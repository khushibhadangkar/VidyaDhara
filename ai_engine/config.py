"""AI engine configuration — Gemini models and limits."""

import os
from dataclasses import dataclass
from pathlib import Path

# Auto-load .env if python-dotenv is available
try:
    from dotenv import load_dotenv
    _ai_dir = Path(__file__).resolve().parent
    _repo_dir = _ai_dir.parent
    for _env_file in (_ai_dir / ".env", _repo_dir / ".env"):
        if _env_file.exists():
            load_dotenv(_env_file, override=False)
except ImportError:
    pass


@dataclass(frozen=True)
class AIConfig:
    provider: str = os.getenv("AI_PROVIDER", "gemini")
    gemini_api_key: str = os.getenv("GEMINI_API_KEY", os.getenv("GOOGLE_API_KEY", ""))
    gemini_model: str = os.getenv("GEMINI_MODEL", "gemini-3.6-flash")
    model_generation: str = os.getenv("GEMINI_MODEL_GEN", os.getenv("GEMINI_MODEL", "gemini-3.6-flash"))
    model_evaluation: str = os.getenv("GEMINI_MODEL_EVAL", os.getenv("GEMINI_MODEL", "gemini-3.6-flash"))
    request_timeout: float = float(os.getenv("GEMINI_TIMEOUT", "60"))
    max_questions_per_request: int = int(os.getenv("AI_MAX_QUESTIONS", "10"))
    fallback_models: tuple[str, ...] = ("gemini-3.6-flash", "gemini-2.5-flash", "gemini-2.0-flash", "gemini-1.5-flash")
    # Legacy Ollama settings for backward compatibility
    ollama_base_url: str = os.getenv("OLLAMA_BASE_URL", "http://localhost:11434")


DEFAULT_CONFIG = AIConfig()
