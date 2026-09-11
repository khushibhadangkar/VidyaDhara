"""
test_lifecycle.py
-----------------
Comprehensive tests verifying all 7 stages of the Competency Lifecycle:
1. Official Profile
2. Competency Assessment (Diagnostic)
3. Skill Gap Engine
4. iGOT Course Mapping
5. Personalized Learning Path
6. Assessment (Verification)
7. Competency Update
"""

from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)


def test_stage_1_official_profile():
    """Verify Stage 1: Official Profile loads with civil servant credentials and FRAC competencies."""
    r = client.get("/api/v1/lifecycle/profile/user-001")
    assert r.status_code == 200
    data = r.json()

    assert "official" in data
    assert data["official"]["id"] == "user-001"
    assert data["official"]["name"] == "Ananya Sharma"
    assert "Subordinate Statistical Service" in data["official"]["cadre"]
    assert "MOSPI" in data["official"]["employee_id"]

    assert "cadre_standards" in data
    assert data["cadre_standards"]["default_benchmark"] == 65

    assert "competencies" in data
    assert len(data["competencies"]) >= 6
    comp_ids = [c["id"] for c in data["competencies"]]
    assert "comp-computing" in comp_ids
    assert "comp-methods" in comp_ids


def test_stage_2_diagnostic_assessment():
    """Verify Stage 2: Diagnostic Assessment questions loaded safely without answers."""
    r = client.get("/api/v1/lifecycle/diagnostic-assessment/asmt-cadre-diagnostic")
    assert r.status_code == 200
    data = r.json()

    assert data["assessment_id"] == "asmt-cadre-diagnostic"
    assert len(data["questions"]) >= 5

    for q in data["questions"]:
        assert "correct_index" not in q
        assert "correct_answer" not in q
        assert len(q["options"]) == 4
        assert "domain" in q
        assert "skill" in q


def test_stage_3_skill_gap_engine():
    """Verify Stage 3: Skill Gap Engine detects gaps and cognitive misconceptions."""
    # Intentional wrong answers on computing questions (q1: 0 instead of 1, q2: 1 instead of 0)
    answers = {
        "diag-q1": 0,
        "diag-q2": 1,
        "diag-q3": 1,  # correct
        "diag-q4": 1,  # correct
        "diag-q5": 1,  # correct
    }

    r = client.post("/api/v1/lifecycle/skill-gap-engine", json={
        "user_id": "user-001",
        "assessment_id": "asmt-cadre-diagnostic",
        "answers": answers,
    })
    assert r.status_code == 200
    data = r.json()

    assert "gaps" in data
    assert len(data["gaps"]) > 0
    assert "critical_competency" in data
    assert "misconceptions_detected" in data
    assert len(data["misconceptions_detected"]) >= 2

    # High severity gap detected for computing
    comp_gaps = {g["competency_id"]: g for g in data["gaps"]}
    assert "comp-computing" in comp_gaps
    assert comp_gaps["comp-computing"]["severity"] in ("High", "Medium")


def test_stage_4_igot_course_mapping():
    """Verify Stage 4: iGOT course mapping returns verified courses with DO IDs and links."""
    r = client.post("/api/v1/lifecycle/course-mapping", json={
        "user_id": "user-001",
        "gap_competency_ids": ["comp-computing", "comp-methods"],
    })
    assert r.status_code == 200
    data = r.json()

    assert "mapped_courses" in data
    assert len(data["mapped_courses"]) >= 2

    for c in data["mapped_courses"]:
        assert "igot_course_id" in c
        assert "title" in c
        assert "provider" in c
        assert "official_url" in c
        assert "match_reason" in c
        assert "learning_outcomes" in c


def test_stage_5_personalized_learning_path():
    """Verify Stage 5: Personalized learning path is dynamically sequenced into phases."""
    r = client.post("/api/v1/lifecycle/learning-path", json={
        "user_id": "user-001",
        "mapped_course_ids": ["course-2", "course-1"],
    })
    assert r.status_code == 200
    data = r.json()

    assert "phases" in data
    assert len(data["phases"]) == 3
    assert data["total_modules"] >= 7
    assert data["overall_progress_pct"] >= 0

    p1 = data["phases"][0]
    assert "Python" in p1["subtitle"]
    assert len(p1["modules"]) >= 3


def test_stage_6_verification_assessment():
    """Verify Stage 6: Verification questions and evaluation logic."""
    r = client.get("/api/v1/lifecycle/verification-assessment")
    assert r.status_code == 200
    data = r.json()
    assert len(data["questions"]) >= 5

    # Submit verification with correct answers
    answers = {
        "verif-q1": 0,
        "verif-q2": 0,
        "verif-q3": 1,
        "verif-q4": 1,
        "verif-q5": 0,
    }

    r_submit = client.post("/api/v1/lifecycle/verify-assessment", json={
        "user_id": "user-001",
        "answers": answers,
    })
    assert r_submit.status_code == 200
    res = r_submit.json()
    assert res["score"] == 100
    assert res["passed"] is True
    assert len(res["evaluations"]) == 5

    for ev in res["evaluations"]:
        assert ev["is_correct"] is True
        assert "explanation" in ev
        assert "official_citation" in ev


def test_stage_7_competency_update():
    """Verify Stage 7: Competency update persists new score, creates verifiable evidence hash, and returns delta."""
    from app.repositories.json_store import update_collection_item, clear_cache
    update_collection_item("users", "id", "user-001", {
        "overall_proficiency": 62,
        "competency_scores": {
            "comp-methods": 72,
            "comp-visualisation": 58,
            "comp-analysis": 69,
            "comp-computing": 41,
            "comp-quality": 62,
            "comp-design": 74,
        }
    })
    clear_cache("users")

    r = client.post("/api/v1/lifecycle/update-competency", json={
        "user_id": "user-001",
        "verification_score": 92,
        "target_competencies": ["comp-computing", "comp-methods"],
    })
    assert r.status_code == 200
    data = r.json()

    assert data["success"] is True
    assert "verification_hash" in data
    assert "VD-KMY-2026" in data["verification_hash"]
    assert data["after_scores"]["comp-computing"] >= 88
    assert data["overall_proficiency_after"] > data["overall_proficiency_before"]

    assert "certificate" in data
    assert data["certificate"]["recipient_name"] == "Ananya Sharma"
    assert "Specialist" in data["certificate"]["frac_level"]

    # Verify user record in database was updated
    r_user = client.get("/api/v1/users/user-001")
    assert r_user.status_code == 200
    user = r_user.json()
    assert user["competency_scores"]["comp-computing"] >= 88
