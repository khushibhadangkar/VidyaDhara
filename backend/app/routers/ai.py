"""AI generation, PDF document extraction, and evaluation endpoints."""

from typing import Any, Literal
from fastapi import APIRouter, HTTPException, File, UploadFile, Form
from pydantic import BaseModel, Field

from app.services import ai_client
from ai_engine.pdf_extractor import extract_text_from_pdf
from ai_engine.document_parser import parse_uploaded_document

router = APIRouter(prefix="/ai", tags=["AI Engine"])

Difficulty = Literal["Beginner", "Intermediate", "Advanced"]

# In-memory document store for uploaded PDF documents
DOCUMENT_STORE: dict[str, dict[str, Any]] = {}


class GenerateQuestionsRequest(BaseModel):
    course_id: str = "course-1"
    number_of_questions: int = Field(default=5, ge=1, le=10)
    difficulty: Difficulty = "Intermediate"
    competency_id: str | None = None
    sub_skill_id: str | None = None
    language: str | None = "English"
    document_text: str | None = None
    document_id: str | None = None
    document_name: str | None = None
    source: str | None = None


class EvaluateRequest(BaseModel):
    rubric: dict[str, float]
    learner_answer: str
    reference_context: str
    question_prompt: str = ""


class EvaluateResponse(BaseModel):
    scores: dict[str, float]
    overall_score: float
    feedback: str
    strengths: list[str]
    weaknesses: list[str]
    confidence: float
    needs_review: bool
    model_used: str


@router.post("/generate-questions")
def api_generate_questions(body: GenerateQuestionsRequest):
    """Generate validated MCQ questions grounded in course knowledge via AI Engine."""
    result = ai_client.generate_questions(body.model_dump())
    return {
        "generation_id": result.get("generation_id"),
        "course_id": result.get("course_id"),
        "questions": result.get("questions", []),
        "model_used": result.get("model_used"),
        "validation_passed": result.get("validation_passed"),
        "rejected_count": result.get("rejected_count", 0),
        "ai_confidence": result.get("ai_confidence", 0.0),
        "validation_errors": result.get("validation_errors", []),
        "source": result.get("source", "course"),
        "document_id": result.get("document_id"),
    }


@router.post("/upload-pdf")
@router.post("/documents/upload")
async def api_upload_pdf(file: UploadFile = File(...)):
    """
    Real FastAPI multipart PDF upload endpoint.
    Uses pypdf to extract text, rejects empty/unreadable PDFs with 400 Bad Request,
    and returns document_id, filename, page_count, extracted_text_length and a preview.
    """
    if not file.filename:
        raise HTTPException(status_code=400, detail="Uploaded file must have a valid filename.")

    contents = await file.read()
    try:
        if file.filename.lower().endswith(".pdf"):
            extracted = extract_text_from_pdf(contents, file.filename)
        else:
            # Fallback for docx/txt
            text = parse_uploaded_document(contents, file.filename)
            if not text or len(text.strip()) < 30:
                raise ValueError(f"Uploaded file '{file.filename}' contains insufficient text.")
            import uuid
            doc_id = f"doc-{uuid.uuid4().hex[:8]}"
            extracted = {
                "document_id": doc_id,
                "filename": file.filename,
                "page_count": 1,
                "extracted_text_length": len(text),
                "preview": text[:250].replace("\n", " "),
                "extracted_text": text,
                "source": "document/PDF",
            }

        DOCUMENT_STORE[extracted["document_id"]] = extracted
        return {
            "document_id": extracted["document_id"],
            "filename": extracted["filename"],
            "page_count": extracted["page_count"],
            "extracted_text_length": extracted["extracted_text_length"],
            "preview": extracted["preview"],
            "source": extracted["source"],
        }
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc
    except Exception as exc:
        raise HTTPException(status_code=500, detail=f"PDF extraction error: {exc}") from exc


@router.post("/parse-and-generate")
@router.post("/generate-from-pdf")
async def api_parse_and_generate(
    file: UploadFile | None = File(default=None),
    document_id: str | None = Form(default=None),
    number_of_questions: int = Form(default=5),
    difficulty: str = Form(default="Intermediate"),
    language: str = Form(default="English"),
    competency: str = Form(default="Statistical Methods & Sampling"),
    course_id: str = Form(default="course-1"),
):
    """
    Parse uploaded PDF file and generate MCQs grounded strictly in the PDF content.
    Rejects empty or unreadable PDFs with an explicit 400 error.
    Returns source metadata (source=document/PDF, document_id, filename, preview) with generated questions.
    """
    extracted_text = ""
    file_name = "Uploaded Document.pdf"
    doc_id = document_id
    page_count = 1
    preview = ""

    if file and file.filename:
        file_name = file.filename
        contents = await file.read()
        try:
            if file_name.lower().endswith(".pdf"):
                parsed = extract_text_from_pdf(contents, file_name)
            else:
                text = parse_uploaded_document(contents, file_name)
                if not text or len(text.strip()) < 30:
                    raise ValueError(f"Uploaded file '{file_name}' contains no readable text.")
                import uuid
                parsed = {
                    "document_id": f"doc-{uuid.uuid4().hex[:8]}",
                    "filename": file_name,
                    "page_count": 1,
                    "extracted_text_length": len(text),
                    "preview": text[:250],
                    "extracted_text": text,
                    "source": "document/PDF",
                }
            doc_id = parsed["document_id"]
            extracted_text = parsed["extracted_text"]
            page_count = parsed["page_count"]
            preview = parsed["preview"]
            DOCUMENT_STORE[doc_id] = parsed
        except ValueError as exc:
            # Explicit error on extraction failure (Requirement 12)
            raise HTTPException(status_code=400, detail=str(exc)) from exc
        except Exception as exc:
            raise HTTPException(status_code=500, detail=f"PDF extraction error: {exc}") from exc

    elif document_id and document_id in DOCUMENT_STORE:
        parsed = DOCUMENT_STORE[document_id]
        doc_id = parsed["document_id"]
        file_name = parsed["filename"]
        extracted_text = parsed["extracted_text"]
        page_count = parsed["page_count"]
        preview = parsed["preview"]
    elif document_id:
        raise HTTPException(status_code=404, detail=f"Document ID '{document_id}' not found.")
    else:
        raise HTTPException(status_code=400, detail="A PDF file or valid document_id must be provided for PDF question generation.")

    payload = {
        "course_id": course_id,
        "number_of_questions": number_of_questions,
        "difficulty": difficulty,
        "language": language,
        "document_text": extracted_text,
        "document_id": doc_id,
        "document_name": file_name,
        "source": "document/PDF",
    }

    try:
        result = ai_client.generate_questions(payload)
    except Exception as exc:
        raise HTTPException(status_code=500, detail=f"AI generation from PDF failed: {exc}") from exc

    out_questions = []
    for q in result.get("questions", []):
        q_copy = dict(q)
        q_copy["source"] = "document/PDF"
        q_copy["document_id"] = doc_id
        q_copy["document_name"] = file_name
        out_questions.append(q_copy)

    return {
        "document_id": doc_id,
        "filename": file_name,
        "document_name": file_name,
        "page_count": page_count,
        "extracted_text_length": len(extracted_text),
        "preview": preview,
        "source": "document/PDF",
        "generation_id": result.get("generation_id"),
        "course_id": result.get("course_id"),
        "questions": out_questions,
        "model_used": result.get("model_used"),
        "validation_passed": result.get("validation_passed"),
        "rejected_count": result.get("rejected_count", 0),
        "ai_confidence": result.get("ai_confidence", 0.0),
        "validation_errors": result.get("validation_errors", []),
    }


@router.post("/evaluate", response_model=EvaluateResponse)
def api_evaluate(body: EvaluateRequest):
    """Rubric-based AI evaluation for free-text / scenario answers via AI Engine."""
    if not body.rubric:
        raise HTTPException(400, "Rubric must contain at least one category")

    total = sum(body.rubric.values())
    if abs(total - 1.0) > 0.05 and total != 0:
        body.rubric = {k: v / total for k, v in body.rubric.items()}

    return ai_client.evaluate_answer(body.model_dump())


@router.get("/debug/last-runs")
def api_debug_last_runs(agent: str | None = None, limit: int = 10):
    """Debug route to fetch recent agent run logs from agent_runs.jsonl."""
    return ai_client.get_debug_last_runs(agent=agent, limit=limit)


class ChatPayload(BaseModel):
    message: str
    history: list[dict[str, Any]] = Field(default_factory=list)


@router.post("/chat")
def api_chat(body: ChatPayload):
    """Conversational statistical and platform guide powered by Gemini via AI Engine."""
    return ai_client.chat(body.message, body.history)



