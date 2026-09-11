"""Lightweight repeated-error pattern detection from learner answers with MistakeDNAAgent enrichment."""

from __future__ import annotations

from collections import Counter
from typing import Any

try:
    from ai_engine.agents.mistake_dna_agent import MistakeDNAAgent
except ImportError:
    from agents.mistake_dna_agent import MistakeDNAAgent


def analyze_mistake_dna(
    questions: list[dict[str, Any]],
    answers: dict[str, int],
) -> list[dict[str, Any]]:
    """Detect patterns in wrong answers by competency, sub-skill, and cognitive level.

    Uses deterministic counting math, and enriches via MistakeDNAAgent if available.
    """
    wrong_by_comp: Counter[str] = Counter()
    wrong_by_skill: Counter[str] = Counter()
    wrong_by_bloom: Counter[str] = Counter()
    wrong_by_difficulty: Counter[str] = Counter()
    total_wrong = 0

    for q in questions:
        qid = q["id"]
        chosen = answers.get(qid)
        correct = q.get("correct_index", q.get("correct_answer"))
        if chosen is None or chosen == correct:
            continue

        total_wrong += 1
        comp = q.get("competency_id", "unknown")
        skill = q.get("skill") or q.get("sub_skill_id", "unknown")
        bloom = q.get("cognitive_level", "Apply")
        diff = q.get("difficulty", "Intermediate")

        wrong_by_comp[comp] += 1
        wrong_by_skill[skill] += 1
        wrong_by_bloom[bloom] += 1
        wrong_by_difficulty[diff] += 1

    if total_wrong == 0:
        return []

    patterns: list[dict[str, Any]] = []

    def _severity(count: int, total: int) -> str:
        ratio = count / total
        if ratio >= 0.6:
            return "high"
        if ratio >= 0.35:
            return "medium"
        return "low"

    for comp, count in wrong_by_comp.most_common(3):
        patterns.append({
            "pattern": f"Repeated errors in competency {comp}",
            "dimension": "competency",
            "target": comp,
            "frequency": count,
            "severity": _severity(count, total_wrong),
            "interpretation": (
                f"Learner missed {count} of {total_wrong} incorrect items tied to {comp}. "
                "Review core concepts and worked examples for this competency."
            ),
        })

    for skill, count in wrong_by_skill.most_common(3):
        if count < 2:
            continue
        patterns.append({
            "pattern": f"Sub-skill weakness: {skill}",
            "dimension": "sub_skill",
            "target": skill,
            "frequency": count,
            "severity": _severity(count, total_wrong),
            "interpretation": (
                f"Multiple errors ({count}) on sub-skill '{skill}'. "
                "Targeted practice recommended before reassessment."
            ),
        })

    for bloom, count in wrong_by_bloom.most_common(2):
        if count >= 2:
            patterns.append({
                "pattern": f"Errors at {bloom} cognitive level",
                "dimension": "cognitive_level",
                "target": bloom,
                "frequency": count,
                "severity": _severity(count, total_wrong),
                "interpretation": (
                    f"Struggles with {bloom}-level items suggest moving from recall to applied practice."
                ),
            })

    # Optional AI enrichment via MistakeDNAAgent
    try:
        agent = MistakeDNAAgent()
        res = agent.run({
            "patterns": patterns,
            "total_wrong": total_wrong,
        })
        if res.success and res.data:
            recs = res.data.get("recommendations", [])
            if recs and isinstance(recs, list):
                rec_map = {r.get("target"): r.get("actionable_insight") for r in recs if isinstance(r, dict)}
                for p in patterns:
                    target_name = p.get("target")
                    if target_name in rec_map and rec_map[target_name]:
                        p["interpretation"] = f"{p['interpretation']} AI Advice: {rec_map[target_name]}"
    except Exception:
        # Fall back cleanly to deterministic patterns if agent is unavailable or fails
        pass

    # Deduplicate by pattern text, keep highest frequency
    seen: set[str] = set()
    unique: list[dict[str, Any]] = []
    for p in sorted(patterns, key=lambda x: (-x["frequency"], x["pattern"])):
        if p["pattern"] not in seen:
            seen.add(p["pattern"])
            unique.append(p)

    return unique[:5]
