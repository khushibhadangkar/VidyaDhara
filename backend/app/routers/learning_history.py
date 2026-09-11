from typing import Optional
from fastapi import APIRouter, HTTPException, Query
from app.repositories.json_store import get_collection, find_by_id

router = APIRouter(prefix="/learning-history", tags=["Learning History"])


@router.get("")
def list_learning_history(user_id: Optional[str] = Query(None)):
    """Return all learning history records, optionally filtered by user_id."""
    items = get_collection("learning_history")
    if user_id:
        items = [r for r in items if r.get("user_id") == user_id]
    return items


@router.get("/{lh_id}")
def get_learning_history(lh_id: str):
    """Return a single learning history record by ID."""
    item = find_by_id("learning_history", "id", lh_id)
    if not item:
        raise HTTPException(status_code=404, detail=f"Learning history record '{lh_id}' not found")
    return item
