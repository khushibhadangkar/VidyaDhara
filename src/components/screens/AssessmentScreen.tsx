'use client';

import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { 
  ArrowLeft, 
  Sparkles, 
  HelpCircle, 
  CheckCircle2, 
  XCircle, 
  BookOpen, 
  Award, 
  RotateCcw,
  ArrowRight
} from 'lucide-react';
import { MOCK_ASSESSMENT_QUESTIONS, AssessmentQuestion } from '@/data/mockData';

interface AssessmentScreenProps {
  onBack: () => void;
  onAssessmentCompleted?: (score: number) => void;
  onViewEvidence?: () => void;
}

export default function AssessmentScreen({ onBack, onAssessmentCompleted, onViewEvidence }: AssessmentScreenProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [confidence, setConfidence] = useState<number>(85);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const currentQ: AssessmentQuestion = MOCK_ASSESSMENT_QUESTIONS[currentIndex];

  const handleSubmit = () => {
    if (selectedOption === null) return;
    setIsSubmitted(true);
    if (selectedOption === currentQ.correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex < MOCK_ASSESSMENT_QUESTIONS.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
      setIsSubmitted(false);
    } else {
      setIsFinished(true);
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#264092', '#F37023', '#FFA730', '#1D70B8'],
      });
      if (onAssessmentCompleted) {
        onAssessmentCompleted(score + (selectedOption === currentQ.correctIndex ? 1 : 0));
      }
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setIsSubmitted(false);
    setScore(0);
    setIsFinished(false);
  };

  return (
    <div className="p-8 space-y-8 max-w-4xl mx-auto">
      {/* Top Header */}
      <div className="flex items-center justify-between pb-6 border-b border-[#E5E7EB]">
        <div>
          <button
            onClick={onBack}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#64748B] hover:text-[#264092] mb-2 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Dashboard</span>
          </button>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-[#EEF2FB] border border-[#264092]/20 text-[#264092] text-[10px] font-bold uppercase tracking-wider">
              iGOT Diagnostic Layer
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-[#EBF7ED] text-[#0D6B3C] border border-[#138808]/20 text-[10px] font-bold uppercase tracking-wider">
              Proctored Evaluation
            </span>
          </div>
          <h1 className="text-3xl font-editorial font-bold text-[#111827] tracking-tight mt-1.5">
            Diagnostic Assessment
          </h1>
          <p className="text-xs text-[#64748B] mt-1 font-sans">
            Calibrated on MoSPI Field Operations Guidelines, NSS complex sampling schemes &amp; UN-NQAF
          </p>
        </div>

        {!isFinished && (
          <div className="text-right">
            <span className="text-xs uppercase tracking-wider font-semibold text-[#64748B]">
              Question Progress
            </span>
            <div className="text-xl font-bold font-editorial text-[#264092]">
              {currentIndex + 1} / {MOCK_ASSESSMENT_QUESTIONS.length}
            </div>
          </div>
        )}
      </div>

      {!isFinished ? (
        <div className="bg-white rounded-2xl border border-[#E5E7EB] p-6 sm:p-8 shadow-xs space-y-6">
          {/* Domain Tag */}
          <div className="flex items-center justify-between">
            <span className="px-3 py-1 rounded-full bg-[#EEF2FB] text-[#264092] text-xs font-bold uppercase tracking-wider">
              {currentQ.domain}
            </span>
            <span className="text-xs text-[#64748B]">Official Question ID #MOSPI-2025-{currentQ.id}</span>
          </div>

          {/* Context Card */}
          <div className="p-4 rounded-xl bg-[#F5F2EB] border border-[#E6DFD3] text-xs sm:text-sm text-[#334155] leading-relaxed">
            <span className="font-bold text-[#111827] uppercase text-[11px] block mb-1">
              Field Scenario Context:
            </span>
            {currentQ.context}
          </div>

          {/* Question Text */}
          <h2 className="text-base sm:text-lg font-bold text-[#111827] font-editorial leading-snug">
            {currentQ.question}
          </h2>

          {/* Options */}
          <div className="space-y-3">
            {currentQ.options.map((option, idx) => {
              const isSelected = selectedOption === idx;
              const isCorrect = idx === currentQ.correctIndex;

              let optionStyle = 'bg-white border-[#E5E7EB] hover:border-[#264092]/40 text-[#111827]';
              if (isSelected && !isSubmitted) {
                optionStyle = 'bg-[#EEF2FB] border-[#264092] ring-1 ring-[#264092] font-semibold text-[#264092]';
              }
              if (isSubmitted) {
                if (isCorrect) {
                  optionStyle = 'bg-[#EEF2FB] border-[#264092] text-[#264092] font-semibold';
                } else if (isSelected && !isCorrect) {
                  optionStyle = 'bg-[#FDEEEC] border-[#E25A53] text-[#9E2A2B]';
                } else {
                  optionStyle = 'bg-[#F5F2EB] border-[#E6DFD3] opacity-60';
                }
              }

              return (
                <button
                  key={idx}
                  disabled={isSubmitted}
                  onClick={() => setSelectedOption(idx)}
                  className={`w-full p-4 rounded-xl border text-left text-xs sm:text-sm transition-all duration-200 flex items-start gap-3.5 ${optionStyle}`}
                >
                  <span className="w-6 h-6 rounded-full border border-current flex items-center justify-center text-xs font-semibold shrink-0 mt-0.5">
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span className="flex-1">{option}</span>
                  {isSubmitted && isCorrect && (
                    <CheckCircle2 className="w-5 h-5 text-[#264092] shrink-0 mt-0.5" />
                  )}
                  {isSubmitted && isSelected && !isCorrect && (
                    <XCircle className="w-5 h-5 text-[#E25A53] shrink-0 mt-0.5" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Confidence Slider (Before submission) */}
          {!isSubmitted && (
            <div className="pt-4 border-t border-[#F1F5F9] space-y-2">
              <div className="flex justify-between text-xs font-semibold text-[#475569]">
                <span>Self-Assessed Confidence Level</span>
                <span className="text-[#264092] font-bold">{confidence}%</span>
              </div>
              <input
                type="range"
                min="50"
                max="100"
                value={confidence}
                onChange={(e) => setConfidence(Number(e.target.value))}
                className="w-full accent-[#264092] cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-[#94A3B8]">
                <span>50% (Educated Guess)</span>
                <span>75% (Reasonable Certainty)</span>
                <span>100% (Absolute Mastery)</span>
              </div>
            </div>
          )}

          {/* Explanatory Rationale (After submission) */}
          {isSubmitted && (
            <div className="p-5 rounded-2xl bg-[#F5F2EB] border border-[#E6DFD3] space-y-3 animate-in fade-in duration-300">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#264092]">
                <Sparkles className="w-4 h-4 text-[#264092]" />
                <span>Pedagogical Analysis &amp; Rationale</span>
              </div>
              <p className="text-xs sm:text-sm text-[#334155] leading-relaxed">
                {currentQ.pedagogicalRationale}
              </p>

              <div className="pt-3 border-t border-[#E6DFD3] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-1.5 text-[#64748B]">
                  <BookOpen className="w-4 h-4 text-[#264092] shrink-0" />
                  <span className="italic">{currentQ.officialCitation}</span>
                </div>
                <span className="font-bold text-[#264092] bg-[#EEF2FB] px-2.5 py-1 rounded-full text-[11px] self-start sm:self-auto">
                  {currentQ.competencyImpact}
                </span>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="pt-4 flex justify-end">
            {!isSubmitted ? (
              <button
                disabled={selectedOption === null}
                onClick={handleSubmit}
                className="px-6 py-2.5 rounded-xl bg-[#264092] hover:bg-[#1A2F6E] disabled:opacity-40 text-white text-xs sm:text-sm font-semibold transition-colors shadow-xs"
              >
                Submit Answer &amp; Verify
              </button>
            ) : (
              <button
                onClick={handleNext}
                className="px-6 py-2.5 rounded-xl bg-[#F37023] hover:bg-[#E05D10] text-white text-xs sm:text-sm font-semibold flex items-center gap-2 transition-colors shadow-xs"
              >
                <span>{currentIndex < MOCK_ASSESSMENT_QUESTIONS.length - 1 ? 'Next Question' : 'Complete Assessment'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      ) : (
        /* Finished Screen */
        <div className="bg-white rounded-2xl border border-[#E5E7EB] p-8 text-center space-y-6 shadow-xs">
          <div className="w-16 h-16 rounded-full bg-[#EEF2FB] text-[#264092] flex items-center justify-center mx-auto">
            <Award className="w-8 h-8" />
          </div>

          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-bold font-editorial text-[#111827]">
              Assessment Completed Successfully!
            </h2>
            <p className="text-xs sm:text-sm text-[#64748B] max-w-md mx-auto">
              You scored {score} out of {MOCK_ASSESSMENT_QUESTIONS.length} correctly. Your competency profile has been updated on the national leaderboard.
            </p>
          </div>

          <div className="max-w-md mx-auto p-4 rounded-xl bg-[#F5F2EB] border border-[#E6DFD3] space-y-2 text-left text-xs text-[#334155]">
            <div className="flex justify-between py-1 border-b border-[#E6DFD3]">
              <span>Sampling &amp; Survey Methods</span>
              <span className="font-bold text-[#264092]">+6.4% Verified</span>
            </div>
            <div className="flex justify-between py-1 border-b border-[#E6DFD3]">
              <span>Consumer Price Index Compilation</span>
              <span className="font-bold text-[#264092]">+5.8% Verified</span>
            </div>
            <div className="flex justify-between py-1">
              <span>UN-NQAF Data Confidentiality</span>
              <span className="font-bold text-[#264092]">+4.9% Verified</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
            <button
              onClick={handleRestart}
              className="px-4 py-2.5 rounded-xl border border-[#E5E7EB] hover:bg-[#EDE8DD] text-xs font-semibold text-[#111827] flex items-center gap-2 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Retake Diagnostic</span>
            </button>
            {onViewEvidence && (
              <button
                onClick={onViewEvidence}
                className="px-5 py-2.5 rounded-xl bg-[#EEF2FB] hover:bg-[#E2EAF8] text-[#264092] text-xs font-semibold flex items-center gap-2 transition-colors border border-[#264092]/20"
              >
                <Award className="w-3.5 h-3.5 text-[#FFA730]" />
                <span>View Logged Evidence</span>
              </button>
            )}
            <button
              onClick={onBack}
              className="px-6 py-2.5 rounded-xl bg-[#264092] hover:bg-[#1A2F6E] text-white text-xs font-semibold transition-colors shadow-xs"
            >
              Return to Overview
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
