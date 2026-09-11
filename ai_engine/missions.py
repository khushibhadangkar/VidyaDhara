"""Real-world branching mission scenarios using MissionAgent."""

from __future__ import annotations

import json
from pathlib import Path
from typing import Any

try:
    from ai_engine.agents.mission_agent import MissionAgent
    from ai_engine.db import get_db_dir
except ImportError:
    from agents.mission_agent import MissionAgent
    from db import get_db_dir

try:
    _MISSIONS_FILE = get_db_dir() / "missions.json"
except Exception:
    _MISSIONS_FILE = Path(__file__).resolve().parents[1] / "database" / "missions.json"
_cache: list[dict[str, Any]] | None = None


def load_missions() -> list[dict[str, Any]]:
    global _cache
    if _cache is not None:
        return _cache
    with open(_MISSIONS_FILE, encoding="utf-8-sig") as f:
        data = json.load(f)
    _cache = data.get("missions", [])
    return _cache


def get_mission(mission_id: str) -> dict[str, Any] | None:
    return next((m for m in load_missions() if m["id"] == mission_id), None)


def list_missions_for_user(user_id: str) -> list[dict[str, Any]]:
    """Return missions safe for client (no evaluation rubric details hidden server-side)."""
    safe = []
    for m in load_missions():
        safe.append({
            "id": m["id"],
            "title": m["title"],
            "description": m["description"],
            "competency_ids": m.get("competency_ids", []),
            "sub_skill_ids": m.get("sub_skill_ids", []),
            "estimated_minutes": m.get("estimated_minutes", 10),
            "start_node_id": m.get("start_node_id"),
            "nodes": [
                {
                    "id": n["id"],
                    "scenario": n["scenario"],
                    "decision_prompt": n.get("decision_prompt", "What do you do?"),
                    "choices": [
                        {"id": c["id"], "label": c["label"]}
                        for c in n.get("choices", [])
                    ],
                }
                for n in m.get("nodes", [])
            ],
        })
    return safe


def _resolve_path(mission: dict[str, Any], decisions: list[dict[str, Any]]) -> list[dict[str, Any]]:
    """Walk decision path and collect nodes visited."""
    nodes_by_id = {n["id"]: n for n in mission.get("nodes", [])}
    path: list[dict[str, Any]] = []
    current_id = mission.get("start_node_id")

    for decision in decisions:
        node = nodes_by_id.get(current_id or "")
        if not node:
            break
        path.append(node)
        choice_id = decision.get("choice_id")
        choice = next((c for c in node.get("choices", []) if c["id"] == choice_id), None)
        if not choice:
            break
        current_id = choice.get("next_node_id")
        if current_id is None:
            break

    # Final node if terminal
    if current_id and current_id in nodes_by_id:
        final = nodes_by_id[current_id]
        if not path or path[-1]["id"] != final["id"]:
            path.append(final)

    return path


def submit_mission(
    mission_id: str,
    *,
    user_id: str,
    decisions: list[dict[str, Any]],
    free_text_answers: dict[str, str],
) -> dict[str, Any]:
    """Evaluate mission decisions + free-text using rubric + MissionAgent."""
    mission = get_mission(mission_id)
    if not mission:
        raise KeyError(f"Mission '{mission_id}' not found")

    if not decisions:
        raise ValueError("At least one decision is required")

    path = _resolve_path(mission, decisions)
    rubric = mission.get("rubric", {
        "statistical_reasoning": 0.3,
        "method_selection": 0.25,
        "decision_making": 0.2,
        "risk_awareness": 0.15,
        "correctness": 0.1,
    })

    # Deterministic choice scoring
    choice_score = 0
    choice_max = 0
    choice_feedback: list[str] = []
    for i, decision in enumerate(decisions):
        if i >= len(path):
            break
        node = path[i]
        choice_id = decision.get("choice_id")
        choice = next((c for c in node.get("choices", []) if c["id"] == choice_id), None)
        if choice:
            pts = int(choice.get("points", 0))
            choice_max += int(choice.get("max_points", 10))
            choice_score += pts
            if choice.get("consequence"):
                choice_feedback.append(choice["consequence"])

    choice_pct = round((choice_score / choice_max) * 100) if choice_max else 50

    # AI evaluation for free-text final answer if present
    eval_node_id = mission.get("evaluation_node_id")
    free_text = free_text_answers.get(eval_node_id or "", "")
    reference = mission.get("reference_answer", mission.get("description", ""))

    ai_eval: dict[str, Any] | None = None
    if free_text.strip():
        agent = MissionAgent()
        agent_input = {
            "mission_id": mission_id,
            "mission_title": mission.get("title", ""),
            "evaluation_prompt": mission.get("evaluation_prompt", mission.get("title", "")),
            "reference_answer": reference,
            "learner_answer": free_text,
            "rubric": rubric,
        }
        res = agent.run(agent_input)
        if res.success and res.data:
            cat_scores = res.data.get("category_scores", {})
            total_w = sum(rubric.values()) or 1.0
            scores = {k: max(0.0, min(100.0, float(cat_scores.get(k, 0)))) for k in rubric}
            overall_eval = sum(scores[k] * rubric[k] for k in rubric) / total_w
            confidence_eval = max(0.0, min(1.0, float(res.data.get("confidence", res.confidence or 0.5))))

            ai_eval = {
                "scores": {k: round(v, 1) for k, v in scores.items()},
                "overall_score": round(overall_eval, 1),
                "feedback": str(res.data.get("feedback", "")).strip() or "Mission evaluation complete.",
                "strengths": list(res.data.get("strengths", []))[:5],
                "weaknesses": list(res.data.get("weaknesses", []))[:5],
                "confidence": round(confidence_eval, 2),
                "needs_review": confidence_eval < 0.6 or overall_eval < 40,
                "model_used": res.model_used,
            }

    if ai_eval:
        overall = round(0.4 * choice_pct + 0.6 * ai_eval["overall_score"], 1)
        confidence = ai_eval["confidence"]
    else:
        overall = float(choice_pct)
        confidence = 0.75 if decisions else 0.3

    passed = overall >= mission.get("passing_score", 65)
    needs_review = confidence < 0.6

    return {
        "mission_id": mission_id,
        "user_id": user_id,
        "overall_score": overall,
        "passed": passed,
        "choice_score_pct": choice_pct,
        "decision_feedback": choice_feedback,
        "ai_evaluation": ai_eval,
        "confidence": confidence,
        "needs_review": needs_review,
        "competency_ids": mission.get("competency_ids", []),
        "sub_skill_ids": mission.get("sub_skill_ids", []),
        "path_node_ids": [n["id"] for n in path],
    }
