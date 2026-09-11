import React, { useState } from 'react';
import { ArrowLeft, Clock, Flag, ArrowRight, Sparkles, Languages, CheckCircle2, Lightbulb } from 'lucide-react';
import { AssessmentItem, AssessmentQuestion } from '@/types';
import { useLanguage } from '@/context/LanguageContext';
import { MULTILINGUAL_QUESTIONS } from '@/data/mockData';
import TeachMeWhyModal from './TeachMeWhyModal';

interface AssessmentPlayerProps {
  activeAssessment: AssessmentItem;
  questions: AssessmentQuestion[];
  currentIndex: number;
  selectedAnswers: Record<number, number>;
  flaggedQuestions: Set<number>;
  assessmentLanguage: 'en' | 'hi' | 'mr';
  isAdaptiveMode: boolean;
  lastAutoSavedAt?: string | null;
  isExitGuardOpen?: boolean;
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

export default function AssessmentPlayer({
  activeAssessment,
  questions,
  currentIndex,
  selectedAnswers,
  flaggedQuestions,
  assessmentLanguage,
  isAdaptiveMode,
  lastAutoSavedAt,
  isExitGuardOpen,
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
  const currentQuestion = questions[currentIndex];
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
  const multiText = MULTILINGUAL_QUESTIONS[currentQuestion.id];
  const langKey = assessmentLanguage;

  const displayContext = multiText?.context?.[langKey] || currentQuestion.context;
  const displayText = multiText?.question?.[langKey] || currentQuestion.text || currentQuestion.question;
  const displayOptions = multiText?.options?.[langKey] || currentQuestion.options;


  return (
    <div className="p-8 space-y-6 max-w-5xl mx-auto animate-in fade-in duration-300">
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
            <div className="flex items-center gap-2">
              <h2 className="text-base font-bold font-editorial text-[#111827]">
                {activeAssessment.title}
              </h2>
              {isAdaptiveMode && (
                <span className="px-2 py-0.5 rounded-full bg-[#FFF4EC] text-[#F37023] border border-[#F37023]/25 text-[10px] font-bold uppercase tracking-wider flex items-center gap-1">
                  <Sparkles className="w-3 h-3" />
                  Adaptive Engine
                </span>
              )}
            </div>
            <div className="flex items-center gap-2 flex-wrap">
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

        <div className="flex items-center gap-4">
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

          {/* Timer */}
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#FFF4EC] text-[#F37023] border border-[#F37023]/25 font-mono text-xs font-bold">
            <Clock className="w-3.5 h-3.5" />
            <span>14:20</span>
          </div>

          <button
            onClick={onSubmit}
            className="px-4 py-2 rounded-xl bg-[#264092] hover:bg-[#1A2F6E] text-white text-xs font-semibold shadow-xs transition-colors"
          >
            {t.submitAnswer}
          </button>
        </div>
      </div>

      {/* Main Question Box */}
      <div className="bg-white rounded-2xl border border-[#E6DFD3] p-6 sm:p-8 shadow-editorial space-y-6">
        <div className="flex items-start justify-between gap-4 border-b border-[#F1F5F9] pb-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-[10px] uppercase tracking-wider font-bold text-[#F37023]">
                {currentQuestion.domain}
              </span>
              <span className="w-1 h-1 rounded-full bg-[#CBD5E1]" />
              <span className="text-[10px] uppercase tracking-wider font-semibold text-[#64748B]">
                Skill: {currentQuestion.skill}
              </span>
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

        {/* Teach Me Why & Question Learning Bar */}
        <div className="pt-3 flex items-center justify-between gap-3 border-t border-[#F1F5F9]">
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
            {questions.map((_, i) => (
              <button
                key={i}
                onClick={() => onNavigateIndex(i)}
                className={`w-7 h-7 rounded-lg text-xs font-bold transition-all ${
                  currentIndex === i
                    ? 'bg-[#264092] text-white shadow-xs'
                    : selectedAnswers[i] !== undefined
                    ? 'bg-[#EBF7ED] text-[#0D6B3C] border border-[#138808]/30'
                    : 'bg-[#F5F2EB] text-[#64748B] hover:bg-[#E2E8F0]'
                }`}
              >
                {i + 1}
              </button>
            ))}
          </div>

          <button
            onClick={() => {
              if (isLastQuestion) {
                onSubmit();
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
    </div>
  );
}
