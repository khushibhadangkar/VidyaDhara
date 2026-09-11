"""
main.py
-------
FastAPI application entry point for VidyaDhara backend.

Run from the backend/ directory:
    uvicorn app.main:app --reload --port 8000

API docs available at: http://localhost:8000/docs
"""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routers import (
    users,
    competencies,
    assessments,
    sessions,
    ai,
    recommendations,
    learning_history,
    assessment_results,
    practice,
    sub_skills,
    competency_profile,
    courses,
    missions_router,
    igot,
    confidential_notes,
)

app = FastAPI(
    title="VidyaDhara API",
    description="Backend for VidyaDhara — MoSPI competency & learning platform.",
    version="1.0.0",
)

# ---------------------------------------------------------------------------
# CORS — explicit allow for the Next.js dev server and common local origins
# ---------------------------------------------------------------------------
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000",
    ],
    allow_credentials=False,
    allow_methods=["GET", "POST"],  # POST needed for assessment sessions
    allow_headers=["*"],
)

# ---------------------------------------------------------------------------
# Routers — all mounted under /api/v1
# ---------------------------------------------------------------------------
API_V1 = "/api/v1"

from app.auth import get_current_user
from fastapi import Depends

for router in [
    users.router,
    competencies.router,
    sub_skills.router,
    assessments.router,
    courses.router,
    recommendations.router,
    assessment_results.router,
    learning_history.router,
    sessions.router,
    ai.router,
    practice.router,
    competency_profile.router,
    missions_router.router,
    igot.router,
    confidential_notes.router,
]:
    app.include_router(router, prefix=API_V1, dependencies=[Depends(get_current_user)])


# ---------------------------------------------------------------------------
# Health check
# ---------------------------------------------------------------------------
@app.get("/api/v1/health", tags=["Health"])
def health():
    """Simple liveness check."""
    return {"status": "ok", "version": "1.0.0"}
