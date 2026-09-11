from fastapi import APIRouter, Depends, HTTPException, Query
from typing import Dict, Any

from app.auth import get_current_user
from app.services.igot.base import IIgotService
from app.services.igot.provider import get_igot_service

router = APIRouter(prefix="/igot", tags=["iGOT Integration"])

@router.get("/profile")
def get_profile(
    current_user: dict = Depends(get_current_user),
    igot_service: IIgotService = Depends(get_igot_service)
) -> Dict[str, Any]:
    """Fetch the iGOT profile for the currently authenticated user."""
    return igot_service.get_officer_profile(current_user["id"])

@router.get("/competencies")
def get_competencies(
    current_user: dict = Depends(get_current_user),
    igot_service: IIgotService = Depends(get_igot_service)
) -> Dict[str, Any]:
    """Fetch the iGOT competency framework."""
    return igot_service.get_competency_framework()

@router.get("/courses/search")
def search_courses(
    q: str = Query(..., min_length=1),
    current_user: dict = Depends(get_current_user),
    igot_service: IIgotService = Depends(get_igot_service)
) -> Dict[str, Any]:
    """Search for iGOT courses."""
    return igot_service.search_courses(q)

@router.get("/courses/{course_id}")
def get_course_details(
    course_id: str,
    current_user: dict = Depends(get_current_user),
    igot_service: IIgotService = Depends(get_igot_service)
) -> Dict[str, Any]:
    """Fetch details for a specific iGOT course."""
    return igot_service.get_course_details(course_id)

@router.get("/learning-progress")
def get_learning_progress(
    current_user: dict = Depends(get_current_user),
    igot_service: IIgotService = Depends(get_igot_service)
) -> Dict[str, Any]:
    """Fetch learning progress for the currently authenticated user."""
    return igot_service.get_learning_progress(current_user["id"])

@router.get("/work-allocation")
def get_work_allocation(
    current_user: dict = Depends(get_current_user),
    igot_service: IIgotService = Depends(get_igot_service)
) -> Dict[str, Any]:
    """Fetch work allocation details for the currently authenticated user."""
    return igot_service.get_work_allocation(current_user["id"])
