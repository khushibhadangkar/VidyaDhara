"""Adaptive practice generation."""

from fastapi import APIRouter, Depends
from pydantic import BaseModel, Field

from app.services import ai_client
from app.auth import get_current_user

router = APIRouter(prefix="/practice", tags=["Adaptive Practice"])


class PracticeGenerateRequest(BaseModel):
    user_id: str = "user-001"
    gap_competency_ids: list[str] = Field(default_factory=list)
    gap_sub_skill_ids: list[str] = Field(default_factory=list)
    course_id: str | None = None


@router.post("/generate")
def generate_practice(body: PracticeGenerateRequest, current_user: dict = Depends(get_current_user)):
    """
    Build deterministic practice plan from gaps, then generate AI questions via AI Engine.
    """
    body.user_id = current_user["id"]
    return ai_client.generate_practice(body.model_dump())
