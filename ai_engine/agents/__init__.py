"""AI Engine Agents Package."""

import sys
from pathlib import Path

# Ensure paths are configured whether launched from workspace root or ai_engine
_CURRENT_DIR = Path(__file__).resolve().parent
_AI_ENGINE_DIR = _CURRENT_DIR.parent
_REPO_ROOT = _AI_ENGINE_DIR.parent

for _p in (_REPO_ROOT, _AI_ENGINE_DIR):
    if str(_p) not in sys.path:
        sys.path.insert(0, str(_p))

from .base_agent import AgentResult, BaseAgent
from .question_generator_agent import QuestionGeneratorAgent
from .evaluator_agent import EvaluatorAgent
from .mistake_dna_agent import MistakeDNAAgent
from .adaptive_practice_agent import AdaptivePracticeAgent
from .mission_agent import MissionAgent

__all__ = [
    "AgentResult",
    "BaseAgent",
    "QuestionGeneratorAgent",
    "EvaluatorAgent",
    "MistakeDNAAgent",
    "AdaptivePracticeAgent",
    "MissionAgent",
]
