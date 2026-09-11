"""Shared question helpers for sessions and AI engine."""

from typing import Any


def safe_question(q: dict[str, Any]) -> dict[str, Any]:
    """Return question without server-only answer fields."""
    return {
        "id": q["id"],
        "domain": q.get("domain"),
        "skill": q.get("skill"),
        "context": q.get("context"),
        "question": q.get("question") or q.get("text"),
        "options": q.get("options", []),
        "difficulty": q.get("difficulty"),
        "cognitive_level": q.get("cognitive_level"),
        "competency_id": q.get("competency_id"),
        "sub_skill_id": q.get("sub_skill_id"),
        "source": q.get("source"),
        "document_id": q.get("document_id"),
        "document_name": q.get("document_name"),
    }
