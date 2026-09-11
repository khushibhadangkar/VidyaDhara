from typing import Optional
from fastapi import APIRouter, HTTPException, Query
from app.repositories.json_store import get_collection, find_by_id

router = APIRouter(prefix="/recommendations", tags=["Recommendations"])


@router.get("")
def list_recommendations(user_id: Optional[str] = Query(None)):
    """Return all recommendations, optionally filtered by user_id."""
    items = get_collection("recommendations")
    if user_id:
        items = [r for r in items if r.get("user_id") == user_id]
    return items


@router.get("/{rec_id}")
def get_recommendation(rec_id: str):
    """Return a single recommendation by ID."""
    item = find_by_id("recommendations", "id", rec_id)
    if not item:
        raise HTTPException(status_code=404, detail=f"Recommendation '{rec_id}' not found")
    return item
