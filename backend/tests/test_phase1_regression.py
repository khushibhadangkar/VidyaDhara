"""Phase 1 regression tests — existing session engine."""

from fastapi.testclient import TestClient

from app.main import app

client = TestClient(app)


def test_health():
    r = client.get("/api/v1/health")
    assert r.status_code == 200
    assert r.json()["status"] == "ok"


def test_list_courses():
    r = client.get("/api/v1/courses")
    assert r.status_code == 200
    assert isinstance(r.json(), list)
    assert len(r.json()) > 0


def test_static_assessment_session_flow():
    r = client.post("/api/v1/assessment-sessions", json={
        "assessment_id": "asmt-sampling",
        "user_id": "user-001",
    })
    assert r.status_code == 200
    data = r.json()
    assert "session_id" in data
    assert len(data["questions"]) > 0
    for q in data["questions"]:
        assert "correct_index" not in q
        assert "correct_answer" not in q

    session_id = data["session_id"]
    answers = {q["id"]: 0 for q in data["questions"]}
    r2 = client.post(f"/api/v1/assessment-sessions/{session_id}/submit", json={"answers": answers})
    assert r2.status_code == 200
    result = r2.json()
    assert "score" in result
    assert "gaps" in result
    assert "mistake_dna" in result


def test_invalid_assessment():
    r = client.post("/api/v1/assessment-sessions", json={
        "assessment_id": "nonexistent",
        "user_id": "user-001",
    })
    assert r.status_code == 404
