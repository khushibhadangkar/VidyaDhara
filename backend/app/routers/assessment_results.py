from typing import Optional
from fastapi import APIRouter, HTTPException, Query
from app.repositories.json_store import get_collection, find_by_id

router = APIRouter(prefix="/assessment-results", tags=["Assessment Results"])


@router.get("")
def list_assessment_results(user_id: Optional[str] = Query(None)):
    """Return all assessment results, optionally filtered by user_id."""
    items = get_collection("assessment_results")
    if user_id:
        items = [r for r in items if r.get("user_id") == user_id]
    return items


@router.get("/{result_id}")
def get_assessment_result(result_id: str):
    """Return a single assessment result by ID."""
    item = find_by_id("assessment_results", "id", result_id)
    if not item:
        raise HTTPException(status_code=404, detail=f"Assessment result '{result_id}' not found")
    return item
