"""Mistake DNA Agent for qualitative analysis and learning recommendations on error patterns."""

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


class MistakeDNAAgent(BaseAgent):
    agent_name = "MistakeDNAAgent"
    default_model = DEFAULT_CONFIG.model_evaluation
    temperature = 0.2
    num_predict = 2048

    def build_prompt(self, input_data: dict[str, Any]) -> tuple[str, str | None]:
        patterns = input_data.get("patterns", [])
        total_wrong = input_data.get("total_wrong", 0)

        pattern_summary = "\n".join(
            f"- Dimension: {p.get('dimension')}, Target: {p.get('target')}, Frequency: {p.get('frequency')}, Severity: {p.get('severity')}"
            for p in patterns
        )

        user_prompt = f"""You are an expert MoSPI statistics tutor analyzing a learner's assessment errors.

IDENTIFIED ERROR PATTERNS ({total_wrong} total incorrect items):
{pattern_summary if pattern_summary else "No severe error patterns."}

Analyze these error patterns and generate specific, actionable learning recommendations for the MoSPI official statistics curriculum.

Return ONLY JSON:
{{
  "recommendations": [
    {{
      "target": "competency or skill name",
      "actionable_insight": "Specific recommendation for improvement",
      "recommended_focus": "Key topic to re-study"
    }}
  ],
  "overall_diagnosis": "1-2 sentence overall diagnosis of learner weaknesses"
}}
"""
        system = "Output valid JSON only. Be precise and encouraging."
        return user_prompt, system

    def parse_and_validate(
        self, raw_output: str, input_data: dict[str, Any]
    ) -> tuple[bool, Any, str | None, float | None]:
        try:
            parsed = extract_json_block(raw_output)
        except Exception as exc:
            return False, None, f"Failed to parse JSON: {exc}", 0.0

        if not isinstance(parsed, dict):
            return False, None, "Mistake DNA output must be a JSON object", 0.0

        recs = parsed.get("recommendations", [])
        data = {
            "recommendations": recs if isinstance(recs, list) else [],
            "overall_diagnosis": str(parsed.get("overall_diagnosis", "")).strip(),
        }
        return True, data, None, 0.85
