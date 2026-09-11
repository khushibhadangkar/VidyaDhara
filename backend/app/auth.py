from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
import os
from supabase import create_client, Client
from dotenv import load_dotenv

load_dotenv()

SUPABASE_URL = os.getenv("SUPABASE_URL")
SUPABASE_SECRET_KEY = os.getenv("SUPABASE_SECRET_KEY")
DEMO_MODE = os.getenv("DEMO_MODE", "false").lower() == "true"

security = HTTPBearer(auto_error=False)

def get_current_user(credentials: HTTPAuthorizationCredentials = Depends(security)) -> dict:
    """
    Verifies the Supabase JWT token and returns the user object.
    In DEMO_MODE, allows fallback to 'user-001' if no token is provided.
    In production (DEMO_MODE=false), strictly requires a valid JWT.
    """
    if not credentials:
        if DEMO_MODE:
            return {"id": "user-001"}
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Missing authentication credentials",
            headers={"WWW-Authenticate": "Bearer"},
        )
        
    if not SUPABASE_URL or not SUPABASE_SECRET_KEY:
        if DEMO_MODE:
            return {"id": credentials.credentials}
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Supabase configuration missing",
        )

    try:
        supabase: Client = create_client(SUPABASE_URL, SUPABASE_SECRET_KEY)
        user_response = supabase.auth.get_user(credentials.credentials)
        if not user_response or not user_response.user:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid authentication credentials",
                headers={"WWW-Authenticate": "Bearer"},
            )
        return {"id": user_response.user.id, "email": user_response.user.email}
    except Exception as e:
        if DEMO_MODE and ("jwt" in str(e).lower() or "invalid" in str(e).lower()):
            return {"id": credentials.credentials}
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail=str(e),
            headers={"WWW-Authenticate": "Bearer"},
        )
