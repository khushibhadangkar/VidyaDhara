"""Unit and integration tests for the AI Engine Agent architecture."""

from __future__ import annotations

import json
from pathlib import Path
import pytest
from fastapi.testclient import TestClient

try:
    from ai_engine.agents.base_agent import AgentResult, BaseAgent
    from ai_engine.agents.question_generator_agent import QuestionGeneratorAgent
    from ai_engine.agents.evaluator_agent import EvaluatorAgent
    from ai_engine.agents.mistake_dna_agent import MistakeDNAAgent
    from ai_engine.agents.adaptive_practice_agent import AdaptivePracticeAgent
    from ai_engine.agents.mission_agent import MissionAgent
    from ai_engine.main import app
    from ai_engine.gemini_client import OllamaUnavailableError, OllamaResponseError
except ImportError:
    from agents.base_agent import AgentResult, BaseAgent
    from agents.question_generator_agent import QuestionGeneratorAgent
    from agents.evaluator_agent import EvaluatorAgent
    from agents.mistake_dna_agent import MistakeDNAAgent
    from agents.adaptive_practice_agent import AdaptivePracticeAgent
    from agents.mission_agent import MissionAgent
    from main import app
    from gemini_client import OllamaUnavailableError, OllamaResponseError

client = TestClient(app)


def test_agent_result_dataclass():
    res = AgentResult(
        success=True,
        data={"test": 123},
        raw_output='{"test": 123}',
        error=None,
        confidence=0.95,
        model_used="qwen2.5:7b",
        latency_ms=120,
    )
    assert res.success is True
    assert res.data == {"test": 123}
    assert res.latency_ms == 120
    assert res.to_dict()["model_used"] == "qwen2.5:7b"


def test_ollama_unavailable_returns_clean_error(monkeypatch):
    """Confirm agents return success=False, error='ollama unavailable' when Ollama is down."""
    import ai_engine.agents.base_agent as base_agent_mod

    def _fail_generate(*args, **kwargs):
        raise OllamaUnavailableError("Ollama service down")

    monkeypatch.setattr(base_agent_mod, "generate", _fail_generate)

    agent = QuestionGeneratorAgent()
    res = agent.run({"course_id": "course-1", "number_of_questions": 2})

    assert res.success is False
    assert res.error == "ollama unavailable"
    assert res.data is None


def test_question_generator_agent_mock(monkeypatch):
    """Test QuestionGeneratorAgent with mocked valid Ollama response."""
    import ai_engine.agents.base_agent as base_agent_mod

    mock_mcqs = json.dumps({
        "questions": [
            {
                "question": "What is the primary sampling unit in NSS surveys?",
                "options": ["Census Village / Urban Block", "Household", "State", "District"],
                "correct_answer": 0,
                "explanation": "FSUs in NSS design are census villages in rural areas and urban frame blocks.",
                "competency_id": "comp-methods",
                "sub_skill_id": "ss-001",
                "skill": "Sampling",
                "domain": "Survey Design",
                "difficulty": "Intermediate",
                "cognitive_level": "Recall"
            }
        ]
    })

    monkeypatch.setattr(base_agent_mod, "generate", lambda *args, **kwargs: (mock_mcqs, "qwen2.5:7b"))

    agent = QuestionGeneratorAgent()
    res = agent.run({
        "course_id": "course-1",
        "number_of_questions": 1,
        "difficulty": "Intermediate",
        "knowledge_ctx": "NSS survey sampling units."
    })

    assert res.success is True
    assert res.data is not None
    assert len(res.data["questions"]) == 1
    assert res.model_used == "qwen2.5:7b"


def test_evaluator_agent_mock(monkeypatch):
    """Test EvaluatorAgent with mocked valid response."""
    import ai_engine.agents.base_agent as base_agent_mod

    mock_eval = json.dumps({
        "category_scores": {"statistical_reasoning": 85.0, "methodology": 90.0},
        "feedback": "Strong reasoning shown in sampling design choice.",
        "strengths": ["Clear explanation of FSU selection"],
        "weaknesses": [],
        "confidence": 0.92
    })

    monkeypatch.setattr(base_agent_mod, "generate", lambda *args, **kwargs: (mock_eval, "qwen2.5:7b"))

    agent = EvaluatorAgent()
    res = agent.run({
        "rubric": {"statistical_reasoning": 0.5, "methodology": 0.5},
        "learner_answer": "FSUs are chosen with PPS selection.",
        "reference_context": "FSUs are chosen using PPSWR."
    })

    assert res.success is True
    assert res.data["category_scores"]["statistical_reasoning"] == 85.0
    assert res.confidence == 0.92


def test_mistake_dna_agent_mock(monkeypatch):
    """Test MistakeDNAAgent with mocked response."""
    import ai_engine.agents.base_agent as base_agent_mod

    mock_dna = json.dumps({
        "recommendations": [
            {
                "target": "comp-methods",
                "actionable_insight": "Review multi-stage sampling formulas.",
                "recommended_focus": "Sampling variance calculation"
            }
        ],
        "overall_diagnosis": "Learner shows persistent confusion between SRS and PPS sampling."
    })

    monkeypatch.setattr(base_agent_mod, "generate", lambda *args, **kwargs: (mock_dna, "qwen2.5:7b"))

    agent = MistakeDNAAgent()
    res = agent.run({"patterns": [], "total_wrong": 2})

    assert res.success is True
    assert "recommendations" in res.data


def test_adaptive_practice_agent_mock(monkeypatch):
    """Test AdaptivePracticeAgent with mocked response."""
    import ai_engine.agents.base_agent as base_agent_mod

    mock_practice = json.dumps({
        "rationale": "Ramp designed to rebuild core recall before applying variance calculations.",
        "focus_topics": ["PPS Sampling", "Stratification"]
    })

    monkeypatch.setattr(base_agent_mod, "generate", lambda *args, **kwargs: (mock_practice, "qwen2.5:7b"))

    agent = AdaptivePracticeAgent()
    res = agent.run({"user_id": "user-001", "target_competency_id": "comp-methods"})

    assert res.success is True
    assert "rationale" in res.data


def test_mission_agent_mock(monkeypatch):
    """Test MissionAgent with mocked response."""
    import ai_engine.agents.base_agent as base_agent_mod

    mock_mission = json.dumps({
        "category_scores": {"statistical_reasoning": 90.0},
        "feedback": "Excellent decision regarding field replacement.",
        "strengths": ["Adherence to MoSPI guidelines"],
        "weaknesses": [],
        "confidence": 0.95
    })

    monkeypatch.setattr(base_agent_mod, "generate", lambda *args, **kwargs: (mock_mission, "qwen2.5:7b"))

    agent = MissionAgent()
    res = agent.run({
        "mission_id": "mission-001",
        "learner_answer": "I replaced household after 3 attempts.",
        "rubric": {"statistical_reasoning": 1.0}
    })

    assert res.success is True
    assert res.data["category_scores"]["statistical_reasoning"] == 90.0


def test_debug_last_runs_endpoint():
    """Test GET /debug/last-runs endpoint."""
    r = client.get("/debug/last-runs")
    assert r.status_code == 200
    data = r.json()
    assert "runs" in data
    assert "count" in data


def test_bad_input_course_not_found():
    """Deliberately send bad course_id and confirm clean 404 response."""
    r = client.post("/generate-questions", json={
        "course_id": "non-existent-course-xyz-999",
        "number_of_questions": 3,
    })
    assert r.status_code == 404
