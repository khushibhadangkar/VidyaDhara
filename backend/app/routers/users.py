from fastapi import APIRouter, HTTPException
from app.repositories.json_store import get_collection, find_by_id

router = APIRouter(prefix="/users", tags=["Users"])


@router.get("")
def list_users():
    """Return all users."""
    return get_collection("users")


from fastapi import Depends
from app.auth import get_current_user

@router.get("/{user_id}")
def get_user(user_id: str, current_user: dict = Depends(get_current_user)):
    """Return a single user by ID."""
    if user_id != current_user["id"]:
        raise HTTPException(status_code=403, detail="Access denied: Cannot access another user's profile")
        
    user = find_by_id("users", "id", user_id)
    if not user:
        # For authenticated users not in users.json, construct a basic profile
        return {
            "id": user_id,
            "name": current_user.get("email", user_id).split("@")[0],
            "email": current_user.get("email", ""),
            "role": "Learner",
            "department": "MoSPI",
            "designation": "Official",
            "avatar": "https://i.pravatar.cc/150?u=" + user_id
        }
    return user
