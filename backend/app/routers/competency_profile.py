"""Competency passport profile endpoint."""

from fastapi import APIRouter

from app.services import ai_client

router = APIRouter(prefix="/competency-profile", tags=["Competency Passport"])


@router.get("/{user_id}")
def get_competency_profile(user_id: str):
    """Evidence-backed competency passport for a user via AI Engine."""
    return ai_client.get_competency_profile(user_id)
