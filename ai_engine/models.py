"""Shared typed structures for the AI engine."""

from __future__ import annotations

from typing import Any, Literal

from pydantic import BaseModel, Field

Difficulty = Literal["Beginner", "Intermediate", "Advanced"]
BloomLevel = Literal["Recall", "Understand", "Apply", "Analyze", "Evaluate"]
SourceType = Literal["Assessment", "Practice", "Mission", "Reassessment"]


class GeneratedQuestion(BaseModel):
    question: str
    options: list[str] = Field(min_length=4, max_length=4)
    correct_answer: int = Field(ge=0, le=3)
    explanation: str
    competency_id: str
    sub_skill_id: str
    skill: str = ""
    domain: str = ""
    difficulty: Difficulty
    cognitive_level: BloomLevel
    context: str = ""


class GenerateQuestionsRequest(BaseModel):
    course_id: str = "course-1"
    number_of_questions: int = Field(default=5, ge=1, le=10)
    difficulty: Difficulty = "Intermediate"
    competency_id: str | None = None
    sub_skill_id: str | None = None
    document_text: str | None = None
    document_id: str | None = None
    document_name: str | None = None
    source: str | None = None
    language: str | None = "English"



class GenerateQuestionsResponse(BaseModel):
    course_id: str
    questions: list[dict[str, Any]]
    model_used: str
    validation_passed: bool
    rejected_count: int = 0
    ai_confidence: float = 0.0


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


class PracticeGenerateRequest(BaseModel):
    user_id: str = "user-001"
    gap_competency_ids: list[str] = Field(default_factory=list)
    gap_sub_skill_ids: list[str] = Field(default_factory=list)
    course_id: str | None = None


class MissionSubmitRequest(BaseModel):
    user_id: str = "user-001"
    decisions: list[dict[str, Any]]
    free_text_answers: dict[str, str] = Field(default_factory=dict)
