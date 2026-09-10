"""Competency evidence chain — traceable learner actions."""

from __future__ import annotations

import json
import uuid
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

try:
    from ai_engine.db import get_db_dir
    _EVIDENCE_FILE = get_db_dir() / "competency_evidence.json"
except ImportError:
    try:
        from db import get_db_dir
        _EVIDENCE_FILE = get_db_dir() / "competency_evidence.json"
    except ImportError:
        _EVIDENCE_FILE = Path(__file__).resolve().parents[1] / "database" / "competency_evidence.json"


def _load() -> list[dict[str, Any]]:
    if not _EVIDENCE_FILE.exists():
        return []
    with open(_EVIDENCE_FILE, encoding="utf-8-sig") as f:
        return json.load(f).get("evidence", [])


def _save(records: list[dict[str, Any]]) -> None:
    _EVIDENCE_FILE.parent.mkdir(parents=True, exist_ok=True)
    with open(_EVIDENCE_FILE, "w", encoding="utf-8") as f:
        json.dump({"evidence": records}, f, indent=2, ensure_ascii=False)


def record_evidence(
    *,
    user_id: str,
    competency_id: str,
    sub_skill_id: str | None,
    source: str,
    action: str,
    result_score: float,
    session_id: str | None = None,
    course_id: str | None = None,
    mission_id: str | None = None,
    metadata: dict[str, Any] | None = None,
) -> dict[str, Any]:
    """Append evidence record: Competency → Sub-skill → Action → Result."""
    records = _load()
    entry = {
        "id": f"ev-{uuid.uuid4().hex[:10]}",
        "user_id": user_id,
        "competency_id": competency_id,
        "sub_skill_id": sub_skill_id,
        "source": source,
        "action": action,
        "result_score": round(result_score, 1),
        "session_id": session_id,
        "course_id": course_id,
        "mission_id": mission_id,
        "metadata": metadata or {},
        "recorded_at": datetime.now(timezone.utc).isoformat(),
    }
    records.append(entry)
    _save(records)
    return entry


def record_session_evidence(
    user_id: str,
    session_id: str,
    result: dict[str, Any],
    *,
    source: str = "Assessment",
    course_id: str | None = None,
) -> list[dict[str, Any]]:
    """Create evidence entries from a completed session result."""
    created: list[dict[str, Any]] = []
    comp_perf = result.get("competency_performance", {})

    for comp_id, score in comp_perf.items():
        entry = record_evidence(
            user_id=user_id,
            competency_id=comp_id,
            sub_skill_id=None,
            source=source,
            action=f"Completed assessment session {session_id}",
            result_score=float(score),
            session_id=session_id,
            course_id=course_id,
            metadata={
                "overall_score": result.get("score"),
                "passed": result.get("passed"),
                "gaps": result.get("gaps", []),
            },
        )
        created.append(entry)

    for sp in result.get("skill_performance", []):
        entry = record_evidence(
            user_id=user_id,
            competency_id=_infer_comp_from_skill(sp["skill"], comp_perf),
            sub_skill_id=sp.get("sub_skill_id"),
            source=source,
            action=f"Skill performance: {sp['skill']}",
            result_score=float(sp["score"]),
            session_id=session_id,
            course_id=course_id,
        )
        created.append(entry)

    return created


def _infer_comp_from_skill(skill: str, comp_perf: dict[str, float]) -> str:
    if comp_perf:
        return next(iter(comp_perf.keys()))
    return "comp-methods"


def get_evidence_for_user(user_id: str) -> list[dict[str, Any]]:
    return [e for e in _load() if e.get("user_id") == user_id]
