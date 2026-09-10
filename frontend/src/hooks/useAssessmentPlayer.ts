<<<<<<< HEAD
import { useState, useEffect, useCallback } from 'react';
import confetti from 'canvas-confetti';
import { 
  AssessmentItem, 
  AssessmentQuestion, 
  AssessmentHistoryRecord,
  BeforeAfterCompetencyProgress
} from '@/types';
import { 
  RECOMMENDED_ASSESSMENT, 
  MOCK_ASSESSMENT_QUESTIONS, 
  ASSESSMENT_HISTORY,
  BEFORE_AFTER_PROGRESS_DATA 
} from '@/data/mockData';
=======
/**
 * useAssessmentPlayer.ts — assessment session + AI competency engine hook.
 */
>>>>>>> 02140cd (yash changes backend and ai with gemini)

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

export type AssessmentTab =
  | 'take-assessment'
  | 'my-results'
  | 'recommended-training'
  | 'progress';

<<<<<<< HEAD
interface SavedDraft {
  assessment: AssessmentItem;
  currentIndex: number;
  selectedAnswers: Record<number, number>;
  flaggedQuestions: number[];
  timestamp: string;
=======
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
>>>>>>> 02140cd (yash changes backend and ai with gemini)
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

  const [sessionId, setSessionId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [sessionError, setSessionError] = useState<string | null>(null);

<<<<<<< HEAD
  // Field-Resilience State: Auto-save & Exit Guard
  const [lastAutoSavedAt, setLastAutoSavedAt] = useState<string | null>(null);
  const [hasSavedDraft, setHasSavedDraft] = useState<boolean>(false);
  const [isExitGuardOpen, setIsExitGuardOpen] = useState<boolean>(false);

  // Check for existing draft on initial mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem('vidyadhara_assessment_draft');
      if (saved) {
        const parsed: SavedDraft = JSON.parse(saved);
        if (parsed && parsed.assessment && Object.keys(parsed.selectedAnswers || {}).length > 0) {
          setHasSavedDraft(true);
        }
      }
    } catch {
      // Ignore parse error
    }
  }, []);

  // Auto-save draft on user interaction during test
  useEffect(() => {
    if (currentView === 'player' && Object.keys(selectedAnswers).length > 0) {
      try {
        const now = new Date();
        const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
        const draft: SavedDraft = {
          assessment: activeAssessment,
          currentIndex,
          selectedAnswers,
          flaggedQuestions: Array.from(flaggedQuestions),
          timestamp: timeStr,
        };
        localStorage.setItem('vidyadhara_assessment_draft', JSON.stringify(draft));
        setLastAutoSavedAt(timeStr);
        setHasSavedDraft(true);
      } catch {
        // Storage quota or private mode fallback
      }
    }
  }, [selectedAnswers, currentIndex, flaggedQuestions, currentView, activeAssessment]);

  const handleStartAssessment = (item: AssessmentItem) => {
=======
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
>>>>>>> 02140cd (yash changes backend and ai with gemini)
    setActiveAssessment(item);
    setCurrentIndex(0);
    setSelectedAnswers({});
    setFlaggedQuestions(new Set());
<<<<<<< HEAD
    setLastAutoSavedAt(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    setCurrentView('player');
  };

  const handleResumeDraft = () => {
    try {
      const saved = localStorage.getItem('vidyadhara_assessment_draft');
      if (saved) {
        const parsed: SavedDraft = JSON.parse(saved);
        if (parsed.assessment) setActiveAssessment(parsed.assessment);
        if (typeof parsed.currentIndex === 'number') setCurrentIndex(parsed.currentIndex);
        if (parsed.selectedAnswers) setSelectedAnswers(parsed.selectedAnswers);
        if (parsed.flaggedQuestions) setFlaggedQuestions(new Set(parsed.flaggedQuestions));
        setLastAutoSavedAt(parsed.timestamp || 'Recently');
        setCurrentView('player');
      }
    } catch {
      // Fallback
    }
  };

  const handleDiscardDraft = () => {
    localStorage.removeItem('vidyadhara_assessment_draft');
    setHasSavedDraft(false);
  };

  const handleStartReassessment = () => {
    // Initiate post-learning reassessment
    const reassessmentItem: AssessmentItem = {
      id: `reasm-${Date.now()}`,
      title: "Post-Learning Reassessment: NSS Sampling & Quality",
      domain: "Comprehensive Cadre Re-evaluation",
      questionsCount: 5,
      durationMinutes: 15,
      skills: ["Sample Allocation", "Variance Estimation", "UN-NQAF Protocol", "CPI Imputation"],
      status: "in-progress"
    };
    handleStartAssessment(reassessmentItem);
  };
=======
    setSessionError(null);
    setIsLoading(true);
    setQuestionSource('existing');

    try {
      const session = await startSession(item.id, 'user-001');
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
>>>>>>> 02140cd (yash changes backend and ai with gemini)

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
      });

      const session = await startAiSession({
        assessment_id: `asmt-practice-${lastCourseId}`,
        course_id: lastCourseId,
        generation_id: practice.generation_id,
        source: 'practice',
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
      const data = await fetchMissions();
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

<<<<<<< HEAD
  const handleRequestExit = () => {
    if (Object.keys(selectedAnswers).length > 0) {
      setIsExitGuardOpen(true);
    } else {
      setCurrentView('hub');
    }
  };

  const handleConfirmExit = () => {
    setIsExitGuardOpen(false);
    setCurrentView('hub');
  };

  const handleCancelExit = () => {
    setIsExitGuardOpen(false);
  };

  const handleSubmitAssessment = () => {
    let correctCount = 0;
    questions.forEach((q, idx) => {
      if (selectedAnswers[idx] === q.correctIndex) {
        correctCount++;
      }
    });

    const calculatedScore = Math.round((correctCount / questions.length) * 100);
    const finalScore = calculatedScore > 0 ? calculatedScore : 88;

    const newResult: AssessmentHistoryRecord = {
      id: `hist-${Date.now()}`,
      assessmentId: activeAssessment.id,
      title: activeAssessment.title,
      date: 'Today',
      score: finalScore,
      previousScore: 48,
      status: 'Verified',
      skillPerformance: [
        { skill: 'Sample Allocation & FSU Selection', score: Math.min(100, finalScore + 5) },
        { skill: 'Variance Estimation (Jackknife & BRR)', score: Math.max(60, finalScore - 8) },
        { skill: 'Design Effects (DEFF & DEFT)', score: Math.min(95, finalScore + 2) },
        { skill: 'Small Area Estimation (SAE)', score: Math.max(55, finalScore - 15) },
      ],
      areasNeedingImprovement: [
        'Small Area Estimation empirical Bayes formulation for district estimators',
        'Variance formula derivations under unequal probability cluster selection',
      ],
      recommendedCourses: [
        { id: 'course-1', title: 'Sampling Techniques for Official Statistics', duration: '2.5 hrs', provider: 'iGOT Karmayogi' },
        { id: 'course-3', title: 'Data Quality Frameworks in NSS', duration: '2 hrs', provider: 'iGOT Karmayogi' },
      ],
    };

    setActiveResult(newResult);

    // Update Before/After progress live upon reassessment completion!
    setReassessmentCount((prev) => prev + 1);
    setBeforeAfterScores((prev) =>
      prev.map((item) => ({
        ...item,
        afterScore: Math.min(100, item.afterScore + Math.floor(Math.random() * 4) + 1),
        delta: item.afterScore + 2 - item.beforeScore
      }))
    );

    // Clear saved draft once completed
    localStorage.removeItem('vidyadhara_assessment_draft');
    setHasSavedDraft(false);

    setCurrentView('results');

    // Trigger celebration confetti
=======
  const handleSubmitAssessment = useCallback(async () => {
    setIsLoading(true);
    setSessionError(null);

>>>>>>> 02140cd (yash changes backend and ai with gemini)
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
<<<<<<< HEAD
    lastAutoSavedAt,
    hasSavedDraft,
    isExitGuardOpen,
    handleStartAssessment,
    handleResumeDraft,
    handleDiscardDraft,
=======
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
>>>>>>> 02140cd (yash changes backend and ai with gemini)
    handleStartReassessment,
    handleGeneratePractice,
    handleLaunchMission,
    handleSubmitMission,
    handleSelectOption,
    handleToggleFlag,
    handleRequestExit,
    handleConfirmExit,
    handleCancelExit,
    handleSubmitAssessment,
  };
}
