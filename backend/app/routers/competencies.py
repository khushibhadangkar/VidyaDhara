from fastapi import APIRouter, HTTPException
from app.repositories.json_store import get_collection, find_by_id

router = APIRouter(prefix="/competencies", tags=["Competencies"])


@router.get("")
def list_competencies():
    """Return all competencies."""
    return get_collection("competencies")


@router.get("/{comp_id}")
def get_competency(comp_id: str):
    """Return a single competency by ID."""
    item = find_by_id("competencies", "id", comp_id)
    if not item:
        raise HTTPException(status_code=404, detail=f"Competency '{comp_id}' not found")
    return item
