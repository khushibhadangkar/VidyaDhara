"""Unit tests for standalone AI Engine service."""

import pytest
from fastapi.testclient import TestClient

try:
    from ai_engine.main import app
    from ai_engine.validation import validate_questions_batch
    from ai_engine.mistake_dna import analyze_mistake_dna
    from ai_engine.adaptive_practice import build_practice_plan
    from ai_engine.models import PracticeGenerateRequest
except ImportError:
    from main import app
    from validation import validate_questions_batch
    from mistake_dna import analyze_mistake_dna
    from adaptive_practice import build_practice_plan
    from models import PracticeGenerateRequest


client = TestClient(app)

VALID_COMP = {"comp-methods", "comp-design", "comp-quality"}
VALID_SKILL = {"ss-001", "ss-002", "ss-003"}


def test_ai_engine_health():
    r = client.get("/health")
    assert r.status_code == 200
    data = r.json()
    assert data["status"] == "ok"
    assert data["service"] == "ai_engine"


def test_validate_questions():
    raw = [{
        "question": "What is PPS sampling in NSS surveys?",
        "options": ["A", "B", "C", "D"],
        "correct_answer": 1,
        "explanation": "PPS uses size measures for selection probability.",
        "competency_id": "comp-methods",
        "sub_skill_id": "ss-001",
        "difficulty": "Intermediate",
        "cognitive_level": "Apply",
    }]
    accepted, errors = validate_questions_batch(
        raw, valid_competency_ids=VALID_COMP, valid_sub_skill_ids=VALID_SKILL
    )
    assert len(accepted) == 1
    assert not errors


def test_mistake_dna():
    questions = [
        {"id": "q1", "competency_id": "comp-methods", "skill": "Sampling", "correct_index": 0,
         "cognitive_level": "Apply", "difficulty": "Intermediate"},
        {"id": "q2", "competency_id": "comp-methods", "skill": "Sampling", "correct_index": 1,
         "cognitive_level": "Apply", "difficulty": "Intermediate"},
    ]
    answers = {"q1": 1, "q2": 0}
    patterns = analyze_mistake_dna(questions, answers)
    assert len(patterns) >= 1


def test_practice_plan_endpoint():
    r = client.post("/practice/plan", json={
        "user_id": "user-001",
        "gap_competency_ids": ["comp-methods"],
        "gap_sub_skill_ids": ["ss-001"],
        "course_id": "course-1",
    })
    assert r.status_code == 200
    plan = r.json()
    assert plan["total_questions"] == 7
    assert plan["target_competency_id"] == "comp-methods"


def test_competency_profile_endpoint():
    r = client.get("/competency-profile/user-001")
    assert r.status_code == 200
    assert r.json()["user_id"] == "user-001"


def test_list_missions_endpoint():
    r = client.get("/missions")
    assert r.status_code == 200
    assert len(r.json()["missions"]) >= 1
