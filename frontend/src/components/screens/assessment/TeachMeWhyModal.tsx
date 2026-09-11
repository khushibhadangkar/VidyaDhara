'use client';

import React from 'react';
import { 
  Sparkles, 
  X, 
  BookOpen, 
  Lightbulb, 
  Calculator, 
  CheckCircle2, 
  XCircle, 
  Bot, 
  GraduationCap, 
  ArrowRight,
  HelpCircle,
  ExternalLink
} from 'lucide-react';
import { AssessmentQuestion } from '@/types';
import { getIgotCourseUrl } from '@/data/mockData';

interface TeachMeWhyModalProps {
  isOpen: boolean;
  onClose: () => void;
  question: AssessmentQuestion;
  selectedOptionIndex?: number;
  onAskAI?: (query: string) => void;
  onOpenCourse?: (courseId: string) => void;
}

export default function TeachMeWhyModal({
  isOpen,
  onClose,
  question,
  selectedOptionIndex,
  onAskAI,
  onOpenCourse,
}: TeachMeWhyModalProps) {
  if (!isOpen) return null;

  const isUserCorrect = selectedOptionIndex === question.correctIndex;
  const correctOptionText = question.options[question.correctIndex];
  const userOptionText = selectedOptionIndex !== undefined ? question.options[selectedOptionIndex] : null;

  // Question-specific rich learning data (Formulas, Memory Aids, Misconceptions)
  const getEnrichedLearningData = (qId: number) => {
    switch (qId) {
      case 1:
        return {
          formula: "DEFF = 1 + (b - 1) \\rho \\quad \\text{where } b = \\text{cluster size, } \\rho = \\text{intra-class correlation}",
          formulaExplanation: "As cluster size (b) increases, the Design Effect increases proportionally to intra-class correlation. Therefore, sampling MORE clusters with FEWER households per cluster minimizes the total survey variance.",
          misconception: "Many officers assume increasing household sample size per FSU always improves precision. However, when households within the same block are similar (high intra-class correlation), interviewing more households in the same block yields diminishing returns.",
          memoryTip: "Remember: 'Wide & Shallow beats Narrow & Deep' in clustered multi-stage sampling.",
          igotCourseId: "course-1",
          igotCourseTitle: "Sampling Techniques for Official Statistics (Module 2: Kish Cluster Allocation)",
          igotCourseUrl: "https://igotkarmayogi.gov.in/app/explore?primaryCategory=Course&search=Sampling%20Techniques%20for%20Official%20Statistics",
        };
      case 2:
        return {
          formula: "P_{i,t}^{\\text{imputed}} = P_{i,t-1} \\times \\left( \\prod_{j \\in S_k} \\frac{P_{j,t}}{P_{j,t-1}} \\right)^{1/n}",
          formulaExplanation: "Imputation uses the geometric mean relative price movement of observed peer items in the identical sub-group and market stratum.",
          misconception: "Carrying forward old price quotes masks true inflationary spikes and dampens CPI volatility.",
          memoryTip: "MoSPI CPI Golden Rule: Never carry forward prices past 1 month; use adjacent item relatives.",
          igotCourseId: "course-4",
          igotCourseTitle: "Official Statistics & CPI Price Relatives Compilation",
          igotCourseUrl: "https://igotkarmayogi.gov.in/app/explore?primaryCategory=Course&search=SDG%20Indicators%20and%20Monitoring",
        };
      case 3:
        return {
          formula: "\\text{Rule: } \\sum_{i=1}^n \\mathbb{I}(x_i \\in \\text{Cell}) \\ge 3 \\quad \\& \\quad \\text{Secondary Suppression on Marginals}",
          formulaExplanation: "A minimum threshold of 3 distinct reporting units is enforced before microdata dissemination to eliminate the risk of algebraic differencing attacks.",
          misconception: "Anonymizing names alone is insufficient; small cells can be cross-referenced with external voter/census registries.",
          memoryTip: "Rule of 3: If n < 3, suppress or combine cells.",
          igotCourseId: "course-3",
          igotCourseTitle: "Data Quality & UN-NQAF Frameworks in NSS",
          igotCourseUrl: "https://igotkarmayogi.gov.in/app/explore?primaryCategory=Course&search=Data%20Quality%20Frameworks",
        };
      case 4:
        return {
          formula: "\\text{DEFF} = \\frac{\\text{Var}(\\hat{\\theta})_{\\text{Complex}}}{\\text{Var}(\\hat{\\theta})_{\\text{SRS}}} = \\frac{0.045}{0.025} = 1.80",
          formulaExplanation: "A DEFF of 1.80 signifies that cluster sampling has inflated the variance by 80% relative to pure Simple Random Sampling.",
          misconception: "Confusing DEFF (variance ratio) with DEFT (standard error ratio: \\sqrt{DEFF}).",
          memoryTip: "DEFF = Variance Ratio. DEFT = Root of DEFF.",
          igotCourseId: "course-1",
          igotCourseTitle: "Variance Estimation & Jackknife Techniques",
          igotCourseUrl: "https://igotkarmayogi.gov.in/app/explore?primaryCategory=Course&search=Sampling%20Techniques%20for%20Official%20Statistics",
        };
      default:
        return {
          formula: "\\hat{\\theta}_i^{\\text{EB}} = \\gamma_i \\hat{\\theta}_i^{\\text{Direct}} + (1 - \\gamma_i) \\mathbf{x}_i^T \\hat{\\beta}",
          formulaExplanation: "Empirical Bayes shrinkage estimator balances direct sample estimates with regression predictions based on satellite and administrative covariates.",
          misconception: "Direct estimators alone are unreliable when small area sample sizes fall below 30.",
          memoryTip: "Borrow statistical strength from administrative registries when sample size is small.",
          igotCourseId: "course-1",
          igotCourseTitle: "Small Area Estimation (SAE) for District Indicators",
          igotCourseUrl: "https://igotkarmayogi.gov.in/app/explore?primaryCategory=Course&search=Sampling%20Techniques%20for%20Official%20Statistics",
        };
    }
  };

  const richData = getEnrichedLearningData(question.id);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4 animate-in fade-in duration-200">
      <div 
        id="tour-teach-me-why-modal"
        className="bg-white rounded-3xl border border-[#E6DFD3] max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative flex flex-col no-scrollbar"
      >
        {/* Header with Tricolor Accent */}
        <div className="p-6 border-b border-[#E6DFD3] bg-gradient-to-r from-[#FFF4EC] via-white to-[#EEF2FB] flex items-start justify-between gap-4 sticky top-0 z-10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#264092] text-white flex items-center justify-center shadow-md">
              <Sparkles className="w-5 h-5 text-[#FFA730]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#F37023] bg-white px-2 py-0.5 rounded border border-[#F37023]/25">
                  Teach Me Why · Simple Explanation
                </span>
                <span className="text-[10px] text-[#64748B] font-semibold">
                  Skill: {question.skill}
                </span>
              </div>
              <h3 className="text-base sm:text-lg font-bold text-[#111827] font-editorial mt-1">
                How to Solve &amp; Concept Breakdown
              </h3>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white hover:bg-stone-100 text-stone-500 flex items-center justify-center transition-colors border border-stone-200 shrink-0"
            title="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-5">
          {/* Question Summary */}
          <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-[#E6DFD3] space-y-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#64748B]">
              Question Scenario
            </span>
            <p className="text-xs font-semibold text-[#1A2233] leading-relaxed">
              {question.text || question.question}
            </p>
          </div>

          {/* Correct vs Selected Option Pill */}
          <div className="space-y-2">
            {selectedOptionIndex !== undefined && (
              <div className={`p-3.5 rounded-xl border flex items-start gap-2.5 text-xs ${
                isUserCorrect 
                  ? 'bg-[#EBF7ED] border-[#138808]/30 text-[#0D6B3C]' 
                  : 'bg-[#FEF2F2] border-[#DC2626]/30 text-[#DC2626]'
              }`}>
                {isUserCorrect ? (
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-[#138808]" />
                ) : (
                  <XCircle className="w-4 h-4 shrink-0 mt-0.5 text-[#DC2626]" />
                )}
                <div>
                  <span className="font-bold block">
                    {isUserCorrect ? 'Your Answer was Correct!' : 'Your Answer was Incorrect:'}
                  </span>
                  <p className="text-[11px] mt-0.5 opacity-90">
                    {userOptionText}
                  </p>
                </div>
              </div>
            )}

            {!isUserCorrect && (
              <div className="p-3.5 rounded-xl bg-[#EBF7ED] border border-[#138808]/30 text-[#0D6B3C] flex items-start gap-2.5 text-xs">
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-[#138808]" />
                <div>
                  <span className="font-bold block">Correct Answer:</span>
                  <p className="text-[11px] mt-0.5 text-[#0D6B3C] font-semibold">
                    {correctOptionText}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Section 1: Intuition & Mathematical Formulation */}
          <div className="p-4 rounded-2xl bg-white border border-[#E6DFD3] shadow-xs space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold text-[#264092]">
              <Calculator className="w-4 h-4 text-[#F37023]" />
              <span>Mathematical Formula & Derivation</span>
            </div>
            <div className="p-3 rounded-xl bg-[#1A2233] text-[#FFA730] font-mono text-xs overflow-x-auto text-center py-3 border border-stone-800">
              {richData.formula}
            </div>
            <p className="text-xs text-[#475569] leading-relaxed">
              {richData.formulaExplanation}
            </p>
          </div>

          {/* Section 2: Common Misconception Alert */}
          <div className="p-4 rounded-2xl bg-[#FFF4EC] border border-[#F37023]/25 space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold text-[#D3540F]">
              <HelpCircle className="w-4 h-4 text-[#F37023]" />
              <span>Common Pitfall & Misconception</span>
            </div>
            <p className="text-xs text-[#1A2233] leading-relaxed">
              {richData.misconception}
            </p>
          </div>

          {/* Section 3: Practical Rule of Thumb */}
          <div className="p-4 rounded-2xl bg-[#EBF7ED] border border-[#138808]/25 space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-bold text-[#0D6B3C]">
              <Lightbulb className="w-4 h-4 text-[#138808]" />
              <span>Field Statistician Memory Aid</span>
            </div>
            <p className="text-xs font-semibold text-[#0D6B3C]">
              💡 {richData.memoryTip}
            </p>
          </div>

          {/* Section 4: Official MoSPI Citation */}
          {question.officialCitation && (
            <div className="p-3.5 rounded-xl bg-[#FAF8F5] border border-[#E6DFD3] flex items-center gap-2 text-xs text-[#475569]">
              <BookOpen className="w-4 h-4 text-[#264092] shrink-0" />
              <span className="text-[11px] leading-relaxed">
                <strong className="text-[#1A2233]">Official MoSPI Citation:</strong> {question.officialCitation}
              </span>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="p-5 border-t border-[#E6DFD3] bg-[#FAF8F5] flex flex-col sm:flex-row items-center justify-between gap-3 sticky bottom-0 z-10">
          <button
            onClick={() => {
              if (onAskAI) {
                onClose();
                onAskAI(`Can you explain the formula and practical intuition for ${question.skill}: "${question.text || question.question}"?`);
              }
            }}
            className="w-full sm:w-auto px-4 py-2 rounded-xl bg-white border border-[#264092]/30 hover:bg-[#EEF2FB] text-[#264092] text-xs font-semibold flex items-center justify-center gap-2 transition-colors shadow-xs"
          >
            <Bot className="w-4 h-4 text-[#264092]" />
            <span>Ask VidyaDhara AI Assistant</span>
          </button>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button
              onClick={() => {
                const targetUrl = richData.igotCourseUrl || getIgotCourseUrl(richData.igotCourseId || richData.igotCourseTitle);
                window.open(targetUrl, '_blank', 'noopener,noreferrer');
                if (onOpenCourse) {
                  onOpenCourse(richData.igotCourseId);
                }
                onClose();
              }}
              className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-[#F37023] hover:bg-[#D3540F] text-white text-xs font-semibold flex items-center justify-center gap-2 transition-all shadow-xs"
            >
              <GraduationCap className="w-4 h-4 text-white" />
              <span>Launch iGOT Course</span>
              <ExternalLink className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
