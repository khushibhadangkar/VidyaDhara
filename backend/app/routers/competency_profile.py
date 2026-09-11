"""Competency passport profile endpoint."""

from fastapi import APIRouter, Depends, HTTPException

from app.services import ai_client
from app.auth import get_current_user

router = APIRouter(prefix="/competency-profile", tags=["Competency Passport"])


@router.get("/{user_id}")
def get_competency_profile(user_id: str, current_user: dict = Depends(get_current_user)):
    """Evidence-backed competency passport for a user via AI Engine."""
    if user_id != current_user["id"]:
        raise HTTPException(status_code=403, detail="Access denied: Cannot access another user's competency profile")
    return ai_client.get_competency_profile(user_id)
