"""
ai_client.py
------------
HTTP client for the standalone VidyaDhara AI Engine service.
Enables FastAPI Backend (port 8000) to communicate with AI Engine (port 8001).
Architecture: Frontend -> FastAPI Backend -> AI Engine -> Ollama
"""

from __future__ import annotations

import os
import sys
from pathlib import Path
from typing import Any
import httpx
from fastapi import HTTPException

# Default AI Engine URL (can be customized via environment variable)
AI_ENGINE_URL = os.getenv("AI_ENGINE_URL", "http://127.0.0.1:8001").rstrip("/")
AI_TIMEOUT = float(os.getenv("AI_CLIENT_TIMEOUT", "180.0"))

# Ensure repo root is available in sys.path for fallback dispatch if needed
_REPO_ROOT = Path(__file__).resolve().parents[3]
if str(_REPO_ROOT) not in sys.path:
    sys.path.insert(0, str(_REPO_ROOT))

_test_client = None


def _get_test_client():
    global _test_client
    if _test_client is None:
        try:
            from fastapi.testclient import TestClient
            from ai_engine.main import app as ai_app
            _test_client = TestClient(ai_app, raise_server_exceptions=False)
        except Exception:
            _test_client = None
    return _test_client


def _request(method: str, path: str, **kwargs) -> Any:
    """
    Execute request against AI Engine service.
    First tries live HTTP endpoint at AI_ENGINE_URL.
    If unreachable (e.g. during pytest runs without background daemon),
    transparently falls back to in-memory TestClient.
    """
    url = f"{AI_ENGINE_URL}{path}"
    timeout_cfg = httpx.Timeout(AI_TIMEOUT, connect=0.5)
    try:
        with httpx.Client(timeout=timeout_cfg) as client:
            resp = client.request(method, url, **kwargs)
    except (httpx.ConnectError, httpx.ConnectTimeout):
        # Fallback to in-process TestClient if available
        test_client = _get_test_client()
        if test_client is not None:
            resp = test_client.request(method, path, **kwargs)
        else:
            raise HTTPException(
                status_code=503,
                detail=f"AI Engine service unavailable at {AI_ENGINE_URL}. Ensure it is running on port 8001.",
            )

    if resp.status_code >= 400:
        try:
            err_data = resp.json()
            detail = err_data.get("detail", resp.text)
        except Exception:
            detail = resp.text
        raise HTTPException(status_code=resp.status_code, detail=detail)

    return resp.json()


# ---------------------------------------------------------------------------
# Question Helpers
# ---------------------------------------------------------------------------
def safe_question(q: dict[str, Any]) -> dict[str, Any]:
    """Return question stripped of internal/correct answers."""
    return {
        "id": q.get("id"),
        "domain": q.get("domain"),
        "skill": q.get("skill"),
        "context": q.get("context"),
        "question": q.get("question") or q.get("text"),
        "options": q.get("options", []),
        "difficulty": q.get("difficulty"),
        "cognitive_level": q.get("cognitive_level"),
        "competency_id": q.get("competency_id"),
        "sub_skill_id": q.get("sub_skill_id"),
        "source": q.get("source"),
        "document_id": q.get("document_id"),
        "document_name": q.get("document_name"),
    }



def safe_questions(questions: list[dict[str, Any]]) -> list[dict[str, Any]]:
    return [safe_question(q) for q in questions]


# ---------------------------------------------------------------------------
# AI Engine Client Methods
# ---------------------------------------------------------------------------
def check_health() -> dict[str, Any]:
    return _request("GET", "/health")


def generate_questions(payload: dict[str, Any]) -> dict[str, Any]:
    return _request("POST", "/generate-questions", json=payload)


def evaluate_answer(payload: dict[str, Any]) -> dict[str, Any]:
    return _request("POST", "/evaluate", json=payload)


def build_practice_plan(payload: dict[str, Any]) -> dict[str, Any]:
    return _request("POST", "/practice/plan", json=payload)


def generate_practice(payload: dict[str, Any]) -> dict[str, Any]:
    return _request("POST", "/practice/generate", json=payload)


def list_missions(user_id: str = "user-001") -> list[dict[str, Any]]:
    data = _request("GET", f"/missions?user_id={user_id}")
    return data.get("missions", [])


def get_mission(mission_id: str) -> dict[str, Any]:
    return _request("GET", f"/missions/{mission_id}")


def submit_mission(mission_id: str, payload: dict[str, Any]) -> dict[str, Any]:
    return _request("POST", f"/missions/{mission_id}/submit", json=payload)


def get_competency_profile(user_id: str) -> dict[str, Any]:
    return _request("GET", f"/competency-profile/{user_id}")


def record_evidence(payload: dict[str, Any]) -> dict[str, Any]:
    return _request("POST", "/evidence", json=payload)


def record_session_evidence(
    user_id: str,
    session_id: str,
    result: dict[str, Any],
    *,
    source: str = "Assessment",
    course_id: str | None = None,
) -> list[dict[str, Any]]:
    payload = {
        "user_id": user_id,
        "session_id": session_id,
        "result": result,
        "source": source,
        "course_id": course_id,
    }
    return _request("POST", "/evidence/session", json=payload)


def get_evidence(user_id: str) -> list[dict[str, Any]]:
    data = _request("GET", f"/evidence/{user_id}")
    return data.get("evidence", [])


def analyze_mistake_dna(questions: list[dict[str, Any]], answers: dict[str, int]) -> list[dict[str, Any]]:
    data = _request("POST", "/mistake-dna", json={"questions": questions, "answers": answers})
    return data.get("patterns", [])


def store_generation(course_id: str, questions: list[dict[str, Any]], meta: dict[str, Any]) -> str:
    data = _request("POST", "/generations", json={"course_id": course_id, "questions": questions, "meta": meta})
    return data.get("generation_id", "")


def get_generation(generation_id: str) -> dict[str, Any]:
    return _request("GET", f"/generations/{generation_id}")


def consume_generation(generation_id: str) -> dict[str, Any]:
    return _request("POST", f"/generations/{generation_id}/consume")


def get_debug_last_runs(agent: str | None = None, limit: int = 10) -> dict[str, Any]:
    params: dict[str, Any] = {"limit": limit}
    if agent:
        params["agent"] = agent
    return _request("GET", "/debug/last-runs", params=params)


def chat(message: str, history: list[dict[str, Any]] | None = None) -> dict[str, Any]:
    payload = {
        "message": message,
        "history": history or [],
    }
    return _request("POST", "/chat", json=payload)

