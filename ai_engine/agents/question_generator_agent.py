"""Question Generator Agent for generating grounded MoSPI assessment MCQs."""

from __future__ import annotations

import sys
from typing import Any
from rich.console import Console

console = Console(force_terminal=True, stderr=False)

try:
    from ai_engine.agents.base_agent import BaseAgent
    from ai_engine.config import DEFAULT_CONFIG
    from ai_engine.db import get_collection
    from ai_engine.gemini_client import extract_json_block
    from ai_engine.validation import validate_questions_batch
except ImportError:
    from agents.base_agent import BaseAgent
    from config import DEFAULT_CONFIG
    from db import get_collection
    from gemini_client import extract_json_block
    from validation import validate_questions_batch


def safe_print(msg: str) -> None:
    try:
        console.print(msg)
    except Exception:
        clean_msg = msg.encode("ascii", errors="replace").decode("ascii")
        print(clean_msg, flush=True)


class QuestionGeneratorAgent(BaseAgent):
    agent_name = "QuestionGeneratorAgent"
    default_model = DEFAULT_CONFIG.model_generation
    temperature = 0.3
    num_predict = 3500  # Optimized for Gemini MCQ generation without payload throttling

    def build_prompt(self, input_data: dict[str, Any]) -> tuple[str, str | None]:
        course_id = input_data.get("course_id", "")
        number_of_questions = input_data.get("number_of_questions", 5)
        difficulty = input_data.get("difficulty", "Intermediate")
        language = input_data.get("language", "English")
        competency_id = input_data.get("competency_id")
        sub_skill_id = input_data.get("sub_skill_id")
        knowledge_ctx = input_data.get("document_text") or input_data.get("knowledge_ctx", "")
        course = input_data.get("course", {})
        exclude_questions = input_data.get("exclude_questions") or []

        focus = ""
        if competency_id:
            focus += f"Focus competency_id: {competency_id}. "
        if sub_skill_id:
            focus += f"Focus sub_skill_id: {sub_skill_id}. "

        allowed_comps = ", ".join(course.get("competency_ids", [])) if course else "comp-methods"
        allowed_skills = ", ".join(
            ss["id"] if isinstance(ss, dict) else str(ss)
            for ss in course.get("sub_skills", [])
        ) if course and course.get("sub_skills") else "ss-001"

        avoid_block = ""
        if exclude_questions:
            avoid_block = "\nDo NOT duplicate any of these questions:\n" + "\n".join(
                f"- {q}" for q in list(exclude_questions)[:6]
            ) + "\n"

        lang_instruction = "English"
        if "hind" in str(language).lower() or "हिन्दी" in str(language):
            lang_instruction = "Hindi (हिन्दी). Generate all questions, option choices, explanations, and citations in clean Hindi script."

        system = (
            "You are an assessment author for MoSPI official statistics. "
            "Output ONLY a valid JSON object. No explanation, no markdown preamble. "
            "Your output must start with { and end with }. "
            "The JSON must have a 'questions' key containing an array of ALL requested questions. "
            "Generate ALL questions in one complete response — do NOT stop after the first question. "
            "Every question must have: question, options (exactly 4 unique strings), correct_answer (integer 0-3), "
            "explanation (at least 10 chars), competency_id, sub_skill_id, skill, domain, difficulty, cognitive_level."
        )

        default_comp = course.get('competency_ids', ['comp-methods'])[0] if (course and course.get('competency_ids')) else 'comp-methods'
        sub_list = course.get('sub_skills', [{}]) if course else [{}]
        default_sub = sub_list[0]['id'] if (sub_list and isinstance(sub_list[0], dict) and 'id' in sub_list[0]) else 'ss-001'

        user_prompt = f"""You are an official statistics assessment author for MoSPI cadre training.
Generate exactly {number_of_questions} distinct multiple-choice questions grounded ONLY in the uploaded document text below.
Do NOT invent facts outside this content. Do NOT claim content is from iGOT unless explicitly stated.

Target Language: {lang_instruction}
{focus}
Target Difficulty for ALL questions: {difficulty}
Allowed competency_id values: {allowed_comps}
Allowed sub_skill_id values: {allowed_skills}
{avoid_block}

DOCUMENT / COURSE KNOWLEDGE:
{knowledge_ctx}

Output MUST be a valid JSON object with a "questions" key containing an array of exactly {number_of_questions} distinct question objects in {lang_instruction}.
Every question's "difficulty" field MUST be "{difficulty}".

Required JSON format:
{{
  "questions": [
    {{
      "question": "Clear and specific question text?",
      "options": ["Option A text", "Option B text", "Option C text", "Option D text"],
      "correct_answer": 0,
      "explanation": "In-depth pedagogical explanation grounded in official statistical methodologies.",
      "where_went_wrong": {{
        "1": "Why option B is incorrect and the statistical pitfall/misconception it causes.",
        "2": "Why option C is incorrect and the statistical pitfall/misconception it causes.",
        "3": "Why option D is incorrect and the statistical pitfall/misconception it causes."
      }},
      "code_snippet": "# Python verification script calculating or proving the correct result\\nimport numpy as np\\n\\n# Verification calculation\\n...",
      "citation": "MoSPI / NSS Field Protocol / Official Statistical Guideline",
      "competency_id": "{default_comp}",
      "sub_skill_id": "{default_sub}",
      "skill": "Sampling Methods",
      "domain": "Survey Design",
      "difficulty": "{difficulty}",
      "cognitive_level": "Apply"
    }}
  ]
}}

Generate ALL {number_of_questions} question objects in the "questions" array now in {lang_instruction}.
Do not output any thinking or text outside the JSON object.
"""
        safe_print(f"\n[bold magenta]GEMINI RAG AGENT PROMPT BUILDER[/bold magenta]")
        safe_print(f"   -> Target Model: [bold white]{DEFAULT_CONFIG.model_generation}[/bold white]")
        safe_print(f"   -> Question Count Requested: [bold green]{number_of_questions}[/bold green]")
        safe_print(f"   -> Language Requested: [bold green]{language}[/bold green]")
        safe_print(f"   -> Grounded Context Length: [bold green]{len(knowledge_ctx):,}[/bold green] chars")
        sys.stdout.flush()

        return user_prompt, system

    def parse_and_validate(
        self, raw_output: str, input_data: dict[str, Any]
    ) -> tuple[bool, Any, str | None, float | None]:
        try:
            parsed = extract_json_block(raw_output)
        except Exception as exc:
            safe_print(f"   [bold red]JSON Parse Error:[/bold red] {exc}")
            return False, None, f"Failed to parse JSON: {exc}", 0.0

        raw_list: list[dict[str, Any]] = []
        if isinstance(parsed, dict):
            for k in ("questions", "question_list", "mcqs", "items", "data"):
                if k in parsed and isinstance(parsed[k], list):
                    raw_list = parsed[k]
                    break
            else:
                if "question" in parsed:
                    raw_list = [parsed]
        elif isinstance(parsed, list):
            raw_list = parsed

        if not raw_list:
            safe_print("   [bold red]Response Error:[/bold red] No questions array found in response JSON")
            return False, None, "No questions array found in response JSON", 0.0

        comp_ids = {c["id"] for c in get_collection("competencies")}
        skill_ids = {s["id"] for s in get_collection("sub_skills")}

        accepted, errors = validate_questions_batch(
            raw_list,
            valid_competency_ids=comp_ids,
            valid_sub_skill_ids=skill_ids,
        )

        if not accepted:
            safe_print(f"   [bold red]Validation Failed:[/bold red] {'; '.join(errors)}")
            return False, None, f"All generated questions failed validation: {'; '.join(errors)}", 0.0

        req_num = input_data.get("number_of_questions", 1)
        passed = len(accepted) >= req_num
        confidence = 0.95 if passed else round(len(accepted) / max(req_num, 1), 2)

        safe_print(f"   [bold green]SUCCESS:[/bold green] Validated [bold white]{len(accepted)}[/bold white] MCQs with confidence [bold white]{confidence:.2f}[/bold white]!")
        sys.stdout.flush()

        data = {
            "questions": accepted,
            "raw_count": len(raw_list),
            "rejected_count": max(0, len(raw_list) - len(accepted)),
            "validation_errors": errors,
            "validation_passed": passed,
        }
        return True, data, None, confidence


