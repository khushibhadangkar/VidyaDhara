import os
import pytest
from fastapi.testclient import TestClient
from app.main import app
from app.auth import get_current_user

client = TestClient(app)

def test_mock_service_envelopes():
    from app.main import app
    from app.auth import get_current_user
    os.environ["IGOT_MODE"] = "mock"
    # Unauthenticated rejected
    app.dependency_overrides.pop(get_current_user, None)
    r_no_auth = client.get("/api/v1/igot/profile")
    assert r_no_auth.status_code == 401

    # Override get_current_user
    app.dependency_overrides[get_current_user] = lambda: {"id": "user-001"}
    
    try:
        r_profile = client.get("/api/v1/igot/profile")
        assert r_profile.status_code == 200
        data = r_profile.json()
        assert "responseCode" in data
        assert data["responseCode"] == "OK"
        assert "result" in data
        assert data["result"]["response"]["id"] == "user-001"
        
        r_courses = client.get("/api/v1/igot/courses/search?q=test")
        assert r_courses.status_code == 200
        assert r_courses.json()["result"]["response"]["count"] == 2
    finally:
        app.dependency_overrides.clear()

def test_live_service_missing_creds():
    os.environ["IGOT_MODE"] = "live"
    if "IGOT_API_KEY" in os.environ:
        del os.environ["IGOT_API_KEY"]
    if "IGOT_BEARER_TOKEN" in os.environ:
        del os.environ["IGOT_BEARER_TOKEN"]
    
    app.dependency_overrides[get_current_user] = lambda: {"id": "user-001"}
    
    try:
        r = client.get("/api/v1/igot/profile")
        assert r.status_code == 200
        
        data = r.json()
        assert data["responseCode"] == "UNAUTHORIZED"
        assert "iGOT credentials missing" in data["params"]["errmsg"]
    finally:
        app.dependency_overrides.clear()
        os.environ["IGOT_MODE"] = "mock"
