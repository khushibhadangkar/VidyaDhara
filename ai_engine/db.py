"""
db.py
-----
Independent JSON store reader for the standalone AI Engine service.
Reads database files from the project-level database/ folder.
"""

from __future__ import annotations

import json
from pathlib import Path
from typing import Any

# Locate the /database directory relative to this file:
# ai_engine/db.py -> ai_engine/ -> repo root -> database/
_DB_DIR = Path(__file__).resolve().parents[1] / "database"

_cache: dict[str, list[dict[str, Any]]] = {}

_FILE_MAP: dict[str, tuple[str, str]] = {
    "users":               ("users.json",               "users"),
    "competencies":        ("competencies.json",         "competencies"),
    "sub_skills":          ("sub_skills.json",           "sub_skills"),
    "assessments":         ("assessments.json",          "assessments"),
    "assessment_results":  ("assessment_results.json",   "assessment_results"),
    "courses":             ("courses.json",               "courses"),
    "recommendations":     ("recommendations.json",       "recommendations"),
    "learning_history":    ("learning_history.json",      "learning_history"),
    "competency_gaps":     ("competency_gaps.json",       "competency_gaps"),
    "questions":           ("questions.json",             "questions"),
}


def get_db_dir() -> Path:
    return _DB_DIR


def get_collection(name: str) -> list[dict[str, Any]]:
    """Return collection items as list of dicts, loading once into cache."""
    if name not in _FILE_MAP:
        raise KeyError(f"Unknown collection: '{name}'. Valid names: {list(_FILE_MAP)}")

    if name not in _cache:
        filename, top_key = _FILE_MAP[name]
        path = _DB_DIR / filename
        with open(path, encoding="utf-8-sig") as f:
            data = json.load(f)
        _cache[name] = data.get(top_key, [])

    return _cache[name]


def clear_cache(name: str | None = None) -> None:
    if name:
        _cache.pop(name, None)
    else:
        _cache.clear()


def find_by_id(collection: str, id_field: str, value: str) -> dict[str, Any] | None:
    return next(
        (item for item in get_collection(collection) if item.get(id_field) == value),
        None,
    )
