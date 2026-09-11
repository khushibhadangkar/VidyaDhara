"""Adaptive Practice Agent for personalized learning ramp rationale generation."""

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


class AdaptivePracticeAgent(BaseAgent):
    agent_name = "AdaptivePracticeAgent"
    default_model = DEFAULT_CONFIG.model_evaluation
    temperature = 0.3
    num_predict = 2048

    def build_prompt(self, input_data: dict[str, Any]) -> tuple[str, str | None]:
        user_id = input_data.get("user_id", "user-001")
        course_id = input_data.get("course_id", "")
        target_comp = input_data.get("target_competency_id", "comp-methods")
        target_skill = input_data.get("target_sub_skill_id")

        user_prompt = f"""You are an adaptive learning coach for MoSPI statistical training.
Design an adaptive practice ramp rationale for learner {user_id} in course {course_id}.

TARGET GAP COMPETENCY: {target_comp}
TARGET SUB-SKILL: {target_skill or "General"}

SEQUENCE:
- Phase 1: 3 Beginner Recall questions
- Phase 2: 3 Intermediate Understand questions
- Phase 3: 1 Advanced Application scenario

Return ONLY JSON:
{{
  "rationale": "2-3 sentences explaining why this practice ramp strengthens the learner's specific competency gaps.",
  "focus_topics": ["Topic 1", "Topic 2"]
}}
"""
        system = "Output valid JSON only. Keep explanations clear and concise."
        return user_prompt, system

    def parse_and_validate(
        self, raw_output: str, input_data: dict[str, Any]
    ) -> tuple[bool, Any, str | None, float | None]:
        try:
            parsed = extract_json_block(raw_output)
        except Exception as exc:
            return False, None, f"Failed to parse JSON: {exc}", 0.0

        if not isinstance(parsed, dict):
            return False, None, "Adaptive practice output must be a JSON object", 0.0

        rationale = str(parsed.get("rationale", "")).strip()
        focus_topics = parsed.get("focus_topics", [])

        data = {
            "rationale": rationale or "Adaptive practice ramp targeting identified competency gaps.",
            "focus_topics": focus_topics if isinstance(focus_topics, list) else [],
        }
        return True, data, None, 0.90
