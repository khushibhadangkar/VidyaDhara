from fastapi import APIRouter, HTTPException
from app.repositories.json_store import get_collection, find_by_id

router = APIRouter(prefix="/users", tags=["Users"])


@router.get("")
def list_users():
    """Return all users."""
    return get_collection("users")


@router.get("/{user_id}")
def get_user(user_id: str):
    """Return a single user by ID."""
    user = find_by_id("users", "id", user_id)
    if not user:
        raise HTTPException(status_code=404, detail=f"User '{user_id}' not found")
    return user
