"""
sessions.py
-----------
Real assessment session engine.
Data comes from JSON files; scoring logic is server-side.

Session lifecycle:
  POST /assessment-sessions        → start, get questions (correct answers stripped)
  GET  /assessment-sessions/{id}   → current state / progress
  POST /assessment-sessions/{id}/answer  → live per-question feedback
  POST /assessment-sessions/{id}/submit  → final score + competency gaps
  GET  /assessment-sessions/{id}/result  → re-fetch completed result

Designed so _evaluate() can be replaced by AI/RAG in Phase 2 without any
API contract changes.
"""

import uuid
from datetime import datetime, timezone
from typing import Any

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel

from app.services import ai_client
from app.services.ai_client import safe_question as _safe_question_shared
from app.repositories.json_store import find_by_id, get_collection
from app.auth import get_current_user
from fastapi import Depends
import os

SUPABASE_URL = os.getenv("SUPABASE_URL")
if SUPABASE_URL:
    try:
        from app.repositories.supabase_store import supabase
    except ImportError:
        supabase = None
else:
    supabase = None

router = APIRouter(prefix="/assessment-sessions", tags=["Assessment Sessions"])

# ---------------------------------------------------------------------------
# In-memory session store  (Phase 1: no Postgres yet)
# Replace this dict with a DB layer in Phase 2.
# ---------------------------------------------------------------------------
_sessions: dict[str, dict[str, Any]] = {}


# ---------------------------------------------------------------------------
# Request bodies
# ---------------------------------------------------------------------------
class StartSessionRequest(BaseModel):
    assessment_id: str
    user_id: str = "user-001"
    course_id: str | None = None
    source: str = "static"  # static | ai-generated | practice | reassessment
    generation_id: str | None = None
    custom_questions: list[dict] | None = None  # internal/testing only


class AnswerRequest(BaseModel):
    question_id: str
    answer_index: int


class SubmitRequest(BaseModel):
    # answers map: { "q-001": 1, "q-002": 0, ... }
    answers: dict[str, int]


# ---------------------------------------------------------------------------
# Helpers
# ---------------------------------------------------------------------------
def _safe_question(q: dict) -> dict:
    """Return a question dict with sensitive server-only fields removed."""
    return _safe_question_shared(q)


def _load_questions_for_assessment(assessment_id: str) -> list[dict]:
    """Return all questions belonging to an assessment, in order."""
    assessment = find_by_id("assessments", "id", assessment_id)
    if not assessment:
        raise HTTPException(404, f"Assessment '{assessment_id}' not found")
    question_ids: list[str] = assessment.get("question_ids", [])
    all_questions = get_collection("questions")
    ordered = [q for qid in question_ids for q in all_questions if q["id"] == qid]
    return ordered


def _evaluate(session: dict) -> dict:
    """
    Pure scoring function.  Phase 2: replace body with AI/RAG evaluator.
    Receives a completed session dict, returns a result dict.
    """
    questions: list[dict] = session["_questions_with_answers"]  # full server-side questions
    answers: dict[str, int] = session["answers"]
    assessment_id: str = session["assessment_id"]
    user_id: str = session["user_id"]

    assessment = find_by_id("assessments", "id", assessment_id) or {
        "id": assessment_id,
        "title": session.get("assessment_title", assessment_id),
        "passing_score": 65,
        "duration_minutes": len(questions) * 3,
        "skills": [],
    }
    competencies_list = get_collection("competencies")
    competency_map = {c["id"]: c for c in competencies_list}

    # --- per-question correctness ---
    correct_ids: list[str] = []
    incorrect_ids: list[str] = []
    for q in questions:
        chosen = answers.get(q["id"])
        if chosen is not None and chosen == q.get("correct_index", q.get("correct_answer")):
            correct_ids.append(q["id"])
        else:
            incorrect_ids.append(q["id"])

    total = len(questions)
    correct_count = len(correct_ids)
    raw_score = round((correct_count / total) * 100) if total else 0
    passing_score = assessment.get("passing_score", 65)
    passed = raw_score >= passing_score

    # --- per-skill performance ---
    skill_scores: dict[str, list[int]] = {}
    for q in questions:
        skill = q.get("skill", "General")
        chosen = answers.get(q["id"])
        got_it = (chosen is not None and chosen == q.get("correct_index", q.get("correct_answer")))
        skill_scores.setdefault(skill, []).append(100 if got_it else 0)

    skill_performance = [
        {"skill": skill, "score": round(sum(scores) / len(scores))}
        for skill, scores in skill_scores.items()
    ]

    # --- per-competency performance ---
    comp_scores: dict[str, list[int]] = {}
    for q in questions:
        comp_id = q.get("competency_id")
        if not comp_id:
            continue
        chosen = answers.get(q["id"])
        got_it = (chosen is not None and chosen == q.get("correct_index", q.get("correct_answer")))
        comp_scores.setdefault(comp_id, []).append(100 if got_it else 0)

    competency_performance = {
        comp_id: round(sum(scores) / len(scores))
        for comp_id, scores in comp_scores.items()
    }

    # --- gaps: competencies where new score < sss_benchmark ---
    gaps = []
    for comp_id, score in competency_performance.items():
        comp = competency_map.get(comp_id, {})
        benchmark = comp.get("sss_benchmark", 65)
        if score < benchmark:
            gaps.append({
                "competency_id": comp_id,
                "competency_name": comp.get("name", comp_id),
                "score": score,
                "benchmark": benchmark,
                "gap": benchmark - score,
            })

    # --- areas needing improvement: skills scored < 70 ---
    areas_needing_improvement = [
        sp["skill"] for sp in skill_performance if sp["score"] < 70
    ]

    # --- recommended courses: from assessment + any existing recs for user ---
    recommended_courses_raw = assessment.get("skills", [])  # skill labels
    # Pull course ids linked in the assessment
    all_recs = get_collection("recommendations")
    user_recs = [r for r in all_recs if r.get("user_id") == user_id]
    rec_course_ids = [r["course_id"] for r in user_recs][:3]

    recommended_courses = []
    for cid in rec_course_ids:
        course = find_by_id("courses", "id", cid)
        if course:
            recommended_courses.append({
                "id": course["id"],
                "title": course["title"],
                "duration": course.get("duration", ""),
                "provider": course.get("provider", ""),
            })

    # --- explanation hints for incorrect answers (stripped from server data) ---
    wrong_explanations = []
    for q in questions:
        if q["id"] in incorrect_ids:
            exp = q.get("explanation") or q.get("pedagogical_rationale")
            if exp:
                wrong_explanations.append({
                    "question_id": q["id"],
                    "skill": q.get("skill"),
                    "explanation": exp,
                    "official_citation": q.get("official_citation"),
                })

    mistake_dna = ai_client.analyze_mistake_dna(questions, answers)

    strengths = [
        sp["skill"] for sp in skill_performance if sp["score"] >= 80
    ]

    evaluated_questions = []
    for q in questions:
        evaluated_questions.append({
            "id": q.get("id"),
            "domain": q.get("domain", "Survey Design"),
            "skill": q.get("skill", "Sampling Methods"),
            "context": q.get("context"),
            "question": q.get("question") or q.get("text"),
            "text": q.get("question") or q.get("text"),
            "options": q.get("options", []),
            "correct_index": q.get("correct_index", q.get("correct_answer", 0)),
            "correct_answer": q.get("correct_answer", q.get("correct_index", 0)),
            "explanation": q.get("explanation") or q.get("pedagogical_rationale") or q.get("pedagogicalRationale"),
            "pedagogical_rationale": q.get("pedagogical_rationale") or q.get("pedagogicalRationale") or q.get("explanation"),
            "official_citation": q.get("official_citation") or q.get("officialCitation") or q.get("source"),
            "code_snippet": q.get("code_snippet") or q.get("codeSnippet") or q.get("code"),
            "where_went_wrong": q.get("where_went_wrong") or q.get("whereWentWrong") or q.get("misconceptions"),
            "competency_impact": q.get("competency_impact"),
            "difficulty": q.get("difficulty"),
            "cognitive_level": q.get("cognitive_level"),
        })

    return {
        "score": raw_score,
        "percentage": raw_score,
        "passed": passed,
        "passing_score": passing_score,
        "correct_count": correct_count,
        "total_questions": total,
        "questions": evaluated_questions,
        "skill_performance": skill_performance,
        "competency_performance": competency_performance,
        "gaps": gaps,
        "strengths": strengths,
        "areas_needing_improvement": areas_needing_improvement,
        "recommended_courses": recommended_courses,
        "wrong_answer_explanations": wrong_explanations,
        "mistake_dna": mistake_dna,
        "status": "Verified",
    }



def _get_session_or_404(session_id: str) -> dict:
    session = _sessions.get(session_id)
    if not session:
        raise HTTPException(404, f"Session '{session_id}' not found")
    return session


# ---------------------------------------------------------------------------
# Routes
# ---------------------------------------------------------------------------

@router.post("", response_model=dict)
def start_session(
    body: StartSessionRequest,
    current_user: dict = Depends(get_current_user)
):
    """
    Start a new assessment session.
    """
    user_id = current_user["id"]
    assessment_id = body.assessment_id

    # 1. generate/fetch questions & verify assessment
    if body.generation_id:
        try:
            cached = ai_client.consume_generation(body.generation_id)
        except HTTPException as exc:
            if exc.status_code == 404:
                raise HTTPException(404, f"Generation '{body.generation_id}' not found or expired")
            raise
        questions = cached["questions"]
        if not body.course_id:
            body.course_id = cached.get("course_id")
        assessment = find_by_id("assessments", "id", assessment_id)
        if not assessment:
            assessment = {
                "id": assessment_id,
                "title": f"AI Assessment — {body.course_id or assessment_id}",
                "passing_score": 65,
                "duration_minutes": max(10, len(questions) * 3),
            }
    elif body.source == "ai-generated" or body.source == "practice":
        raise HTTPException(400, "Missing generation_id for AI session")
    else:
        assessment = find_by_id("assessments", "id", assessment_id)
        if not assessment:
            raise HTTPException(404, f"Assessment '{assessment_id}' not found")
        questions = _load_questions_for_assessment(assessment_id)

    if not questions:
        raise HTTPException(400, "No questions found for this assessment")

    session_id = f"sess-{uuid.uuid4()}"

    session = {
        "id": session_id,
        "user_id": user_id,
        "assessment_id": assessment_id,
        "assessment_title": assessment["title"],
        "course_id": body.course_id,
        "source": body.source,
        "status": "in_progress",
        "started_at": datetime.now(timezone.utc).isoformat(),
        "completed_at": None,
        "answers": {},
        "score": None,
        "passed": None,
        "_questions_with_answers": questions,  # server only
    }

    _sessions[session_id] = session

    if supabase:
        try:
            supabase.table("sessions").insert({
                "id": session_id,
                "user_id": user_id,
                "assessment_id": assessment_id,
                "course_id": body.course_id,
                "source": body.source,
                "status": "in_progress",
                "started_at": session["started_at"],
                "answers": {}
            }).execute()
        except Exception as e:
            print(f"Supabase insert failed: {e}")

    return {
        "session_id": session_id,
        "assessment_id": assessment_id,
        "title": assessment["title"],
        "questions": [_safe_question(q) for q in questions],
    }


@router.get("/{session_id}")
def get_session(session_id: str):
    """Return current session state (progress, answers given so far)."""
    session = _get_session_or_404(session_id)
    total = len(session["_questions_with_answers"])
    answered = len(session["answers"])
    return {
        "session_id": session_id,
        "assessment_id": session["assessment_id"],
        "user_id": session["user_id"],
        "status": session["status"],
        "started_at": session["started_at"],
        "submitted_at": session["submitted_at"],
        "total_questions": total,
        "questions_answered": answered,
        "progress_pct": round((answered / total) * 100) if total else 0,
        "answers": session["answers"],
    }


@router.post("/{session_id}/answer")
def submit_answer(session_id: str, body: AnswerRequest):
    """
    Record a single answer and return live feedback:
    correct/incorrect, running score, progress.
    Does NOT reveal the correct option index.
    """
    session = _get_session_or_404(session_id)
    if session["status"] == "submitted":
        raise HTTPException(400, "Session already submitted")

    # Find the question server-side
    question = next(
        (q for q in session["_questions_with_answers"] if q["id"] == body.question_id),
        None,
    )
    if not question:
        raise HTTPException(404, f"Question '{body.question_id}' not in this session")

    # Record answer
    session["answers"][body.question_id] = body.answer_index

    # Calculate running score so far
    correct_so_far = 0
    for q in session["_questions_with_answers"]:
        chosen = session["answers"].get(q["id"])
        if chosen is not None and chosen == q.get("correct_index", q.get("correct_answer")):
            correct_so_far += 1

    total = len(session["_questions_with_answers"])
    answered = len(session["answers"])
    running_score = round((correct_so_far / answered) * 100) if answered else 0

    is_correct = (body.answer_index == question.get("correct_index", question.get("correct_answer")))

    return {
        "question_id": body.question_id,
        "is_correct": is_correct,
        "running_score": running_score,
        "questions_answered": answered,
        "total_questions": total,
        "progress_pct": round((answered / total) * 100) if total else 0,
        # Explanation only revealed after answering
        "explanation": question.get("explanation") if is_correct else None,
    }


@router.post("/{session_id}/submit", response_model=dict)
def submit_session(
    session_id: str,
    req: SubmitRequest,
    current_user: dict = Depends(get_current_user)
):
    """Submit the entire assessment and generate results."""
    session = _sessions.get(session_id)
    if not session:
        raise HTTPException(404, "Session not found")
        
    if session["user_id"] != current_user["id"]:
        raise HTTPException(403, "Not authorized to submit this session")

    if session["status"] == "completed":
        raise HTTPException(400, "Session already completed")

    # Save answers
    session["answers"] = req.answers
    session["status"] = "completed"
    session["completed_at"] = datetime.now(timezone.utc).isoformat()

    # Evaluate (Phase 1: logic inside _evaluate)
    result = _evaluate(session)
    session["score"] = result["score"]
    session["passed"] = result["passed"]
    
    if supabase:
        try:
            supabase.table("sessions").update({
                "status": "completed",
                "completed_at": session["completed_at"],
                "answers": req.answers,
                "score": result["score"],
                "passed": result["passed"]
            }).eq("id", session_id).execute()
            
            supabase.table("assessment_results").insert({
                "id": result["id"],
                "user_id": current_user["id"],
                "assessment_id": session["assessment_id"],
                "session_id": session_id,
                "score": result["score"],
                "passed": result["passed"],
                "timestamp": result["timestamp"],
                "mistake_dna": result.get("mistake_dna", []),
                "competency_gaps": result.get("competency_gaps", []),
                "recommended_courses": result.get("recommended_courses", []),
                "recommended_practice_missions": result.get("recommended_practice_missions", [])
            }).execute()
        except Exception as e:
            print(f"Supabase update failed: {e}")

    result["session_id"] = session_id
    result["assessment_id"] = session["assessment_id"]
    result["user_id"] = session["user_id"]
    result["date"] = datetime.now(timezone.utc).strftime("%-d %b %Y") if hasattr(datetime, '_strftime') else datetime.now(timezone.utc).strftime("%d %b %Y").lstrip("0")
    asmt = find_by_id("assessments", "id", session["assessment_id"])
    result["title"] = (asmt or {}).get("title", session.get("assessment_title", "Assessment"))
    result["started_at"] = session["started_at"]
    result["submitted_at"] = session["completed_at"]

    session["result"] = result

    # Competency evidence chain
    source_label = {
        "ai-generated": "Assessment",
        "practice": "Practice",
        "reassessment": "Reassessment",
    }.get(session.get("source", "static"), "Assessment")
    try:
        ai_client.record_session_evidence(
            session["user_id"],
            session_id,
            result,
            source=source_label,
            course_id=session.get("course_id"),
        )
    except Exception:
        pass

    # Persist to sessions.json for durability (append-style)
    _persist_result(result)

    return result


@router.get("/{session_id}/result")
def get_result(session_id: str):
    """Re-fetch a completed result (e.g. after page reload)."""
    session = _get_session_or_404(session_id)
    if session["status"] != "submitted" or not session["result"]:
        raise HTTPException(400, "Session not yet submitted")
    return session["result"]


# ---------------------------------------------------------------------------
# Simple JSON persistence for completed sessions
# ---------------------------------------------------------------------------
import json
from pathlib import Path

_SESSIONS_FILE = Path(__file__).resolve().parents[3] / "database" / "sessions.json"


def _persist_result(result: dict) -> None:
    """Append a completed result to database/sessions.json."""
    try:
        if _SESSIONS_FILE.exists():
            with open(_SESSIONS_FILE, encoding="utf-8") as f:
                data = json.load(f)
        else:
            data = {"sessions": []}

        data["sessions"].append(result)

        with open(_SESSIONS_FILE, "w", encoding="utf-8") as f:
            json.dump(data, f, indent=2, ensure_ascii=False)
    except Exception:
        # Persistence failure should not break the API response
        pass
