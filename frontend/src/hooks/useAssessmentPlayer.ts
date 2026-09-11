/**
 * useAssessmentPlayer.ts — assessment session + AI competency engine hook.
 */

import { useState, useCallback } from 'react';
import confetti from 'canvas-confetti';
import {
  AssessmentItem,
  AssessmentQuestion,
  AssessmentHistoryRecord,
  BeforeAfterCompetencyProgress,
} from '@/types';
import {
  RECOMMENDED_ASSESSMENT,
  BEFORE_AFTER_PROGRESS_DATA,
  ASSESSMENT_HISTORY,
} from '@/data/mockData';
import {
  startSession,
  submitSession,
  generateAiQuestions,
  startAiSession,
  generatePractice,
  fetchMissions,
  submitMission,
  ApiQuestion,
  SessionResultExtended,
  MistakePattern,
  Mission,
} from '@/lib/api';
import { useUser } from '@/context/UserContext';

export type AssessmentTab =
  | 'take-assessment'
  | 'my-results'
  | 'recommended-training'
  | 'progress';

type QuestionIdMap = Record<number, string>;

function apiQuestionToFrontend(q: ApiQuestion | any, index: number): AssessmentQuestion {
  return {
    id: index,
    domain: q.domain || '',
    skill: q.skill || '',
    context: q.context,
    question: q.question || q.text,
    text: q.question || q.text,
    options: q.options || [],
    correctIndex: q.correctIndex ?? q.correct_index ?? q.correct_answer ?? 0,
    explanation: q.explanation || q.pedagogical_rationale || q.pedagogicalRationale,
    pedagogicalRationale: q.pedagogicalRationale || q.pedagogical_rationale || q.explanation,
    officialCitation: q.officialCitation || q.official_citation || q.source,
    competencyImpact: q.competencyImpact || q.competency_impact,
    taxonomy: (q.cognitive_level as 'Recall' | 'Application' | 'Evaluation') ?? undefined,
    codeSnippet: q.codeSnippet || q.code_snippet || q.code,
    whereWentWrong: q.whereWentWrong || q.where_went_wrong || q.misconceptions,
  };
}


function sessionResultToHistoryRecord(
  result: SessionResultExtended,
  assessment: AssessmentItem,
): AssessmentHistoryRecord {
  return {
    id: `session-${result.session_id}`,
    assessmentId: result.assessment_id,
    title: result.title || assessment.title,
    date: result.date || 'Today',
    score: result.score,
    previousScore: undefined,
    status: result.passed ? 'Verified' : 'Needs Improvement',
    skillPerformance: result.skill_performance.map((sp) => ({
      skill: sp.skill,
      score: sp.score,
    })),
    areasNeedingImprovement: result.areas_needing_improvement,
    recommendedCourses: result.recommended_courses.map((c) => ({
      id: c.id,
      title: c.title,
      duration: c.duration,
      provider: c.provider,
    })),
  };
}

export function useAssessmentPlayer() {
  const [activeTab, setActiveTab] = useState<AssessmentTab>('take-assessment');
  const [currentView, setCurrentView] = useState<'hub' | 'player' | 'results' | 'mission'>('hub');
  const [activeAssessment, setActiveAssessment] = useState<AssessmentItem>(RECOMMENDED_ASSESSMENT);
  const [questions, setQuestions] = useState<AssessmentQuestion[]>([]);
  const [questionIdMap, setQuestionIdMap] = useState<QuestionIdMap>({});
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [flaggedQuestions, setFlaggedQuestions] = useState<Set<number>>(new Set());
  const [activeResult, setActiveResult] = useState<AssessmentHistoryRecord>(ASSESSMENT_HISTORY[0]);
  const { activeUser } = useUser();

  const [sessionId, setSessionId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [sessionError, setSessionError] = useState<string | null>(null);

  const [questionSource, setQuestionSource] = useState<'existing' | 'ai-generated'>('existing');
  const [isAdaptiveMode, setIsAdaptiveMode] = useState(true);
  const [assessmentLanguage, setAssessmentLanguage] = useState<'en' | 'hi' | 'mr'>('en');
  const [reassessmentCount, setReassessmentCount] = useState(1);
  const [beforeAfterScores, setBeforeAfterScores] = useState<BeforeAfterCompetencyProgress[]>(
    BEFORE_AFTER_PROGRESS_DATA,
  );

  // AI engine state
  const [aiConfidence, setAiConfidence] = useState<number | null>(null);
  const [mistakeDna, setMistakeDna] = useState<MistakePattern[]>([]);
  const [lastCourseId, setLastCourseId] = useState<string | null>(null);
  const [lastGaps, setLastGaps] = useState<Array<{ competency_id: string }>>([]);
  const [activeMission, setActiveMission] = useState<Mission | null>(null);
  const [missionResult, setMissionResult] = useState<Record<string, unknown> | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleStartAssessment = useCallback(async (item: AssessmentItem) => {
    setActiveAssessment(item);
    setCurrentIndex(0);
    setSelectedAnswers({});
    setFlaggedQuestions(new Set());
    setSessionError(null);
    setIsLoading(true);
    setQuestionSource('existing');

    try {
      const session = await startSession(item.id, activeUser?.id || 'user-001');
      setSessionId(session.session_id);
      const frontendQuestions = session.questions.map(apiQuestionToFrontend);
      const idMap: QuestionIdMap = {};
      session.questions.forEach((q, i) => { idMap[i] = q.id; });
      setQuestions(frontendQuestions);
      setQuestionIdMap(idMap);
      setCurrentView('player');
    } catch (err) {
      setSessionError(err instanceof Error ? err.message : 'Failed to start assessment');
      const { ASSESSMENT_QUESTIONS_BY_ID, MOCK_ASSESSMENT_QUESTIONS } = await import('@/data/mockData');
      const testQuestions = ASSESSMENT_QUESTIONS_BY_ID[item.id] || MOCK_ASSESSMENT_QUESTIONS;
      setQuestions(testQuestions);
      setSessionId(null);
      setCurrentView('player');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleStartAiAssessment = useCallback(
    async (courseId: string, courseTitle: string, numQuestions = 5, difficulty = 'Intermediate') => {
      setIsGenerating(true);
      setSessionError(null);
      setQuestionSource('ai-generated');
      setLastCourseId(courseId);

      const assessmentItem: AssessmentItem = {
        id: `asmt-ai-${courseId}`,
        title: `AI Assessment: ${courseTitle}`,
        domain: 'Course-Based AI Evaluation',
        questionsCount: numQuestions,
        durationMinutes: numQuestions * 3,
        skills: ['AI-Generated'],
        status: 'in-progress',
      };
      setActiveAssessment(assessmentItem);

      try {
        const generated = await generateAiQuestions({
          course_id: courseId,
          number_of_questions: numQuestions,
          difficulty,
        });
        setAiConfidence(generated.ai_confidence);

        const session = await startAiSession({
          assessment_id: assessmentItem.id,
          course_id: courseId,
          generation_id: generated.generation_id,
          source: 'ai-generated',
          user_id: activeUser?.id || 'user-001',
        });

        setSessionId(session.session_id);
        const frontendQuestions = session.questions.map(apiQuestionToFrontend);
        const idMap: QuestionIdMap = {};
        session.questions.forEach((q, i) => { idMap[i] = q.id; });
        setQuestions(frontendQuestions);
        setQuestionIdMap(idMap);
        setCurrentIndex(0);
        setSelectedAnswers({});
        setCurrentView('player');
      } catch (err) {
        setSessionError(err instanceof Error ? err.message : 'AI assessment generation failed');
      } finally {
        setIsGenerating(false);
      }
    },
    [],
  );

  const handleStartReassessment = useCallback(() => {
    if (lastCourseId) {
      handleStartAiAssessment(lastCourseId, activeAssessment.title, 5, 'Intermediate');
    } else {
      handleStartAssessment({
        id: 'asmt-sampling',
        title: 'Post-Learning Reassessment: NSS Sampling & Quality',
        domain: 'Comprehensive Cadre Re-evaluation',
        questionsCount: 5,
        durationMinutes: 15,
        skills: ['Sample Allocation', 'Variance Estimation'],
        status: 'in-progress',
      });
    }
  }, [handleStartAssessment, handleStartAiAssessment, lastCourseId, activeAssessment.title]);

  const handleGeneratePractice = useCallback(async () => {
    if (!lastCourseId) return;
    setIsGenerating(true);
    setSessionError(null);

    try {
      const practice = await generatePractice({
        course_id: lastCourseId,
        gap_competency_ids: lastGaps.map((g) => g.competency_id),
        user_id: activeUser?.id || 'user-001',
      });

      const session = await startAiSession({
        assessment_id: `asmt-practice-${lastCourseId}`,
        course_id: lastCourseId,
        generation_id: practice.generation_id,
        source: 'practice',
        user_id: activeUser?.id || 'user-001',
      });

      setActiveAssessment({
        id: session.assessment_id,
        title: 'Adaptive Practice Session',
        domain: 'Targeted Gap Practice',
        questionsCount: session.total_questions,
        durationMinutes: session.duration_minutes,
        skills: ['Practice'],
        status: 'in-progress',
      });
      setSessionId(session.session_id);
      const frontendQuestions = session.questions.map(apiQuestionToFrontend);
      const idMap: QuestionIdMap = {};
      session.questions.forEach((q, i) => { idMap[i] = q.id; });
      setQuestions(frontendQuestions);
      setQuestionIdMap(idMap);
      setCurrentIndex(0);
      setSelectedAnswers({});
      setCurrentView('player');
    } catch (err) {
      setSessionError(err instanceof Error ? err.message : 'Practice generation failed');
    } finally {
      setIsGenerating(false);
    }
  }, [lastCourseId, lastGaps]);

  const handleLaunchMission = useCallback(async () => {
    setIsLoading(true);
    try {
      const data = await fetchMissions(activeUser?.id || 'user-001');
      const mission = data.missions[0];
      if (mission) {
        setActiveMission(mission);
        setMissionResult(null);
        setCurrentView('mission');
      }
    } catch (err) {
      setSessionError(err instanceof Error ? err.message : 'Failed to load mission');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleSubmitMission = useCallback(
    async (decisions: Array<{ node_id: string; choice_id: string }>, freeText: string) => {
      if (!activeMission) return;
      setIsLoading(true);
      try {
        const result = await submitMission(activeMission.id, {
          decisions,
          free_text_answers: { 'node-3': freeText },
          user_id: activeUser?.id || 'user-001',
        });
        setMissionResult(result);
      } catch (err) {
        setSessionError(err instanceof Error ? err.message : 'Mission submission failed');
      } finally {
        setIsLoading(false);
      }
    },
    [activeMission],
  );

  const handleSelectOption = useCallback((questionIndex: number, optionIndex: number) => {
    setSelectedAnswers((prev) => ({ ...prev, [questionIndex]: optionIndex }));
  }, []);

  const handleToggleFlag = useCallback((index: number) => {
    setFlaggedQuestions((prev) => {
      const next = new Set(prev);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  }, []);

  const handleSubmitAssessment = useCallback(async () => {
    setIsLoading(true);
    setSessionError(null);

    try {
      if (sessionId && Object.keys(questionIdMap).length > 0) {
        const apiAnswers: Record<string, number> = {};
        Object.entries(selectedAnswers).forEach(([idx, answerIndex]) => {
          const qid = questionIdMap[Number(idx)];
          if (qid) apiAnswers[qid] = answerIndex;
        });

        const result = (await submitSession(sessionId, apiAnswers)) as SessionResultExtended;
        setMistakeDna(result.mistake_dna || []);
        setLastGaps(result.gaps || []);
        if ((result as any).questions && (result as any).questions.length > 0) {
          setQuestions((result as any).questions.map(apiQuestionToFrontend));
        }
        setActiveResult(sessionResultToHistoryRecord(result, activeAssessment));

      } else {
        const fallback = ASSESSMENT_HISTORY[0];
        setActiveResult({ ...fallback, score: 60, date: 'Today' });
      }

      // Automatically sync gaps to progress timeline (mocking reassessment tracking)
      const newScore = Math.min(100, (activeResult?.score || 60) + 15);
      setReassessmentCount((prev) => prev + 1);
      setBeforeAfterScores((prev) =>
        prev.map((item) => ({
          ...item,
          afterScore: Math.min(100, item.afterScore + 2),
          delta: item.afterScore + 2 - item.beforeScore,
        })),
      );

      setCurrentView('results');
      try {
        confetti({ particleCount: 80, spread: 70, origin: { y: 0.5 }, colors: ['#264092', '#F37023'] });
      } catch { /* non-critical */ }
    } catch (err) {
      setSessionError(err instanceof Error ? err.message : 'Submission failed');
      setCurrentView('results');
    } finally {
      setIsLoading(false);
    }
  }, [sessionId, questionIdMap, selectedAnswers, activeAssessment]);

  return {
    activeTab,
    setActiveTab,
    currentView,
    setCurrentView,
    activeAssessment,
    questions,
    currentIndex,
    setCurrentIndex,
    selectedAnswers,
    flaggedQuestions,
    activeResult,
    setActiveResult,
    questionSource,
    setQuestionSource,
    isAdaptiveMode,
    setIsAdaptiveMode,
    assessmentLanguage,
    setAssessmentLanguage,
    reassessmentCount,
    beforeAfterScores,
    isLoading,
    sessionError,
    aiConfidence,
    mistakeDna,
    lastCourseId,
    activeMission,
    missionResult,
    isGenerating,
    handleStartAssessment,
    handleStartAiAssessment,
    handleStartReassessment,
    handleGeneratePractice,
    handleLaunchMission,
    handleSubmitMission,
    handleSelectOption,
    handleToggleFlag,
    handleSubmitAssessment,
  };
}
