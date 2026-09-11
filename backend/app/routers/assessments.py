from fastapi import APIRouter, HTTPException
from app.repositories.json_store import get_collection, find_by_id

router = APIRouter(prefix="/assessments", tags=["Assessments"])


@router.get("")
def list_assessments():
    """Return all assessments."""
    return get_collection("assessments")


@router.get("/{asmt_id}")
def get_assessment(asmt_id: str):
    """Return a single assessment by ID."""
    item = find_by_id("assessments", "id", asmt_id)
    if not item:
        raise HTTPException(status_code=404, detail=f"Assessment '{asmt_id}' not found")
    return item
