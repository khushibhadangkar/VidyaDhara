"""Competency passport — evidence-backed profile aggregation."""

from __future__ import annotations

from typing import Any

try:
    from ai_engine.evidence import get_evidence_for_user
    from ai_engine.db import find_by_id, get_collection
except ImportError:
    from evidence import get_evidence_for_user
    from db import find_by_id, get_collection


def build_competency_profile(user_id: str) -> dict[str, Any]:
    """
    Merge baseline user scores with evidence-backed updates.
    Evidence scores weighted average with baseline when present.
    """
    user = find_by_id("users", "id", user_id)
    if not user:
        raise KeyError(f"User '{user_id}' not found")

    baseline_comp = user.get("competency_scores", {})
    baseline_sub = user.get("sub_skill_scores", {})
    evidence = get_evidence_for_user(user_id)

    competencies_list = get_collection("competencies")
    sub_skills_list = get_collection("sub_skills")

    comp_evidence: dict[str, list[float]] = {}
    sub_evidence: dict[str, list[float]] = {}
    comp_sources: dict[str, list[str]] = {}
    sub_sources: dict[str, list[str]] = {}

    for ev in evidence:
        cid = ev.get("competency_id")
        sid = ev.get("sub_skill_id")
        src = ev.get("source", "Assessment")
        score = float(ev.get("result_score", 0))

        if cid:
            comp_evidence.setdefault(cid, []).append(score)
            comp_sources.setdefault(cid, []).append(src)
        if sid:
            sub_evidence.setdefault(sid, []).append(score)
            sub_sources.setdefault(sid, []).append(src)

    competencies_out: list[dict[str, Any]] = []
    for comp in competencies_list:
        cid = comp["id"]
        baseline = float(baseline_comp.get(cid, comp.get("sss_benchmark", 65)))
        ev_scores = comp_evidence.get(cid, [])
        if ev_scores:
            evidence_avg = sum(ev_scores) / len(ev_scores)
            # 60% evidence, 40% baseline when evidence exists
            current = round(0.6 * evidence_avg + 0.4 * baseline, 1)
        else:
            current = baseline

        benchmark = comp.get("sss_benchmark", 65)
        sources = list(dict.fromkeys(comp_sources.get(cid, [])))

        competencies_out.append({
            "competency_id": cid,
            "key": comp.get("key"),
            "name": comp.get("name"),
            "score": current,
            "baseline_score": baseline,
            "benchmark": benchmark,
            "gap": max(0, benchmark - current),
            "evidence_count": len(ev_scores),
            "sources": sources or ["Baseline Profile"],
            "has_evidence": bool(ev_scores),
        })

    sub_skills_out: list[dict[str, Any]] = []
    for ss in sub_skills_list:
        sid = ss["id"]
        baseline = float(baseline_sub.get(sid, 60))
        ev_scores = sub_evidence.get(sid, [])
        if ev_scores:
            evidence_avg = sum(ev_scores) / len(ev_scores)
            current = round(0.65 * evidence_avg + 0.35 * baseline, 1)
        else:
            current = baseline

        sub_skills_out.append({
            "sub_skill_id": sid,
            "competency_id": ss.get("competency_id"),
            "name": ss.get("name"),
            "score": current,
            "baseline_score": baseline,
            "evidence_count": len(ev_scores),
            "sources": list(dict.fromkeys(sub_sources.get(sid, []))) or ["Baseline Profile"],
            "has_evidence": bool(ev_scores),
        })

    strengths = [c["name"] for c in competencies_out if c["score"] >= c["benchmark"]][:3]
    gaps = [c for c in competencies_out if c["gap"] > 0]
    gaps.sort(key=lambda x: x["gap"], reverse=True)

    return {
        "user_id": user_id,
        "name": user.get("name"),
        "overall_proficiency": user.get("overall_proficiency"),
        "competencies": competencies_out,
        "sub_skills": sub_skills_out,
        "strengths": strengths,
        "gaps": gaps[:5],
        "recommended_practice_areas": [g["name"] for g in gaps[:3]],
        "evidence_total": len(evidence),
        "learning_loop": {
            "last_updated": evidence[-1]["recorded_at"] if evidence else None,
            "suggested_next": "Practice" if gaps else "Reassessment",
        },
    }
