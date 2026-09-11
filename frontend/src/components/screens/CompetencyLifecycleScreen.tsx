'use client';

import React, { useState, useEffect, useMemo } from 'react';
import confetti from 'canvas-confetti';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Clock,
  Code2,
  Copy,
  Download,
  ExternalLink,
  Flame,
  Layers,
  Lightbulb,
  Lock,
  Play,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  UserCheck,
  Workflow,
  AlertTriangle,
  Info,
  X,
  ChevronLeft,
  HelpCircle,
  CheckSquare,
  Eye,
  BrainCircuit,
  Zap,
  Gauge,
  Activity,
} from 'lucide-react';
import {
  fetchLifecycleProfile,
  fetchDiagnosticAssessment,
  runSkillGapEngine,
  mapIgotCourses,
  generatePersonalizedLearningPath,
  fetchVerificationAssessment,
  submitVerificationAssessment,
  applyCompetencyUpdate,
  LifecycleProfileResponse,
  LifecycleDiagnosticQuestion,
  SkillGapResponse,
  CourseMappingResponse,
  LearningPathResponse,
  VerificationSubmitResponse,
  CompetencyUpdateResponse,
  MappedCourseItem,
} from '@/lib/api';
import { useLanguage } from '@/context/LanguageContext';

export type LifecycleStep = 1 | 2 | 3 | 4 | 5 | 6 | 7;

export interface StageSummary {
  num: LifecycleStep;
  title: string;
  hindiTitle: string;
  tagline: string;
  whatIsDone: string;
  keyActivities: string[];
  inputs: string;
  outputs: string;
  karmayogiSignificance: string;
}

export const STAGE_SUMMARIES: Record<LifecycleStep, StageSummary> = {
  1: {
    num: 1,
    title: 'Official Profile',
    hindiTitle: 'अधिकारी प्रोफ़ाइल एवं संवर्ग मानक',
    tagline: 'Civil Servant Baseline & Role Standards',
    whatIsDone: 'Loads verified civil servant credentials (MoSPI Cadre, Division, Karmayogi ID, Employee ID) and benchmarks baseline competencies against statutory cadre standards (SSS Benchmark 65% vs. ISS Promotion Target 85%).',
    keyActivities: [
      'Retrieving officer identification and service records from the repository',
      'Establishing initial baseline scores across all 6 core MoSPI statistical competencies',
      'Mapping current proficiency to Mission Karmayogi FRAC Levels (Level 1 to 4)',
      'Displaying statutory cadre benchmarks and career advancement readiness',
    ],
    inputs: 'Officer Karmayogi ID, Service Cadre (SSS/ISS), Baseline records',
    outputs: 'Baseline Competency Radar, Cadre Target criteria, Pre-Assessment eligibility',
    karmayogiSignificance: 'Grounds continuous learning strictly in verified role-based requirements under the Rule-to-Role transformation mandate.',
  },
  2: {
    num: 2,
    title: 'Intelligent Assessment',
    hindiTitle: 'बुद्धिमान अनुकूलित मूल्यांकन (गतिशील कठिनाई वृद्धि)',
    tagline: 'Adaptive Diagnostic with Constantly Increasing Difficulty',
    whatIsDone: 'Administers an Intelligent Adaptive Diagnostic Assessment where question difficulty constantly increases with every problem (Foundational Level 1 → Applied Level 2 → Advanced Level 3 → Complex Level 4) using dynamic difficulty escalation (CAT/IRT model) to pinpoint the officer’s exact competency ceiling and cognitive frontiers.',
    keyActivities: [
      'Constantly escalating difficulty: questions systematically climb in cognitive complexity and mathematical depth as mastery is demonstrated',
      'Computerized Adaptive Testing (CAT) probing from basic syntax (colspecs) to vectorized validation, complex variance (DEFF), and axiomatic price indices (Jevons)',
      'Real-time Item Response telemetry recording the exact cognitive ceiling and response vectors',
      'Pinpointing the precise difficulty threshold where the officer’s performance breaks down into misconceptions for the Skill Gap Engine',
    ],
    inputs: 'Adaptive Cadre Question Bank, Officer’s active responses, Real-time difficulty calibration',
    outputs: 'Pre-intervention score, Cognitive ceiling threshold, Difficulty-indexed response vector',
    karmayogiSignificance: 'Eliminates static one-size-fits-all testing by constantly increasing difficulty to reveal genuine operational failure modes.',
  },
  3: {
    num: 3,
    title: 'Skill Gap Engine',
    hindiTitle: 'कौशल अंतर एवं भ्रांति विश्लेषक',
    tagline: 'Mathematical Gap & Cognitive Misconception Detection',
    whatIsDone: 'Compares assessed diagnostic scores against statutory cadre benchmarks to calculate exact deficit percentages, priority rankings, and specific operational misconceptions.',
    keyActivities: [
      'Calculating mathematical competency deficits: Gap = max(0, Cadre Target - Assessed Score)',
      'Classifying severity: Critical (High Gap ≥ 25%), Moderate (Medium 10%–24%), or Target Met',
      'Identifying Misconception DNA (e.g. read_csv vs read_fwf, manual loops vs vectorized masks, DEFF vs DEFT)',
      'Assigning training priority rankings to ensure high-deficit areas are resolved first',
    ],
    inputs: 'Diagnostic assessment scores, Statutory cadre benchmark targets (65% / 85%)',
    outputs: 'Ranked skill gap breakdown, Criticality badges, Diagnosed misconceptions, Priority intervention index',
    karmayogiSignificance: 'Replaces generic training with precision diagnostics grounded in actual operational failure modes.',
  },
  4: {
    num: 4,
    title: 'iGOT Course Mapping',
    hindiTitle: 'iGOT कर्मयोगी पाठ्यक्रम मैपिंग',
    tagline: 'Verified Karmayogi Curriculum Alignment',
    whatIsDone: 'Queries the verified iGOT Karmayogi catalog to match the officer’s measured deficits to verified courses with DO IDs, duration, Karma points, and direct portal links.',
    keyActivities: [
      'Scanning verified iGOT Karmayogi courses and DO IDs (e.g. iGOT-CRS-9104, iGOT-CRS-8841, iGOT-CRS-9215)',
      'Generating transparent mapping rationale explaining why each module solves the measured gap',
      'Providing direct deep links to the official live iGOT Karmayogi portal (https://igotkarmayogi.gov.in)',
      'Allowing one-click enrollment into verified government training modules',
    ],
    inputs: 'High and Medium priority competency gaps, Official iGOT catalog',
    outputs: 'Curated course package, Official DO IDs, Karma point projections, Direct enrollment links',
    karmayogiSignificance: 'Bridges institutional cadre requirements directly into Bharat’s national civil service learning platform.',
  },
  5: {
    num: 5,
    title: 'Personalized Learning Path',
    hindiTitle: 'व्यक्तिगत चरणबद्ध शिक्षण पथ',
    tagline: 'Phased Gap-Closing Roadmap',
    whatIsDone: 'Synthesizes a structured, multi-phase curriculum sequenced by deficit priority, combining theory concepts, interactive practical labs, and knowledge-check quizzes.',
    keyActivities: [
      'Sequencing training into ordered phases (Phase 1: High Priority, Phase 2: Core Methodology, Phase 3: Governance)',
      'Structuring bite-sized modules with practical exercises and executable survey code',
      'Dynamic progress tracking as the officer completes modules and earns training credits',
      'Enforcing milestone criteria to unlock the post-learning verification assessment',
    ],
    inputs: 'Mapped iGOT course modules, Officer’s prioritized competency gaps',
    outputs: 'Interactive phased roadmap, Progress completion percentage, Verification unlock condition',
    karmayogiSignificance: 'Delivers personalized continuous professional development tailored to the official’s individual pace.',
  },
  6: {
    num: 6,
    title: 'Verification Assessment',
    hindiTitle: 'सत्यापन व पुनर्मूल्यांकन टेस्ट',
    tagline: 'Intelligent Post-Learning Verification (High-Difficulty Mastery)',
    whatIsDone: 'Conducts an Intelligent Post-Learning Verification Assessment testing specifically at elevated operational difficulty (Level 3 & 4) on previously failed competencies to prove authentic skill transfer and ceiling elevation.',
    keyActivities: [
      'Testing at previously failed elevated difficulty levels (vectorized logic, DEFF calculation, secondary suppression)',
      'Instant pedagogical evaluation with root-cause feedback and "Where You Went Wrong" analysis',
      'Displaying verified official citations (MoSPI NSS manuals, UN-NQAF) and copyable Python verification scripts',
      'Validating whether the officer has surmounted the 75% mastery threshold required for profile elevation',
    ],
    inputs: 'Officer’s post-learning responses, High-difficulty verification rubric standards',
    outputs: 'Verification score, Mastery verified status (≥ 75%), Detailed pedagogical explanations',
    karmayogiSignificance: 'Ensures authentic skill acquisition before awarding credentials, eliminating superficial completion.',
  },
  7: {
    num: 7,
    title: 'Competency Update',
    hindiTitle: 'दक्षता अद्यतन एवं साक्ष्य पासपोर्ट',
    tagline: 'Evidence Passport Minting & Permanent Profile Elevation',
    whatIsDone: 'Permanently records elevated scores to the officer’s database profile, writes tamper-evident audit records to the Competency Passport, resolves gaps, and issues an official Certificate of Advancement.',
    keyActivities: [
      'Updating database/users.json with new elevated scores (e.g. Python & Computing jumps to 88%+, proficiency +12%)',
      'Generating tamper-evident cryptographic verification hash (e.g. VD-KMY-2026-0842-57CB4935)',
      'Appending immutable records to database/competency_evidence.json and resolving competency_gaps.json',
      'Rendering Before vs. After longitudinal growth comparisons and an official printable Certificate of Advancement',
    ],
    inputs: 'Verified assessment score, Target competency list, Officer service record',
    outputs: 'Updated Competency Passport, Before/After delta metrics, Cryptographic proof hash, Official NSSTA/Karmayogi certificate',
    karmayogiSignificance: 'Establishes a transparent, immutable lifetime learning passport for career advancement and cadre deployment.',
  },
};

export interface AdaptiveDifficultyLevel {
  idx: number;
  qId: string;
  level: string;
  shortLevel: string;
  difficultyPercent: number;
  tag: string;
  barClass: string;
  badgeClass: string;
  shortTitle: string;
  cognitiveFocus: string;
}

export const ADAPTIVE_DIFFICULTY_LADDER: AdaptiveDifficultyLevel[] = [
  {
    idx: 0,
    qId: 'diag-q1',
    level: 'Level 1: Foundational Syntax',
    shortLevel: 'L1: Foundational',
    difficultyPercent: 45,
    tag: 'Elementary ASCII Parsing',
    barClass: 'bg-emerald-500',
    badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    shortTitle: 'Fixed-Width Parsing',
    cognitiveFocus: 'Official layout specifications, colspecs, and fixed-width ASCII ingestion',
  },
  {
    idx: 1,
    qId: 'diag-q2',
    level: 'Level 2: Applied Operations',
    shortLevel: 'L2: Applied Operations',
    difficultyPercent: 62,
    tag: 'Vectorized Boolean Logic',
    barClass: 'bg-blue-600',
    badgeClass: 'bg-blue-50 text-blue-700 border-blue-200',
    shortTitle: 'PLFS CAPI Validation',
    cognitiveFocus: 'Scalable data frame operations across 500k survey records without loops',
  },
  {
    idx: 2,
    qId: 'diag-q3',
    level: 'Level 3: Advanced Theory',
    shortLevel: 'L3: Advanced Variance',
    difficultyPercent: 78,
    tag: 'Complex Variance & DEFF',
    barClass: 'bg-amber-500',
    badgeClass: 'bg-amber-50 text-amber-700 border-amber-200',
    shortTitle: 'Design Effects (DEFF/DEFT)',
    cognitiveFocus: 'Multistage clustered sampling variance, design factors, and sample power',
  },
  {
    idx: 3,
    qId: 'diag-q4',
    level: 'Level 3+: Statistical Governance',
    shortLevel: 'L3+: Governance',
    difficultyPercent: 86,
    tag: 'Algebraic Disclosure Defense',
    barClass: 'bg-orange-500',
    badgeClass: 'bg-orange-50 text-orange-700 border-orange-200',
    shortTitle: 'Secondary Suppression',
    cognitiveFocus: 'UN-NQAF complementary cell suppression against residual marginal deduction',
  },
  {
    idx: 4,
    qId: 'diag-q5',
    level: 'Level 4: Complex Synthesis',
    shortLevel: 'L4: Complex Synthesis',
    difficultyPercent: 94,
    tag: 'Axiomatic Price Aggregation',
    barClass: 'bg-purple-600',
    badgeClass: 'bg-purple-50 text-purple-700 border-purple-200',
    shortTitle: 'Jevons Geometric Axiom',
    cognitiveFocus: 'Geometric Jevons vs Carli formulation and micro-market substitution bias',
  },
];

interface CompetencyLifecycleScreenProps {
  onBack: () => void;
  onExploreCourses?: () => void;
  onViewCompetencies?: () => void;
  onViewEvidence?: () => void;
}

export default function CompetencyLifecycleScreen({
  onBack,
  onExploreCourses,
  onViewCompetencies,
  onViewEvidence,
}: CompetencyLifecycleScreenProps) {
  const { t } = useLanguage();

  // Active step in the 7-step pipeline
  const [currentStep, setCurrentStep] = useState<LifecycleStep>(1);
  const [completedSteps, setCompletedSteps] = useState<number[]>([1]);
  const [selectedUserId, setSelectedUserId] = useState<string>('user-001');

  // Visual Reference Preview (toggled by clicking the stepper dots)
  const [previewStep, setPreviewStep] = useState<LifecycleStep | null>(null);

  // Loading & error states
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [copySuccess, setCopySuccess] = useState<string | null>(null);

  // Stage 1 Data: Official Profile
  const [profileData, setProfileData] = useState<LifecycleProfileResponse | null>(null);

  // Stage 2 Data: Diagnostic Assessment
  const [diagnosticQuestions, setDiagnosticQuestions] = useState<LifecycleDiagnosticQuestion[]>([]);
  const [diagnosticAnswers, setDiagnosticAnswers] = useState<Record<string, number>>({});
  const [activeDiagnosticIdx, setActiveDiagnosticIdx] = useState<number>(0);
  const [isDiagnosticSubmitting, setIsDiagnosticSubmitting] = useState<boolean>(false);

  // Stage 3 Data: Skill Gap Engine
  const [gapResults, setGapResults] = useState<SkillGapResponse | null>(null);

  // Stage 4 Data: iGOT Course Mapping
  const [courseMapping, setCourseMapping] = useState<CourseMappingResponse | null>(null);
  const [enrolledCourseIds, setEnrolledCourseIds] = useState<string[]>(['course-2', 'course-1']);

  // Stage 5 Data: Personalized Learning Path
  const [learningPath, setLearningPath] = useState<LearningPathResponse | null>(null);

  // Stage 6 Data: Verification Assessment
  const [verificationQuestions, setVerificationQuestions] = useState<LifecycleDiagnosticQuestion[]>([]);
  const [verificationAnswers, setVerificationAnswers] = useState<Record<string, number>>({});
  const [activeVerifIdx, setActiveVerifIdx] = useState<number>(0);
  const [verificationResult, setVerificationResult] = useState<VerificationSubmitResponse | null>(null);
  const [isVerifying, setIsVerifying] = useState<boolean>(false);

  // Stage 7 Data: Competency Update & Evidence Passport
  const [updateResult, setUpdateResult] = useState<CompetencyUpdateResponse | null>(null);
  const [isUpdating, setIsUpdating] = useState<boolean>(false);

  // Step definitions
  const steps = [
    { num: 1, title: 'Official Profile', sub: 'Civil Servant & Cadre Baseline' },
    { num: 2, title: 'Intelligent Test', sub: 'Dynamic Difficulty' },
    { num: 3, title: 'Skill Gap Engine', sub: 'Gap & Misconception Analysis' },
    { num: 4, title: 'iGOT Course Mapping', sub: 'Karmayogi Modules Aligned' },
    { num: 5, title: 'Personalized Learning Path', sub: 'Phased Gap-Closing Roadmap' },
    { num: 6, title: 'Verification', sub: 'High-Difficulty Mastery' },
    { num: 7, title: 'Competency Update', sub: 'Passport & Mastery Verified' },
  ];

  // Load Stage 1 (Profile) and Stage 2 (Questions) on initial mount
  useEffect(() => {
    loadInitialData(selectedUserId);
  }, [selectedUserId]);

  const loadInitialData = async (userId: string) => {
    setIsLoading(true);
    setErrorMessage(null);
    try {
      const [pData, dData] = await Promise.all([
        fetchLifecycleProfile(userId),
        fetchDiagnosticAssessment('asmt-cadre-diagnostic'),
      ]);
      setProfileData(pData);
      setDiagnosticQuestions(dData.questions);

      // Default answers for demo convenience (mix of correct and error on computing to simulate authentic gap)
      setDiagnosticAnswers({
        'diag-q1': 0, // Intentional error: confused read_csv with read_fwf
        'diag-q2': 1, // Intentional error: manual loop instead of vectorized
        'diag-q3': 1, // Correct DEFF
        'diag-q4': 1, // Correct secondary suppression
        'diag-q5': 1, // Correct Jevons
      });
    } catch (err: any) {
      setErrorMessage(err.message || 'Failed to load lifecycle profile data.');
    } finally {
      setIsLoading(false);
    }
  };

  const markStepComplete = (stepNum: number) => {
    setCompletedSteps((prev) => (prev.includes(stepNum) ? prev : [...prev, stepNum]));
  };

  // --- STAGE 2 -> STAGE 3: Run Skill Gap Engine ---
  const handleRunSkillGapEngine = async () => {
    setIsDiagnosticSubmitting(true);
    setErrorMessage(null);
    try {
      const result = await runSkillGapEngine({
        user_id: selectedUserId,
        answers: diagnosticAnswers,
      });
      setGapResults(result);
      markStepComplete(2);
      markStepComplete(3);
      setCurrentStep(3);
    } catch (err: any) {
      setErrorMessage(err.message || 'Failed to run skill gap engine.');
    } finally {
      setIsDiagnosticSubmitting(false);
    }
  };

  // --- STAGE 3 -> STAGE 4: Map iGOT Courses ---
  const handleMapCourses = async () => {
    setIsLoading(true);
    setErrorMessage(null);
    try {
      const targetCids = gapResults?.gaps
        .filter((g) => g.severity === 'High' || g.severity === 'Medium')
        .map((g) => g.competency_id) || ['comp-computing', 'comp-methods'];

      const result = await mapIgotCourses({
        user_id: selectedUserId,
        gap_competency_ids: targetCids,
      });
      setCourseMapping(result);
      markStepComplete(4);
      setCurrentStep(4);
    } catch (err: any) {
      setErrorMessage(err.message || 'Failed to map iGOT courses.');
    } finally {
      setIsLoading(false);
    }
  };

  // --- STAGE 4 -> STAGE 5: Generate Personalized Learning Path ---
  const handleGenerateLearningPath = async () => {
    setIsLoading(true);
    setErrorMessage(null);
    try {
      const mappedIds = courseMapping?.mapped_courses.map((c) => c.id) || ['course-2', 'course-1'];
      const result = await generatePersonalizedLearningPath({
        user_id: selectedUserId,
        mapped_course_ids: mappedIds,
        critical_competency_id: gapResults?.critical_competency?.competency_id,
      });
      setLearningPath(result);
      markStepComplete(5);
      setCurrentStep(5);
    } catch (err: any) {
      setErrorMessage(err.message || 'Failed to generate learning path.');
    } finally {
      setIsLoading(false);
    }
  };

  // Toggle completion of a module in learning path
  const handleToggleModule = (phaseIdx: number, modId: string) => {
    if (!learningPath) return;
    const updatedPhases = [...learningPath.phases];
    const targetPhase = { ...updatedPhases[phaseIdx] };
    targetPhase.modules = targetPhase.modules.map((m) =>
      m.id === modId ? { ...m, completed: !m.completed } : m
    );

    const completed = targetPhase.modules.filter((m) => m.completed).length;
    targetPhase.progress = Math.round((completed / targetPhase.modules.length) * 100);
    updatedPhases[phaseIdx] = targetPhase;

    const totalMods = updatedPhases.reduce((acc, p) => acc + p.modules.length, 0);
    const totalComp = updatedPhases.reduce((acc, p) => acc + p.modules.filter((m) => m.completed).length, 0);

    setLearningPath({
      ...learningPath,
      phases: updatedPhases,
      completed_modules: totalComp,
      overall_progress_pct: Math.round((totalComp / totalMods) * 100),
      readiness_for_verification: totalComp >= 2,
    });
  };

  // --- STAGE 5 -> STAGE 6: Load Verification Assessment ---
  const handleLoadVerification = async () => {
    setIsLoading(true);
    setErrorMessage(null);
    try {
      const vData = await fetchVerificationAssessment();
      setVerificationQuestions(vData.questions);
      // Pre-select correct answers for streamlined verification demo
      setVerificationAnswers({
        'verif-q1': 0, // Correct: pd.read_fwf with colspecs
        'verif-q2': 0, // Correct: vectorized abs tolerance
        'verif-q3': 1, // Correct: DEFF 2.25
        'verif-q4': 1, // Correct: secondary suppression
        'verif-q5': 0, // Correct: Jevons <= Carli AM-GM
      });
      markStepComplete(5);
      setCurrentStep(6);
    } catch (err: any) {
      setErrorMessage(err.message || 'Failed to load verification assessment.');
    } finally {
      setIsLoading(false);
    }
  };

  // --- STAGE 6: Submit Verification Assessment ---
  const handleSubmitVerification = async () => {
    setIsVerifying(true);
    setErrorMessage(null);
    try {
      const result = await submitVerificationAssessment({
        user_id: selectedUserId,
        answers: verificationAnswers,
      });
      setVerificationResult(result);
      markStepComplete(6);
    } catch (err: any) {
      setErrorMessage(err.message || 'Failed to submit verification assessment.');
    } finally {
      setIsVerifying(false);
    }
  };

  // --- STAGE 6 -> STAGE 7: Apply Competency Update ---
  const handleApplyCompetencyUpdate = async () => {
    setIsUpdating(true);
    setErrorMessage(null);
    try {
      const result = await applyCompetencyUpdate({
        user_id: selectedUserId,
        verification_score: verificationResult?.score || 92,
        target_competencies: ['comp-computing', 'comp-methods', 'comp-quality'],
      });
      setUpdateResult(result);
      markStepComplete(7);
      setCurrentStep(7);

      // Trigger celebratory confetti burst!
      try {
        confetti({
          particleCount: 120,
          spread: 80,
          origin: { y: 0.6 },
          colors: ['#264092', '#F37023', '#10B981', '#FBBF24'],
        });
      } catch {}
    } catch (err: any) {
      setErrorMessage(err.message || 'Failed to apply competency update.');
    } finally {
      setIsUpdating(false);
    }
  };

  const handleCopyHash = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopySuccess('Verification Hash Copied!');
    setTimeout(() => setCopySuccess(null), 3000);
  };

  const handleRestartCycle = () => {
    setCurrentStep(1);
    setCompletedSteps([1]);
    setGapResults(null);
    setCourseMapping(null);
    setLearningPath(null);
    setVerificationResult(null);
    setUpdateResult(null);
    loadInitialData(selectedUserId);
  };

  return (
    <div className="p-6 md:p-8 space-y-8 max-w-[1536px] mx-auto min-h-screen">
      {/* Top GIGW 3.0 Statutory Header & Officer Switcher */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-[#E2E8F0]">
        <div>
          <button
            onClick={onBack}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#64748B] hover:text-[#264092] mb-2 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{t.backToOverview}</span>
          </button>
          <div className="flex items-center gap-2.5 flex-wrap">
            <span className="px-2.5 py-0.5 rounded-full bg-[#EEF2FB] text-[#264092] text-[10px] font-bold uppercase tracking-wider border border-[#264092]/20">
              Mission Karmayogi Bharat
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-[#FFF4EC] text-[#F37023] text-[10px] font-bold uppercase tracking-wider border border-[#F37023]/20">
              FRAC Competency Framework
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-editorial font-bold text-[#1A2233] tracking-tight mt-1.5">
            Competency Development Lifecycle
          </h1>
          <p className="text-xs sm:text-sm text-[#64748B] font-sans mt-1">
            Continuous statutory competency lifecycle under Mission Karmayogi and MoSPI FRAC framework.
          </p>
        </div>

        {/* Action Controls & Officer Switcher */}
        <div className="flex items-center gap-3 flex-wrap">
          <div className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-xl border border-[#E2E8F0] shadow-xs">
            <span className="text-xs font-medium text-[#64748B]">Official:</span>
            <select
              value={selectedUserId}
              onChange={(e) => {
                setSelectedUserId(e.target.value);
                setCurrentStep(1);
                setCompletedSteps([1]);
              }}
              className="text-xs font-semibold text-[#1A2233] bg-transparent outline-none cursor-pointer"
            >
              <option value="user-001">Ananya Sharma (SSS Statistical Officer)</option>
              <option value="user-002">Rahul Mehendale (ISS Deputy Director)</option>
            </select>
          </div>

          <button
            onClick={handleRestartCycle}
            title="Reset to Stage 1"
            className="px-3 py-2 rounded-xl border border-[#E2E8F0] hover:bg-white text-xs font-semibold text-[#475569] flex items-center gap-1.5 transition-colors shadow-xs"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Reset Cycle</span>
          </button>
        </div>
      </div>

      {/* 7-Stage Horizontal Stepper Bar */}
      <div className="bg-white rounded-2xl border border-[#E6DFD3] p-4 shadow-editorial overflow-x-auto space-y-3">
        <div className="flex items-center justify-between text-xs text-[#64748B] px-1">
          <span className="font-semibold text-[#1A2233] flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-[#F37023]" />
            Continuous 7-Stage Pipeline
          </span>
          <span className="text-xs text-[#64748B]">
            <span className="hidden sm:inline">Click any dot to preview screen layout · </span>
            Stage {currentStep} of 7: <strong className="text-[#264092]">{STAGE_SUMMARIES[currentStep]?.title}</strong>
          </span>
        </div>

        <div className="flex items-center min-w-[960px] justify-between relative pt-1 pb-2">
          {steps.map((step, idx) => {
            const isCompleted = completedSteps.includes(step.num) && step.num < currentStep;
            const isActive = currentStep === step.num;
            const isPreviewing = previewStep === step.num;

            return (
              <React.Fragment key={step.num}>
                {/* Step Node: Dot toggles Visual Reference, Title navigates */}
                <div
                  className="flex flex-col items-center text-center group transition-all duration-200 z-10"
                  title={`Stage ${step.num}: ${step.title} · Click dot to view visual reference`}
                >
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setPreviewStep((prev) => (prev === step.num ? null : (step.num as LifecycleStep)));
                    }}
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-xs transition-all duration-300 shadow-xs relative hover:scale-110 focus:outline-none cursor-pointer ${
                      isPreviewing
                        ? 'bg-[#264092] text-white ring-4 ring-[#264092]/30 scale-110 shadow-md'
                        : isActive
                        ? 'bg-[#F37023] text-white ring-4 ring-[#F37023]/25 scale-105'
                        : isCompleted
                        ? 'bg-[#264092] text-white'
                        : 'bg-[#F5F2EB] text-[#64748B] border border-[#E6DFD3] group-hover:border-[#264092]/50'
                    }`}
                  >
                    {isCompleted ? <CheckCircle2 className="w-5 h-5" /> : step.num}
                    {isPreviewing && (
                      <span className="absolute -top-1 -right-1 w-3 h-3 bg-[#F37023] rounded-full ring-2 ring-white" />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setCurrentStep(step.num as LifecycleStep)}
                    className={`text-xs font-bold mt-2 truncate max-w-[130px] hover:underline focus:outline-none cursor-pointer ${
                      isPreviewing ? 'text-[#264092]' : isActive ? 'text-[#F37023]' : isCompleted ? 'text-[#264092]' : 'text-[#64748B]'
                    }`}
                  >
                    {step.title}
                  </button>

                  <span className="text-[10px] text-[#94A3B8] font-medium hidden sm:block max-w-[130px] truncate">
                    {step.sub}
                  </span>
                </div>

                {/* Connecting Line between steps */}
                {idx < steps.length - 1 && (
                  <div className="flex-1 h-0.5 mx-2 bg-[#E6DFD3] relative overflow-hidden -mt-6">
                    <div
                      className={`h-full transition-all duration-500 ${
                        completedSteps.includes(step.num + 1) || currentStep > step.num
                          ? 'bg-[#264092] w-full'
                          : isActive
                          ? 'bg-[#F37023] w-1/2'
                          : 'w-0'
                      }`}
                    />
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* Visual Reference Card (Mini Screen Mockup shown when clicking any dot) */}
        {previewStep && (
          <div className="mt-3 pt-3 border-t border-[#E6DFD3] animate-in fade-in slide-in-from-top-2 duration-200">
            <div className="bg-[#FAF8F5] border border-[#E6DFD3] rounded-2xl p-4 sm:p-5 shadow-sm space-y-4">
              {/* Reference Card Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#E6DFD3]">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-[#264092] text-white flex items-center justify-center shadow-xs">
                    <Eye className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h4 className="text-sm font-bold text-[#1A2233]">
                        Visual Reference: Stage {previewStep} — {STAGE_SUMMARIES[previewStep].title}
                      </h4>
                      <span className="px-2 py-0.5 rounded-full bg-[#FFF4EC] text-[#F37023] text-[10px] font-bold uppercase tracking-wider border border-[#F37023]/20">
                        Screen Preview
                      </span>
                    </div>
                    <p className="text-[11px] text-[#64748B]">
                      Visual preview of how this step appears in the application.
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setCurrentStep(previewStep);
                      setPreviewStep(null);
                    }}
                    className="px-3.5 py-1.5 rounded-xl bg-[#264092] hover:bg-[#1F3375] text-white text-xs font-semibold flex items-center gap-1.5 shadow-xs transition-all hover:scale-102"
                  >
                    <span>Open Stage {previewStep}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setPreviewStep(null)}
                    className="p-1.5 rounded-xl text-[#64748B] hover:bg-[#E2E8F0] hover:text-[#1A2233] transition-colors"
                    title="Close Visual Reference"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Visual Mockup Container (Mini Screen Simulator) */}
              <div className="bg-white rounded-xl border border-[#E2E8F0] p-4 sm:p-5 shadow-xs">
                {/* STAGE 1 VISUAL MOCKUP */}
                {previewStep === 1 && (
                  <div className="space-y-4">
                    {/* Mini Officer Banner */}
                    <div className="bg-gradient-to-r from-[#264092] via-[#1F3375] to-[#162553] text-white rounded-xl p-4 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="px-2 py-0.5 rounded-full bg-white/15 text-[10px] font-semibold border border-white/20">
                            Subordinate Statistical Service (SSS)
                          </span>
                          <span className="px-2 py-0.5 rounded-full bg-[#F37023] text-[10px] font-bold">
                            Batch 2018
                          </span>
                          <span className="text-[10px] text-white/70">ID: MOSPI-2018-SSS-042</span>
                        </div>
                        <h5 className="text-base font-bold font-editorial text-white">Ananya Sharma</h5>
                        <p className="text-[11px] text-white/80">
                          Statistical Officer · Field Operations Division (FOD) · New Delhi
                        </p>
                      </div>

                      <div className="flex items-center gap-3 shrink-0 bg-white/10 p-2.5 rounded-xl border border-white/15">
                        <div className="text-center px-2 border-r border-white/20">
                          <div className="text-lg font-bold text-[#F37023] font-editorial">74%</div>
                          <div className="text-[9px] uppercase font-bold text-white/70">Proficiency</div>
                        </div>
                        <div className="text-center px-2 border-r border-white/20">
                          <div className="text-lg font-bold text-emerald-400 font-editorial">Top 10%</div>
                          <div className="text-[9px] uppercase font-bold text-white/70">Peer Rank</div>
                        </div>
                        <div className="text-center px-2">
                          <div className="text-lg font-bold text-amber-300 font-editorial">96%</div>
                          <div className="text-[9px] uppercase font-bold text-white/70">Cadre Target</div>
                        </div>
                      </div>
                    </div>

                    {/* Mini Cadre Notice */}
                    <div className="bg-[#FFF4EC] border border-[#F37023]/25 rounded-xl p-3 flex items-center justify-between gap-3 text-xs">
                      <div className="flex items-center gap-2.5">
                        <Workflow className="w-4 h-4 text-[#F37023] shrink-0" />
                        <span className="text-[11px] text-[#1A2233]">
                          <strong>Cadre Requirements:</strong> SSS Benchmark baseline is <strong>65%</strong> · ISS Fast-Track is <strong>85%</strong>.
                        </span>
                      </div>
                      <span className="text-[10px] font-bold text-[#F37023] bg-white px-2 py-0.5 rounded-md border border-[#F37023]/30 shrink-0">
                        Diagnostic Assessment Next
                      </span>
                    </div>

                    {/* Mini Baseline Competency Cards Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      <div className="bg-[#FDFBF7] border border-[#E6DFD3] rounded-xl p-3 space-y-2">
                        <div className="flex justify-between items-center text-[10px]">
                          <span className="font-bold text-[#264092]">Python & Modern Computing</span>
                          <span className="text-red-600 font-bold bg-red-50 px-1.5 py-0.5 rounded border border-red-200">
                            Deficit
                          </span>
                        </div>
                        <div className="flex justify-between text-[11px] text-[#64748B]">
                          <span>Baseline: <strong className="text-[#1A2233]">48%</strong></span>
                          <span>Target: <strong className="text-[#264092]">85%</strong></span>
                        </div>
                        <div className="w-full h-1.5 bg-[#EEF2F6] rounded-full overflow-hidden">
                          <div className="h-full bg-red-500 rounded-full" style={{ width: '48%' }} />
                        </div>
                      </div>

                      <div className="bg-[#FDFBF7] border border-[#E6DFD3] rounded-xl p-3 space-y-2">
                        <div className="flex justify-between items-center text-[10px]">
                          <span className="font-bold text-[#264092]">National Accounts & GVA</span>
                          <span className="text-emerald-700 font-bold bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200">
                            Target Met
                          </span>
                        </div>
                        <div className="flex justify-between text-[11px] text-[#64748B]">
                          <span>Baseline: <strong className="text-[#1A2233]">82%</strong></span>
                          <span>Target: <strong className="text-[#264092]">85%</strong></span>
                        </div>
                        <div className="w-full h-1.5 bg-[#EEF2F6] rounded-full overflow-hidden">
                          <div className="h-full bg-emerald-500 rounded-full" style={{ width: '82%' }} />
                        </div>
                      </div>

                      <div className="bg-[#FDFBF7] border border-[#E6DFD3] rounded-xl p-3 space-y-2">
                        <div className="flex justify-between items-center text-[10px]">
                          <span className="font-bold text-[#264092]">Sample Survey Design</span>
                          <span className="text-amber-700 font-bold bg-amber-50 px-1.5 py-0.5 rounded border border-amber-200">
                            Moderate
                          </span>
                        </div>
                        <div className="flex justify-between text-[11px] text-[#64748B]">
                          <span>Baseline: <strong className="text-[#1A2233]">71%</strong></span>
                          <span>Target: <strong className="text-[#264092]">85%</strong></span>
                        </div>
                        <div className="w-full h-1.5 bg-[#EEF2F6] rounded-full overflow-hidden">
                          <div className="h-full bg-[#264092] rounded-full" style={{ width: '71%' }} />
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* STAGE 2 VISUAL MOCKUP */}
                {previewStep === 2 && (
                  <div className="space-y-4">
                    {/* Header with Palette & Timer */}
                    <div className="flex items-center justify-between pb-3 border-b border-[#F1F5F9] gap-3">
                      <div>
                        <div className="flex items-center gap-1.5">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-[#F37023] bg-[#FFF4EC] px-2 py-0.5 rounded-full border border-[#F37023]/25">
                            Stage 2: Intelligent Assessment
                          </span>
                          <span className="text-[9px] font-bold text-[#264092] bg-[#EEF2FB] px-1.5 py-0.5 rounded-full flex items-center gap-1">
                            <Zap className="w-2.5 h-2.5 text-[#F37023]" /> Difficulty Escalating
                          </span>
                        </div>
                        <h5 className="text-sm font-bold text-[#1A2233] mt-1">
                          Computerized Adaptive Testing (CAT) Engine
                        </h5>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="text-[11px] font-mono font-bold text-[#64748B] bg-[#F1F5F9] px-2 py-1 rounded-lg flex items-center gap-1">
                          <Clock className="w-3 h-3 text-[#F37023]" /> 12:45
                        </span>
                        <div className="flex items-center gap-1">
                          <span className="w-6 h-6 rounded-md bg-[#264092] text-white text-[10px] font-bold flex items-center justify-center" title="Q1: Level 1 (45%)">1</span>
                          <span className="w-6 h-6 rounded-md bg-[#F37023] text-white text-[10px] font-bold flex items-center justify-center scale-105" title="Q2: Level 2 (62%) - Active">2</span>
                          <span className="w-6 h-6 rounded-md bg-[#EEF2FB] text-[#264092] text-[10px] font-bold flex items-center justify-center" title="Q3: Level 3 (78%)">3</span>
                          <span className="w-6 h-6 rounded-md bg-[#EEF2FB] text-[#264092] text-[10px] font-bold flex items-center justify-center" title="Q4: Level 3+ (86%)">4</span>
                          <span className="w-6 h-6 rounded-md bg-[#EEF2FB] text-[#264092] text-[10px] font-bold flex items-center justify-center" title="Q5: Level 4 (94%)">5</span>
                        </div>
                      </div>
                    </div>

                    {/* Dynamic Difficulty Progression Bar */}
                    <div className="bg-[#FAF8F5] border border-[#E6DFD3] rounded-xl p-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px]">
                      <div className="flex items-center gap-2">
                        <TrendingUp className="w-3.5 h-3.5 text-[#F37023]" />
                        <span className="font-bold text-[#1A2233]">Dynamic Difficulty Escalation:</span>
                        <span className="text-[#264092] font-semibold font-mono text-[10px]">Q1 (45%) → Q2 (62%) → Q3 (78%) → Q4 (86%) → Q5 (94%)</span>
                      </div>
                      <span className="text-[10px] font-bold text-[#0D6B3C] bg-[#EBF7ED] px-2 py-0.5 rounded shrink-0">Adaptive IRT Active</span>
                    </div>

                    {/* Question Card */}
                    <div className="bg-[#FDFBF7] border border-[#E6DFD3] rounded-xl p-3.5 space-y-3">
                      <div className="flex justify-between items-center text-[10px]">
                        <div className="flex items-center gap-1.5">
                          <span className="font-bold text-[#264092] bg-[#EEF2FB] px-2 py-0.5 rounded-md">
                            Microdata Ingestion
                          </span>
                          <span className="text-[#0D6B3C] font-bold bg-[#EBF7ED] px-1.5 py-0.5 rounded">
                            Level 1: Foundational (45%)
                          </span>
                        </div>
                        <span className="text-[#F37023] font-bold flex items-center gap-1">
                          <span>Escalating to Level 2</span>
                          <ArrowRight className="w-3 h-3" />
                        </span>
                      </div>
                      <p className="text-xs font-semibold text-[#1A2233]">
                        When loading NSS 78th round fixed-width microdata into Python pandas, which function correctly parses column offsets defined in the MoSPI data layout?
                      </p>

                      {/* Radio Choices */}
                      <div className="space-y-1.5 text-xs">
                        <div className="p-2 rounded-lg border border-[#E2E8F0] bg-white flex items-center gap-2 text-[#475569]">
                          <span className="w-4 h-4 rounded-full border border-[#CBD5E1] flex items-center justify-center text-[9px]">A</span>
                          <span>pd.read_csv(data_path, delimiter=&apos;\t&apos;)</span>
                        </div>
                        <div className="p-2 rounded-lg border-2 border-[#264092] bg-[#EEF2FB]/50 flex items-center gap-2 text-[#264092] font-semibold">
                          <span className="w-4 h-4 rounded-full bg-[#264092] text-white flex items-center justify-center text-[9px]">B</span>
                          <span>pd.read_fwf(data_path, colspecs=col_specs)</span>
                          <span className="ml-auto text-[10px] bg-[#264092] text-white px-1.5 py-0.5 rounded">Selected</span>
                        </div>
                        <div className="p-2 rounded-lg border border-[#E2E8F0] bg-white flex items-center gap-2 text-[#475569]">
                          <span className="w-4 h-4 rounded-full border border-[#CBD5E1] flex items-center justify-center text-[9px]">C</span>
                          <span>pd.read_table(data_path, fixed_width=True)</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* STAGE 3 VISUAL MOCKUP */}
                {previewStep === 3 && (
                  <div className="space-y-4">
                    {/* Deficit Banner */}
                    <div className="bg-gradient-to-r from-red-600 via-rose-600 to-amber-600 text-white rounded-xl p-4 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="space-y-1">
                        <span className="px-2 py-0.5 rounded-full bg-white/20 text-[9px] font-bold uppercase tracking-wider">
                          Diagnosis: High Criticality Gap
                        </span>
                        <h5 className="text-base font-bold font-editorial text-white">
                          Skill Gap Identified: Python & Modern Statistical Computing
                        </h5>
                        <p className="text-[11px] text-white/90">
                          Cadre Target: 85% · Diagnostic Score: 38% · Deficit: -47%
                        </p>
                      </div>
                      <div className="bg-white/15 p-2.5 rounded-xl border border-white/20 text-center shrink-0">
                        <div className="text-2xl font-bold font-editorial text-white">-47%</div>
                        <div className="text-[9px] uppercase font-bold text-white/80">Deficit Gap</div>
                      </div>
                    </div>

                    {/* Diagnosed Misconception Analysis */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div className="bg-[#FFF5F5] border border-red-200 rounded-xl p-3 space-y-2">
                        <span className="text-[10px] font-bold text-red-800 uppercase tracking-wider flex items-center gap-1">
                          <AlertTriangle className="w-3.5 h-3.5 text-red-600" /> Diagnosed Misconceptions:
                        </span>
                        <div className="text-xs text-red-700 space-y-1 bg-white p-2 rounded-lg border border-red-100">
                          <div className="font-medium">• Attempting pd.read_csv on fixed-width data without parsing colspecs</div>
                          <div className="font-medium">• Iterating with Python for-loops instead of vectorized boolean masks</div>
                        </div>
                      </div>

                      <div className="bg-[#FDFBF7] border border-[#E6DFD3] rounded-xl p-3 space-y-2">
                        <span className="text-[10px] font-bold text-[#264092] uppercase tracking-wider flex items-center gap-1">
                          <Sparkles className="w-3.5 h-3.5 text-[#F37023]" /> Priority Intervention Queue:
                        </span>
                        <div className="space-y-1 text-xs">
                          <div className="flex justify-between p-1.5 rounded bg-red-50 text-red-800 border border-red-200">
                            <span>1. Python Microdata Ingestion</span>
                            <strong className="font-bold">High (Priority #1)</strong>
                          </div>
                          <div className="flex justify-between p-1.5 rounded bg-amber-50 text-amber-800 border border-amber-200">
                            <span>2. Survey Variance & DEFF</span>
                            <strong className="font-bold">Medium (Priority #2)</strong>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* STAGE 4 VISUAL MOCKUP */}
                {previewStep === 4 && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between pb-2 border-b border-[#F1F5F9]">
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#264092] bg-[#EEF2FB] px-2 py-0.5 rounded-full">
                          Verified Curriculum
                        </span>
                        <h5 className="text-sm font-bold text-[#1A2233] mt-0.5">
                          iGOT Karmayogi Course Alignment (3 Courses Mapped · +95 Karma Pts)
                        </h5>
                      </div>
                    </div>

                    {/* Mini Course Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div className="bg-[#FDFBF7] border border-[#E6DFD3] rounded-xl p-3 space-y-2 flex flex-col justify-between">
                        <div className="space-y-1">
                          <div className="flex items-center justify-between">
                            <span className="font-mono text-[10px] font-bold bg-[#EEF2FB] text-[#264092] px-2 py-0.5 rounded">
                              iGOT-CRS-9104
                            </span>
                            <span className="text-[10px] font-bold text-[#F37023] bg-[#FFF4EC] px-2 py-0.5 rounded-full">
                              +45 Pts · 12h
                            </span>
                          </div>
                          <h6 className="text-xs font-bold text-[#1A2233]">
                            Advanced Python Microdata Processing for NSS Survey Analysts
                          </h6>
                          <p className="text-[11px] text-[#64748B]">
                            Target: Python & Modern Statistical Computing · Direct resolution for read_fwf.
                          </p>
                        </div>
                        <div className="pt-2 border-t border-[#F1F5F9] flex justify-between items-center">
                          <span className="text-[10px] text-emerald-700 font-bold">Enrolled ✓</span>
                          <span className="text-[10px] font-semibold text-[#264092]">iGOT Portal Deep Link ↗</span>
                        </div>
                      </div>

                      <div className="bg-[#FDFBF7] border border-[#E6DFD3] rounded-xl p-3 space-y-2 flex flex-col justify-between">
                        <div className="space-y-1">
                          <div className="flex items-center justify-between">
                            <span className="font-mono text-[10px] font-bold bg-[#EEF2FB] text-[#264092] px-2 py-0.5 rounded">
                              iGOT-CRS-8841
                            </span>
                            <span className="text-[10px] font-bold text-[#F37023] bg-[#FFF4EC] px-2 py-0.5 rounded-full">
                              +30 Pts · 8h
                            </span>
                          </div>
                          <h6 className="text-xs font-bold text-[#1A2233]">
                            Statistical Disclosures & Microdata Privacy Standards
                          </h6>
                          <p className="text-[11px] text-[#64748B]">
                            Target: Microdata Privacy & Governance · Cell suppression algorithms.
                          </p>
                        </div>
                        <div className="pt-2 border-t border-[#F1F5F9] flex justify-between items-center">
                          <span className="text-[10px] text-[#64748B]">Available for Enrollment</span>
                          <span className="text-[10px] font-semibold text-[#264092]">iGOT Portal Deep Link ↗</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* STAGE 5 VISUAL MOCKUP */}
                {previewStep === 5 && (
                  <div className="space-y-4">
                    {/* Header with Progress Bar */}
                    <div className="bg-[#FDFBF7] border border-[#E6DFD3] rounded-xl p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#F37023] bg-[#FFF4EC] px-2 py-0.5 rounded-full">
                          Phased Curriculum
                        </span>
                        <h5 className="text-sm font-bold text-[#1A2233] mt-0.5">
                          Mastery Pathway: Python for Official Statistics
                        </h5>
                        <p className="text-[11px] text-[#64748B]">
                          4 of 6 Modules Completed (67% Overall Progress)
                        </p>
                      </div>
                      <div className="w-full sm:w-44 space-y-1">
                        <div className="flex justify-between text-[11px] font-bold text-[#1A2233]">
                          <span>Progress</span>
                          <span className="text-[#264092]">67%</span>
                        </div>
                        <div className="w-full h-2 bg-[#EEF2F6] rounded-full overflow-hidden">
                          <div className="h-full bg-[#264092] rounded-full" style={{ width: '67%' }} />
                        </div>
                      </div>
                    </div>

                    {/* 3 Phases Timeline */}
                    <div className="space-y-2 text-xs">
                      <div className="bg-white border border-[#E2E8F0] p-3 rounded-xl flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2.5">
                          <div className="w-6 h-6 rounded-full bg-emerald-600 text-white flex items-center justify-center text-[10px] font-bold">
                            ✓
                          </div>
                          <div>
                            <span className="font-bold text-[#1A2233] block">Phase 1: Foundations of Large-Scale Microdata Ingestion</span>
                            <span className="text-[11px] text-[#64748B]">read_fwf, byte offsets, memory chunking</span>
                          </div>
                        </div>
                        <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                          Completed (2/2)
                        </span>
                      </div>

                      <div className="bg-white border-2 border-[#264092] p-3 rounded-xl flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2.5">
                          <div className="w-6 h-6 rounded-full bg-[#264092] text-white flex items-center justify-center text-[10px] font-bold">
                            2
                          </div>
                          <div>
                            <span className="font-bold text-[#264092] block">Phase 2: Vectorized Operations & Validation Rules</span>
                            <span className="text-[11px] text-[#64748B]">Interactive Lab: Cleaning NSS 78th Round Microdata</span>
                          </div>
                        </div>
                        <span className="text-[10px] font-bold text-[#264092] bg-[#EEF2FB] px-2 py-0.5 rounded-full">
                          In Progress (1/2)
                        </span>
                      </div>

                      <div className="bg-white border border-[#E2E8F0] p-3 rounded-xl flex items-center justify-between gap-3 opacity-60">
                        <div className="flex items-center gap-2.5">
                          <div className="w-6 h-6 rounded-full bg-[#E2E8F0] text-[#64748B] flex items-center justify-center text-[10px] font-bold">
                            3
                          </div>
                          <div>
                            <span className="font-bold text-[#64748B] block">Phase 3: Microdata Governance & Suppression</span>
                            <span className="text-[11px] text-[#94A3B8]">Secondary cell suppression and perturbation</span>
                          </div>
                        </div>
                        <span className="text-[10px] font-bold text-[#64748B] bg-[#F1F5F9] px-2 py-0.5 rounded-full">
                          Locked
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {/* STAGE 6 VISUAL MOCKUP */}
                {previewStep === 6 && (
                  <div className="space-y-4">
                    {/* Score & Mastery Banner */}
                    <div className="bg-white border border-emerald-300 rounded-xl p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs">
                      <div>
                        <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold uppercase tracking-wider">
                          Score: 92% · Mastery Verified ✓
                        </span>
                        <h5 className="text-sm font-bold text-[#1A2233] mt-1">
                          Post-Intervention Verification Assessment (3 of 3 Passed)
                        </h5>
                      </div>
                      <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-lg border border-emerald-200 shrink-0">
                        Threshold: ≥ 75% Met
                      </span>
                    </div>

                    {/* Question & Code Verification Preview */}
                    <div className="bg-[#FDFBF7] border border-[#E6DFD3] rounded-xl p-3.5 space-y-2.5">
                      <div className="flex justify-between items-center text-[10px]">
                        <span className="font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                          ✓ Verified: Microdata Ingestion
                        </span>
                        <span className="text-[#64748B]">Official Citation: MoSPI NSS 78th Handbook</span>
                      </div>

                      {/* Code Snippet Box */}
                      <div className="bg-[#0D1117] text-emerald-400 p-3 rounded-lg font-mono text-[11px] overflow-x-auto space-y-1">
                        <div className="text-slate-400"># Verified MoSPI NSS fixed-width ingestion</div>
                        <div>import pandas as pd</div>
                        <div>colspecs = [(0, 3), (3, 8), (8, 16), (16, 24)]</div>
                        <div>df = pd.read_fwf(&apos;nss_78_survey.dat&apos;, colspecs=colspecs)</div>
                      </div>

                      <div className="bg-emerald-50/70 p-2.5 rounded-lg border border-emerald-200 text-xs text-emerald-800">
                        <strong>Pedagogical Root Cause:</strong> read_fwf directly accepts colspecs tuples matching MoSPI record formats without data loss or memory bloat.
                      </div>
                    </div>
                  </div>
                )}

                {/* STAGE 7 VISUAL MOCKUP */}
                {previewStep === 7 && (
                  <div className="space-y-4">
                    {/* Header with Hash */}
                    <div className="bg-gradient-to-r from-emerald-600 via-teal-600 to-[#264092] text-white rounded-xl p-4 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="space-y-1">
                        <span className="px-2 py-0.5 rounded-full bg-white/20 text-[9px] font-bold uppercase tracking-wider">
                          Permanent Competency Elevation
                        </span>
                        <h5 className="text-base font-bold font-editorial text-white">
                          Evidence Passport Minted · Level 3 Practitioner
                        </h5>
                        <div className="inline-flex items-center gap-1.5 font-mono text-[11px] text-amber-300 bg-white/10 px-2.5 py-1 rounded-md">
                          <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
                          <span>Audit Hash: VD-KMY-2026-0842-57CB4935</span>
                        </div>
                      </div>
                      <div className="bg-white/15 p-2 rounded-xl border border-white/20 text-center shrink-0">
                        <div className="text-xl font-bold font-editorial text-white">+12% Growth</div>
                        <div className="text-[9px] uppercase font-bold text-white/80">74% → 86%</div>
                      </div>
                    </div>

                    {/* Mini Official Certificate Card */}
                    <div className="bg-white border-2 border-[#264092]/30 rounded-xl p-4 shadow-xs text-center space-y-2 bg-[#FDFBF7]">
                      <div className="flex justify-between items-center text-[10px] text-[#64748B] border-b border-[#E6DFD3] pb-2">
                        <span className="font-bold text-[#264092]">Government of India · MoSPI</span>
                        <span className="font-mono">NSSTA-KMY-2026-9041</span>
                      </div>
                      <div className="w-8 h-8 rounded-full bg-[#FFF4EC] text-[#F37023] flex items-center justify-center mx-auto border border-[#F37023]/30">
                        <Award className="w-5 h-5" />
                      </div>
                      <h6 className="text-xs font-bold font-editorial text-[#1A2233]">
                        Certificate of Competency Advancement
                      </h6>
                      <p className="text-[11px] text-[#475569]">
                        Awarded to <strong>Ananya Sharma</strong> for verified operational mastery in <strong>Python & Modern Statistical Computing</strong>.
                      </p>
                      <div className="pt-2 border-t border-[#E6DFD3] flex justify-between items-center text-[10px]">
                        <span className="text-emerald-700 font-bold">Official Verified Credential</span>
                        <span className="text-[#64748B]">Director, NSSTA</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Mini Helper Footer */}
              <div className="flex items-center justify-between text-xs text-[#64748B] pt-1 px-1">
                <span>Click any dot to inspect its visual reference, or open it directly in the pipeline.</span>
                <button
                  type="button"
                  onClick={() => {
                    setCurrentStep(previewStep);
                    setPreviewStep(null);
                  }}
                  className="text-[#264092] font-semibold hover:underline flex items-center gap-1 cursor-pointer"
                >
                  <span>Go to Stage {previewStep}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Global Toast / Error Alert */}
      {errorMessage && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-center gap-3 text-red-700 text-xs animate-in fade-in">
          <AlertTriangle className="w-4 h-4 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* ========================================================================= */}
      {/* STAGE 1: OFFICIAL PROFILE                                                 */}
      {/* ========================================================================= */}
      {currentStep === 1 && profileData && (
        <div className="space-y-6 animate-in fade-in duration-300">
          {/* Civil Servant Identity Banner */}
          <div className="bg-gradient-to-r from-[#264092] via-[#1F3375] to-[#162553] text-white rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-[radial-gradient(circle_at_center,rgba(243,112,35,0.25)_0,transparent_70%)] pointer-events-none" />

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
              <div className="space-y-2">
                <div className="flex items-center gap-2.5 flex-wrap">
                  <span className="px-3 py-1 rounded-full bg-white/15 backdrop-blur-md text-xs font-semibold text-white border border-white/20">
                    {profileData.official.cadre}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-[#F37023] text-xs font-bold text-white shadow-xs">
                    Batch {profileData.official.batch}
                  </span>
                  <span className="text-xs text-white/80">
                    ID: {profileData.official.employee_id}
                  </span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-bold font-editorial tracking-tight text-white">
                  {profileData.official.name}
                </h2>
                <p className="text-xs sm:text-sm text-white/80 font-sans">
                  {profileData.official.designation} · {profileData.official.division} · {profileData.official.ministry}
                </p>
                <p className="text-xs text-white/60">
                  Station: {profileData.official.station} · Karmayogi Portal ID: {profileData.official.karmayogi_id}
                </p>
              </div>

              {/* High-Level Score Badges */}
              <div className="flex items-center gap-4 shrink-0 bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/15">
                <div className="text-center px-3 border-r border-white/20">
                  <div className="text-2xl sm:text-3xl font-bold text-[#F37023] font-editorial">
                    {profileData.official.overall_proficiency}%
                  </div>
                  <div className="text-[10px] uppercase font-bold text-white/70 tracking-wider">
                    Proficiency
                  </div>
                </div>
                <div className="text-center px-3 border-r border-white/20">
                  <div className="text-2xl sm:text-3xl font-bold text-emerald-400 font-editorial">
                    {profileData.official.peer_percentile}
                  </div>
                  <div className="text-[10px] uppercase font-bold text-white/70 tracking-wider">
                    Peer Rank
                  </div>
                </div>
                <div className="text-center px-3">
                  <div className="text-2xl sm:text-3xl font-bold text-amber-300 font-editorial">
                    {profileData.official.promotion_readiness_pct}%
                  </div>
                  <div className="text-[10px] uppercase font-bold text-white/70 tracking-wider">
                    Cadre Target
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Cadre Benchmark Standards Notice */}
          <div className="bg-[#FFF4EC] border border-[#F37023]/25 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3.5">
              <div className="w-9 h-9 rounded-xl bg-[#F37023] text-white flex items-center justify-center shrink-0 shadow-xs">
                <Workflow className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-[#1A2233]">
                  Cadre Requirements: {profileData.cadre_standards.cadre}
                </h4>
                <p className="text-xs text-[#64748B] mt-0.5">
                  SSS Benchmark baseline is {profileData.cadre_standards.default_benchmark}%, while ISS Promotion Fast-Track requires {profileData.cadre_standards.promotion_target}%. An automated diagnostic assessment will measure your exact operational baseline.
                </p>
              </div>
            </div>

            <button
              onClick={() => {
                markStepComplete(1);
                setCurrentStep(2);
              }}
              className="px-5 py-2.5 rounded-xl bg-[#264092] hover:bg-[#1F3375] text-white text-xs font-semibold flex items-center gap-2 shrink-0 shadow-md transition-all duration-200 hover:scale-105"
            >
              <span>Step 2: Begin Competency Assessment</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Baseline Competencies Constellation Grid */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold font-editorial text-[#1A2233]">
                Current Baseline Competencies (Pre-Intervention)
              </h3>
              <span className="text-xs font-medium text-[#64748B]">
                6 MoSPI Core Dimensions Aligned
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {profileData.competencies.map((comp) => {
                const isUnder = comp.current_score < comp.benchmark_score;
                return (
                  <div
                    key={comp.id}
                    className="bg-white rounded-2xl border border-[#E6DFD3] p-5 shadow-editorial hover:border-[#264092]/40 transition-all duration-200 flex flex-col justify-between"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-[#EEF2FB] text-[#264092]">
                          FRAC Level {comp.frac_level}
                        </span>
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                            comp.status === 'Target Met'
                              ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                              : isUnder
                              ? 'bg-red-50 text-red-700 border border-red-200'
                              : 'bg-amber-50 text-amber-700 border border-amber-200'
                          }`}
                        >
                          {comp.status}
                        </span>
                      </div>

                      <h4 className="text-sm font-bold text-[#1A2233]">{comp.name}</h4>
                      <p className="text-xs text-[#64748B] line-clamp-2 leading-relaxed">
                        {comp.description}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[#F1F5F9] mt-4 space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-[#64748B]">Current: <strong className="text-[#1A2233]">{comp.current_score}%</strong></span>
                        <span className="text-[#64748B]">Target: <strong className="text-[#264092]">{comp.target_score}%</strong></span>
                      </div>
                      <div className="w-full h-2 bg-[#EEF2F6] rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${
                            comp.current_score >= comp.target_score
                              ? 'bg-emerald-500'
                              : comp.current_score >= comp.benchmark_score
                              ? 'bg-[#264092]'
                              : 'bg-[#F37023]'
                          }`}
                          style={{ width: `${comp.current_score}%` }}
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* STAGE 2: COMPETENCY ASSESSMENT (DIAGNOSTIC - DYNAMIC DIFFICULTY LADDER)   */}
      {/* ========================================================================= */}
      {currentStep === 2 && diagnosticQuestions.length > 0 && (
        <div className="space-y-6 animate-in fade-in duration-300">
          {/* Header Card with Intelligent Adaptive Engine Status */}
          <div className="bg-white rounded-2xl border border-[#E6DFD3] p-5 sm:p-6 shadow-editorial space-y-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#FFF4EC] text-[#F37023] text-[10px] font-bold uppercase tracking-wider border border-[#F37023]/20 flex items-center gap-1">
                    <BrainCircuit className="w-3 h-3 text-[#F37023]" />
                    Stage 2: Intelligent Pre-Assessment
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#EEF2FB] text-[#264092] text-[10px] font-bold uppercase tracking-wider border border-[#264092]/20 flex items-center gap-1">
                    <Zap className="w-3 h-3 text-[#F37023]" />
                    Dynamic Difficulty Escalation (CAT / IRT)
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold font-editorial text-[#1A2233] mt-1.5">
                  MoSPI Operational Competency Diagnostic
                </h3>
                <p className="text-xs sm:text-sm text-[#64748B] mt-0.5 max-w-3xl">
                  Question difficulty escalates dynamically with every problem (45% → 62% → 78% → 86% → 94%) to stress-test your operational ceiling and uncover specific procedural failure modes.
                </p>
              </div>

              {/* Question Quick Selector */}
              <div className="flex items-center gap-2 flex-wrap bg-[#FAF8F5] p-2 rounded-xl border border-[#E6DFD3] shrink-0">
                <span className="text-[10px] font-bold text-[#64748B] uppercase tracking-wider px-1">Tiers:</span>
                {diagnosticQuestions.map((q, idx) => {
                  const ladder = ADAPTIVE_DIFFICULTY_LADDER[idx] || { difficultyPercent: 50 + idx * 10, shortLevel: `L${idx + 1}` };
                  const isAnswered = diagnosticAnswers[q.id] !== undefined;
                  const isActive = activeDiagnosticIdx === idx;

                  return (
                    <button
                      key={q.id}
                      onClick={() => setActiveDiagnosticIdx(idx)}
                      className={`px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all flex flex-col items-center min-w-[44px] ${
                        isActive
                          ? 'bg-[#F37023] text-white shadow-md scale-105 ring-2 ring-[#F37023]/30'
                          : isAnswered
                          ? 'bg-[#264092] text-white'
                          : 'bg-white text-[#264092] border border-[#E2E8F0] hover:border-[#264092]/40'
                      }`}
                      title={`${ladder.shortLevel} (${ladder.difficultyPercent}% Difficulty)`}
                    >
                      <span>Q{idx + 1}</span>
                      <span className="text-[9px] font-normal opacity-90">{ladder.difficultyPercent}%</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Dynamic Difficulty Progression Stepper Bar */}
            <div className="pt-3 border-t border-[#F1F5F9]">
              <div className="flex items-center justify-between text-xs mb-2">
                <span className="font-bold text-[#1A2233] flex items-center gap-1.5">
                  <TrendingUp className="w-3.5 h-3.5 text-[#F37023]" />
                  Cognitive Ladder Progression (Increasing Complexity Curve):
                </span>
                <span className="text-[11px] font-bold text-[#264092] bg-[#EEF2FB] px-2 py-0.5 rounded-md">
                  Active Probe: {ADAPTIVE_DIFFICULTY_LADDER[activeDiagnosticIdx]?.shortLevel || `Question ${activeDiagnosticIdx + 1}`} ({ADAPTIVE_DIFFICULTY_LADDER[activeDiagnosticIdx]?.difficultyPercent || 50}%)
                </span>
              </div>

              {/* Visual 5-Step Escalation Bar */}
              <div className="grid grid-cols-1 sm:grid-cols-5 gap-2">
                {ADAPTIVE_DIFFICULTY_LADDER.map((stepItem, sIdx) => {
                  const isCurrent = activeDiagnosticIdx === sIdx;
                  const isPast = activeDiagnosticIdx > sIdx;
                  const isAnswered = diagnosticAnswers[stepItem.qId] !== undefined;

                  return (
                    <div
                      key={stepItem.qId}
                      onClick={() => setActiveDiagnosticIdx(sIdx)}
                      className={`cursor-pointer rounded-xl p-2.5 border transition-all ${
                        isCurrent
                          ? 'bg-[#FFF9F5] border-[#F37023] ring-2 ring-[#F37023]/25 shadow-xs'
                          : isPast || isAnswered
                          ? 'bg-[#F8FAFC] border-[#CBD5E1]'
                          : 'bg-white border-[#E2E8F0] opacity-80 hover:opacity-100'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1 mb-1">
                        <span className={`text-[10px] font-bold uppercase tracking-wider ${
                          isCurrent ? 'text-[#F37023]' : 'text-[#64748B]'
                        }`}>
                          Tier {sIdx + 1}
                        </span>
                        <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${stepItem.badgeClass}`}>
                          {stepItem.difficultyPercent}%
                        </span>
                      </div>
                      <div className="text-xs font-bold text-[#1A2233] truncate">
                        {stepItem.shortTitle}
                      </div>
                      <div className="w-full bg-[#EEF2F6] h-1.5 rounded-full overflow-hidden mt-2">
                        <div
                          className={`h-full transition-all duration-300 ${stepItem.barClass}`}
                          style={{ width: `${stepItem.difficultyPercent}%` }}
                        />
                      </div>
                      <div className="text-[10px] text-[#64748B] mt-1 truncate">
                        {isAnswered ? 'Answered ✓' : isCurrent ? 'Active Probe ⚡' : 'Calibrated Next'}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Active Question Card */}
          {(() => {
            const currentQ = diagnosticQuestions[activeDiagnosticIdx];
            if (!currentQ) return null;
            const currentLadder = ADAPTIVE_DIFFICULTY_LADDER[activeDiagnosticIdx] || {
              level: 'Level ' + (activeDiagnosticIdx + 1),
              shortLevel: 'Level ' + (activeDiagnosticIdx + 1),
              difficultyPercent: 45 + activeDiagnosticIdx * 12,
              tag: currentQ.skill,
              barClass: 'bg-[#264092]',
              badgeClass: 'bg-[#EEF2FB] text-[#264092] border-[#264092]/20',
              shortTitle: currentQ.skill,
              cognitiveFocus: currentQ.context || 'Field Assessment',
            };
            const nextLadder = activeDiagnosticIdx < diagnosticQuestions.length - 1
              ? ADAPTIVE_DIFFICULTY_LADDER[activeDiagnosticIdx + 1]
              : null;
            const isAnswered = diagnosticAnswers[currentQ.id] !== undefined;

            return (
              <div className="bg-white rounded-2xl border border-[#E6DFD3] p-6 sm:p-8 shadow-editorial space-y-6">
                {/* Question Difficulty & Domain Header */}
                <div className="flex items-center justify-between gap-4 flex-wrap pb-4 border-b border-[#F1F5F9]">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="px-3 py-1 rounded-full bg-[#EEF2FB] text-[#264092] text-xs font-bold">
                      {currentQ.domain}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-[#F5F2EB] text-[#475569] text-xs font-semibold">
                      {currentQ.skill}
                    </span>
                    <span className={`px-3 py-1 rounded-full text-xs font-bold border ${currentLadder.badgeClass} flex items-center gap-1`}>
                      <Zap className="w-3 h-3 text-[#F37023]" />
                      {currentLadder.level} ({currentLadder.difficultyPercent}% Difficulty)
                    </span>
                  </div>

                  <div className="flex items-center gap-2 text-xs font-semibold text-[#64748B]">
                    <span>Item {activeDiagnosticIdx + 1} of {diagnosticQuestions.length}</span>
                    {nextLadder && (
                      <span className="text-[#F37023] font-bold flex items-center gap-1 bg-[#FFF4EC] px-2 py-0.5 rounded">
                        <span>Escalates to {nextLadder.difficultyPercent}%</span>
                        <ArrowRight className="w-3 h-3" />
                      </span>
                    )}
                  </div>
                </div>

                {/* Real-Time Difficulty Metric Bar */}
                <div className="bg-[#FAF8F5] border border-[#E6DFD3] rounded-xl p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                  <div className="flex items-center gap-2">
                    <Activity className="w-4 h-4 text-[#F37023]" />
                    <span className="font-bold text-[#1A2233]">Probing Cognitive Ceiling:</span>
                    <span className="text-[#475569]">{currentLadder.cognitiveFocus}</span>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-[11px] font-bold text-[#264092]">Difficulty Meter: {currentLadder.difficultyPercent}%</span>
                    <div className="w-24 bg-[#E2E8F0] h-2 rounded-full overflow-hidden">
                      <div className={`h-full ${currentLadder.barClass}`} style={{ width: `${currentLadder.difficultyPercent}%` }} />
                    </div>
                  </div>
                </div>

                {/* Question Context & Prompt */}
                {currentQ.context && (
                  <div className="bg-[#F5F2EB]/60 border border-[#E6DFD3] rounded-xl p-4 text-xs sm:text-sm text-[#475569] leading-relaxed">
                    <strong className="text-[#1A2233] block mb-1">Cadre Field Context:</strong>
                    {currentQ.context}
                  </div>
                )}

                <h4 className="text-base sm:text-lg font-bold font-editorial text-[#1A2233] leading-snug">
                  {currentQ.question}
                </h4>

                {/* Options List */}
                <div className="space-y-3">
                  {currentQ.options.map((opt, optIdx) => {
                    const isSelected = diagnosticAnswers[currentQ.id] === optIdx;

                    return (
                      <div
                        key={optIdx}
                        onClick={() => {
                          setDiagnosticAnswers((prev) => ({ ...prev, [currentQ.id]: optIdx }));
                        }}
                        className={`p-4 rounded-xl border transition-all duration-200 flex items-center justify-between gap-3 cursor-pointer group ${
                          isSelected
                            ? 'bg-[#EEF2FB] border-[#264092] ring-2 ring-[#264092]/20'
                            : 'bg-white border-[#E2E8F0] hover:border-[#CBD5E1]'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs transition-colors ${
                              isSelected
                                ? 'bg-[#264092] text-white'
                                : 'bg-[#EEF2F6] text-[#64748B] group-hover:bg-[#E2E8F0]'
                            }`}
                          >
                            {String.fromCharCode(65 + optIdx)}
                          </div>
                          <span
                            className={`text-xs sm:text-sm ${
                              isSelected ? 'font-bold text-[#264092]' : 'text-[#1A2233]'
                            }`}
                          >
                            {opt}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Adaptive Calibration Feedback Banner */}
                {isAnswered && (
                  <div className="bg-[#EEF2FB]/70 border border-[#264092]/20 rounded-xl p-3 text-xs text-[#264092] flex items-center justify-between gap-2 animate-in fade-in duration-200">
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-[#F37023]" />
                      <span>
                        <strong>Response Registered.</strong> Adaptive IRT engine calibrated — difficulty will escalate to{' '}
                        <strong>
                          {nextLadder ? `${nextLadder.shortLevel} (${nextLadder.difficultyPercent}%)` : 'Skill Gap Engine evaluation'}
                        </strong>{' '}
                        to probe boundary limits.
                      </span>
                    </div>
                    <span className="text-[10px] font-bold text-[#0D6B3C] bg-[#EBF7ED] px-2 py-0.5 rounded shrink-0">
                      IRT Calibrated
                    </span>
                  </div>
                )}

                {/* Bottom Navigation Buttons */}
                <div className="flex items-center justify-between pt-4 border-t border-[#F1F5F9] gap-4">
                  <button
                    disabled={activeDiagnosticIdx === 0}
                    onClick={() => setActiveDiagnosticIdx((prev) => Math.max(0, prev - 1))}
                    className="px-4 py-2 rounded-xl border border-[#E2E8F0] text-xs font-semibold text-[#64748B] disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[#F8FAFC]"
                  >
                    Previous
                  </button>

                  <div className="flex items-center gap-3">
                    {activeDiagnosticIdx < diagnosticQuestions.length - 1 ? (
                      <button
                        onClick={() => setActiveDiagnosticIdx((prev) => prev + 1)}
                        className="px-5 py-2.5 rounded-xl bg-[#264092] hover:bg-[#1F3375] text-white text-xs font-semibold flex items-center gap-1.5 shadow-xs transition-all hover:scale-105"
                      >
                        <span>Escalate to Next Difficulty Tier</span>
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    ) : (
                      <button
                        onClick={handleRunSkillGapEngine}
                        disabled={isDiagnosticSubmitting}
                        className="px-6 py-2.5 rounded-xl bg-[#F37023] hover:bg-[#D3540F] text-white text-xs font-semibold flex items-center gap-2 shadow-md transition-all hover:scale-105"
                      >
                        <Sparkles className="w-4 h-4" />
                        <span>{isDiagnosticSubmitting ? 'Evaluating Gaps...' : 'Step 3: Analyze with Skill Gap Engine'}</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })()}
        </div>
      )}

      {/* ========================================================================= */}
      {/* STAGE 3: SKILL GAP ENGINE                                                 */}
      {/* ========================================================================= */}
      {currentStep === 3 && gapResults && (
        <div className="space-y-6 animate-in fade-in duration-300">
          {/* Critical Gap Alert Banner */}
          <div className="bg-gradient-to-r from-red-600 via-rose-600 to-amber-600 text-white rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-white/20 text-xs font-bold uppercase tracking-wider backdrop-blur-md">
                    Diagnosis: High Criticality Gap
                  </span>
                  <span className="text-xs text-white/80">
                    Calculated via Cadre Assessment Rubric
                  </span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold font-editorial tracking-tight text-white">
                  Skill Gap Identified: {gapResults.critical_competency?.competency_name}
                </h2>
                <p className="text-xs sm:text-sm text-white/90 max-w-2xl leading-relaxed">
                  {gapResults.engine_diagnosis}
                </p>
              </div>

              <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20 text-center shrink-0">
                <div className="text-3xl sm:text-4xl font-bold font-editorial text-white">
                  -{gapResults.critical_competency?.gap_amount}%
                </div>
                <div className="text-[10px] uppercase font-bold text-white/80 tracking-wider">
                  Measured Deficit
                </div>
              </div>
            </div>
          </div>

          {/* Intelligent Assessment Difficulty Escalator & Cognitive Ceilings */}
          <div className="bg-white rounded-2xl border border-[#E6DFD3] p-5 sm:p-6 shadow-editorial space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#F1F5F9]">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#EEF2FB] text-[#264092] text-[10px] font-bold uppercase tracking-wider border border-[#264092]/20 flex items-center gap-1">
                    <BrainCircuit className="w-3 h-3 text-[#F37023]" />
                    CAT Cognitive Ceiling Diagnostic
                  </span>
                  <span className="text-xs text-[#0D6B3C] font-semibold bg-[#EBF7ED] px-2 py-0.5 rounded-md">
                    Ceiling Threshold: Level 2 / Level 3
                  </span>
                </div>
                <h3 className="text-base sm:text-lg font-bold font-editorial text-[#1A2233]">
                  Dynamic Difficulty Escalation Trajectory
                </h3>
              </div>
              <p className="text-xs text-[#64748B] sm:text-right max-w-sm">
                How continuously increasing problem difficulty in Stage 2 uncovered the officer’s exact conceptual bottleneck.
              </p>
            </div>

            {/* 5-Tier Trajectory Breakdown */}
            <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
              <div className="bg-[#FAFDFB] border border-emerald-200 rounded-xl p-3 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold text-emerald-700 uppercase tracking-wider">Level 1 (45%)</span>
                  <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-1.5 py-0.5 rounded">Mastered ✓</span>
                </div>
                <div className="text-xs font-bold text-[#1A2233]">Fixed-Width Layout</div>
                <p className="text-[11px] text-[#64748B] leading-snug">
                  Solved NSS fixed-width layout reading using <code className="text-[#264092]">pd.read_fwf(colspecs=...)</code>.
                </p>
              </div>

              <div className="bg-[#FFFDF7] border border-amber-300 rounded-xl p-3 space-y-1.5 ring-1 ring-amber-200">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold text-amber-700 uppercase tracking-wider">Level 2 (62%)</span>
                  <span className="text-[10px] font-bold text-amber-800 bg-amber-100 px-1.5 py-0.5 rounded">Ceiling Hit ⚠️</span>
                </div>
                <div className="text-xs font-bold text-[#1A2233]">PLFS CAPI Validation</div>
                <p className="text-[11px] text-[#64748B] leading-snug">
                  Bottlenecked on vectorized boolean filtering; fell back to slow row iteration.
                </p>
              </div>

              <div className="bg-[#FFF5F5] border border-red-300 rounded-xl p-3 space-y-1.5 ring-1 ring-red-200">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold text-red-700 uppercase tracking-wider">Level 3 (78%)</span>
                  <span className="text-[10px] font-bold text-red-800 bg-red-100 px-1.5 py-0.5 rounded">Critical Deficit ✗</span>
                </div>
                <div className="text-xs font-bold text-[#1A2233]">Complex Variance</div>
                <p className="text-[11px] text-[#64748B] leading-snug">
                  Failed DEFF vs DEFT relationship and effective sample size multiplier formulation.
                </p>
              </div>

              <div className="bg-[#FFF5F5] border border-red-200 rounded-xl p-3 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold text-red-700 uppercase tracking-wider">Level 3+ (86%)</span>
                  <span className="text-[10px] font-bold text-red-800 bg-red-100 px-1.5 py-0.5 rounded">Deficit ✗</span>
                </div>
                <div className="text-xs font-bold text-[#1A2233]">Secondary Suppression</div>
                <p className="text-[11px] text-[#64748B] leading-snug">
                  Overlooked marginal total deduction risk under UN-NQAF confidentiality principles.
                </p>
              </div>

              <div className="bg-[#FAF8F5] border border-[#E6DFD3] rounded-xl p-3 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold text-purple-700 uppercase tracking-wider">Level 4 (94%)</span>
                  <span className="text-[10px] font-bold text-purple-800 bg-purple-100 px-1.5 py-0.5 rounded">Misconception ✗</span>
                </div>
                <div className="text-xs font-bold text-[#1A2233]">Jevons Price Axioms</div>
                <p className="text-[11px] text-[#64748B] leading-snug">
                  Defaulted to arithmetic mean (Carli) rather than axiomatic geometric mean (Jevons).
                </p>
              </div>
            </div>

            <div className="bg-[#FAF8F5] border border-[#E6DFD3] rounded-xl p-3 text-xs text-[#475569] flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#F37023] shrink-0" />
              <span>
                <strong>Intelligent Escalation Impact:</strong> Rather than returning a blunt single percentage, constantly increasing test difficulty isolated the exact algorithmic and mathematical failure boundaries. The iGOT courses in Step 4 are calibrated to lift these specific deficits.
              </span>
            </div>
          </div>

          {/* Action CTA Banner to Step 4 */}
          <div className="bg-white border border-[#E6DFD3] rounded-2xl p-5 shadow-editorial flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <h4 className="text-sm font-bold text-[#1A2233]">
                {gapResults.high_priority_gaps_count} High-Priority Competencies Require Intervention
              </h4>
              <p className="text-xs text-[#64748B]">
                The Skill Gap Engine will now automatically query the verified iGOT Karmayogi catalog to map official modules to resolve these exact deficits.
              </p>
            </div>

            <button
              onClick={handleMapCourses}
              className="px-5 py-2.5 rounded-xl bg-[#F37023] hover:bg-[#D3540F] text-white text-xs font-semibold flex items-center gap-2 shrink-0 shadow-md transition-all hover:scale-105"
            >
              <Sparkles className="w-4 h-4" />
              <span>Step 4: Map Gaps to iGOT Courses</span>
            </button>
          </div>

          {/* Detailed Gap Cards */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold font-editorial text-[#1A2233]">
              Granular Competency Gap Analysis & Misconceptions
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {gapResults.gaps.map((gap) => {
                const isCritical = gap.severity === 'High';

                return (
                  <div
                    key={gap.competency_id}
                    className={`bg-white rounded-2xl border p-5 shadow-editorial transition-all space-y-4 ${
                      isCritical
                        ? 'border-red-300 ring-1 ring-red-200'
                        : 'border-[#E6DFD3]'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <span
                            className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider ${
                              gap.severity === 'High'
                                ? 'bg-red-100 text-red-700'
                                : gap.severity === 'Medium'
                                ? 'bg-amber-100 text-amber-700'
                                : 'bg-emerald-100 text-emerald-700'
                            }`}
                          >
                            {gap.severity} Priority {gap.priority}
                          </span>
                        </div>
                        <h4 className="text-base font-bold text-[#1A2233] mt-1.5 font-editorial">
                          {gap.competency_name}
                        </h4>
                      </div>

                      <div className="text-right shrink-0">
                        <span className="text-xs font-semibold text-[#64748B]">Gap:</span>
                        <div
                          className={`text-lg font-bold font-editorial ${
                            isCritical ? 'text-red-600' : 'text-[#264092]'
                          }`}
                        >
                          {gap.gap_amount > 0 ? `-${gap.gap_amount}%` : 'Target Met'}
                        </div>
                      </div>
                    </div>

                    {/* Score Compare Bar */}
                    <div className="space-y-1.5 bg-[#F5F2EB]/50 p-3 rounded-xl border border-[#E6DFD3]">
                      <div className="flex justify-between text-xs">
                        <span className="text-[#64748B]">Assessed Score: <strong>{gap.assessed_score}%</strong></span>
                        <span className="text-[#64748B]">Cadre Target: <strong>{gap.target_score}%</strong></span>
                      </div>
                      <div className="w-full h-2 bg-[#EEF2F6] rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${
                            isCritical ? 'bg-red-500' : 'bg-[#264092]'
                          }`}
                          style={{ width: `${gap.assessed_score}%` }}
                        />
                      </div>
                    </div>

                    {/* Detected Misconceptions */}
                    {gap.misconceptions && gap.misconceptions.length > 0 && (
                      <div className="space-y-1.5 pt-2">
                        <span className="text-[11px] font-bold text-[#475569] uppercase tracking-wider block">
                          Diagnosed Misconceptions:
                        </span>
                        <ul className="space-y-1">
                          {gap.misconceptions.map((misc, idx) => (
                            <li
                              key={idx}
                              className="text-xs text-red-700 flex items-start gap-1.5 bg-red-50/60 p-2 rounded-lg border border-red-100"
                            >
                              <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5 text-red-600" />
                              <span>{misc}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* STAGE 4: iGOT COURSE MAPPING                                              */}
      {/* ========================================================================= */}
      {currentStep === 4 && courseMapping && (
        <div className="space-y-6 animate-in fade-in duration-300">
          <div className="bg-white rounded-2xl border border-[#E6DFD3] p-6 shadow-editorial flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="px-2.5 py-0.5 rounded-full bg-[#EEF2FB] text-[#264092] text-[10px] font-bold uppercase tracking-wider">
                Stage 4: Verified Curriculum
              </span>
              <h3 className="text-xl font-bold font-editorial text-[#1A2233] mt-1">
                iGOT Karmayogi Course Alignment
              </h3>
              <p className="text-xs text-[#64748B]">
                {courseMapping.mapped_courses_count} official courses mapped directly to close your measured competency deficits ({courseMapping.total_duration_hours} total hours · {courseMapping.total_karma_points} Karma points).
              </p>
            </div>

            <button
              onClick={handleGenerateLearningPath}
              className="px-5 py-2.5 rounded-xl bg-[#264092] hover:bg-[#1F3375] text-white text-xs font-semibold flex items-center gap-2 shadow-md transition-all hover:scale-105"
            >
              <span>Step 5: Generate Learning Path</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Course Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {courseMapping.mapped_courses.map((course) => {
              const isEnrolled = enrolledCourseIds.includes(course.id);

              return (
                <div
                  key={course.id}
                  className="bg-white rounded-2xl border border-[#E6DFD3] p-6 shadow-editorial hover:border-[#264092]/50 transition-all flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-2 py-0.5 rounded-md bg-[#EEF2FB] text-[#264092] text-[10px] font-mono font-bold">
                        {course.igot_course_id}
                      </span>
                      <span className="text-[10px] font-bold text-[#F37023] bg-[#FFF4EC] px-2 py-0.5 rounded-full">
                        +{course.karma_points} Karma Pts
                      </span>
                    </div>

                    <h4 className="text-base font-bold font-editorial text-[#1A2233] leading-snug">
                      {course.title}
                    </h4>

                    <p className="text-xs text-[#64748B]">
                      Provider: <strong className="text-[#1A2233]">{course.provider}</strong>
                    </p>

                    {/* Mapping Rationale Callout */}
                    <div className="bg-[#EEF2FB]/60 border border-[#264092]/15 rounded-xl p-3 text-xs text-[#264092] leading-relaxed">
                      <strong className="block text-[#1A2233] mb-0.5">Deficit Addressed:</strong>
                      {course.match_reason}
                    </div>

                    {/* Learning Outcomes */}
                    <div className="space-y-1.5 pt-1">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
                        Competencies Target:
                      </span>
                      <ul className="space-y-1">
                        {course.learning_outcomes.map((lo, idx) => (
                          <li key={idx} className="text-xs text-[#475569] flex items-center gap-1.5">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                            <span>{lo}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Bottom Metadata & Links */}
                  <div className="pt-4 border-t border-[#F1F5F9] flex items-center justify-between gap-3">
                    <span className="text-xs text-[#64748B] flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {course.duration}
                    </span>

                    <div className="flex items-center gap-2">
                      <a
                        href={course.official_url}
                        target="_blank"
                        rel="noreferrer"
                        className="p-2 rounded-lg border border-[#E2E8F0] hover:bg-[#EEF2FB] text-[#264092] transition-colors"
                        title="View on official iGOT Portal"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>

                      <button
                        onClick={() => {
                          setEnrolledCourseIds((prev) =>
                            prev.includes(course.id) ? prev.filter((id) => id !== course.id) : [...prev, course.id]
                          );
                        }}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                          isEnrolled
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-300'
                            : 'bg-[#F37023] text-white hover:bg-[#D3540F]'
                        }`}
                      >
                        {isEnrolled ? 'Enrolled ✓' : 'Enroll on iGOT'}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* STAGE 5: PERSONALIZED LEARNING PATH                                       */}
      {/* ========================================================================= */}
      {currentStep === 5 && learningPath && (
        <div className="space-y-6 animate-in fade-in duration-300">
          {/* Progress Overview Banner */}
          <div className="bg-white rounded-2xl border border-[#E6DFD3] p-6 shadow-editorial flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-1">
              <span className="px-2.5 py-0.5 rounded-full bg-[#FFF4EC] text-[#F37023] text-[10px] font-bold uppercase tracking-wider">
                Stage 5: Phased Curriculum
              </span>
              <h3 className="text-xl font-bold font-editorial text-[#1A2233]">
                {learningPath.title}
              </h3>
              <p className="text-xs text-[#64748B]">
                {learningPath.completed_modules} of {learningPath.total_modules} Modules Completed ({learningPath.total_hours} total effort).
              </p>
            </div>

            <div className="flex items-center gap-5 w-full md:w-auto">
              <div className="w-full md:w-48 space-y-1.5">
                <div className="flex justify-between text-xs font-bold text-[#1A2233]">
                  <span>Progress</span>
                  <span className="text-[#264092]">{learningPath.overall_progress_pct}%</span>
                </div>
                <div className="w-full h-2.5 bg-[#EEF2F6] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#264092] rounded-full transition-all duration-500"
                    style={{ width: `${learningPath.overall_progress_pct}%` }}
                  />
                </div>
              </div>

              <button
                onClick={handleLoadVerification}
                disabled={!learningPath.readiness_for_verification}
                className="px-5 py-2.5 rounded-xl bg-[#F37023] hover:bg-[#D3540F] text-white text-xs font-semibold flex items-center gap-2 shrink-0 shadow-md transition-all hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <span>Step 6: Take Verification Assessment</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Phased Roadmap Modules */}
          <div className="space-y-6">
            {learningPath.phases.map((phase, pIdx) => (
              <div
                key={phase.phase_number}
                className="bg-white rounded-2xl border border-[#E6DFD3] shadow-editorial overflow-hidden"
              >
                {/* Phase Header */}
                <div className="p-5 bg-[#F5F2EB]/60 border-b border-[#E6DFD3] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-[#264092] text-white flex items-center justify-center font-bold text-xs">
                      {phase.phase_number}
                    </div>
                    <div>
                      <h4 className="text-base font-bold font-editorial text-[#1A2233]">
                        {phase.title}
                      </h4>
                      <p className="text-xs text-[#64748B]">{phase.subtitle}</p>
                    </div>
                  </div>
                  <span className="text-xs text-[#64748B] flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" /> {phase.duration}
                  </span>
                </div>

                {/* Modules in this Phase */}
                <div className="p-5 space-y-3">
                  <p className="text-xs text-[#475569] leading-relaxed mb-3">
                    {phase.description}
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {phase.modules.map((m) => (
                      <div
                        key={m.id}
                        onClick={() => handleToggleModule(pIdx, m.id)}
                        className={`p-4 rounded-xl border transition-all duration-200 cursor-pointer flex flex-col justify-between space-y-2 group ${
                          m.completed
                            ? 'bg-[#EEF2FB]/50 border-[#264092]/30'
                            : 'bg-white border-[#E2E8F0] hover:border-[#CBD5E1]'
                        }`}
                      >
                        <div className="space-y-1.5">
                          <div className="flex items-center justify-between">
                            <span
                              className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md ${
                                m.type === 'lab'
                                  ? 'bg-amber-100 text-amber-800'
                                  : m.type === 'quiz'
                                  ? 'bg-purple-100 text-purple-800'
                                  : 'bg-blue-100 text-blue-800'
                              }`}
                            >
                              {m.type} · {m.duration}
                            </span>
                            <CheckCircle2
                              className={`w-4 h-4 transition-colors ${
                                m.completed ? 'text-[#264092]' : 'text-[#CBD5E1] group-hover:text-[#94A3B8]'
                              }`}
                            />
                          </div>
                          <h5 className="text-xs font-bold text-[#1A2233] group-hover:text-[#264092]">
                            {m.title}
                          </h5>
                          <p className="text-[11px] text-[#64748B] leading-relaxed">
                            {m.concept}
                          </p>
                        </div>

                        <div className="pt-2 text-[10px] font-semibold text-[#264092]">
                          {m.completed ? 'Completed ✓ (Click to toggle)' : 'Click to complete module'}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* STAGE 6: VERIFICATION ASSESSMENT (POST-LEARNING - ELEVATED MASTERY)       */}
      {/* ========================================================================= */}
      {currentStep === 6 && verificationQuestions.length > 0 && (
        <div className="space-y-6 animate-in fade-in duration-300">
          {/* Header Card with Intelligent Mastery Verification */}
          <div className="bg-white rounded-2xl border border-[#E6DFD3] p-5 sm:p-6 shadow-editorial space-y-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold uppercase tracking-wider border border-emerald-300 flex items-center gap-1">
                    <ShieldCheck className="w-3 h-3 text-emerald-600" />
                    Stage 6: Post-Intervention Verification
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#EEF2FB] text-[#264092] text-[10px] font-bold uppercase tracking-wider border border-[#264092]/20 flex items-center gap-1">
                    <Zap className="w-3 h-3 text-[#F37023]" />
                    Elevated Difficulty Tier (Level 3 & Level 4 Mastery)
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold font-editorial text-[#1A2233] mt-1.5">
                  Cadre Mastery Verification Assessment
                </h3>
                <p className="text-xs sm:text-sm text-[#64748B] mt-0.5 max-w-3xl">
                  Explicitly testing previously deficient competencies at elevated operational difficulty to verify that the officer has surmounted the cognitive bottleneck diagnosed in Stage 2.
                </p>
              </div>

              {/* Question Selector Palette */}
              <div className="flex items-center gap-2 flex-wrap bg-[#FAF8F5] p-2 rounded-xl border border-[#E6DFD3] shrink-0">
                <span className="text-[10px] font-bold text-[#64748B] uppercase tracking-wider px-1">Mastery:</span>
                {verificationQuestions.map((q, idx) => (
                  <button
                    key={q.id}
                    onClick={() => setActiveVerifIdx(idx)}
                    className={`w-9 h-9 rounded-lg text-xs font-bold transition-all flex flex-col items-center justify-center ${
                      activeVerifIdx === idx
                        ? 'bg-[#F37023] text-white scale-105 shadow-md ring-2 ring-[#F37023]/30'
                        : verificationAnswers[q.id] !== undefined
                        ? 'bg-[#264092] text-white'
                        : 'bg-white text-[#264092] border border-[#E2E8F0]'
                    }`}
                    title={`Question ${idx + 1}: Elevated Mastery`}
                  >
                    <span>{idx + 1}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Elevated Difficulty Verification Strip */}
            <div className="pt-3 border-t border-[#F1F5F9]">
              <div className="flex items-center justify-between text-xs mb-2">
                <span className="font-bold text-[#1A2233] flex items-center gap-1.5">
                  <TrendingUp className="w-3.5 h-3.5 text-[#0D6B3C]" />
                  Mastery Verification Calibration (Elevated Cognitive Rigor):
                </span>
                <span className="text-[11px] font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-md">
                  Target Threshold: ≥ 75% for Passport Minting
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-5 gap-2 text-xs">
                {[
                  { title: 'Fixed-Width Slices', level: 'Level 3 Mastery', focus: '0-Indexed intervals' },
                  { title: 'Vectorized Balance', level: 'Level 3 Mastery', focus: 'Float absolute tolerance' },
                  { title: 'DEFF / DEFT Model', level: 'Level 3+ Mastery', focus: 'Complex survey variance' },
                  { title: 'Secondary Suppression', level: 'Level 3+ Mastery', focus: 'Algebraic total protection' },
                  { title: 'Price Index Axioms', level: 'Level 4 Mastery', focus: 'AM-GM geometric inequality' },
                ].map((item, idx) => (
                  <div
                    key={idx}
                    onClick={() => setActiveVerifIdx(idx)}
                    className={`cursor-pointer rounded-xl p-2 border transition-all ${
                      activeVerifIdx === idx
                        ? 'bg-[#EEF2FB] border-[#264092] ring-2 ring-[#264092]/20'
                        : 'bg-[#F8FAFC] border-[#E2E8F0]'
                    }`}
                  >
                    <div className="flex items-center justify-between text-[10px] font-bold">
                      <span className="text-[#264092]">Item {idx + 1}</span>
                      <span className="text-emerald-700 bg-emerald-100 px-1 py-0.2 rounded">{item.level}</span>
                    </div>
                    <div className="font-bold text-[#1A2233] truncate mt-1 text-[11px]">{item.title}</div>
                    <div className="text-[10px] text-[#64748B] truncate">{item.focus}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Verification Active Question Card */}
          {(() => {
            const currentQ = verificationQuestions[activeVerifIdx];
            if (!currentQ) return null;

            return (
              <div className="bg-white rounded-2xl border border-[#E6DFD3] p-6 sm:p-8 shadow-editorial space-y-6">
                <div className="flex items-center justify-between gap-4 flex-wrap pb-4 border-b border-[#F1F5F9]">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="px-3 py-1 rounded-full bg-[#EEF2FB] text-[#264092] text-xs font-bold">
                      Target Skill: {currentQ.skill}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold border border-emerald-200 flex items-center gap-1">
                      <Zap className="w-3 h-3 text-emerald-600" />
                      Elevated Mastery Assessment (Level 3+)
                    </span>
                  </div>
                  <span className="text-xs font-semibold text-[#64748B]">
                    Question {activeVerifIdx + 1} of {verificationQuestions.length}
                  </span>
                </div>

                {currentQ.context && (
                  <div className="bg-[#F5F2EB]/60 border border-[#E6DFD3] rounded-xl p-4 text-xs sm:text-sm text-[#475569] leading-relaxed">
                    <strong className="text-[#1A2233] block mb-1">Scenario:</strong>
                    {currentQ.context}
                  </div>
                )}

                <h4 className="text-base sm:text-lg font-bold font-editorial text-[#1A2233] leading-snug">
                  {currentQ.question}
                </h4>

                {/* Options */}
                <div className="space-y-3">
                  {currentQ.options.map((opt, optIdx) => {
                    const isSelected = verificationAnswers[currentQ.id] === optIdx;

                    return (
                      <div
                        key={optIdx}
                        onClick={() => {
                          setVerificationAnswers((prev) => ({ ...prev, [currentQ.id]: optIdx }));
                        }}
                        className={`p-4 rounded-xl border transition-all duration-200 flex items-center justify-between gap-3 cursor-pointer group ${
                          isSelected
                            ? 'bg-[#EEF2FB] border-[#264092] ring-2 ring-[#264092]/20'
                            : 'bg-white border-[#E2E8F0] hover:border-[#CBD5E1]'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs transition-colors ${
                              isSelected
                                ? 'bg-[#264092] text-white'
                                : 'bg-[#EEF2F6] text-[#64748B] group-hover:bg-[#E2E8F0]'
                            }`}
                          >
                            {String.fromCharCode(65 + optIdx)}
                          </div>
                          <span
                            className={`text-xs sm:text-sm ${
                              isSelected ? 'font-bold text-[#264092]' : 'text-[#1A2233]'
                            }`}
                          >
                            {opt}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Question Navigation & Submit Actions */}
                <div className="flex items-center justify-between pt-4 border-t border-[#F1F5F9] gap-4">
                  <button
                    disabled={activeVerifIdx === 0}
                    onClick={() => setActiveVerifIdx((prev) => Math.max(0, prev - 1))}
                    className="px-4 py-2 rounded-xl border border-[#E2E8F0] text-xs font-semibold text-[#64748B] disabled:opacity-40"
                  >
                    Previous
                  </button>

                  <div className="flex items-center gap-3">
                    {activeVerifIdx < verificationQuestions.length - 1 && (
                      <button
                        onClick={() => setActiveVerifIdx((prev) => prev + 1)}
                        className="px-4 py-2 rounded-xl bg-[#264092] hover:bg-[#1F3375] text-white text-xs font-semibold flex items-center gap-1"
                      >
                        <span>Next</span>
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    )}

                    <button
                      onClick={handleSubmitVerification}
                      disabled={isVerifying}
                      className="px-6 py-2.5 rounded-xl bg-[#10B981] hover:bg-emerald-600 text-white text-xs font-semibold flex items-center gap-2 shadow-md transition-all hover:scale-105"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      <span>{isVerifying ? 'Evaluating...' : 'Submit & Review Verification'}</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })()}

          {/* Verification Results Panel (Evaluations, Explanations, Code Snippets) */}
          {verificationResult && (
            <div className="bg-white rounded-2xl border border-emerald-300 p-6 sm:p-8 shadow-xl space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E2E8F0]">
                <div>
                  <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider">
                    Score: {verificationResult.score}% · {verificationResult.mastery_status}
                  </span>
                  <h3 className="text-xl font-bold font-editorial text-[#1A2233] mt-2">
                    Verified Competency Performance: {verificationResult.correct_count} of {verificationResult.total_questions} Correct
                  </h3>
                </div>

                <button
                  onClick={handleApplyCompetencyUpdate}
                  disabled={isUpdating}
                  className="px-6 py-3 rounded-xl bg-[#264092] hover:bg-[#1F3375] text-white text-xs font-semibold flex items-center gap-2 shadow-lg transition-all hover:scale-105 shrink-0"
                >
                  <Sparkles className="w-4 h-4 text-[#F37023]" />
                  <span>{isUpdating ? 'Updating Passport...' : 'Step 7: Apply Verified Competency Update'}</span>
                </button>
              </div>

              {/* Explanations Accordion */}
              <div className="space-y-4">
                <h4 className="text-sm font-bold text-[#1A2233]">
                  Pedagogical Review & Executable Python Verification
                </h4>

                <div className="space-y-3">
                  {verificationResult.evaluations.map((ev, idx) => (
                    <div
                      key={ev.id}
                      className={`p-4 rounded-xl border space-y-3 ${
                        ev.is_correct ? 'bg-emerald-50/40 border-emerald-200' : 'bg-red-50/40 border-red-200'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-[#1A2233]">
                          Q{idx + 1}: {ev.skill}
                        </span>
                        <span
                          className={`text-xs font-bold px-2 py-0.5 rounded-md ${
                            ev.is_correct ? 'bg-emerald-200 text-emerald-900' : 'bg-red-200 text-red-900'
                          }`}
                        >
                          {ev.is_correct ? 'Correct ✓' : 'Incorrect ✗'}
                        </span>
                      </div>

                      <p className="text-xs text-[#475569] leading-relaxed">
                        {ev.explanation}
                      </p>

                      <div className="text-[11px] text-[#64748B] italic">
                        Citation: {ev.official_citation}
                      </div>

                      {ev.code_snippet && (
                        <div className="bg-[#1E293B] text-emerald-400 p-3 rounded-lg font-mono text-xs overflow-x-auto relative">
                          <button
                            onClick={() => handleCopyHash(ev.code_snippet!)}
                            className="absolute right-2 top-2 p-1 rounded bg-white/10 hover:bg-white/20 text-white"
                            title="Copy Code"
                          >
                            <Copy className="w-3.5 h-3.5" />
                          </button>
                          <pre>{ev.code_snippet}</pre>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ========================================================================= */}
      {/* STAGE 7: COMPETENCY UPDATE & EVIDENCE PASSPORT                             */}
      {/* ========================================================================= */}
      {currentStep === 7 && updateResult && (
        <div className="space-y-8 animate-in fade-in duration-300">
          {/* Triumphant Completion Banner */}
          <div className="bg-gradient-to-r from-[#264092] via-[#1F3375] to-[#0D183B] text-white rounded-3xl p-6 sm:p-10 shadow-2xl relative overflow-hidden text-center">
            <div className="max-w-2xl mx-auto space-y-3 relative z-10">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold uppercase tracking-wider border border-emerald-500/30">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                Competency Breakthrough Verified
              </div>

              <h2 className="text-3xl sm:text-4xl font-editorial font-bold text-white tracking-tight">
                Official Profile & Evidence Passport Updated
              </h2>

              <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
                Congratulations, Officer {profileData?.official.name}! Your post-learning verification has elevated your statistical data engineering proficiency, closed measured gaps, and minted a verifiable Mission Karmayogi credential.
              </p>

              {/* Cryptographic Proof Hash Badge */}
              <div className="pt-2">
                <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-xl border border-white/20 text-xs font-mono text-amber-300">
                  <ShieldCheck className="w-4 h-4 text-amber-400" />
                  <span>Audit Hash: {updateResult.verification_hash}</span>
                  <button
                    onClick={() => handleCopyHash(updateResult.verification_hash)}
                    className="hover:text-white transition-colors"
                    title="Copy Hash"
                  >
                    <Copy className="w-3.5 h-3.5" />
                  </button>
                </div>
                {copySuccess && <div className="text-[11px] text-emerald-400 mt-1">{copySuccess}</div>}
              </div>
            </div>
          </div>

          {/* Before vs After Delta Analytics */}
          <div className="bg-white rounded-2xl border border-[#E6DFD3] p-6 sm:p-8 shadow-editorial space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#F1F5F9]">
              <div>
                <h3 className="text-xl font-bold font-editorial text-[#1A2233]">
                  Before vs. After Competency Trajectory
                </h3>
                <p className="text-xs text-[#64748B]">
                  Continuous longitudinal comparison validating measurable career readiness growth.
                </p>
              </div>

              <div className="flex items-center gap-3">
                <div className="px-3 py-1.5 rounded-xl bg-red-50 text-red-700 text-xs font-bold border border-red-200">
                  Before: {updateResult.overall_proficiency_before}% ({updateResult.frac_level_before})
                </div>
                <div className="text-[#264092] font-bold text-lg">→</div>
                <div className="px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-200">
                  After: {updateResult.overall_proficiency_after}% ({updateResult.frac_level_after})
                </div>
              </div>
            </div>

            {/* Delta Table / Meters */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {updateResult.competency_deltas.map((d) => {
                const isMajor = d.delta >= 20;

                return (
                  <div
                    key={d.competency_id}
                    className="bg-[#FDFBF7] rounded-xl border border-[#E6DFD3] p-4 space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[#1A2233]">
                        {d.competency_id.replace('comp-', '').toUpperCase()}
                      </span>
                      <span
                        className={`text-xs font-bold px-2 py-0.5 rounded-md ${
                          d.delta > 0
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-gray-100 text-gray-700'
                        }`}
                      >
                        {d.delta > 0 ? `+${d.delta}% Growth` : 'Maintained'}
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-xs">
                      <span className="text-[#64748B]">Initial: <strong>{d.before}%</strong></span>
                      <span className="text-emerald-600 font-bold">Verified: {d.after}%</span>
                    </div>

                    <div className="w-full h-2 bg-[#EEF2F6] rounded-full overflow-hidden">
                      <div
                        className="h-full bg-emerald-500 rounded-full transition-all duration-500"
                        style={{ width: `${d.after}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Official Certificate of Competency Advancement */}
          <div className="bg-white rounded-3xl border-2 border-[#264092]/40 p-6 sm:p-10 shadow-2xl relative">
            <div className="border border-[#E6DFD3] rounded-2xl p-6 sm:p-8 bg-[#FDFBF7] space-y-6 text-center">
              <div className="flex justify-between items-center pb-4 border-b border-[#E6DFD3]">
                <div className="text-left">
                  <div className="text-xs font-bold uppercase tracking-wider text-[#264092]">
                    Government of India · MoSPI
                  </div>
                  <div className="text-[10px] text-[#64748B]">
                    National Statistical Systems Training Academy (NSSTA)
                  </div>
                </div>
                <div className="w-12 h-12 rounded-full border border-[#264092]/20 flex items-center justify-center p-1 bg-white shadow-xs">
                  <Award className="w-7 h-7 text-[#F37023]" />
                </div>
                <div className="text-right">
                  <div className="text-xs font-mono font-bold text-[#64748B]">
                    {updateResult.certificate.certificate_id}
                  </div>
                  <div className="text-[10px] text-emerald-600 font-bold">
                    Official Verified Credential
                  </div>
                </div>
              </div>

              <div className="space-y-2 max-w-xl mx-auto">
                <span className="text-xs font-semibold text-[#64748B] uppercase tracking-wider">
                  Certificate of Competency Advancement
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold font-editorial text-[#1A2233]">
                  {updateResult.certificate.recipient_name}
                </h3>
                <p className="text-xs text-[#64748B]">
                  {updateResult.certificate.cadre} · {updateResult.certificate.ministry}
                </p>
                <div className="pt-3">
                  <span className="text-xs text-[#475569]">has demonstrated verified operational mastery in:</span>
                  <div className="text-lg font-bold text-[#264092] font-editorial mt-1">
                    {updateResult.certificate.competency_awarded}
                  </div>
                  <div className="text-xs font-bold text-[#F37023] mt-1">
                    Awarded: {updateResult.certificate.frac_level}
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-[#E6DFD3] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#64748B]">
                <div className="text-left">
                  <div>Issued: {updateResult.certificate.issued_at}</div>
                  <div className="font-mono text-[10px] text-[#94A3B8]">Hash: {updateResult.verification_hash}</div>
                </div>
                <div className="text-right">
                  <div className="font-bold text-[#1A2233]">{updateResult.certificate.issuing_authority}</div>
                  <div className="text-[10px] text-emerald-600 font-medium">Digital Signature Valid · MoSPI / DoPT</div>
                </div>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6">
              <button
                onClick={() => window.print()}
                className="px-5 py-2.5 rounded-xl border border-[#264092] text-[#264092] hover:bg-[#EEF2FB] text-xs font-semibold flex items-center gap-2 transition-colors shadow-xs"
              >
                <Download className="w-4 h-4" />
                <span>Print / Download Certificate</span>
              </button>

              <div className="flex items-center gap-3">
                {onViewCompetencies && (
                  <button
                    onClick={onViewCompetencies}
                    className="px-5 py-2.5 rounded-xl bg-[#264092] hover:bg-[#1F3375] text-white text-xs font-semibold flex items-center gap-2 shadow-xs transition-colors"
                  >
                    <Layers className="w-4 h-4" />
                    <span>View Constellation Radar</span>
                  </button>
                )}
                {onViewEvidence && (
                  <button
                    onClick={onViewEvidence}
                    className="px-5 py-2.5 rounded-xl bg-[#F37023] hover:bg-[#D3540F] text-white text-xs font-semibold flex items-center gap-2 shadow-xs transition-colors"
                  >
                    <ShieldCheck className="w-4 h-4" />
                    <span>View Evidence Passport</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
