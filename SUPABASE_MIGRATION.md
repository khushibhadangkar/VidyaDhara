# VidyaDhara Supabase Migration Report

This document serves as the final record of the Supabase migration for the SIH demo.

## Overview
The VidyaDhara application has been transitioned from a purely static JSON-based storage layer to a hybrid architecture that integrates Supabase PostgreSQL and Supabase Auth. 
The application can securely authenticate users via JWTs and persist critical session data to the cloud, while retaining the ability to fall back to local JSON stores if the cloud database is unavailable.

## Implementation Details

### 1. Database Schema
Created standard PostgreSQL tables to match the existing JSON structure:
- `users`: Core employee profiles (auth linkage).
- `sessions`: Real-time assessment attempt tracking.
- `assessment_results`: Final computed evaluation scores, gap analysis, and recommended learning pathways.
- `competency_evidence`: Historical validation of specific sub-skills.
- `learning_history`: Completed learning modules.
- `missions`: Adaptive practice missions.
- `assessments` & `questions`: Static reference tables for assessments.

*Relevant Files:*
- `supabase/migrations/0001_initial_schema.sql`
- `supabase/migrations/0002_rls.sql`

### 2. Authorization & Security
- **Row Level Security (RLS)**: Enforced `auth.uid() = user_id` natively in Supabase for all user-owned tables (`sessions`, `assessment_results`, `missions`, etc.).
- **Backend Middleware**: Created `backend/app/auth.py` which intercepts incoming requests, reads the `Authorization: Bearer` header, and verifies the JWT against Supabase's Auth API. Protected endpoints verify that the `current_user` ID matches the resource being manipulated.

### 3. Application Integration
- **Frontend**: The React Context (`UserContext.tsx`) seamlessly performs a `signInWithPassword` behind the scenes when selecting a demo employee. The `api.ts` client attaches the resulting `access_token` to every backend request.
- **Backend Persistence**: `sessions.py` routes were updated to write `in_progress` and `completed` states to the local JSON store and push identical records up to Supabase.
- **Data Seeding**: A reproducible seed script (`seed_supabase.py`) iterates through existing JSON entities and pushes them into Supabase, generating corresponding Supabase Auth accounts.

## Migration Constraints Met
- Existing IDs (like `asmt-sampling`) were preserved in the schema.
- Did not delete `database/*.json`.
- Main branch was not modified.
- No real PII or external enterprise IAM was introduced.
- Tests (33/33) pass with zero regressions.
