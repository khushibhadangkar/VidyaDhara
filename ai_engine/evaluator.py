"""AI rubric-based evaluation for free-text and scenario answers using EvaluatorAgent."""

from __future__ import annotations

from typing import Any

try:
    from ai_engine.agents.evaluator_agent import EvaluatorAgent
    from ai_engine.gemini_client import OllamaResponseError, OllamaUnavailableError
    from ai_engine.pii_sanitizer import sanitize_and_verify_prompt, BLOCKED_PII_RESPONSE
except ImportError:
    from agents.evaluator_agent import EvaluatorAgent
    from gemini_client import OllamaResponseError, OllamaUnavailableError
    from pii_sanitizer import sanitize_and_verify_prompt, BLOCKED_PII_RESPONSE

def evaluate_answer(
    *,
    rubric: dict[str, float],
    learner_answer: str,
    reference_context: str,
    question_prompt: str = "",
) -> dict[str, Any]:
    """Score learner response against weighted rubric categories using EvaluatorAgent."""
    
    sanitized_answer = sanitize_and_verify_prompt(learner_answer)
    if sanitized_answer == BLOCKED_PII_RESPONSE:
        return {
            "scores": {k: 0.0 for k in rubric},
            "overall_score": 0.0,
            "feedback": "Your response contains prohibited Personally Identifiable Information (PII) and cannot be evaluated.",
            "strengths": [],
            "weaknesses": ["PII Violation"],
            "confidence": 1.0,
            "needs_review": True,
            "model_used": "none",
        }
    
    if not sanitized_answer.strip():
        return {
            "scores": {k: 0.0 for k in rubric},
            "overall_score": 0.0,
            "feedback": "No answer provided.",
            "strengths": [],
            "weaknesses": ["Empty response"],
            "confidence": 0.0,
            "needs_review": True,
            "model_used": "none",
        }

    total_weight = sum(rubric.values()) or 1.0

    agent = EvaluatorAgent()
    agent_input = {
        "rubric": rubric,
        "learner_answer": sanitized_answer,
        "reference_context": reference_context,
        "question_prompt": question_prompt,
    }

    result = agent.run(agent_input)

    if not result.success:
        if result.error and "ollama unavailable" in result.error.lower():
            raise OllamaUnavailableError(result.error)
        raise OllamaResponseError(f"Evaluation failed: {result.error}")

    data = result.data or {}
    raw_scores = data.get("category_scores", {})
    scores: dict[str, float] = {}
    for category in rubric:
        try:
            val = float(raw_scores.get(category, 0))
        except (TypeError, ValueError):
            val = 0.0
        scores[category] = max(0.0, min(100.0, val))

    # Deterministic weighted overall — LLM never sets final authoritative score alone
    overall = sum(scores[k] * rubric[k] for k in rubric) / total_weight

    confidence = data.get("confidence", result.confidence or 0.5)
    confidence = max(0.0, min(1.0, float(confidence)))
    needs_review = confidence < 0.6 or overall < 40

    return {
        "scores": {k: round(v, 1) for k, v in scores.items()},
        "overall_score": round(overall, 1),
        "feedback": str(data.get("feedback", "")).strip() or "Evaluation complete.",
        "strengths": list(data.get("strengths", []))[:5],
        "weaknesses": list(data.get("weaknesses", []))[:5],
        "confidence": round(confidence, 2),
        "needs_review": needs_review,
        "model_used": result.model_used,
    }
