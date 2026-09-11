-- Enable Row Level Security (RLS) on all user-data tables

ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE assessments ENABLE ROW LEVEL SECURITY;
ALTER TABLE questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE assessment_results ENABLE ROW LEVEL SECURITY;
ALTER TABLE competency_evidence ENABLE ROW LEVEL SECURITY;
ALTER TABLE learning_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE missions ENABLE ROW LEVEL SECURITY;

-- 1. Users can only read their own profile
CREATE POLICY "Users can read own profile" ON users
    FOR SELECT USING (auth.uid() = id);

-- 2. Assessments and Questions are public for authenticated users (read-only)
CREATE POLICY "Assessments are readable by authenticated users" ON assessments
    FOR SELECT USING (auth.role() = 'authenticated');

CREATE POLICY "Questions are readable by authenticated users" ON questions
    FOR SELECT USING (auth.role() = 'authenticated');

-- 3. Sessions are strictly private
CREATE POLICY "Users can manage their own sessions" ON sessions
    FOR ALL USING (auth.uid() = user_id);

-- 4. Assessment Results are strictly private
CREATE POLICY "Users can read their own assessment results" ON assessment_results
    FOR SELECT USING (auth.uid() = user_id);
    
CREATE POLICY "Users can insert their own assessment results" ON assessment_results
    FOR INSERT WITH CHECK (auth.uid() = user_id);
    
CREATE POLICY "Users can update their own assessment results" ON assessment_results
    FOR UPDATE USING (auth.uid() = user_id);

-- 5. Competency Evidence
CREATE POLICY "Users can manage their own competency evidence" ON competency_evidence
    FOR ALL USING (auth.uid() = user_id);

-- 6. Learning History
CREATE POLICY "Users can manage their own learning history" ON learning_history
    FOR ALL USING (auth.uid() = user_id);

-- 7. Missions
CREATE POLICY "Users can manage their own missions" ON missions
    FOR ALL USING (auth.uid() = user_id);
