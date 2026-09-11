"""Deterministic adaptive practice plan from identified gaps with AdaptivePracticeAgent rationale."""

from __future__ import annotations

from typing import Any

try:
    from ai_engine.agents.adaptive_practice_agent import AdaptivePracticeAgent
    from ai_engine.models import PracticeGenerateRequest
except ImportError:
    from agents.adaptive_practice_agent import AdaptivePracticeAgent
    from models import PracticeGenerateRequest


def build_practice_plan(
    req: PracticeGenerateRequest,
    *,
    mistake_patterns: list[dict[str, Any]] | None = None,
) -> dict[str, Any]:
    """Simple ramp: 3 easy → 3 medium → 1 application per primary gap.

    Deterministic sequence ramp computed in Python; rationale enriched by AdaptivePracticeAgent.
    """
    gaps = list(req.gap_competency_ids or [])
    sub_gaps = list(req.gap_sub_skill_ids or [])

    if mistake_patterns and not gaps:
        for p in mistake_patterns:
            if p.get("dimension") == "competency":
                gaps.append(str(p["target"]))
            elif p.get("dimension") == "sub_skill" and not sub_gaps:
                sub_gaps.append(str(p["target"]))

    primary_comp = gaps[0] if gaps else "comp-methods"
    primary_skill = sub_gaps[0] if sub_gaps else None

    sequence = [
        {"order": 1, "difficulty": "Beginner", "cognitive_level": "Recall", "count": 3},
        {"order": 2, "difficulty": "Intermediate", "cognitive_level": "Understand", "count": 3},
        {"order": 3, "difficulty": "Advanced", "cognitive_level": "Apply", "count": 1},
    ]

    total_questions = sum(s["count"] for s in sequence)
    default_rationale = (
        f"Practice ramp targeting {primary_comp}"
        + (f" / {primary_skill}" if primary_skill else "")
        + ": build recall, then understanding, then one application item."
    )

    rationale = default_rationale
    try:
        agent = AdaptivePracticeAgent()
        res = agent.run({
            "user_id": req.user_id,
            "course_id": req.course_id,
            "target_competency_id": primary_comp,
            "target_sub_skill_id": primary_skill,
            "gap_competency_ids": gaps,
            "gap_sub_skill_ids": sub_gaps,
        })
        if res.success and res.data and res.data.get("rationale"):
            rationale = res.data["rationale"]
    except Exception:
        pass

    return {
        "user_id": req.user_id,
        "course_id": req.course_id,
        "target_competency_id": primary_comp,
        "target_sub_skill_id": primary_skill,
        "sequence": sequence,
        "total_questions": total_questions,
        "rationale": rationale,
        "generation_params": {
            "number_of_questions": total_questions,
            "difficulty": "Intermediate",
            "competency_id": primary_comp,
            "sub_skill_id": primary_skill,
        },
    }
