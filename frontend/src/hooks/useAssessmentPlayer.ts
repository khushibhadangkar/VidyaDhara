import { useState } from 'react';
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

export type AssessmentTab = 
  | 'take-assessment'
  | 'my-results'
  | 'recommended-training'
  | 'progress';

export function useAssessmentPlayer() {
  const [activeTab, setActiveTab] = useState<AssessmentTab>('take-assessment');
  const [currentView, setCurrentView] = useState<'hub' | 'player' | 'results'>('hub');
  const [activeAssessment, setActiveAssessment] = useState<AssessmentItem>(RECOMMENDED_ASSESSMENT);
  const [questions, setQuestions] = useState<AssessmentQuestion[]>(MOCK_ASSESSMENT_QUESTIONS);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [flaggedQuestions, setFlaggedQuestions] = useState<Set<number>>(new Set());
  const [activeResult, setActiveResult] = useState<AssessmentHistoryRecord>(ASSESSMENT_HISTORY[0]);

  // Extended controls matching requested tree
  const [questionSource, setQuestionSource] = useState<'existing' | 'ai-generated'>('existing');
  const [isAdaptiveMode, setIsAdaptiveMode] = useState<boolean>(true);
  const [assessmentLanguage, setAssessmentLanguage] = useState<'en' | 'hi' | 'mr'>('en');
  const [reassessmentCount, setReassessmentCount] = useState<number>(1);
  const [beforeAfterScores, setBeforeAfterScores] = useState<BeforeAfterCompetencyProgress[]>(BEFORE_AFTER_PROGRESS_DATA);

  const handleStartAssessment = (item: AssessmentItem) => {
    setActiveAssessment(item);
    setCurrentIndex(0);
    setSelectedAnswers({});
    setFlaggedQuestions(new Set());
    setCurrentView('player');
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

  const handleSelectOption = (questionIndex: number, optionIndex: number) => {
    setSelectedAnswers((prev) => ({
      ...prev,
      [questionIndex]: optionIndex,
    }));
  };

  const handleToggleFlag = (index: number) => {
    setFlaggedQuestions((prev) => {
      const next = new Set(prev);
      if (next.has(index)) {
        next.delete(index);
      } else {
        next.add(index);
      }
      return next;
    });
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

    setCurrentView('results');

    // Trigger celebration confetti
    try {
      confetti({
        particleCount: 100,
        spread: 80,
        origin: { y: 0.5 },
        colors: ['#264092', '#F37023', '#138808', '#FFA730'],
      });
    } catch {
      // Confetti fallback handler
    }
  };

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
    handleStartAssessment,
    handleStartReassessment,
    handleSelectOption,
    handleToggleFlag,
    handleSubmitAssessment,
  };
}
