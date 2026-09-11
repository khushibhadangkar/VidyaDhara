from fastapi import APIRouter, Depends, HTTPException, status
from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime
import uuid
from app.auth import get_current_user
from app.repositories.supabase_store import supabase

router = APIRouter(
    prefix="/security/confidential-notes",
    tags=["Security & Encryption"]
)

class ConfidentialNoteCreate(BaseModel):
    ciphertext_base64: str
    iv_base64: str

class ConfidentialNoteResponse(BaseModel):
    id: str
    user_id: str
    ciphertext_base64: str
    iv_base64: str
    created_at: str

# In-memory fallback if Supabase is down
_MOCK_NOTES = {}

@router.post("", response_model=ConfidentialNoteResponse)
def create_confidential_note(
    payload: ConfidentialNoteCreate,
    current_user: dict = Depends(get_current_user)
):
    """
    Store an encrypted confidential note for the user.
    The backend ONLY receives and stores ciphertext and IV.
    """
    user_id = current_user["id"]
    note_id = f"note-{uuid.uuid4().hex[:8]}"
    created_at = datetime.utcnow().isoformat()

    note_record = {
        "id": note_id,
        "user_id": user_id,
        "ciphertext_base64": payload.ciphertext_base64,
        "iv_base64": payload.iv_base64,
        "created_at": created_at
    }

    # Save to Supabase (if configured)
    if supabase:
        try:
            supabase.table("confidential_notes").insert(note_record).execute()
        except Exception as e:
            print(f"Warning: Failed to save to Supabase, using mock store. Error: {e}")
            if user_id not in _MOCK_NOTES:
                _MOCK_NOTES[user_id] = []
            _MOCK_NOTES[user_id].append(note_record)
    else:
        if user_id not in _MOCK_NOTES:
            _MOCK_NOTES[user_id] = []
        _MOCK_NOTES[user_id].append(note_record)

    return note_record

@router.get("", response_model=List[ConfidentialNoteResponse])
def list_confidential_notes(current_user: dict = Depends(get_current_user)):
    """
    List all encrypted confidential notes for the authenticated user.
    """
    user_id = current_user["id"]

    if supabase:
        try:
            res = supabase.table("confidential_notes").select("*").eq("user_id", user_id).execute()
            if res.data:
                return res.data
        except Exception as e:
            print(f"Warning: Failed to read from Supabase, using mock store. Error: {e}")
            
    # Fallback
    return _MOCK_NOTES.get(user_id, [])
