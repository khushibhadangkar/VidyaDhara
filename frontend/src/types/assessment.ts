export interface AssessmentItem {
  id: string;
  title: string;
  domain: string;
  durationMinutes: number;
  questionsCount: number;
  passingScore?: number;
  reason?: string;
  skills: string[];
  isCompleted?: boolean;
  score?: number;
  status?: 'recommended' | 'available' | 'in-progress' | 'completed';
  lastScore?: number;
  lastDate?: string;
}

export interface SkillPerformanceItem {
  skill: string;
  score: number;
}

export interface RecommendedCourseRef {
  id: string;
  title: string;
  duration: string;
  provider: string;
  igotCourseUrl?: string;
}

export interface ProctoringViolation {
  id: string;
  type: 'tab_switch' | 'window_blur' | 'fullscreen_exit' | 'tab-switch' | 'window-blur' | 'fullscreen-exit';
  timestamp: string;
  message: string;
  severity: 'warning' | 'critical';
}

export type ConfidenceLevel = 'low' | 'medium' | 'high';

export interface MetacognitiveCalibration {
  selfAwarenessScore: number; // 0 - 100%
  calibrationCategory: 'Well-Calibrated' | 'Overconfident' | 'Underconfident' | 'Developing Awareness';
  predictedScore?: number;
  actualScore: number;
  scoreDelta?: number;
  highConfidenceCorrect: number; // Solid Mastery
  highConfidenceIncorrect: number; // Blind Spots
  lowConfidenceCorrect: number; // Intuitive Strengths
  lowConfidenceIncorrect: number; // Recognized Gaps
  blindSpots?: {
    questionIndex: number;
    questionText: string;
    chosenOption: string;
    correctOption: string;
    skill: string;
  }[];
}

export interface AssessmentHistoryRecord {
  id: string;
  assessmentId: string;
  title: string;
  date: string;
  score: number;
  previousScore?: number;
  status: 'Verified' | 'Pending' | 'Needs Improvement' | 'Proctored';
  skillPerformance: SkillPerformanceItem[];
  areasNeedingImprovement: string[];
  recommendedCourses: RecommendedCourseRef[];
  proctoringViolations?: ProctoringViolation[];
  proctoringStatus?: 'Clean' | 'Flagged' | 'Audited';
  tabSwitchCount?: number;
  confidenceRatings?: Record<number, ConfidenceLevel>;
  metacognitiveCalibration?: MetacognitiveCalibration;
}

export type QuestionDifficulty = 'Foundational' | 'Intermediate' | 'Advanced';

export interface AssessmentQuestion {
  id: number;
  taxonomy?: 'Recall' | 'Application' | 'Evaluation';
  domain?: string;
  skill?: string;
  skillKey?: string;
  difficulty?: QuestionDifficulty;
  difficultyLevel?: 1 | 2 | 3;
  context?: string;
  text?: string;
  question?: string;
  options: string[];
  correctIndex: number;
  explanation?: string;
  sourceManual?: string;
  officialCitation?: string;
  pedagogicalRationale?: string;
  competencyImpact?: string;
  codeSnippet?: string;
  whereWentWrong?: Record<number, string> | string;
  scaffoldingHint?: string;
  prerequisiteConcept?: string;
  diagnosedWeaknessNote?: string;
}

export interface AdaptiveSkillDiagnosis {
  skillKey: string;
  skillName: string;
  competencyCategory: string;
  currentTier: QuestionDifficulty;
  score: number;
  gapSeverity: 'None' | 'Moderate Gap' | 'Critical Foundational Gap';
  consecutiveCorrect: number;
  consecutiveWrong: number;
  diagnosisSummary: string;
  recommendedPathway: {
    foundationalStep: string;
    intermediateStep: string;
    advancedStep: string;
  };
  linkedIgotCourseId?: string;
  linkedIgotCourseTitle?: string;
  linkedIgotCourseUrl?: string;
}

export interface AdaptiveEvent {
  questionId: number;
  skillName: string;
  previousLevel: QuestionDifficulty;
  newLevel: QuestionDifficulty;
  action: 'escalated' | 'reinforcement' | 'maintained';
  message: string;
}

export interface ProctoredAssessmentEvidence {
  id: string;
  title: string;
  assessmentDomain?: string;
  score: number;
  dateCompleted?: string;
  proctoredDate?: string;
  proctorVerified?: boolean;
  proctorName: string;
  verificationHash: string;
  blockchainTxId?: string;
  percentile?: string;
  questionsAttempted?: number;
  timeSpentMinutes?: number;
  accreditationBody?: string;
  status?: 'Verified' | 'Audited';
  citation?: string;
  certificateId?: string;
  competencyImpact?: string;
}

export interface FieldEvidenceRecord {
  id: string;
  title: string;
  type?: string;
  surveyRound?: string;
  division?: string;
  fieldLocation?: string;
  date?: string;
  completionDate?: string;
  evaluator?: string;
  supervisorSignature?: string;
  score?: number;
  status: string;
  notes?: string;
  metricsVerified?: string;
  artifactLinkText?: string;
}

export interface NsstaTpacProgramme {
  id: string;
  title: string;
  code: string;
  category: 'Residency' | 'Blended Masterclass' | 'Executive Workshop' | 'Specialized Seminar';
  duration: string;
  venue: string;
  targetCadre: string;
  prerequisiteCompetency: string;
  seatsRemaining: number;
  nextCohortDate: string;
  summary: string;
  keyTopics: string[];
}

export interface IgotCourseModule {
  id: string;
  courseId: string;
  courseTitle: string;
  moduleNumber: number;
  title: string;
  durationMinutes: number;
  learningTarget: string;
  status: 'Completed' | 'In Progress' | 'Not Started';
  karmaPoints: number;
  igotCourseUrl?: string;
}

export interface BeforeAfterCompetencyProgress {
  competencyKey: string;
  competencyName: string;
  beforeScore: number;
  afterScore: number;
  cadreBenchmark: number;
  targetBenchmark: number;
  delta: number;
}

export interface MultilingualQuestionText {
  context?: {
    en: string;
    hi: string;
    mr: string;
  };
  question: {
    en: string;
    hi: string;
    mr: string;
  };
  options: {
    en: string[];
    hi: string[];
    mr: string[];
  };
  explanation?: {
    en: string;
    hi: string;
    mr: string;
  };
  pedagogicalRationale?: {
    en: string;
    hi: string;
    mr: string;
  };
}

export interface DetailedSkillGap {
  id: string;
  skillName: string;
  competencyCategory: string;
  currentScore: number;
  targetBenchmark: number;
  currentLevelTitle: string;
  targetLevelTitle: string;
  explanationWhatNeedsImprovement: string;
  linkedIgotModule?: {
    id: string;
    courseId: string;
    moduleTitle: string;
    courseTitle: string;
    durationMinutes: number;
    igotCourseUrl?: string;
  };
  linkedTpacProgramme?: {
    id: string;
    code: string;
    title: string;
    category: string;
    venue: string;
  };
}
