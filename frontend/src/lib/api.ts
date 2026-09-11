/**
 * api.ts
 * ------
 * Thin client for the VidyaDhara FastAPI backend.
 * All fetch calls go through here — no direct fetch() calls in components.
 *
 * Backend base URL is set via NEXT_PUBLIC_API_URL env var (defaults to localhost:8000).
 */

import { supabase } from './supabase';

const BASE_URL =
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") ?? "http://localhost:8000";

const V1 = `${BASE_URL}/api/v1`;

// ---------------------------------------------------------------------------
// Generic fetch helper
// ---------------------------------------------------------------------------
async function apiFetch<T>(path: string, options?: RequestInit): Promise<T> {
  const headers: Record<string, string> = { "Content-Type": "application/json" };

  if (supabase) {
    const { data } = await supabase.auth.getSession();
    if (data?.session?.access_token) {
      headers["Authorization"] = `Bearer ${data.session.access_token}`;
    }
  }

  const res = await fetch(`${V1}${path}`, {
    ...options,
    headers: {
      ...headers,
      ...(options?.headers || {}),
    },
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

    // Get Auth token if available
    return supabase?.auth.getSession().then(({ data }) => {
      const headers: Record<string, string> = {};
      if (data?.session?.access_token) {
        headers["Authorization"] = `Bearer ${data.session.access_token}`;
      }
      return fetch(`${V1}/ai/parse-and-generate`, {
        method: "POST",
        body: formData,
        headers,
      }).then((res) => {
        if (!res.ok) throw new Error(`API error ${res.status}`);
        return res.json() as Promise<GenerateQuestionsResponse>;
      });
    }) || Promise.reject(new Error("Supabase client not initialized"));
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
