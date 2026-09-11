"""
main.py
-------
FastAPI entry point for the standalone VidyaDhara AI Engine service.
Runs independently as an AI microservice on port 8001 by default:
    uvicorn main:app --reload --port 8001
"""

from __future__ import annotations

import sys
from pathlib import Path

# Ensure paths are configured whether launched from workspace root or ai_engine
_CURRENT_DIR = Path(__file__).resolve().parent
_REPO_ROOT = _CURRENT_DIR.parent

for _p in (_REPO_ROOT, _CURRENT_DIR):
    if str(_p) not in sys.path:
        sys.path.insert(0, str(_p))

import os
from typing import Any
import uvicorn
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

try:
    from ai_engine.models import (
        GenerateQuestionsRequest,
        EvaluateRequest,
        EvaluateResponse,
        PracticeGenerateRequest,
        MissionSubmitRequest,
    )
    from ai_engine.question_generator import generate_questions
    from ai_engine.evaluator import evaluate_answer
    from ai_engine.adaptive_practice import build_practice_plan
    from ai_engine.missions import get_mission, list_missions_for_user, submit_mission
    from ai_engine.competency_profile import build_competency_profile
    from ai_engine.evidence import record_evidence, record_session_evidence, get_evidence_for_user
    from ai_engine.generation_cache import store_generation, get_generation, consume_generation, safe_questions
    from ai_engine.mistake_dna import analyze_mistake_dna
    from ai_engine.gemini_client import (
        check_gemini_available,
        GeminiUnavailableError,
        GeminiResponseError,
        OllamaResponseError,
        OllamaUnavailableError,
        list_installed_models,
    )
    from ai_engine.config import DEFAULT_CONFIG
except ImportError:
    from models import (
        GenerateQuestionsRequest,
        EvaluateRequest,
        EvaluateResponse,
        PracticeGenerateRequest,
        MissionSubmitRequest,
    )
    from question_generator import generate_questions
    from evaluator import evaluate_answer
    from adaptive_practice import build_practice_plan
    from missions import get_mission, list_missions_for_user, submit_mission
    from competency_profile import build_competency_profile
    from evidence import record_evidence, record_session_evidence, get_evidence_for_user
    from generation_cache import store_generation, get_generation, consume_generation, safe_questions
    from mistake_dna import analyze_mistake_dna
    from gemini_client import (
        check_gemini_available,
        GeminiUnavailableError,
        GeminiResponseError,
        OllamaResponseError,
        OllamaUnavailableError,
        list_installed_models,
    )
    from config import DEFAULT_CONFIG

app = FastAPI(
    title="VidyaDhara AI Engine",
    description="Standalone AI microservice for MoSPI competency evaluation, question generation, adaptive practice, and missions powered by Gemini API.",
    version="2.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ---------------------------------------------------------------------------
# Request/Response Schemas for Service Endpoints
# ---------------------------------------------------------------------------
class MistakeDnaRequest(BaseModel):
    questions: list[dict[str, Any]]
    answers: dict[str, int]


class StoreGenerationRequest(BaseModel):
    course_id: str
    questions: list[dict[str, Any]]
    meta: dict[str, Any] = Field(default_factory=dict)


class RecordEvidenceRequest(BaseModel):
    user_id: str
    competency_id: str
    sub_skill_id: str | None = None
    source: str = "Assessment"
    action: str
    result_score: float
    session_id: str | None = None
    course_id: str | None = None
    mission_id: str | None = None
    metadata: dict[str, Any] | None = None


class RecordSessionEvidenceRequest(BaseModel):
    user_id: str
    session_id: str
    result: dict[str, Any]
    source: str = "Assessment"
    course_id: str | None = None


# ---------------------------------------------------------------------------
# Health & Status
# ---------------------------------------------------------------------------
@app.get("/health", tags=["Health"])
def health():
    """Liveness & Gemini connectivity check."""
    gemini_ok, reason = check_gemini_available(DEFAULT_CONFIG)
    installed = list_installed_models(DEFAULT_CONFIG)
    return {
        "status": "ok",
        "service": "ai_engine",
        "version": "2.0.0",
        "provider": DEFAULT_CONFIG.provider,
        "gemini_connected": gemini_ok,
        "gemini_status": reason,
        "active_models": installed,
        "preferred_generation_model": DEFAULT_CONFIG.model_generation,
        "preferred_evaluation_model": DEFAULT_CONFIG.model_evaluation,
        # Legacy compatibility keys
        "ollama_connected": gemini_ok,
        "ollama_base_url": DEFAULT_CONFIG.ollama_base_url,
    }


# ---------------------------------------------------------------------------
# Debug & Audit Log Endpoint
# ---------------------------------------------------------------------------
@app.get("/debug/last-runs", tags=["Debug"])
@app.get("/api/v1/ai/debug/last-runs", tags=["Debug"])
def api_debug_last_runs(agent: str | None = None, limit: int = 10):
    """Read recent run logs from agent_runs.jsonl, optionally filtered by agent."""
    import json
    from pathlib import Path

    log_file = Path(__file__).resolve().parent / "logs" / "agent_runs.jsonl"
    if not log_file.exists():
        return {"runs": [], "count": 0, "file_found": False}

    runs: list[dict[str, Any]] = []
    try:
        with open(log_file, "r", encoding="utf-8") as f:
            lines = [line.strip() for line in f if line.strip()]

        for line in reversed(lines):
            try:
                data = json.loads(line)
                if agent:
                    agent_name = str(data.get("agent_name", "")).lower()
                    if agent.lower() not in agent_name:
                        continue
                runs.append(data)
                if len(runs) >= limit:
                    break
            except Exception:
                continue
    except Exception as exc:
        raise HTTPException(500, f"Failed to read log file: {exc}") from exc

    return {"runs": runs, "count": len(runs), "file_found": True}



# ---------------------------------------------------------------------------
# Question Generation
# ---------------------------------------------------------------------------
@app.post("/generate-questions", tags=["Generation"])
def api_generate_questions(body: GenerateQuestionsRequest):
    """Generate and validate AI questions grounded in course knowledge."""
    try:
        result = generate_questions(body)
    except KeyError as exc:
        raise HTTPException(404, str(exc)) from exc
    except ValueError as exc:
        raise HTTPException(400, str(exc)) from exc
    except OllamaUnavailableError as exc:
        raise HTTPException(503, str(exc)) from exc
    except OllamaResponseError as exc:
        raise HTTPException(502, str(exc)) from exc

    if not result["questions"]:
        raise HTTPException(502, "AI generated no valid questions after validation")

    generation_id = store_generation(
        result["course_id"],
        result["questions"],
        {
            "model_used": result["model_used"],
            "ai_confidence": result["ai_confidence"],
        },
    )

    return {
        "generation_id": generation_id,
        "course_id": result["course_id"],
        "questions": safe_questions(result["questions"]),
        "raw_questions": result["questions"],
        "model_used": result["model_used"],
        "validation_passed": result["validation_passed"],
        "rejected_count": result["rejected_count"],
        "ai_confidence": result["ai_confidence"],
        "validation_errors": result.get("validation_errors", []),
    }


# ---------------------------------------------------------------------------
# AI Rubric Evaluation
# ---------------------------------------------------------------------------
@app.post("/evaluate", response_model=EvaluateResponse, tags=["Evaluation"])
def api_evaluate(body: EvaluateRequest):
    """Score learner free-text or scenario answers against rubric."""
    if not body.rubric:
        raise HTTPException(400, "Rubric must contain at least one category")

    total = sum(body.rubric.values())
    if abs(total - 1.0) > 0.05 and total != 0:
        body.rubric = {k: v / total for k, v in body.rubric.items()}

    try:
        result = evaluate_answer(
            rubric=body.rubric,
            learner_answer=body.learner_answer,
            reference_context=body.reference_context,
            question_prompt=body.question_prompt,
        )
    except OllamaUnavailableError as exc:
        raise HTTPException(503, str(exc)) from exc
    except OllamaResponseError as exc:
        raise HTTPException(502, str(exc)) from exc

    return result


# ---------------------------------------------------------------------------
# Adaptive Practice
# ---------------------------------------------------------------------------
@app.post("/practice/plan", tags=["Practice"])
def api_practice_plan(body: PracticeGenerateRequest):
    """Build deterministic practice ramp from gap competencies."""
    return build_practice_plan(body)


@app.post("/practice/generate", tags=["Practice"])
def api_practice_generate(body: PracticeGenerateRequest):
    """Build practice plan and generate AI questions."""
    plan = build_practice_plan(body)
    if not plan.get("course_id"):
        raise HTTPException(400, "course_id is required for practice question generation")

    gen_params = plan["generation_params"]
    gen_req = GenerateQuestionsRequest(
        course_id=plan["course_id"],
        number_of_questions=gen_params["number_of_questions"],
        difficulty=gen_params["difficulty"],
        competency_id=gen_params.get("competency_id"),
        sub_skill_id=gen_params.get("sub_skill_id"),
    )

    try:
        generated = generate_questions(gen_req)
    except KeyError as exc:
        raise HTTPException(404, str(exc)) from exc
    except OllamaUnavailableError as exc:
        raise HTTPException(503, str(exc)) from exc
    except OllamaResponseError as exc:
        raise HTTPException(502, str(exc)) from exc

    generation_id = store_generation(
        plan["course_id"],
        generated["questions"],
        {"source": "Practice", "model_used": generated["model_used"]},
    )

    return {
        "plan": plan,
        "generation_id": generation_id,
        "questions": safe_questions(generated["questions"]),
        "raw_questions": generated["questions"],
        "model_used": generated["model_used"],
        "ai_confidence": generated["ai_confidence"],
        "validation_passed": generated["validation_passed"],
        "source": "Practice",
    }


# ---------------------------------------------------------------------------
# Missions
# ---------------------------------------------------------------------------
@app.get("/missions", tags=["Missions"])
def api_list_missions(user_id: str = "user-001"):
    return {"missions": list_missions_for_user(user_id)}


@app.get("/missions/{mission_id}", tags=["Missions"])
def api_get_mission(mission_id: str):
    mission = get_mission(mission_id)
    if not mission:
        raise HTTPException(404, f"Mission '{mission_id}' not found")
    return mission


@app.post("/missions/{mission_id}/submit", tags=["Missions"])
def api_submit_mission(mission_id: str, body: MissionSubmitRequest):
    try:
        result = submit_mission(
            mission_id,
            user_id=body.user_id,
            decisions=body.decisions,
            free_text_answers=body.free_text_answers,
        )
    except KeyError as exc:
        raise HTTPException(404, str(exc)) from exc
    except ValueError as exc:
        raise HTTPException(400, str(exc)) from exc

    # Record competency evidence from mission
    for comp_id in result.get("competency_ids", []):
        record_evidence(
            user_id=body.user_id,
            competency_id=comp_id,
            sub_skill_id=result.get("sub_skill_ids", [None])[0] if result.get("sub_skill_ids") else None,
            source="Mission",
            action=f"Completed mission {mission_id}",
            result_score=result["overall_score"],
            mission_id=mission_id,
            metadata={"passed": result["passed"], "confidence": result["confidence"]},
        )

    return result


# ---------------------------------------------------------------------------
# Competency Passport Profile
# ---------------------------------------------------------------------------
@app.get("/competency-profile/{user_id}", tags=["Competency Passport"])
def api_get_competency_profile(user_id: str):
    try:
        return build_competency_profile(user_id)
    except KeyError as exc:
        raise HTTPException(404, str(exc)) from exc


# ---------------------------------------------------------------------------
# Evidence Chain
# ---------------------------------------------------------------------------
@app.post("/evidence", tags=["Evidence"])
def api_record_evidence(body: RecordEvidenceRequest):
    return record_evidence(
        user_id=body.user_id,
        competency_id=body.competency_id,
        sub_skill_id=body.sub_skill_id,
        source=body.source,
        action=body.action,
        result_score=body.result_score,
        session_id=body.session_id,
        course_id=body.course_id,
        mission_id=body.mission_id,
        metadata=body.metadata,
    )


@app.post("/evidence/session", tags=["Evidence"])
def api_record_session_evidence(body: RecordSessionEvidenceRequest):
    return record_session_evidence(
        user_id=body.user_id,
        session_id=body.session_id,
        result=body.result,
        source=body.source,
        course_id=body.course_id,
    )


@app.get("/evidence/{user_id}", tags=["Evidence"])
def api_get_evidence(user_id: str):
    return {"evidence": get_evidence_for_user(user_id)}


# ---------------------------------------------------------------------------
# Mistake DNA Analysis
# ---------------------------------------------------------------------------
@app.post("/mistake-dna", tags=["Mistake DNA"])
def api_mistake_dna(body: MistakeDnaRequest):
    return {"patterns": analyze_mistake_dna(body.questions, body.answers)}


# ---------------------------------------------------------------------------
# Generation Cache Management
# ---------------------------------------------------------------------------
@app.post("/generations", tags=["Generation Cache"])
def api_store_generation(body: StoreGenerationRequest):
    gen_id = store_generation(body.course_id, body.questions, body.meta)
    return {"generation_id": gen_id}


@app.get("/generations/{generation_id}", tags=["Generation Cache"])
def api_get_generation(generation_id: str):
    data = get_generation(generation_id)
    if not data:
        raise HTTPException(404, f"Generation '{generation_id}' not found or expired")
    return data


@app.post("/generations/{generation_id}/consume", tags=["Generation Cache"])
def api_consume_generation(generation_id: str):
    data = consume_generation(generation_id)
    if not data:
        raise HTTPException(404, f"Generation '{generation_id}' not found or already consumed")
    return data


# ---------------------------------------------------------------------------
# Conversational Assistant (Ask VidyaDhara)
# ---------------------------------------------------------------------------
class ChatMessage(BaseModel):
    role: str = "user"
    content: str


class ChatRequest(BaseModel):
    message: str
    history: list[ChatMessage] = Field(default_factory=list)


@app.post("/chat", tags=["Assistant"])
def api_chat(body: ChatRequest):
    """Conversational statistical and platform guide powered by Gemini."""
    from ai_engine.gemini_client import generate
    system_prompt = (
        "You are VidyaDhara AI, an expert MoSPI official statistics tutor and platform assistant. "
        "Help the learner understand Indian official statistics concepts (NSS multi-stage sampling, PLFS, CPI, ASI, IIP, NAS, UN-NQAF), "
        "methodology guidelines, and how to use the VidyaDhara platform. "
        "Keep your answers pedagogical, clear, accurate, and provide relevant MoSPI formulas or Python code snippets where helpful. "
        "Always sound encouraging, professional, and knowledgeable."
    )
    prompt_text = body.message
    if body.history:
        context_lines = [f"{m.role.capitalize()}: {m.content}" for m in body.history[-4:]]
        prompt_text = "\n".join(context_lines) + f"\nUser: {body.message}\nAssistant:"

    try:
        reply_text, model_used = generate(prompt_text, system=system_prompt, temperature=0.3, num_predict=1500)
        return {
            "reply": reply_text,
            "model_used": model_used,
            "status": "success",
            "citation": "MoSPI Official Methodological Framework / VidyaDhara AI",
        }
    except Exception as exc:
        logger.warning("Live chat failed with Gemini: %s. Providing grounded guidance.", exc)
        return {
            "reply": f"VidyaDhara is designed to turn assessment results into actionable competency development by connecting assessments, competency gaps, and iGOT learning recommendations. For your inquiry on '{body.message}', please consult our course modules on official statistical methodologies.",
            "model_used": "grounded-fallback",
            "status": "fallback",
            "citation": "VidyaDhara Knowledge Base",
        }


if __name__ == "__main__":
    port = int(os.getenv("AI_ENGINE_PORT", "8001"))
    host = os.getenv("AI_ENGINE_HOST", "0.0.0.0")
    uvicorn.run("main:app", host=host, port=port, reload=True)
