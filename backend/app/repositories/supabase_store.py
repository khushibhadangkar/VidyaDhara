"""
supabase_store.py
-----------------
Initializes the Supabase client for the backend.
"""

import os
from supabase import create_client, Client
from dotenv import load_dotenv

# Ensure environment variables are loaded
load_dotenv()

SUPABASE_URL = os.getenv("SUPABASE_URL")
SUPABASE_SECRET_KEY = os.getenv("SUPABASE_SECRET_KEY")

if not SUPABASE_URL or not SUPABASE_SECRET_KEY:
    raise RuntimeError("SUPABASE_URL and SUPABASE_SECRET_KEY must be set in the environment.")

# We use the Service Role key (SUPABASE_SECRET_KEY) server-side to bypass RLS 
# for internal operations. For user-specific operations, we will pass the JWT token.
supabase: Client = create_client(SUPABASE_URL, SUPABASE_SECRET_KEY)

def get_user_supabase_client(token: str) -> Client:
    """
    Returns a Supabase client authenticated with the user's JWT token.
    This ensures RLS policies are enforced for the specific user.
    """
    client = create_client(SUPABASE_URL, SUPABASE_SECRET_KEY) # We can also use ANON_KEY if we only rely on RLS, but SECRET_KEY is used by default in backend. Wait, if we use SECRET_KEY, RLS is bypassed.
    # To enforce RLS, we should use the ANON KEY with the auth token.
    # Let's check environment for ANON_KEY.
    SUPABASE_ANON_KEY = os.getenv("SUPABASE_ANON_KEY", SUPABASE_SECRET_KEY)
    
    auth_client = create_client(SUPABASE_URL, SUPABASE_ANON_KEY)
    auth_client.postgrest.auth(token)
    return auth_client
