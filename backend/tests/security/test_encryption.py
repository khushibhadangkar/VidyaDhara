import pytest
from fastapi.testclient import TestClient
from app.main import app
import base64

client = TestClient(app)

def test_confidential_notes_encryption_flow():
    # 1. Post a new encrypted note
    test_ciphertext = base64.b64encode(b"encrypted-data-blob").decode("utf-8")
    test_iv = base64.b64encode(b"random-iv").decode("utf-8")

    create_res = client.post("/api/v1/security/confidential-notes", json={
        "ciphertext_base64": test_ciphertext,
        "iv_base64": test_iv
    })
    
    assert create_res.status_code == 200, create_res.text
    data = create_res.json()
    assert data["ciphertext_base64"] == test_ciphertext
    assert data["iv_base64"] == test_iv
    assert "id" in data
    assert "user_id" in data

    # 2. Get the notes back
    list_res = client.get("/api/v1/security/confidential-notes")
    assert list_res.status_code == 200, list_res.text
    
    notes = list_res.json()
    assert len(notes) > 0
    
    # Verify the note we just created is returned exactly as ciphertext
    found = False
    for note in notes:
        if note["id"] == data["id"]:
            assert note["ciphertext_base64"] == test_ciphertext
            assert note["iv_base64"] == test_iv
            assert "plaintext" not in note
            found = True
            
    assert found
