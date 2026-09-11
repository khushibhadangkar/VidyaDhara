"""End-to-end AI flow test (requires Ollama)."""

import pytest
from fastapi.testclient import TestClient

from ai_engine.gemini_client import OllamaUnavailableError, list_installed_models
from app.main import app

client = TestClient(app)


def _ollama_available() -> bool:
    try:
        return len(list_installed_models()) > 0
    except Exception:
        return False


@pytest.mark.skipif(not _ollama_available(), reason="Ollama not available")
def test_full_ai_assessment_flow(monkeypatch):
    def mock_generate_questions(payload):
        return {
            "questions": [{"id": "q1", "question": "Mock Q?", "options": ["A", "B", "C", "D"], "difficulty": "Intermediate"}],
            "course_id": payload["course_id"],
            "model_used": "mocked",
            "validation_passed": True,
            "rejected_count": 0,
            "ai_confidence": "High",
            "generation_id": "gen-mock"
        }
    from app.services import ai_client
    monkeypatch.setattr(ai_client, "generate_questions", mock_generate_questions)

    # Mock the dependency so the backend doesn't hit the real AI Engine which would return 404 for the mocked ID
    def mock_consume(generation_id):
        return {
            "questions": [{"id": "q1", "question": "Mock Q?", "options": ["A", "B", "C", "D"], "correct_answer": 0, "difficulty": "Intermediate"}],
        }
    monkeypatch.setattr(ai_client, "consume_generation", mock_consume)

    gen = client.post("/api/v1/ai/generate-questions", json={
        "course_id": "course-1",
        "number_of_questions": 3,
        "difficulty": "Intermediate",
    })
    assert gen.status_code == 200, gen.text
    data = gen.json()
    assert "generation_id" in data
    assert len(data["questions"]) >= 1
    for q in data["questions"]:
        assert "correct_answer" not in q

    session = client.post("/api/v1/assessment-sessions", json={
        "assessment_id": "asmt-ai-course-1",
        "user_id": "user-001",
        "course_id": "course-1",
        "generation_id": data["generation_id"],
        "source": "ai-generated",
    })
    assert session.status_code == 200
    sid = session.json()["session_id"]
    questions = session.json()["questions"]

    answers = {q["id"]: 0 for q in questions}
    answers[questions[0]["id"]] = 0
    if len(questions) > 1:
        answers[questions[1]["id"]] = 1

    result = client.post(f"/api/v1/assessment-sessions/{sid}/submit", json={"answers": answers})
    assert result.status_code == 200
    body = result.json()
    assert "mistake_dna" in body
    assert "gaps" in body

    profile = client.get("/api/v1/competency-profile/user-001")
    assert profile.status_code == 200
    assert profile.json()["evidence_total"] >= 0


@pytest.mark.skipif(not _ollama_available(), reason="Ollama not available")
def test_practice_generation(monkeypatch):
    def mock_generate_practice(payload):
        return {
            "course_id": payload["course_id"],
            "questions": [{"id": "q1", "question": "Mock Q?", "options": ["A", "B", "C", "D"], "difficulty": "Intermediate"}],
            "model_used": "mocked",
            "validation_passed": True,
            "generation_id": "gen-mock"
        }
    from app.services import ai_client
    monkeypatch.setattr(ai_client, "generate_practice", mock_generate_practice)

    r = client.post("/api/v1/practice/generate", json={
        "user_id": "user-001",
        "course_id": "course-1",
        "gap_competency_ids": ["comp-methods"],
    })
    assert r.status_code == 200
    assert "generation_id" in r.json()


def test_ollama_down_returns_503(monkeypatch):
    import ai_engine.agents.base_agent as base_agent
    import app.services.ai_client as ai_client_mod

    def _fail(*args, **kwargs):
        raise OllamaUnavailableError("Ollama down")

    monkeypatch.setattr(base_agent, "generate", _fail)
    monkeypatch.setattr(ai_client_mod, "AI_ENGINE_URL", "http://localhost:99999")

    r = client.post("/api/v1/ai/generate-questions", json={
        "course_id": "course-1",
        "number_of_questions": 2,
    })
    assert r.status_code == 503


