"""VidyaDhara AI Competency Engine — Gemini-powered generation and evaluation."""

import sys
from pathlib import Path

_AI_ENGINE_DIR = Path(__file__).resolve().parent
_REPO_ROOT = _AI_ENGINE_DIR.parent
for _p in (_REPO_ROOT, _AI_ENGINE_DIR):
    if str(_p) not in sys.path:
        sys.path.insert(0, str(_p))

try:
    from ai_engine.config import AIConfig, DEFAULT_CONFIG
except ImportError:
    from config import AIConfig, DEFAULT_CONFIG

__all__ = ["AIConfig", "DEFAULT_CONFIG"]
