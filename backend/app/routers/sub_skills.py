from typing import Optional
from fastapi import APIRouter, HTTPException, Query
from app.repositories.json_store import get_collection, find_by_id

router = APIRouter(prefix="/sub-skills", tags=["Sub-Skills"])


@router.get("")
def list_sub_skills(competency_id: Optional[str] = Query(None)):
    """Return all sub-skills, optionally filtered by competency_id."""
    items = get_collection("sub_skills")
    if competency_id:
        items = [s for s in items if s.get("competency_id") == competency_id]
    return items


@router.get("/{skill_id}")
def get_sub_skill(skill_id: str):
    """Return a single sub-skill by ID."""
    item = find_by_id("sub_skills", "id", skill_id)
    if not item:
        raise HTTPException(status_code=404, detail=f"Sub-skill '{skill_id}' not found")
    return item
