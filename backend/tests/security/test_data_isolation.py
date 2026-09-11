import pytest
from fastapi.testclient import TestClient
from app.main import app
from app.auth import get_current_user

# Helper to mock user A
def get_user_a():
    return {"id": "user-A", "email": "a@example.com"}

# Helper to mock user B
def get_user_b():
    return {"id": "user-B", "email": "b@example.com"}

@pytest.fixture(autouse=True)
def override_auth():
    """By default, tests run as user-A"""
    app.dependency_overrides[get_current_user] = get_user_a
    yield
    app.dependency_overrides.clear()

def test_user_profile_isolation():
    client = TestClient(app)
    
    # 1. User A can access their own profile
    response = client.get("/api/v1/users/user-A")
    assert response.status_code == 200
    assert response.json()["id"] == "user-A"
    
    # 2. User A cannot access User B's profile
    response = client.get("/api/v1/users/user-B")
    assert response.status_code == 403
    assert "Access denied" in response.json()["detail"]


def test_session_isolation():
    client = TestClient(app)
    
    # User A starts a session
    start_payload = {
        "assessment_id": "asmt-sampling",
        # Frontend sends user-B, but backend should override it with user-A
        "user_id": "user-B" 
    }
    response = client.post("/api/v1/assessment-sessions", json=start_payload)
    assert response.status_code == 200
    session_id = response.json()["session_id"]
    
    # Verify User A can fetch the session
    response = client.get(f"/api/v1/assessment-sessions/{session_id}")
    assert response.status_code == 200
    assert response.json()["user_id"] == "user-A"  # Overridden!
    
    # Switch auth to User B
    app.dependency_overrides[get_current_user] = get_user_b
    
    # Verify User B cannot fetch User A's session
    response = client.get(f"/api/v1/assessment-sessions/{session_id}")
    assert response.status_code == 403
    assert "Access denied" in response.json()["detail"]
    
    # Verify User B cannot answer on User A's session
    answer_payload = {"question_id": "q1", "answer_index": 0}
    response = client.post(f"/api/v1/assessment-sessions/{session_id}/answer", json=answer_payload)
    assert response.status_code == 403

def test_competency_profile_isolation():
    client = TestClient(app)
    
    # User A tries to get User B's competency profile
    response = client.get("/api/v1/competency-profile/user-B")
    assert response.status_code == 403
    assert "Access denied" in response.json()["detail"]
