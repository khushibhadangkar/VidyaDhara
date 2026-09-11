"""Pytest configuration for AI Engine tests."""

import sys
from pathlib import Path

tests_dir = Path(__file__).resolve().parent
ai_engine_dir = tests_dir.parent
repo_root = ai_engine_dir.parent

for p in (str(repo_root), str(ai_engine_dir)):
    if p not in sys.path:
        sys.path.insert(0, p)
