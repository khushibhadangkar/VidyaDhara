from typing import Optional
from fastapi import APIRouter, HTTPException, Query, Depends
from app.repositories.json_store import get_collection, find_by_id
from app.auth import get_current_user

router = APIRouter(prefix="/learning-history", tags=["Learning History"])


@router.get("")
def list_learning_history(user_id: Optional[str] = Query(None), current_user: dict = Depends(get_current_user)):
    """Return all learning history records for the authenticated user."""
    items = get_collection("learning_history")
    # Enforce isolation: override requested user_id with authoritative JWT identity
    user_id = current_user["id"]
    if user_id:
        items = [r for r in items if r.get("user_id") == user_id]
    return items


@router.get("/{lh_id}")
def get_learning_history(lh_id: str, current_user: dict = Depends(get_current_user)):
    """Return a single learning history record by ID."""
    item = find_by_id("learning_history", "id", lh_id)
    if not item:
        raise HTTPException(status_code=404, detail=f"Learning history record '{lh_id}' not found")
    if item.get("user_id") != current_user["id"]:
        raise HTTPException(status_code=403, detail="Access denied: Cannot access another user's learning history")
    return item
