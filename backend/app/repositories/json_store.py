"""
json_store.py
-------------
Single place for reading JSON database files.
Files are loaded once and cached in memory for the lifetime of the server.

Usage:
    from app.repositories.json_store import get_collection

    users = get_collection("users")          # returns list[dict]
    courses = get_collection("courses")      # returns list[dict]
"""

import json
from pathlib import Path
from typing import Any

# Resolve the /database directory relative to this file's location:
#   backend/app/repositories/json_store.py  ->  ../../..  ->  repo root  ->  database/
_DB_DIR = Path(__file__).resolve().parents[3] / "database"

# Simple in-memory cache: { filename_stem -> parsed list }
_cache: dict[str, list[dict[str, Any]]] = {}

# Maps a logical collection name to its JSON file and the top-level key inside it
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
    "competency_evidence": ("competency_evidence.json",   "evidence"),
    "questions":           ("questions.json",             "questions"),
}


def get_collection(name: str) -> list[dict[str, Any]]:
    """
    Return the list for a named collection, loading from disk on first access.
    Raises KeyError for unknown collection names.
    Raises FileNotFoundError if the JSON file is missing.
    """
    if name not in _FILE_MAP:
        raise KeyError(f"Unknown collection: '{name}'. Valid names: {list(_FILE_MAP)}")

    if name not in _cache:
        filename, top_key = _FILE_MAP[name]
        path = _DB_DIR / filename
        with open(path, encoding="utf-8-sig") as f:
            data = json.load(f)
        _cache[name] = data.get(top_key, [])

    return _cache[name]


def save_collection(name: str, items: list[dict[str, Any]]) -> None:
    """
    Save the given collection items to disk and update cache.
    Preserves other root-level metadata if present.
    """
    if name not in _FILE_MAP:
        raise KeyError(f"Unknown collection: '{name}'. Valid names: {list(_FILE_MAP)}")

    filename, top_key = _FILE_MAP[name]
    path = _DB_DIR / filename
    existing_data: dict[str, Any] = {}
    if path.exists():
        try:
            with open(path, encoding="utf-8-sig") as f:
                existing_data = json.load(f)
        except Exception:
            existing_data = {}

    existing_data[top_key] = items
    with open(path, "w", encoding="utf-8") as f:
        json.dump(existing_data, f, indent=2, ensure_ascii=False)

    _cache[name] = items


def update_collection_item(collection: str, id_field: str, value: str, updates: dict[str, Any]) -> dict[str, Any] | None:
    """
    Find an item in collection by id_field == value, merge updates into it,
    and persist the collection to disk. Returns updated item or None.
    """
    items = get_collection(collection)
    for item in items:
        if item.get(id_field) == value:
            item.update(updates)
            save_collection(collection, items)
            return item
    return None


def clear_cache(name: str | None = None) -> None:
    """Clear in-memory cache for a single collection or all collections."""
    if name:
        _cache.pop(name, None)
    else:
        _cache.clear()


def find_by_id(collection: str, id_field: str, value: str) -> dict[str, Any] | None:
    """
    Return the first item in a collection where item[id_field] == value,
    or None if not found.
    """
    return next(
        (item for item in get_collection(collection) if item.get(id_field) == value),
        None,
    )
