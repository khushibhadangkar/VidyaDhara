from typing import Optional
from fastapi import APIRouter, HTTPException, Query, Depends
from app.repositories.json_store import get_collection, find_by_id
from app.auth import get_current_user

router = APIRouter(prefix="/recommendations", tags=["Recommendations"])


@router.get("")
def list_recommendations(user_id: Optional[str] = Query(None), current_user: dict = Depends(get_current_user)):
    """Return all recommendations for the authenticated user."""
    items = get_collection("recommendations")
    # Enforce isolation: override requested user_id with authoritative JWT identity
    user_id = current_user["id"]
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
