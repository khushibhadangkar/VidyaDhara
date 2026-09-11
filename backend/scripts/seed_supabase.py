import os
import sys
import json
from pathlib import Path
from dotenv import load_dotenv

# Add backend to path
sys.path.append(str(Path(__file__).resolve().parents[2] / 'backend'))
load_dotenv(Path(__file__).resolve().parents[2] / '.env')

from supabase import create_client, Client
from app.repositories.json_store import get_collection

SUPABASE_URL = os.environ.get("SUPABASE_URL") or os.environ.get("NEXT_PUBLIC_SUPABASE_URL")
SUPABASE_SECRET_KEY = os.environ.get("SUPABASE_SECRET_KEY")

if not SUPABASE_URL or not SUPABASE_SECRET_KEY:
    print("Missing Supabase credentials")
    sys.exit(1)

supabase: Client = create_client(SUPABASE_URL, SUPABASE_SECRET_KEY)

def seed_users():
    users = get_collection("users")
    for user in users:
        # Check if auth user exists
        # Actually, to create auth.users, we use supabase.auth.admin.create_user
        try:
            # We map the mock user to auth
            auth_user = supabase.auth.admin.create_user({
                "email": user["email"],
                "password": "Password123!",
                "email_confirm": True
            })
            print(f"Created Auth User: {user['email']} -> {auth_user.user.id}")
            
            # Now insert into public.users
            public_user = {
                "id": auth_user.user.id,
                "employee_id": user["employee_id"],
                "karmayogi_id": user.get("karmayogi_id"),
                "name": user["name"],
                "full_name": user["full_name"],
                "email": user["email"],
                "designation": user["designation"],
                "title": user["title"],
                "cadre": user["cadre"],
                "department": user["department"],
                "division": user["division"],
                "ministry": user["ministry"],
                "batch": user.get("batch"),
                "station": user.get("station"),
                "zone": user.get("zone"),
                "avatar_url": user.get("avatar_url"),
                "overall_proficiency": user.get("overall_proficiency", 0),
                "peer_percentile": user.get("peer_percentile"),
                "completed_assessments": user.get("completed_assessments", 0),
                "learning_hours_this_month": user.get("learning_hours_this_month", 0),
                "promotion_readiness_pct": user.get("promotion_readiness_pct", 0),
            }
            supabase.table("users").upsert(public_user).execute()
            print(f"Seeded public.users: {user['email']}")
        except Exception as e:
            print(f"Error seeding user {user['email']}: {e}")

def seed_assessments():
    assessments = get_collection("assessments")
    for a in assessments:
        try:
            supabase.table("assessments").upsert({
                "id": a["id"],
                "title": a["title"],
                "reason": a.get("reason"),
                "domain": a.get("domain"),
                "duration_minutes": a.get("duration_minutes", 10),
                "questions_count": a.get("questions_count", 5),
                "passing_score": a.get("passing_score", 65),
                "status_default": a.get("status_default", "available"),
                "accreditation": a.get("accreditation"),
                "difficulty": a.get("difficulty"),
                "competencies": a.get("competencies", []),
                "skills": a.get("skills", []),
                "question_ids": a.get("question_ids", [])
            }).execute()
            print(f"Seeded assessment: {a['id']}")
        except Exception as e:
            print(f"Error seeding assessment {a['id']}: {e}")

def seed_questions():
    questions = get_collection("questions")
    for q in questions:
        try:
            supabase.table("questions").upsert({
                "id": q["id"],
                "assessment_id": q["assessment_id"],
                "domain": q.get("domain"),
                "skill": q.get("skill"),
                "context": q.get("context"),
                "question": q["question"],
                "options": q["options"],
                "correct_answer": q.get("correct_answer"),
                "explanation": q.get("explanation"),
                "where_went_wrong": q.get("where_went_wrong"),
                "code_snippet": q.get("code_snippet"),
                "official_citation": q.get("official_citation"),
                "pedagogical_rationale": q.get("pedagogical_rationale"),
                "competency_impact": q.get("competency_impact"),
                "competency_id": q.get("competency_id"),
                "sub_skill_id": q.get("sub_skill_id"),
                "difficulty": q.get("difficulty"),
                "cognitive_level": q.get("cognitive_level"),
                "source": q.get("source"),
                "source_page": q.get("source_page"),
            }).execute()
        except Exception as e:
            print(f"Error seeding question {q['id']}: {e}")
    print("Seeded questions")

if __name__ == "__main__":
    print("Starting Supabase Seed...")
    seed_users()
    seed_assessments()
    seed_questions()
    # We will NOT seed sessions/results to keep it clean, or we can if requested.
    print("Seed complete.")
