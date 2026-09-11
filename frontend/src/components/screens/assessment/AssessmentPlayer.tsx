'use client';

import React, { useState } from 'react';
import { 
  ArrowLeft, 
  Clock, 
  Flag, 
  ArrowRight, 
  Sparkles, 
  Languages, 
  CheckCircle2, 
  HelpCircle, 
  TrendingUp,
  AlertTriangle,
  Lightbulb,
  ChevronDown,
  ChevronUp,
  BookOpen,
  ShieldCheck,
  ShieldAlert,
  BrainCircuit,
  Target
} from 'lucide-react';
import { AssessmentItem, AssessmentQuestion, ProctoringViolation, ConfidenceLevel } from '@/types';
import { useLanguage } from '@/context/LanguageContext';
import { MULTILINGUAL_QUESTIONS } from '@/data/mockData';
import TeachMeWhyModal from './TeachMeWhyModal';

interface AssessmentPlayerProps {
  activeAssessment: AssessmentItem;
  questions: AssessmentQuestion[];
  currentIndex: number;
  selectedAnswers: Record<number, number>;
  flaggedQuestions: Set<number>;
  confidenceRatings?: Record<number, ConfidenceLevel>;
  predictedScore?: number | null;
  assessmentLanguage: 'en' | 'hi' | 'mr';
  isAdaptiveMode: boolean;
  adaptiveMessage?: string | null;
  lastAutoSavedAt?: string | null;
  isExitGuardOpen?: boolean;
  tabSwitchCount?: number;
  maxProctoringViolations?: number;
  activeViolationWarning?: ProctoringViolation | null;
  isAutoSubmittingViolation?: boolean;
  onDismissViolationWarning?: () => void;
  onRateConfidence?: (questionIndex: number, rating: ConfidenceLevel) => void;
  onSetPredictedScore?: (score: number) => void;
  onSetLanguage: (lang: 'en' | 'hi' | 'mr') => void;
  onSelectOption: (questionIndex: number, optionIndex: number) => void;
  onToggleFlag: (questionIndex: number) => void;
  onNavigateIndex: (index: number) => void;
  onSubmit: () => void;
  onExit: () => void;
  onConfirmExit?: () => void;
  onCancelExit?: () => void;
  onAskAI?: (query: string) => void;
  onOpenCourse?: (courseId: string) => void;
}

export const getDomainCadreRole = (domain?: string, level: number = 2): string => {
  const d = (domain || '').toLowerCase();
  if (d.includes('survey') || d.includes('sampling') || d.includes('field')) {
    if (level === 1) return 'Field Enumerator';
    if (level === 3) return 'Survey Methodologist';
    return 'Field Supervisor';
  }
  if (d.includes('price') || d.includes('cpi') || d.includes('indicator')) {
    if (level === 1) return 'Price Reporter';
    if (level === 3) return 'Index Architect';
    return 'Price Scrutinizer';
  }
  if (d.includes('account') || d.includes('gva') || d.includes('industry') || d.includes('asi')) {
    if (level === 1) return 'Industrial Auditor';
    if (level === 3) return 'Macro Estimator';
    return 'Enterprise Analyst';
  }
  if (d.includes('quality') || d.includes('nqaf')) {
    if (level === 1) return 'Data Validator';
    if (level === 3) return 'Governance Lead';
    return 'Quality Auditor';
  }
  if (d.includes('python') || d.includes('computing') || d.includes('microdata')) {
    if (level === 1) return 'Statistical Coder';
    if (level === 3) return 'Quantitative Modeler';
    return 'Data Engineer';
  }
  if (level === 1) return 'Foundational Cadre';
  if (level === 3) return 'Strategic Specialist';
  return 'Operational Officer';
};

export default function AssessmentPlayer({
  activeAssessment,
  questions,
  currentIndex,
  selectedAnswers,
  flaggedQuestions,
  confidenceRatings = {},
  predictedScore,
  assessmentLanguage,
  isAdaptiveMode,
  adaptiveMessage,
  lastAutoSavedAt,
  isExitGuardOpen,
  tabSwitchCount = 0,
  maxProctoringViolations = 3,
  activeViolationWarning,
  isAutoSubmittingViolation = false,
  onDismissViolationWarning,
  onRateConfidence,
  onSetPredictedScore,
  onSetLanguage,
  onSelectOption,
  onToggleFlag,
  onNavigateIndex,
  onSubmit,
  onExit,
  onConfirmExit,
  onCancelExit,
  onAskAI,
  onOpenCourse,
}: AssessmentPlayerProps) {
  const { t } = useLanguage();
  const [isTeachMeWhyOpen, setIsTeachMeWhyOpen] = useState(false);
  const [isHintExpanded, setIsHintExpanded] = useState(false);
  const [isPredictModalOpen, setIsPredictModalOpen] = useState(false);
  const [predictValue, setPredictValue] = useState<number>(predictedScore || 75);

  const handleInitiateSubmit = () => {
    setIsPredictModalOpen(true);
  };

  const handleConfirmFinalSubmit = (scoreOverride?: number) => {
    const finalVal = typeof scoreOverride === 'number' ? scoreOverride : predictValue;
    if (onSetPredictedScore) {
      onSetPredictedScore(finalVal);
    }
    setIsPredictModalOpen(false);
    onSubmit();
  };

  const currentQuestion = questions[currentIndex] || questions[0];
  const answeredCount = Object.keys(selectedAnswers).length;
  const isLastQuestion = currentIndex === questions.length - 1;

  // Guard: if no questions or current question is undefined, show loading state
  if (!currentQuestion) {
    return (
      <div className="p-8 flex items-center justify-center min-h-[400px]">
        <div className="text-center space-y-3">
          <div className="w-10 h-10 rounded-full border-4 border-[#264092] border-t-transparent animate-spin mx-auto" />
          <p className="text-sm font-semibold text-[#475569]">Loading questions...</p>
        </div>
      </div>
    );
  }

  // Retrieve multilingual text if available for the question ID
  const multiText = MULTILINGUAL_QUESTIONS[currentQuestion?.id];
  const langKey = assessmentLanguage;

  const displayContext = multiText?.context?.[langKey] || currentQuestion?.context;
  const displayText = multiText?.question?.[langKey] || currentQuestion?.text || currentQuestion?.question;
  const displayOptions = multiText?.options?.[langKey] || currentQuestion?.options || [];

  const difficultyLevel = currentQuestion?.difficultyLevel || (currentQuestion?.difficulty === 'Advanced' ? 3 : currentQuestion?.difficulty === 'Foundational' ? 1 : 2);
  const difficultyTitle = currentQuestion?.difficulty || (difficultyLevel === 3 ? 'Advanced' : difficultyLevel === 1 ? 'Foundational' : 'Intermediate');


  return (
    <div className="p-8 space-y-6 max-w-5xl mx-auto animate-in fade-in duration-300 relative">
      {/* Real-Time Adaptive Toast Notification */}
      {adaptiveMessage && (
        <div className="fixed top-20 right-8 z-50 bg-[#1A2233] text-white px-4 py-3 rounded-2xl shadow-2xl flex items-center gap-3 text-xs font-semibold animate-in slide-in-from-top-3 duration-300 border border-[#FFA730]/40 max-w-md">
          <Sparkles className="w-4 h-4 text-[#FFA730] shrink-0 animate-spin" />
          <span className="leading-snug">{adaptiveMessage}</span>
        </div>
      )}

      {/* Top Controls & Language / Adaptive Bar */}
      <div className="bg-white rounded-2xl border border-[#E6DFD3] p-5 shadow-xs flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            onClick={onExit}
            className="w-9 h-9 rounded-xl bg-[#F5F2EB] hover:bg-[#EEF2FB] text-[#475569] hover:text-[#264092] flex items-center justify-center transition-colors"
            title="Exit Assessment"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="text-base font-bold font-editorial text-[#111827]">
                {activeAssessment.title}
              </h2>
              {isAdaptiveMode && (
                <span className="px-2.5 py-0.5 rounded-full bg-[#FFF4EC] text-[#F37023] border border-[#F37023]/30 text-[10px] font-bold uppercase tracking-wider flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-[#F37023]" />
                  Adaptive Competency Engine
                </span>
              )}
            </div>
            <div className="flex items-center gap-2 flex-wrap mt-0.5">
              <p className="text-xs text-[#64748B]">
                {t.question} {currentIndex + 1} {t.of} {questions.length} · {answeredCount} answered
              </p>
              {lastAutoSavedAt && (
                <span className="flex items-center gap-1.5 text-[10px] text-[#0D6B3C] bg-[#EBF7ED] px-2 py-0.5 rounded-full border border-[#138808]/25 font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#138808] animate-pulse" />
                  Auto-Saved {lastAutoSavedAt}
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3 flex-wrap">
          {/* Language Selector: English / हिन्दी / मराठी */}
          <div className="flex items-center gap-1 bg-[#F5F2EB] p-1 rounded-xl border border-[#E6DFD3]">
            <Languages className="w-3.5 h-3.5 text-[#64748B] ml-1.5" />
            <button
              onClick={() => onSetLanguage('en')}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
                assessmentLanguage === 'en'
                  ? 'bg-white text-[#264092] shadow-xs font-bold'
                  : 'text-[#64748B] hover:text-[#1A2233]'
              }`}
            >
              English
            </button>
            <button
              onClick={() => onSetLanguage('hi')}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold font-devanagari transition-all ${
                assessmentLanguage === 'hi'
                  ? 'bg-white text-[#264092] shadow-xs font-bold'
                  : 'text-[#64748B] hover:text-[#1A2233]'
              }`}
            >
              हिन्दी
            </button>
            <button
              onClick={() => onSetLanguage('mr')}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold font-devanagari transition-all ${
                assessmentLanguage === 'mr'
                  ? 'bg-white text-[#264092] shadow-xs font-bold'
                  : 'text-[#64748B] hover:text-[#1A2233]'
              }`}
            >
              मराठी
            </button>
          </div>

          {/* Proctoring Status Badge */}
          {tabSwitchCount === 0 ? (
            <div 
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#EBF7ED] text-[#0D6B3C] border border-[#138808]/25 text-xs font-semibold"
              title="Secure proctoring active: window focus loss and tab switches are monitored"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-[#138808]" />
              <span className="hidden sm:inline">Proctored · </span>Clean
            </div>
          ) : tabSwitchCount < maxProctoringViolations ? (
            <div 
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#FFF4EC] text-[#D3540F] border border-[#F37023]/30 text-xs font-semibold animate-pulse"
              title="Tab switch detected and recorded in audit log"
            >
              <AlertTriangle className="w-3.5 h-3.5 text-[#F37023]" />
              <span>Warning: {tabSwitchCount}/{maxProctoringViolations}</span>
            </div>
          ) : (
            <div 
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#FEF2F2] text-[#DC2626] border border-[#DC2626]/30 text-xs font-bold"
              title="Maximum tab-switch violations exceeded. Assessment locked."
            >
              <ShieldAlert className="w-3.5 h-3.5 text-[#DC2626]" />
              <span>Locked ({tabSwitchCount})</span>
            </div>
          )}

          {/* Timer */}
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#FFF4EC] text-[#F37023] border border-[#F37023]/25 font-mono text-xs font-bold">
            <Clock className="w-3.5 h-3.5" />
            <span>14:20</span>
          </div>

          <button
            onClick={handleInitiateSubmit}
            className="px-4 py-2 rounded-xl bg-[#264092] hover:bg-[#1A2F6E] text-white text-xs font-semibold shadow-xs transition-colors"
          >
            {t.submitAnswer}
          </button>
        </div>
      </div>

      {/* Main Question Box */}
      <div className="bg-white rounded-2xl border border-[#E6DFD3] p-6 sm:p-8 shadow-editorial space-y-6">
        <div className="flex items-start justify-between gap-4 border-b border-[#F1F5F9] pb-4">
          <div className="space-y-2 flex-1">
            {/* Domain, Skill & Difficulty Meter */}
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-[10px] uppercase tracking-wider font-bold text-[#F37023]">
                {currentQuestion?.domain}
              </span>
              <span className="w-1 h-1 rounded-full bg-[#CBD5E1]" />
              <span className="text-[10px] uppercase tracking-wider font-semibold text-[#64748B]">
                Skill: {currentQuestion?.skill}
              </span>
              
              {/* Dynamic Difficulty Tier Badge */}
              <div className="ml-auto flex items-center gap-1.5 bg-[#FAF8F5] px-2.5 py-1 rounded-lg border border-[#E6DFD3]">
                <span className="text-[10px] font-semibold text-[#64748B] uppercase">Difficulty:</span>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                  difficultyLevel === 3
                    ? 'bg-[#FFF4EC] text-[#D3540F] border-[#F37023]/30'
                    : difficultyLevel === 1
                    ? 'bg-[#EBF7ED] text-[#138808] border-[#138808]/30'
                    : 'bg-[#EEF2FB] text-[#264092] border-[#264092]/30'
                }`}>
                  Level {difficultyLevel} · {difficultyTitle} ({getDomainCadreRole(currentQuestion?.domain, difficultyLevel)})
                </span>

                {/* 3-Step Dot Meter */}
                <div className="flex items-center gap-1 pl-1">
                  <span className={`w-2 h-2 rounded-full ${difficultyLevel >= 1 ? 'bg-[#138808]' : 'bg-[#CBD5E1]'}`} title="Level 1: Foundational" />
                  <span className={`w-2 h-2 rounded-full ${difficultyLevel >= 2 ? 'bg-[#264092]' : 'bg-[#CBD5E1]'}`} title="Level 2: Intermediate" />
                  <span className={`w-2 h-2 rounded-full ${difficultyLevel >= 3 ? 'bg-[#F37023]' : 'bg-[#CBD5E1]'}`} title="Level 3: Advanced" />
                </div>
              </div>
            </div>

            {displayContext && (
              <p className="text-xs text-[#475569] bg-[#FAF8F5] p-3 rounded-xl border border-[#E6DFD3] italic font-sans">
                {displayContext}
              </p>
            )}

            <h3 className="text-base sm:text-lg font-bold text-[#1A2233] leading-relaxed">
              {displayText}
            </h3>
          </div>

          <button
            onClick={() => onToggleFlag(currentIndex)}
            className={`p-2 rounded-xl border transition-colors shrink-0 ${
              flaggedQuestions.has(currentIndex)
                ? 'bg-[#FFF4EC] text-[#F37023] border-[#F37023]/30'
                : 'bg-white text-[#94A3B8] border-[#E2E8F0] hover:text-[#264092]'
            }`}
            title="Flag for Review"
          >
            <Flag className="w-4 h-4" />
          </button>
        </div>

        {/* Options List */}
        <div className="space-y-3">
          {displayOptions.map((opt: string, idx: number) => {
            const isSelected = selectedAnswers[currentIndex] === idx;
            return (
              <div
                key={idx}
                onClick={() => onSelectOption(currentIndex, idx)}
                className={`p-4 rounded-xl border transition-all cursor-pointer flex items-start gap-3 ${
                  isSelected
                    ? 'bg-[#EEF2FB] border-[#264092] ring-1 ring-[#264092] text-[#264092] font-semibold'
                    : 'bg-[#F5F2EB]/50 border-[#E6DFD3] hover:bg-white text-[#334155]'
                }`}
              >
                <span
                  className={`w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 ${
                    isSelected ? 'bg-[#264092] text-white' : 'bg-white border border-[#CBD5E1] text-[#64748B]'
                  }`}
                >
                  {String.fromCharCode(65 + idx)}
                </span>
                <span className="text-xs sm:text-sm leading-relaxed">{opt}</span>
              </div>
            );
          })}
        </div>

        {/* Confidence Self-Rating — Metacognitive Calibration */}
        <div className="p-3.5 sm:p-4 rounded-2xl bg-[#FAF8F5] border border-[#E6DFD3] flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs">
          <div>
            <div className="flex items-center gap-1.5">
              <BrainCircuit className="w-4 h-4 text-[#264092]" />
              <span className="text-xs font-bold text-[#111827]">
                How confident are you in this answer?
              </span>
            </div>
            <p className="text-[11px] text-[#64748B] mt-0.5">
              Calibrating confidence trains self-awareness and highlights critical blind spots.
            </p>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {(
              [
                { level: 'high' as const, label: 'High (Certain)', activeStyle: 'bg-[#EBF7ED] text-[#0D6B3C] border-[#138808]/40 ring-1 ring-[#138808]/40' },
                { level: 'medium' as const, label: 'Medium (Sure)', activeStyle: 'bg-[#FFF4EC] text-[#D3540F] border-[#F37023]/40 ring-1 ring-[#F37023]/40' },
                { level: 'low' as const, label: 'Low (Guessing)', activeStyle: 'bg-[#F1F5F9] text-[#475569] border-[#CBD5E1] ring-1 ring-[#94A3B8]' },
              ] as const
            ).map(({ level, label, activeStyle }) => {
              const currentRating = confidenceRatings[currentIndex] || 'medium';
              const isSelected = currentRating === level;
              return (
                <button
                  key={level}
                  type="button"
                  onClick={() => onRateConfidence?.(currentIndex, level)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all border ${
                    isSelected
                      ? `${activeStyle} shadow-xs scale-105`
                      : 'bg-white text-[#64748B] border-[#E2E8F0] hover:border-[#264092]/30 hover:text-[#264092]'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Scaffolding Hint Accordion if available */}
        {currentQuestion?.scaffoldingHint && (
          <div className="bg-[#FAF8F5] rounded-xl border border-[#E6DFD3] p-3 text-xs">
            <button
              onClick={() => setIsHintExpanded(!isHintExpanded)}
              className="flex items-center justify-between w-full text-left font-semibold text-[#264092] hover:text-[#1A2F6E]"
            >
              <span className="flex items-center gap-1.5">
                <Lightbulb className="w-4 h-4 text-[#FFA730]" />
                Step-by-Step Concept Guidance (Scaffolding Hint)
              </span>
              {isHintExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
            {isHintExpanded && (
              <p className="mt-2 pt-2 border-t border-[#E6DFD3] text-[#475569] leading-relaxed">
                💡 <span className="font-semibold text-[#1A2233]">Key Concept:</span> {currentQuestion.scaffoldingHint}
              </p>
            )}
          </div>
        )}

        {/* Teach Me Why & Question Learning Bar */}
        <div className="pt-3 flex items-center justify-between gap-3 border-t border-[#F1F5F9] flex-wrap">
          <div className="flex items-center gap-2">
            <button
              id="tour-teach-me-why-btn"
              onClick={() => setIsTeachMeWhyOpen(true)}
              className="px-3.5 py-1.5 rounded-xl bg-[#FFF4EC] hover:bg-[#FFE8D6] text-[#F37023] border border-[#F37023]/30 text-xs font-bold flex items-center gap-1.5 transition-all shadow-xs hover:scale-105"
              title="Understand mathematical formula, common misconceptions, and official guidelines"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#F37023]" />
              <span>Teach Me Why (AI Explainer)</span>
            </button>
            <span className="hidden sm:inline text-[11px] text-[#64748B]">
              Explore mathematical derivation & official MoSPI manual
            </span>
          </div>

          {selectedAnswers[currentIndex] !== undefined && (
            <span className="text-[11px] font-semibold text-[#0D6B3C] bg-[#EBF7ED] px-2.5 py-1 rounded-lg">
              Option {String.fromCharCode(65 + selectedAnswers[currentIndex])} selected
            </span>
          )}
        </div>

        {/* Pagination & Controls */}
        <div className="pt-4 border-t border-[#F1F5F9] flex items-center justify-between">
          <button
            disabled={currentIndex === 0}
            onClick={() => onNavigateIndex(currentIndex - 1)}
            className="px-4 py-2 rounded-xl border border-[#E2E8F0] text-xs font-semibold text-[#475569] disabled:opacity-40 hover:bg-[#F5F2EB]"
          >
            {t.previousQuestion}
          </button>

          <div className="flex items-center gap-1.5">
            {questions.map((q, i) => (
              <button
                key={i}
                onClick={() => onNavigateIndex(i)}
                className={`w-7 h-7 rounded-lg text-xs font-bold transition-all relative ${
                  currentIndex === i
                    ? 'bg-[#264092] text-white shadow-xs'
                    : selectedAnswers[i] !== undefined
                    ? 'bg-[#EBF7ED] text-[#0D6B3C] border border-[#138808]/30'
                    : 'bg-[#F5F2EB] text-[#64748B] hover:bg-[#E2E8F0]'
                }`}
                title={`Q${i + 1}: ${q.difficulty || 'Intermediate'}`}
              >
                {i + 1}
              </button>
            ))}
          </div>

          <button
            onClick={() => {
              if (isLastQuestion) {
                handleInitiateSubmit();
              } else {
                onNavigateIndex(currentIndex + 1);
              }
            }}
            className="px-4 py-2 rounded-xl bg-[#264092] hover:bg-[#1A2F6E] text-white text-xs font-semibold flex items-center gap-1.5 shadow-xs transition-colors"
          >
            <span>{isLastQuestion ? t.submitAnswer : t.nextQuestion}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Teach Me Why Learning Modal */}
      <TeachMeWhyModal
        isOpen={isTeachMeWhyOpen}
        onClose={() => setIsTeachMeWhyOpen(false)}
        question={currentQuestion}
        selectedOptionIndex={selectedAnswers[currentIndex]}
        onAskAI={onAskAI}
        onOpenCourse={onOpenCourse}
      />

      {/* Exit Confirmation Guard Modal */}
      {isExitGuardOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4 animate-in fade-in duration-150">
          <div className="bg-white rounded-2xl border border-[#E6DFD3] p-6 max-w-md w-full shadow-2xl space-y-4">
            <div className="space-y-1.5">
              <h3 className="text-base font-bold text-[#111827] font-editorial">
                Exit Assessment?
              </h3>
              <p className="text-xs text-[#64748B] leading-relaxed">
                Your progress has been automatically saved locally. You can return and continue this assessment anytime without losing your answers.
              </p>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                onClick={onCancelExit}
                className="px-4 py-2 rounded-xl border border-[#E2E8F0] text-xs font-semibold text-[#475569] hover:bg-[#F5F2EB] transition-colors"
              >
                Continue Assessment
              </button>
              <button
                onClick={onConfirmExit}
                className="px-4 py-2 rounded-xl bg-[#264092] hover:bg-[#1A2F6E] text-white text-xs font-semibold shadow-xs transition-colors"
              >
                Save & Exit
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Proctoring Violation Warning Modal */}
      {activeViolationWarning && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl border border-[#E6DFD3] p-6 sm:p-7 max-w-lg w-full shadow-2xl space-y-5 animate-in zoom-in-95 duration-200">
            <div className="flex items-start gap-4">
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${
                activeViolationWarning.severity === 'critical'
                  ? 'bg-[#FEF2F2] text-[#DC2626] border border-[#DC2626]/20'
                  : 'bg-[#FFF4EC] text-[#F37023] border border-[#F37023]/30'
              }`}>
                {activeViolationWarning.severity === 'critical' ? (
                  <ShieldAlert className="w-6 h-6 animate-bounce" />
                ) : (
                  <AlertTriangle className="w-6 h-6 animate-pulse" />
                )}
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                    activeViolationWarning.severity === 'critical'
                      ? 'bg-[#FEF2F2] text-[#DC2626] border border-[#DC2626]/25'
                      : 'bg-[#FFF4EC] text-[#F37023] border border-[#F37023]/25'
                  }`}>
                    {activeViolationWarning.severity === 'critical' ? 'Critical Security Violation' : 'MoSPI Proctoring Violation'}
                  </span>
                  <span className="text-[10px] font-mono text-[#64748B]">
                    Recorded at {activeViolationWarning.timestamp}
                  </span>
                </div>
                <h3 className="text-lg font-bold font-editorial text-[#111827]">
                  {activeViolationWarning.severity === 'critical'
                    ? 'Maximum Violations Exceeded — Test Locked'
                    : 'Window Focus Loss / Tab Switch Detected'}
                </h3>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-[#E6DFD3] space-y-2 text-xs">
              <p className="text-[#1A2233] leading-relaxed font-sans">
                {activeViolationWarning.message}
              </p>
              <p className="text-[11px] text-[#64748B] pt-2 border-t border-[#E6DFD3]/60 leading-relaxed">
                <strong>Official Assessment Rule:</strong> Navigating away from the active browser tab or application is strictly monitored. Reaching {maxProctoringViolations} violations triggers immediate automatic termination and flags your test in the official audit trail.
              </p>
            </div>

            {isAutoSubmittingViolation ? (
              <div className="flex items-center justify-center gap-3 py-3 px-4 rounded-xl bg-[#FEF2F2] border border-[#DC2626]/20 text-[#DC2626] text-xs font-bold animate-pulse">
                <div className="w-4 h-4 border-2 border-[#DC2626] border-t-transparent rounded-full animate-spin shrink-0" />
                <span>Auto-submitting assessment with proctoring violation flag...</span>
              </div>
            ) : (
              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  onClick={onDismissViolationWarning}
                  className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-[#264092] hover:bg-[#1A2F6E] text-white text-xs font-semibold shadow-xs transition-all flex items-center justify-center gap-2"
                >
                  <ShieldCheck className="w-4 h-4 text-[#FFA730]" />
                  <span>Acknowledge &amp; Return to Assessment</span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Metacognitive Score Prediction Modal */}
      {isPredictModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl border border-[#E6DFD3] max-w-md w-full p-6 shadow-2xl space-y-5 animate-in zoom-in-95 duration-200">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-[#EEF2FB] text-[#264092] flex items-center justify-center shrink-0 border border-[#264092]/20">
                <BrainCircuit className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-editorial font-bold text-[#111827]">
                  Self-Awareness Calibration
                </h3>
                <p className="text-xs text-[#64748B]">Predict your score before viewing results</p>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-[#E6DFD3] space-y-3">
              <div className="flex items-center justify-between text-xs font-bold text-[#111827]">
                <span>What score do you think you achieved?</span>
                <span className="text-2xl font-editorial font-bold text-[#264092]">{predictValue}%</span>
              </div>
              
              <input
                type="range"
                min="20"
                max="100"
                step="5"
                value={predictValue}
                onChange={(e) => setPredictValue(parseInt(e.target.value, 10))}
                className="w-full accent-[#264092] cursor-pointer"
              />

              <div className="flex items-center justify-between gap-1.5 pt-1">
                {[50, 65, 75, 85, 95].map((val) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setPredictValue(val)}
                    className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${
                      predictValue === val
                        ? 'bg-[#264092] text-white shadow-xs scale-105'
                        : 'bg-white text-[#64748B] border border-[#E2E8F0] hover:border-[#264092]/30'
                    }`}
                  >
                    {val}%
                  </button>
                ))}
              </div>

              <p className="text-[11px] text-[#64748B] leading-relaxed pt-1">
                💡 Scientific studies show predicting your score before feedback trains metacognitive calibration, helping officers pinpoint false confidence and close skill gaps faster.
              </p>
            </div>

            <div className="flex items-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => handleConfirmFinalSubmit(75)}
                className="flex-1 py-2.5 rounded-xl border border-[#E2E8F0] text-xs font-semibold text-[#64748B] hover:bg-[#FAF8F5] transition-colors"
              >
                Skip Prediction
              </button>
              <button
                type="button"
                onClick={() => handleConfirmFinalSubmit()}
                className="flex-1 py-2.5 rounded-xl bg-[#264092] hover:bg-[#1A2F6E] text-white text-xs font-bold shadow-xs transition-colors flex items-center justify-center gap-1.5"
              >
                <span>Confirm &amp; See Results</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
