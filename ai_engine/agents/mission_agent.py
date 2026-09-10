"""Mission Agent for evaluating branching scenario open-ended responses."""

from __future__ import annotations

from typing import Any

try:
    from ai_engine.agents.base_agent import BaseAgent
    from ai_engine.config import DEFAULT_CONFIG
    from ai_engine.gemini_client import extract_json_block
except ImportError:
    from agents.base_agent import BaseAgent
    from config import DEFAULT_CONFIG
    from gemini_client import extract_json_block


class MissionAgent(BaseAgent):
    agent_name = "MissionAgent"
    default_model = DEFAULT_CONFIG.model_evaluation
    temperature = 0.2
    num_predict = 2048

    def build_prompt(self, input_data: dict[str, Any]) -> tuple[str, str | None]:
        mission_id = input_data.get("mission_id", "")
        title = input_data.get("mission_title", "")
        eval_prompt = input_data.get("evaluation_prompt", title)
        reference = input_data.get("reference_answer", "")
        learner_text = input_data.get("learner_answer", "")
        rubric: dict[str, float] = input_data.get("rubric", {})

        rubric_lines = "\n".join(f"- {k}: weight {w}" for k, w in rubric.items())

        user_prompt = f"""You are a senior MoSPI field supervisor evaluating a officer's mission final response.

MISSION: {title} ({mission_id})
SCENARIO PROMPT: {eval_prompt}

REFERENCE GUIDELINE / ANSWER:
{reference}

OFFICER'S SUBMITTED RESPONSE:
{learner_text}

RUBRIC:
{rubric_lines}

Return ONLY JSON:
{{
  "category_scores": {{"category_name": 0-100 score}},
  "feedback": "2-3 sentences of supervisory feedback on field execution and statistical reasoning",
  "strengths": ["Demonstrated competency 1"],
  "weaknesses": ["Area for operational improvement 1"],
  "confidence": 0.0-1.0
}}
"""
        system = "Output valid JSON only. Evaluate strictly against statistical guidelines and rubric."
        return user_prompt, system

    def parse_and_validate(
        self, raw_output: str, input_data: dict[str, Any]
    ) -> tuple[bool, Any, str | None, float | None]:
        try:
            parsed = extract_json_block(raw_output)
        except Exception as exc:
            return False, None, f"Failed to parse JSON: {exc}", 0.0

        if not isinstance(parsed, dict):
            return False, None, "Mission agent output must be a JSON object", 0.0

        raw_scores = parsed.get("category_scores") or parsed.get("scores") or {}
        if not isinstance(raw_scores, dict):
            return False, None, "Missing category_scores dict in mission evaluation response", 0.0

        rubric: dict[str, float] = input_data.get("rubric", {})
        category_scores: dict[str, float] = {}
        for category in rubric:
            try:
                val = float(raw_scores.get(category, 0))
            except (TypeError, ValueError):
                val = 0.0
            category_scores[category] = max(0.0, min(100.0, val))

        try:
            confidence = float(parsed.get("confidence", 0.5))
        except (TypeError, ValueError):
            confidence = 0.5
        confidence = max(0.0, min(1.0, confidence))

        data = {
            "category_scores": category_scores,
            "feedback": str(parsed.get("feedback", "")).strip() or "Mission evaluation complete.",
            "strengths": list(parsed.get("strengths", []))[:5],
            "weaknesses": list(parsed.get("weaknesses", []))[:5],
            "confidence": round(confidence, 2),
        }
        return True, data, None, confidence
