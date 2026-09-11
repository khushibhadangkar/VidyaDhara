from typing import Optional
from fastapi import APIRouter, HTTPException, Query, Depends
from app.repositories.json_store import get_collection, find_by_id
from app.auth import get_current_user

router = APIRouter(prefix="/assessment-results", tags=["Assessment Results"])


@router.get("")
def list_assessment_results(user_id: Optional[str] = Query(None), current_user: dict = Depends(get_current_user)):
    """Return all assessment results for the authenticated user."""
    items = get_collection("assessment_results")
    # Enforce isolation: override requested user_id with authoritative JWT identity
    user_id = current_user["id"]
    if user_id:
        items = [r for r in items if r.get("user_id") == user_id]
    return items


@router.get("/{result_id}")
def get_assessment_result(result_id: str, current_user: dict = Depends(get_current_user)):
    """Return a single assessment result by ID."""
    item = find_by_id("assessment_results", "id", result_id)
    if not item:
        raise HTTPException(status_code=404, detail=f"Assessment result '{result_id}' not found")
    if item.get("user_id") != current_user["id"]:
        raise HTTPException(status_code=403, detail="Access denied: Cannot access another user's assessment result")
    return item
