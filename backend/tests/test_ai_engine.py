"""Phase 2–5 AI engine unit and integration tests."""

import pytest
from fastapi.testclient import TestClient

from ai_engine.mistake_dna import analyze_mistake_dna
from ai_engine.validation import validate_questions_batch
from ai_engine.adaptive_practice import build_practice_plan
from ai_engine.models import PracticeGenerateRequest
from app.main import app

client = TestClient(app)

VALID_COMP = {"comp-methods", "comp-design", "comp-quality"}
VALID_SKILL = {"ss-001", "ss-002", "ss-003"}


def test_validate_questions_rejects_duplicates():
    raw = [
        {
            "question": "What is PPS sampling in NSS surveys?",
            "options": ["A", "B", "C", "D"],
            "correct_answer": 1,
            "explanation": "PPS uses size measures for selection probability.",
            "competency_id": "comp-methods",
            "sub_skill_id": "ss-001",
            "difficulty": "Intermediate",
            "cognitive_level": "Apply",
        },
        {
            "question": "What is PPS sampling in NSS surveys?",
            "options": ["A", "B", "C", "D"],
            "correct_answer": 2,
            "explanation": "Duplicate should be rejected by validator.",
            "competency_id": "comp-methods",
            "sub_skill_id": "ss-001",
            "difficulty": "Intermediate",
            "cognitive_level": "Apply",
        },
    ]
    accepted, errors = validate_questions_batch(
        raw, valid_competency_ids=VALID_COMP, valid_sub_skill_ids=VALID_SKILL
    )
    assert len(accepted) == 1
    assert any("duplicate" in e for e in errors)


def test_validate_invalid_difficulty():
    raw = [{
        "question": "Which formula defines DEFF in cluster sampling?",
        "options": ["A", "B", "C", "D"],
        "correct_answer": 0,
        "explanation": "DEFF compares cluster variance to SRS variance.",
        "competency_id": "comp-methods",
        "sub_skill_id": "ss-002",
        "difficulty": "Expert",
        "cognitive_level": "Apply",
    }]
    accepted, errors = validate_questions_batch(
        raw, valid_competency_ids=VALID_COMP, valid_sub_skill_ids=VALID_SKILL
    )
    assert len(accepted) == 0
    assert errors


def test_mistake_dna_patterns():
    questions = [
        {"id": "q1", "competency_id": "comp-methods", "skill": "Sampling", "correct_index": 0,
         "cognitive_level": "Apply", "difficulty": "Intermediate"},
        {"id": "q2", "competency_id": "comp-methods", "skill": "Sampling", "correct_index": 1,
         "cognitive_level": "Apply", "difficulty": "Intermediate"},
    ]
    answers = {"q1": 1, "q2": 0}
    patterns = analyze_mistake_dna(questions, answers)
    assert len(patterns) >= 1
    assert patterns[0]["frequency"] >= 1


def test_adaptive_practice_plan():
    plan = build_practice_plan(PracticeGenerateRequest(
        user_id="user-001",
        gap_competency_ids=["comp-methods"],
        gap_sub_skill_ids=["ss-001"],
        course_id="course-1",
    ))
    assert plan["total_questions"] == 7
    assert plan["target_competency_id"] == "comp-methods"


def test_invalid_course_generate():
    r = client.post("/api/v1/ai/generate-questions", json={
        "course_id": "invalid-course-xyz",
        "number_of_questions": 3,
    })
    assert r.status_code == 404


def test_competency_profile():
    r = client.get("/api/v1/competency-profile/user-001")
    assert r.status_code == 200
    data = r.json()
    assert data["user_id"] == "user-001"
    assert len(data["competencies"]) > 0


def test_list_missions():
    r = client.get("/api/v1/missions")
    assert r.status_code == 200
    assert len(r.json()["missions"]) >= 1


def test_invalid_mission_submit():
    r = client.post("/api/v1/missions/mission-nss-field-001/submit", json={
        "user_id": "user-001",
        "decisions": [],
    })
    assert r.status_code == 400


def test_expired_generation_id():
    r = client.post("/api/v1/assessment-sessions", json={
        "assessment_id": "asmt-ai-course-1",
        "user_id": "user-001",
        "generation_id": "00000000-0000-0000-0000-000000000000",
        "course_id": "course-1",
        "source": "ai-generated",
    })
    assert r.status_code == 404
