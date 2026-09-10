"""Validate AI-generated question JSON."""

from __future__ import annotations

from typing import Any

VALID_DIFFICULTIES = {"Beginner", "Intermediate", "Advanced"}
VALID_BLOOM = {"Recall", "Understand", "Apply", "Analyze", "Evaluate"}


def _normalize_options(options: list[Any]) -> list[str] | None:
    if not isinstance(options, list) or len(options) != 4:
        return None
    normalized = [str(o).strip() for o in options]
    if any(not o for o in normalized):
        return None
    if len(set(o.lower() for o in normalized)) != 4:
        return None
    return normalized


def validate_question(
    raw: dict[str, Any],
    *,
    valid_competency_ids: set[str],
    valid_sub_skill_ids: set[str],
    seen_questions: set[str],
) -> tuple[dict[str, Any] | None, str | None]:
    """Return (normalized_question, error_reason)."""
    question_text = str(raw.get("question", "")).strip()
    if not question_text or len(question_text) < 15:
        return None, "question too short or missing"

    if question_text.lower() in seen_questions:
        return None, "duplicate question"

    options = _normalize_options(raw.get("options", []))
    if options is None:
        return None, "invalid options (need exactly 4 unique non-empty)"

    try:
        correct = int(raw.get("correct_answer", raw.get("correct_index", -1)))
    except (TypeError, ValueError):
        return None, "invalid correct_answer"
    if correct not in (0, 1, 2, 3):
        return None, "correct_answer out of range"

    explanation = str(raw.get("explanation", "")).strip()
    if len(explanation) < 10:
        return None, "explanation missing or too short"

    competency_id = str(raw.get("competency_id", "")).strip()
    sub_skill_id = str(raw.get("sub_skill_id", "")).strip()

    if competency_id.replace("_", "-") in valid_competency_ids:
        competency_id = competency_id.replace("_", "-")
    elif valid_competency_ids and competency_id not in valid_competency_ids:
        competency_id = sorted(list(valid_competency_ids))[0]

    if sub_skill_id.replace("_", "-") in valid_sub_skill_ids:
        sub_skill_id = sub_skill_id.replace("_", "-")
    elif valid_sub_skill_ids and sub_skill_id not in valid_sub_skill_ids:
        sub_skill_id = sorted(list(valid_sub_skill_ids))[0]

    if competency_id not in valid_competency_ids:
        return None, f"invalid competency_id: {competency_id}"
    if sub_skill_id not in valid_sub_skill_ids:
        return None, f"invalid sub_skill_id: {sub_skill_id}"

    raw_diff = str(raw.get("difficulty", "Intermediate")).strip().capitalize()
    if raw_diff not in VALID_DIFFICULTIES:
        return None, f"invalid difficulty: {raw.get('difficulty')}"
    difficulty = raw_diff

    raw_bloom = str(raw.get("cognitive_level", raw.get("bloom_level", "Apply"))).strip().capitalize()
    bloom = raw_bloom if raw_bloom in VALID_BLOOM else "Apply"

    seen_questions.add(question_text.lower())

    res_dict = {
        "question": question_text,
        "options": options,
        "correct_answer": correct,
        "correct_index": correct,
        "explanation": explanation,
        "competency_id": competency_id,
        "sub_skill_id": sub_skill_id,
        "skill": str(raw.get("skill", raw.get("sub_skill", ""))).strip() or sub_skill_id,
        "domain": str(raw.get("domain", "")).strip(),
        "difficulty": difficulty,
        "cognitive_level": bloom,
        "context": str(raw.get("context", "")).strip(),
    }
    for k in ("source", "document_id", "document_name", "code_snippet", "where_went_wrong", "citation"):
        if k in raw:
            res_dict[k] = raw[k]
    return res_dict, None


def validate_questions_batch(
    raw_questions: list[dict[str, Any]],
    *,
    valid_competency_ids: set[str],
    valid_sub_skill_ids: set[str],
) -> tuple[list[dict[str, Any]], list[str]]:
    accepted: list[dict[str, Any]] = []
    errors: list[str] = []
    seen: set[str] = set()

    for i, raw in enumerate(raw_questions):
        normalized, err = validate_question(
            raw,
            valid_competency_ids=valid_competency_ids,
            valid_sub_skill_ids=valid_sub_skill_ids,
            seen_questions=seen,
        )
        if normalized:
            accepted.append(normalized)
        else:
            errors.append(f"Q{i + 1}: {err}")

    return accepted, errors
