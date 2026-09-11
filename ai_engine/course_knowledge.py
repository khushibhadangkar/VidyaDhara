"""Load structured course knowledge for AI grounding."""

from __future__ import annotations

import json
from pathlib import Path
from typing import Any

try:
    from ai_engine.db import find_by_id, get_collection, get_db_dir
except ImportError:
    from db import find_by_id, get_collection, get_db_dir

_DB_DIR = get_db_dir()
_KNOWLEDGE_FILE = _DB_DIR / "course_knowledge.json"
_cache: dict[str, dict[str, Any]] | None = None


def _load_knowledge_index() -> dict[str, dict[str, Any]]:
    global _cache
    if _cache is not None:
        return _cache

    if not _KNOWLEDGE_FILE.exists():
        _cache = {}
        return _cache

    with open(_KNOWLEDGE_FILE, encoding="utf-8-sig") as f:
        data = json.load(f)

    _cache = {entry["course_id"]: entry for entry in data.get("course_knowledge", [])}
    return _cache


def get_course_knowledge(course_id: str) -> dict[str, Any]:
    """Return structured knowledge for a course, merging catalog + knowledge file."""
    course = find_by_id("courses", "id", course_id)
    if not course:
        raise KeyError(f"Course '{course_id}' not found")

    knowledge = _load_knowledge_index().get(course_id, {})
    raw_comps = course.get("competencies")
    if isinstance(raw_comps, list):
        competencies = [str(c) for c in raw_comps if c]
    elif isinstance(raw_comps, dict):
        competencies = [str(k) for k in raw_comps.keys() if k]
    else:
        competencies = []

    # If course has no competencies mapped, assign relevant MoSPI competencies from DB
    if not competencies:
        all_comps = get_collection("competencies")
        competencies = [c["id"] for c in all_comps[:2]]

    raw_skills = course.get("sub_skills")
    if isinstance(raw_skills, list):
        sub_skills = [str(s) for s in raw_skills if s]
    elif isinstance(raw_skills, dict):
        sub_skills = [str(k) for k in raw_skills.keys() if k]
    else:
        sub_skills = []

    comp_names = []
    for cid in competencies:
        comp = find_by_id("competencies", "id", cid)
        if comp:
            comp_names.append(comp.get("name", cid))

    sub_skill_details = []
    for sid in sub_skills:
        ss = find_by_id("sub_skills", "id", sid)
        if ss:
            sub_skill_details.append({
                "id": sid,
                "name": ss.get("name", sid),
                "description": ss.get("description", ""),
            })

    # If no sub-skills mapped, assign default sub-skills from the competencies
    if not sub_skill_details:
        all_skills = get_collection("sub_skills")
        for ss in all_skills:
            if ss.get("competency_id") in competencies or not sub_skill_details:
                sub_skill_details.append({
                    "id": ss["id"],
                    "name": ss.get("name", ss["id"]),
                    "description": ss.get("description", ""),
                })
            if len(sub_skill_details) >= 3:
                break

    title = course.get("title") or course_id
    category = course.get("category") or "Official Statistics"
    provider = course.get("provider") or "iGOT Karmayogi"
    desc = course.get("description") or course.get("summary")
    if not desc:
        desc = f"Professional training course on {title} provided by {provider} under {category}."

    learning_outcomes = course.get("learning_outcomes")
    if not isinstance(learning_outcomes, list) or not learning_outcomes:
        learning_outcomes = [
            f"Understand core principles and operational methodologies of {title}",
            f"Apply standard guidelines and best practices in {category}",
        ]

    return {
        "course_id": course_id,
        "title": title,
        "description": desc,
        "provider": provider,
        "level": course.get("level") or "Intermediate",
        "competency_ids": competencies,
        "competency_names": comp_names,
        "sub_skills": sub_skill_details,
        "learning_outcomes": learning_outcomes,
        "topics": knowledge.get("topics", []),
        "content_sections": knowledge.get("content_sections", []),
        "key_concepts": knowledge.get("key_concepts", []),
        "prototype_note": knowledge.get(
            "prototype_note",
            f"Training content for {title} — verified for MoSPI competency development.",
        ),
    }


def build_knowledge_context(course_id: str, max_chars: int = 3500) -> str:
    """Compact text context for LLM prompts."""
    k = get_course_knowledge(course_id)
    lines = [
        f"Course: {k['title']}",
        f"Level: {k['level']}",
        f"Note: {k['prototype_note']}",
        f"Description: {k['description']}",
        "Learning outcomes:",
    ]
    for outcome in k.get("learning_outcomes", [])[:6]:
        lines.append(f"- {outcome}")

    if k.get("topics"):
        lines.append("Topics:")
        for topic in k["topics"][:8]:
            lines.append(f"- {topic}")

    if k.get("key_concepts"):
        lines.append("Key concepts:")
        for concept in k["key_concepts"][:10]:
            lines.append(f"- {concept}")

    if k.get("content_sections"):
        lines.append("Content sections:")
        for section in k["content_sections"][:4]:
            title = section.get("title", "Section")
            summary = section.get("summary", "")
            lines.append(f"- {title}: {summary[:200]}")

    lines.append("Sub-skills:")
    for ss in k.get("sub_skills", [])[:6]:
        lines.append(f"- [{ss['id']}] {ss['name']}: {ss.get('description', '')[:120]}")

    text = "\n".join(lines)
    return text[:max_chars]
