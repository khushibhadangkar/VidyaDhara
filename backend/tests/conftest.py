"""
conftest.py
-----------
Configures sys.path so tests can import both `app` from `backend`
and `ai_engine` from the project root.
"""

import sys
from pathlib import Path

_BACKEND_DIR = Path(__file__).resolve().parents[1]
_REPO_ROOT = Path(__file__).resolve().parents[2]

for p in [str(_REPO_ROOT), str(_BACKEND_DIR)]:
    if p not in sys.path:
        sys.path.insert(0, p)

import pytest
from app.main import app
from app.auth import get_current_user

@pytest.fixture(autouse=True)
def mock_auth():
    app.dependency_overrides[get_current_user] = lambda: {"id": "user-001"}
    yield
    app.dependency_overrides.pop(get_current_user, None)
