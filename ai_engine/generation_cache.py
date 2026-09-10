"""Temporary server-side cache for validated AI-generated questions."""

from __future__ import annotations

import uuid
from typing import Any

try:
    from ai_engine.question_utils import safe_question
except ImportError:
    from question_utils import safe_question

_cache: dict[str, dict[str, Any]] = {}


def store_generation(course_id: str, questions: list[dict[str, Any]], meta: dict[str, Any]) -> str:
    gen_id = str(uuid.uuid4())
    _cache[gen_id] = {
        "course_id": course_id,
        "questions": questions,
        "meta": meta,
    }
    return gen_id


def get_generation(gen_id: str) -> dict[str, Any] | None:
    return _cache.get(gen_id)


def consume_generation(gen_id: str) -> dict[str, Any] | None:
    return _cache.pop(gen_id, None)


def safe_questions(questions: list[dict[str, Any]]) -> list[dict[str, Any]]:
    return [safe_question(q) for q in questions]
