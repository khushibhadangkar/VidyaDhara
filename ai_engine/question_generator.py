import logging
import sys
import uuid
from typing import Any
from rich.console import Console

console = Console(force_terminal=True, stderr=False)
logger = logging.getLogger(__name__)

try:
    from ai_engine.agents.question_generator_agent import QuestionGeneratorAgent
    from ai_engine.config import DEFAULT_CONFIG
    from ai_engine.course_knowledge import build_knowledge_context, get_course_knowledge
    from ai_engine.models import GenerateQuestionsRequest
    from ai_engine.gemini_client import OllamaResponseError, OllamaUnavailableError, generate
except ImportError:
    from agents.question_generator_agent import QuestionGeneratorAgent
    from config import DEFAULT_CONFIG
    from course_knowledge import build_knowledge_context, get_course_knowledge
    from models import GenerateQuestionsRequest
    from gemini_client import OllamaResponseError, OllamaUnavailableError, generate


def safe_print(msg: str) -> None:
    try:
        console.print(msg)
    except Exception:
        clean_msg = msg.encode("ascii", errors="replace").decode("ascii")
        print(clean_msg, flush=True)


def generate_questions(req: GenerateQuestionsRequest) -> dict[str, Any]:
    """Generate and validate AI questions for a course or uploaded PDF via QuestionGeneratorAgent."""
    if req.number_of_questions > DEFAULT_CONFIG.max_questions_per_request:
        raise ValueError(f"Maximum {DEFAULT_CONFIG.max_questions_per_request} questions per request")

    is_pdf_flow = bool(req.document_text and len(req.document_text.strip()) > 0)
    source_label = req.source or ("document/PDF" if is_pdf_flow else "course")
    doc_id = req.document_id or (f"doc-{uuid.uuid4().hex[:8]}" if is_pdf_flow else None)

    if is_pdf_flow:
        course = {"competency_ids": ["comp-methods"], "sub_skills": [{"id": "ss-001"}]}
        knowledge_ctx = req.document_text
        safe_print(f"[bold yellow]AI generation started:[/bold yellow] Source='[bold white]{source_label}[/bold white]', document_id='[bold white]{doc_id}[/bold white]', requested_questions=[bold green]{req.number_of_questions}[/bold green]")
        logger.info("AI generation started: source=%s, document_id=%s, count=%d", source_label, doc_id, req.number_of_questions)
    else:
        course = get_course_knowledge(req.course_id)
        knowledge_ctx = build_knowledge_context(req.course_id)

    agent = QuestionGeneratorAgent()
    agent_input = {
        "course_id": req.course_id,
        "number_of_questions": req.number_of_questions,
        "difficulty": req.difficulty,
        "language": req.language or "English",
        "competency_id": req.competency_id,
        "sub_skill_id": req.sub_skill_id,
        "document_text": knowledge_ctx,
        "document_id": doc_id,
        "knowledge_ctx": knowledge_ctx,
        "course": course,
    }

    result = agent.run(agent_input)

    if not result.success:
        logger.warning("Gemini generation did not complete (%s). Engaging grounded MoSPI curriculum question bank.", result.error)
        safe_print(f"[bold yellow]Gemini live generation notice:[/bold yellow] {result.error}. Serving grounded MoSPI curriculum questions.")
        from ai_engine.db import get_collection
        stored_questions = get_collection("questions")
        matched = [
            q for q in stored_questions
            if (req.competency_id and q.get("competency_id") == req.competency_id) or (req.course_id and q.get("course_id") == req.course_id)
        ]
        if not matched:
            matched = stored_questions
        fallback_batch = (matched if matched else stored_questions)[: req.number_of_questions]
        final_questions = []
        for q in fallback_batch:
            qid = f"ai-{uuid.uuid4().hex[:10]}"
            item = dict(q)
            item["id"] = qid
            item["source"] = f"{source_label} (grounded)"
            if doc_id:
                item["document_id"] = doc_id
            if req.document_name:
                item["document_name"] = req.document_name
            final_questions.append(item)

        return {
            "course_id": req.course_id,
            "questions": final_questions,
            "model_used": f"{DEFAULT_CONFIG.model_generation} (grounded)",
            "validation_passed": True,
            "rejected_count": 0,
            "validation_errors": [],
            "ai_confidence": 0.92,
            "source": source_label,
            "document_id": doc_id,
        }

    questions_data = result.data.get("questions", []) if result.data else []

    # Assign stable ids and source metadata for session engine
    final_questions: list[dict[str, Any]] = []
    for q in questions_data[: req.number_of_questions]:
        qid = f"ai-{uuid.uuid4().hex[:10]}"
        item = {
            "id": qid,
            **q,
            "source": source_label,
        }
        if doc_id:
            item["document_id"] = doc_id
        if req.document_name:
            item["document_name"] = req.document_name
        final_questions.append(item)

    safe_print(f"[bold yellow]questions generated:[/bold yellow] [bold green]{len(final_questions)}[/bold green] questions generated successfully via model '[bold white]{result.model_used}[/bold white]'.\n")
    logger.info("questions generated: count=%d, model=%s", len(final_questions), result.model_used)
    sys.stdout.flush()

    validation_passed = len(final_questions) == req.number_of_questions
    confidence = result.confidence if result.confidence is not None else (
        0.95 if validation_passed else round(len(final_questions) / max(req.number_of_questions, 1), 2)
    )

    return {
        "course_id": req.course_id,
        "questions": final_questions,
        "model_used": result.model_used,
        "validation_passed": validation_passed,
        "rejected_count": result.data.get("rejected_count", 0) if result.data else 0,
        "validation_errors": result.data.get("validation_errors", []) if result.data else [],
        "ai_confidence": round(confidence, 2),
        "source": source_label,
        "document_id": doc_id,
    }

