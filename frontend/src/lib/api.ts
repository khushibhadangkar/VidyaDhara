/**
 * api.ts
 * ------
 * Thin client for the VidyaDhara FastAPI backend.
 * All fetch calls go through here — no direct fetch() calls in components.
 *
 * Backend base URL is set via NEXT_PUBLIC_API_URL env var (defaults to localhost:8000).
 */

const BASE_URL =
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") ?? "http://localhost:8000";

const V1 = `${BASE_URL}/api/v1`;

// ---------------------------------------------------------------------------
// Generic fetch helper
// ---------------------------------------------------------------------------
async function apiFetch<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${V1}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ detail: res.statusText }));
    throw new Error(err.detail ?? `API error ${res.status}`);
  }
  return res.json() as Promise<T>;
}

// ---------------------------------------------------------------------------
// Users
// ---------------------------------------------------------------------------
export function fetchUser(userId: string) {
  return apiFetch<Record<string, unknown>>(`/users/${userId}`);
}

export function fetchUsers() {
  return apiFetch<Record<string, unknown>[]>("/users");
}

// ---------------------------------------------------------------------------
// Competencies
// ---------------------------------------------------------------------------
export function fetchCompetencies() {
  return apiFetch<Record<string, unknown>[]>("/competencies");
}

export function fetchCompetency(compId: string) {
  return apiFetch<Record<string, unknown>>(`/competencies/${compId}`);
}

// ---------------------------------------------------------------------------
// Sub-skills
// ---------------------------------------------------------------------------
export function fetchSubSkills(competencyId?: string) {
  const qs = competencyId ? `?competency_id=${competencyId}` : "";
  return apiFetch<Record<string, unknown>[]>(`/sub-skills${qs}`);
}

// ---------------------------------------------------------------------------
// Assessments
// ---------------------------------------------------------------------------
export function fetchAssessments() {
  return apiFetch<Record<string, unknown>[]>("/assessments");
}

export function fetchAssessment(asmtId: string) {
  return apiFetch<Record<string, unknown>>(`/assessments/${asmtId}`);
}

// ---------------------------------------------------------------------------
// Courses
// ---------------------------------------------------------------------------
export function fetchCourses(competencyId?: string) {
  const qs = competencyId ? `?competency_id=${competencyId}` : "";
  return apiFetch<Record<string, unknown>[]>(`/courses${qs}`);
}

export function fetchCourse(courseId: string) {
  return apiFetch<Record<string, unknown>>(`/courses/${courseId}`);
}

// ---------------------------------------------------------------------------
// Recommendations
// ---------------------------------------------------------------------------
export function fetchRecommendations(userId?: string) {
  const qs = userId ? `?user_id=${userId}` : "";
  return apiFetch<Record<string, unknown>[]>(`/recommendations${qs}`);
}

// ---------------------------------------------------------------------------
// Assessment Results (historical)
// ---------------------------------------------------------------------------
export function fetchAssessmentResults(userId?: string) {
  const qs = userId ? `?user_id=${userId}` : "";
  return apiFetch<Record<string, unknown>[]>(`/assessment-results${qs}`);
}

// ---------------------------------------------------------------------------
// Learning History
// ---------------------------------------------------------------------------
export function fetchLearningHistory(userId?: string) {
  const qs = userId ? `?user_id=${userId}` : "";
  return apiFetch<Record<string, unknown>[]>(`/learning-history${qs}`);
}

// ---------------------------------------------------------------------------
// Assessment Sessions  (real-time engine)
// ---------------------------------------------------------------------------

export interface SessionStartResponse {
  session_id: string;
  assessment_id: string;
  assessment_title: string;
  total_questions: number;
  duration_minutes: number;
  passing_score: number;
  started_at: string;
  questions: ApiQuestion[];
}

export interface ApiQuestion {
  id: string;
  domain: string;
  skill: string;
  context?: string;
  question: string;
  options: string[];
  difficulty?: string;
  cognitive_level?: string;
  competency_id?: string;
  sub_skill_id?: string;
  // correctIndex intentionally absent — server-side only
}

export interface AnswerFeedback {
  question_id: string;
  is_correct: boolean;
  running_score: number;
  questions_answered: number;
  total_questions: number;
  progress_pct: number;
  explanation?: string | null;
}

export interface SessionResult {
  session_id: string;
  assessment_id: string;
  title: string;
  user_id: string;
  score: number;
  percentage: number;
  passed: boolean;
  passing_score: number;
  correct_count: number;
  total_questions: number;
  skill_performance: { skill: string; score: number }[];
  competency_performance: Record<string, number>;
  gaps: { competency_id: string; competency_name: string; score: number; benchmark: number; gap: number }[];
  areas_needing_improvement: string[];
  recommended_courses: { id: string; title: string; duration: string; provider: string }[];
  wrong_answer_explanations: { question_id: string; skill: string; explanation: string; official_citation?: string }[];
  status: string;
  date: string;
  started_at: string;
  submitted_at: string;
}

/** Start a new assessment session. Returns questions (no correct answers). */
export function startSession(assessmentId: string, userId = "user-001") {
  return apiFetch<SessionStartResponse>("/assessment-sessions", {
    method: "POST",
    body: JSON.stringify({ assessment_id: assessmentId, user_id: userId }),
  });
}

/** Record a single answer mid-session and get live feedback. */
export function submitAnswer(sessionId: string, questionId: string, answerIndex: number) {
  return apiFetch<AnswerFeedback>(`/assessment-sessions/${sessionId}/answer`, {
    method: "POST",
    body: JSON.stringify({ question_id: questionId, answer_index: answerIndex }),
  });
}

/** Final submission with all answers → returns full scored result. */
export function submitSession(sessionId: string, answers: Record<string, number>) {
  return apiFetch<SessionResult>(`/assessment-sessions/${sessionId}/submit`, {
    method: "POST",
    body: JSON.stringify({ answers }),
  });
}

/** Re-fetch a completed result (e.g. after page reload). */
export function getSessionResult(sessionId: string) {
  return apiFetch<SessionResult>(`/assessment-sessions/${sessionId}/result`);
}

// ---------------------------------------------------------------------------
// AI Engine (Phase 2–5)
// ---------------------------------------------------------------------------

export interface AiQuestion {
  id: string;
  question: string;
  options: string[];
  domain?: string;
  skill?: string;
  context?: string;
  difficulty?: string;
  cognitive_level?: string;
  competency_id?: string;
  sub_skill_id?: string;
}

export interface GenerateQuestionsResponse {
  generation_id: string;
  course_id: string;
  questions: AiQuestion[];
  model_used: string;
  validation_passed: boolean;
  rejected_count: number;
  ai_confidence: number;
  validation_errors?: string[];
}

export interface MistakePattern {
  pattern: string;
  dimension: string;
  target: string;
  frequency: number;
  severity: string;
  interpretation: string;
}

export interface SessionResultExtended extends SessionResult {
  mistake_dna?: MistakePattern[];
  strengths?: string[];
}

export interface CompetencyProfileEntry {
  competency_id: string;
  key?: string;
  name: string;
  score: number;
  baseline_score: number;
  benchmark: number;
  gap: number;
  evidence_count: number;
  sources: string[];
  has_evidence: boolean;
}

export interface CompetencyProfile {
  user_id: string;
  name?: string;
  overall_proficiency?: number;
  competencies: CompetencyProfileEntry[];
  sub_skills: Array<{
    sub_skill_id: string;
    competency_id: string;
    name: string;
    score: number;
    baseline_score: number;
    evidence_count: number;
    sources: string[];
    has_evidence: boolean;
  }>;
  strengths: string[];
  gaps: CompetencyProfileEntry[];
  recommended_practice_areas: string[];
  evidence_total: number;
  learning_loop: { last_updated: string | null; suggested_next: string };
}

export interface MissionChoice {
  id: string;
  label: string;
}

export interface MissionNode {
  id: string;
  scenario: string;
  decision_prompt: string;
  choices: MissionChoice[];
}

export interface Mission {
  id: string;
  title: string;
  description: string;
  competency_ids: string[];
  sub_skill_ids: string[];
  estimated_minutes: number;
  start_node_id: string;
  nodes: MissionNode[];
}

export function generateAiQuestions(params: {
  course_id: string;
  number_of_questions?: number;
  difficulty?: string;
  language?: string;
  competency_id?: string;
  sub_skill_id?: string;
  file?: File | null;
}) {
  if (params.file) {
    const formData = new FormData();
    formData.append("file", params.file);
    formData.append("course_id", params.course_id || "course-1");
    formData.append("number_of_questions", String(params.number_of_questions || 5));
    formData.append("difficulty", params.difficulty || "Intermediate");
    formData.append("language", params.language || "English");
    if (params.competency_id) formData.append("competency", params.competency_id);

    return fetch(`${V1}/ai/parse-and-generate`, {
      method: "POST",
      body: formData,
    }).then((res) => {
      if (!res.ok) throw new Error(`API error ${res.status}`);
      return res.json() as Promise<GenerateQuestionsResponse>;
    });
  }

  return apiFetch<GenerateQuestionsResponse>("/ai/generate-questions", {
    method: "POST",
    body: JSON.stringify({
      number_of_questions: 5,
      difficulty: "Intermediate",
      ...params,
    }),
  });
}


export function evaluateAiAnswer(body: {
  rubric: Record<string, number>;
  learner_answer: string;
  reference_context: string;
  question_prompt?: string;
}) {
  return apiFetch<Record<string, unknown>>("/ai/evaluate", {
    method: "POST",
    body: JSON.stringify(body),
  });
}

export function generatePractice(body: {
  user_id?: string;
  gap_competency_ids?: string[];
  gap_sub_skill_ids?: string[];
  course_id?: string;
}) {
  return apiFetch<{
    plan: Record<string, unknown>;
    generation_id: string;
    questions: AiQuestion[];
    model_used: string;
    ai_confidence: number;
    validation_passed: boolean;
    source: string;
  }>("/practice/generate", {
    method: "POST",
    body: JSON.stringify({ user_id: "user-001", ...body }),
  });
}

export function fetchCompetencyProfile(userId = "user-001") {
  return apiFetch<CompetencyProfile>(`/competency-profile/${userId}`);
}

export function fetchMissions(userId = "user-001") {
  return apiFetch<{ missions: Mission[] }>(`/missions?user_id=${userId}`);
}

export function submitMission(
  missionId: string,
  body: {
    user_id?: string;
    decisions: Array<{ node_id: string; choice_id: string }>;
    free_text_answers?: Record<string, string>;
  },
) {
  return apiFetch<Record<string, unknown>>(`/missions/${missionId}/submit`, {
    method: "POST",
    body: JSON.stringify({ user_id: "user-001", ...body }),
  });
}

export function startAiSession(params: {
  assessment_id: string;
  course_id: string;
  generation_id: string;
  source?: string;
  user_id?: string;
}) {
  return apiFetch<SessionStartResponse>("/assessment-sessions", {
    method: "POST",
    body: JSON.stringify({
      user_id: "user-001",
      source: "ai-generated",
      ...params,
    }),
  });
}

export function sendAiChat(message: string, history?: Array<{ role: string; content: string }>) {
  return apiFetch<{
    reply: string;
    model_used: string;
    status: string;
    citation?: string;
  }>("/ai/chat", {
    method: "POST",
    body: JSON.stringify({ message, history: history || [] }),
  });
}

// ---------------------------------------------------------------------------
// Competency Lifecycle (7-Step End-to-End Pipeline)
// ---------------------------------------------------------------------------

export interface LifecycleOfficial {
  id: string;
  name: string;
  full_name: string;
  email: string;
  designation: string;
  cadre: string;
  ministry: string;
  division: string;
  department: string;
  karmayogi_id: string;
  employee_id: string;
  station: string;
  batch: string;
  overall_proficiency: number;
  peer_percentile: string;
  promotion_readiness_pct: number;
  learning_hours: number;
}

export interface LifecycleCompetency {
  id: string;
  key?: string;
  name: string;
  category?: string;
  description?: string;
  current_score: number;
  benchmark_score: number;
  target_score: number;
  status: string;
  frac_level: number;
}

export interface LifecycleProfileResponse {
  official: LifecycleOfficial;
  cadre_standards: {
    cadre: string;
    default_benchmark: number;
    promotion_target: number;
    framework: string;
  };
  competencies: LifecycleCompetency[];
  sub_skills: Array<{
    id: string;
    competency_id: string;
    name: string;
    current_score: number;
    benchmark_score: number;
  }>;
}

export interface LifecycleDiagnosticQuestion {
  id: string;
  competency_id: string;
  sub_skill_id: string;
  domain: string;
  skill: string;
  context?: string;
  question: string;
  options: string[];
  difficulty: string;
}

export interface LifecycleDiagnosticResponse {
  assessment_id: string;
  title: string;
  description: string;
  duration_minutes: number;
  total_questions: number;
  passing_score: number;
  questions: LifecycleDiagnosticQuestion[];
}

export interface SkillGapItem {
  competency_id: string;
  competency_name: string;
  assessed_score: number;
  target_score: number;
  gap_amount: number;
  severity: "High" | "Medium" | "Low" | "None";
  priority: number;
  misconceptions: string[];
  recommended_focus: string;
}

export interface SkillGapResponse {
  user_id: string;
  overall_score: number;
  correct_count: number;
  total_questions: number;
  assessed_competency_scores: Record<string, number>;
  gaps: SkillGapItem[];
  critical_competency: SkillGapItem | null;
  high_priority_gaps_count: number;
  misconceptions_detected: Array<{
    question_id: string;
    competency_id: string;
    skill: string;
    misconception: string;
    chosen_index?: number;
    correct_index: number;
    official_citation: string;
  }>;
  engine_diagnosis: string;
}

export interface MappedCourseItem {
  id: string;
  igot_course_id: string;
  title: string;
  provider: string;
  duration: string;
  duration_minutes: number;
  karma_points: number;
  level: string;
  mapped_competency_level: string;
  official_url: string;
  match_reason: string;
  learning_outcomes: string[];
  enrolled: boolean;
  competency_id: string;
}

export interface CourseMappingResponse {
  user_id: string;
  target_competencies: string[];
  mapped_courses_count: number;
  mapped_courses: MappedCourseItem[];
  total_karma_points: number;
  total_duration_hours: number;
}

export interface LearningPathModule {
  id: string;
  title: string;
  duration: string;
  type: "theory" | "lab" | "quiz";
  completed: boolean;
  concept: string;
}

export interface LearningPathPhase {
  phase_number: number;
  title: string;
  subtitle: string;
  status: "in_progress" | "ready" | "locked";
  progress: number;
  duration: string;
  description: string;
  modules: LearningPathModule[];
}

export interface LearningPathResponse {
  user_id: string;
  title: string;
  cadre: string;
  total_phases: number;
  total_modules: number;
  completed_modules: number;
  overall_progress_pct: number;
  total_hours: string;
  phases: LearningPathPhase[];
  readiness_for_verification: boolean;
  milestone_action: string;
}

export interface VerificationEvaluationItem {
  id: string;
  skill: string;
  competency_id: string;
  question: string;
  options: string[];
  chosen_index?: number;
  correct_index: number;
  is_correct: boolean;
  explanation: string;
  official_citation: string;
  code_snippet?: string;
}

export interface VerificationSubmitResponse {
  user_id: string;
  score: number;
  passed: boolean;
  correct_count: number;
  total_questions: number;
  evaluations: VerificationEvaluationItem[];
  mastery_status: string;
}

export interface CompetencyDeltaItem {
  competency_id: string;
  before: number;
  after: number;
  delta: number;
  percentage_growth: number;
}

export interface CompetencyUpdateResponse {
  success: boolean;
  user_id: string;
  verification_hash: string;
  before_scores: Record<string, number>;
  after_scores: Record<string, number>;
  overall_proficiency_before: number;
  overall_proficiency_after: number;
  promotion_readiness_before: number;
  promotion_readiness_after: number;
  competency_deltas: CompetencyDeltaItem[];
  frac_level_before: string;
  frac_level_after: string;
  evidence_entries_created: number;
  certificate: {
    certificate_id: string;
    recipient_name: string;
    employee_id: string;
    karmayogi_id: string;
    cadre: string;
    ministry: string;
    competency_awarded: string;
    frac_level: string;
    score_verified: string;
    verification_hash: string;
    issuing_authority: string;
    issued_at: string;
  };
}

export function fetchLifecycleProfile(userId = "user-001") {
  return apiFetch<LifecycleProfileResponse>(`/lifecycle/profile/${userId}`);
}

export function fetchDiagnosticAssessment(assessmentId = "asmt-cadre-diagnostic") {
  return apiFetch<LifecycleDiagnosticResponse>(`/lifecycle/diagnostic-assessment/${assessmentId}`);
}

export function runSkillGapEngine(data: {
  user_id?: string;
  assessment_id?: string;
  answers: Record<string, number>;
}) {
  return apiFetch<SkillGapResponse>("/lifecycle/skill-gap-engine", {
    method: "POST",
    body: JSON.stringify({ user_id: "user-001", assessment_id: "asmt-cadre-diagnostic", ...data }),
  });
}

export function mapIgotCourses(data: { user_id?: string; gap_competency_ids: string[] }) {
  return apiFetch<CourseMappingResponse>("/lifecycle/course-mapping", {
    method: "POST",
    body: JSON.stringify({ user_id: "user-001", ...data }),
  });
}

export function generatePersonalizedLearningPath(data: {
  user_id?: string;
  mapped_course_ids?: string[];
  critical_competency_id?: string;
}) {
  return apiFetch<LearningPathResponse>("/lifecycle/learning-path", {
    method: "POST",
    body: JSON.stringify({ user_id: "user-001", ...data }),
  });
}

export function fetchVerificationAssessment() {
  return apiFetch<LifecycleDiagnosticResponse>("/lifecycle/verification-assessment");
}

export function submitVerificationAssessment(data: {
  user_id?: string;
  answers: Record<string, number>;
}) {
  return apiFetch<VerificationSubmitResponse>("/lifecycle/verify-assessment", {
    method: "POST",
    body: JSON.stringify({ user_id: "user-001", ...data }),
  });
}

export function applyCompetencyUpdate(data: {
  user_id?: string;
  verification_score: number;
  target_competencies?: string[];
  notes?: string;
}) {
  return apiFetch<CompetencyUpdateResponse>("/lifecycle/update-competency", {
    method: "POST",
    body: JSON.stringify({ user_id: "user-001", ...data }),
  });
}

