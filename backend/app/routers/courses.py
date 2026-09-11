from typing import Optional
from fastapi import APIRouter, HTTPException, Query
from app.repositories.json_store import get_collection, find_by_id

router = APIRouter(prefix="/courses", tags=["Courses"])


@router.get("")
def list_courses(competency_id: Optional[str] = Query(None)):
    """Return all courses, optionally filtered by competency_id."""
    items = get_collection("courses")
    if competency_id:
        items = [c for c in items if competency_id in c.get("competencies", [])]
    return items


@router.get("/{course_id}")
def get_course(course_id: str):
    """Return a single course by ID."""
    item = find_by_id("courses", "id", course_id)
    if not item:
        raise HTTPException(status_code=404, detail=f"Course '{course_id}' not found")
    return item
