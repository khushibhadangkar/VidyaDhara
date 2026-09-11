-- Initial Schema for VidyaDhara
-- Designed to match existing JSON data structures

-- Users table linking to Supabase auth.users
CREATE TABLE users (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    employee_id TEXT UNIQUE NOT NULL,
    karmayogi_id TEXT,
    name TEXT,
    full_name TEXT,
    email TEXT UNIQUE NOT NULL,
    designation TEXT,
    title TEXT,
    cadre TEXT,
    department TEXT,
    division TEXT,
    ministry TEXT,
    batch TEXT,
    station TEXT,
    zone TEXT,
    avatar_url TEXT,
    overall_proficiency INTEGER DEFAULT 0,
    peer_percentile TEXT,
    completed_assessments INTEGER DEFAULT 0,
    learning_hours_this_month NUMERIC DEFAULT 0,
    promotion_readiness_pct INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    last_login TIMESTAMPTZ
);

-- Assessments (Keeping ID as text to preserve legacy route params like asmt-sampling)
CREATE TABLE assessments (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    reason TEXT,
    domain TEXT,
    duration_minutes INTEGER DEFAULT 10,
    questions_count INTEGER DEFAULT 5,
    passing_score INTEGER DEFAULT 65,
    status_default TEXT DEFAULT 'available',
    accreditation TEXT,
    difficulty TEXT,
    competencies JSONB DEFAULT '[]'::jsonb,
    skills JSONB DEFAULT '[]'::jsonb,
    question_ids JSONB DEFAULT '[]'::jsonb,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Questions (Keeping ID as text to preserve legacy IDs like q-001)
CREATE TABLE questions (
    id TEXT PRIMARY KEY,
    assessment_id TEXT REFERENCES assessments(id) ON DELETE CASCADE,
    domain TEXT,
    skill TEXT,
    context TEXT,
    question TEXT NOT NULL,
    options JSONB NOT NULL,
    correct_answer INTEGER,
    explanation TEXT,
    where_went_wrong JSONB,
    code_snippet TEXT,
    official_citation TEXT,
    pedagogical_rationale TEXT,
    competency_impact TEXT,
    competency_id TEXT,
    sub_skill_id TEXT,
    difficulty TEXT,
    cognitive_level TEXT,
    source TEXT,
    source_page TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Sessions (Active or completed assessment attempts)
CREATE TABLE sessions (
    id TEXT PRIMARY KEY,
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    assessment_id TEXT REFERENCES assessments(id),
    course_id TEXT,
    source TEXT DEFAULT 'static',
    status TEXT DEFAULT 'in_progress',
    started_at TIMESTAMPTZ DEFAULT NOW(),
    completed_at TIMESTAMPTZ,
    answers JSONB DEFAULT '{}'::jsonb,
    score INTEGER,
    passed BOOLEAN
);

-- Assessment Results (The finalized result analysis)
CREATE TABLE assessment_results (
    id TEXT PRIMARY KEY,
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    assessment_id TEXT REFERENCES assessments(id),
    session_id TEXT REFERENCES sessions(id),
    score INTEGER,
    passed BOOLEAN,
    timestamp TIMESTAMPTZ DEFAULT NOW(),
    mistake_dna JSONB DEFAULT '[]'::jsonb,
    competency_gaps JSONB DEFAULT '[]'::jsonb,
    recommended_courses JSONB DEFAULT '[]'::jsonb,
    recommended_practice_missions JSONB DEFAULT '[]'::jsonb
);

-- Competency Evidence (Proof of skills)
CREATE TABLE competency_evidence (
    id TEXT PRIMARY KEY,
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    competency_id TEXT,
    sub_skill_id TEXT,
    evidence_type TEXT,
    description TEXT,
    date TIMESTAMPTZ,
    verification_status TEXT,
    verified_by TEXT,
    score_awarded INTEGER,
    url TEXT
);

-- Learning History
CREATE TABLE learning_history (
    id TEXT PRIMARY KEY,
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    course_id TEXT,
    status TEXT,
    started_at TIMESTAMPTZ,
    completed_at TIMESTAMPTZ,
    score INTEGER,
    certificate_url TEXT
);

-- Missions (Learning goals/tasks)
CREATE TABLE missions (
    id TEXT PRIMARY KEY,
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    title TEXT,
    description TEXT,
    type TEXT,
    status TEXT,
    progress_pct INTEGER DEFAULT 0,
    points INTEGER DEFAULT 0,
    due_date TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW()
);
