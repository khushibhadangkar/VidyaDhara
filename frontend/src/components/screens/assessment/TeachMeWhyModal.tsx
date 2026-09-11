'use client';

import React from 'react';
import { 
  Sparkles, 
  X, 
  BookOpen, 
  Lightbulb, 
  Calculator, 
  Bot, 
  GraduationCap, 
  AlertTriangle,
  HelpCircle,
  ExternalLink,
  BrainCircuit,
  Compass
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
  onAskAI,
  onOpenCourse,
}: TeachMeWhyModalProps) {
  if (!isOpen) return null;

  // Question-specific rich learning data (Formulas, Memory Aids, Misconceptions)
  // Designed pedagogically to teach principles without revealing the multiple-choice answer letter
  const getEnrichedLearningData = (qId: number) => {
    switch (qId) {
      case 1:
        return {
          formula: "DEFF = 1 + (b - 1) \\rho \\quad \\text{where } b = \\text{cluster size, } \\rho = \\text{intra-class correlation}",
          formulaExplanation: "As cluster size (b) increases, the Design Effect increases proportionally to intra-class correlation. Therefore, sampling MORE clusters with FEWER households per cluster minimizes the total survey variance.",
          misconception: "Many officers assume increasing household sample size per FSU always improves precision. However, when households within the same block are similar (high intra-class correlation), interviewing more households in the same block yields diminishing returns.",
          memoryTip: "Remember: 'Wide & Shallow beats Narrow & Deep' in clustered multi-stage sampling.",
          analyticalClue: "Consider whether interviewing more households within the same cluster provides new independent information when ρ > 0.",
          igotCourseId: "course-1",
          igotCourseTitle: "Sampling Techniques for Official Statistics (Module 2: Kish Cluster Allocation)",
          igotCourseUrl: "https://portal.igotkarmayogi.gov.in/auth/realms/sunbird/protocol/openid-connect/auth?client_id=portal&state=a559b57f-c90a-48db-85f4-a3813e6762c3&redirect_uri=https%3A%2F%2Fportal.igotkarmayogi.gov.in%2Fprotected%2Fv8%2Fresource%2F%3Fredirect_uri%3D%252Fapp%252Ftoc%252Fdo_1140684959683543041264%26auth_callback%3D1&scope=openid&response_type=code",
        };
      case 2:
        return {
          formula: "P_{i,t}^{\\text{imputed}} = P_{i,t-1} \\times \\left( \\prod_{j \\in S_k} \\frac{P_{j,t}}{P_{j,t-1}} \\right)^{1/n}",
          formulaExplanation: "Imputation uses the geometric mean relative price movement of observed peer items in the identical sub-group and market stratum.",
          misconception: "Carrying forward old price quotes masks true inflationary spikes and dampens CPI volatility.",
          memoryTip: "MoSPI CPI Golden Rule: Never carry forward prices past 1 month; use adjacent item relatives.",
          analyticalClue: "Think about how price movements of related items in the same market sub-group reflect current economic conditions.",
          igotCourseId: "course-4",
          igotCourseTitle: "Official Statistics & CPI Price Relatives Compilation",
          igotCourseUrl: "https://portal.igotkarmayogi.gov.in/auth/realms/sunbird/protocol/openid-connect/auth?client_id=portal&state=a559b57f-c90a-48db-85f4-a3813e6762c3&redirect_uri=https%3A%2F%2Fportal.igotkarmayogi.gov.in%2Fprotected%2Fv8%2Fresource%2F%3Fredirect_uri%3D%252Fapp%252Ftoc%252Fdo_1140684959683543041264%26auth_callback%3D1&scope=openid&response_type=code",
        };
      case 3:
        return {
          formula: "\\text{Rule: } \\sum_{i=1}^n \\mathbb{I}(x_i \\in \\text{Cell}) \\ge 3 \\quad \\& \\quad \\text{Secondary Suppression on Marginals}",
          formulaExplanation: "A minimum threshold of 3 distinct reporting units is enforced before microdata dissemination to eliminate the risk of algebraic differencing attacks.",
          misconception: "Anonymizing names alone is insufficient; small cells can be cross-referenced with external voter/census registries.",
          memoryTip: "Rule of 3: If n < 3, suppress or combine cells to prevent deductive re-identification.",
          analyticalClue: "Evaluate how marginal row and column totals could allow someone to solve for a single private enterprise algebraically.",
          igotCourseId: "course-3",
          igotCourseTitle: "Data Quality & UN-NQAF Frameworks in NSS",
          igotCourseUrl: "https://portal.igotkarmayogi.gov.in/auth/realms/sunbird/protocol/openid-connect/auth?client_id=portal&state=a559b57f-c90a-48db-85f4-a3813e6762c3&redirect_uri=https%3A%2F%2Fportal.igotkarmayogi.gov.in%2Fprotected%2Fv8%2Fresource%2F%3Fredirect_uri%3D%252Fapp%252Ftoc%252Fdo_1140684959683543041264%26auth_callback%3D1&scope=openid&response_type=code",
        };
      case 4:
        return {
          formula: "\\text{DEFF} = \\frac{\\text{Var}(\\hat{\\theta})_{\\text{Complex}}}{\\text{Var}(\\hat{\\theta})_{\\text{SRS}}} = \\text{DEFT}^2 \\quad \\& \\quad \\text{DEFT} = \\frac{\\text{SE}_{\\text{Complex}}}{\\text{SE}_{\\text{SRS}}}",
          formulaExplanation: "The Design Effect (DEFF) measures variance inflation due to clustering relative to simple random sampling. When DEFF > 1.0, clustering increases the variance; when DEFF < 1.0, precision is higher than SRS.",
          misconception: "Confusing DEFF (variance ratio) with DEFT (standard error ratio: sqrt(DEFF)).",
          memoryTip: "DEFF = Variance Ratio. DEFT = Root of DEFF (Standard Error Ratio).",
          analyticalClue: "Compare the complex design variance in the numerator with the simple random sampling variance in the denominator.",
          igotCourseId: "course-1",
          igotCourseTitle: "Variance Estimation & Jackknife Techniques",
          igotCourseUrl: "https://portal.igotkarmayogi.gov.in/auth/realms/sunbird/protocol/openid-connect/auth?client_id=portal&state=a559b57f-c90a-48db-85f4-a3813e6762c3&redirect_uri=https%3A%2F%2Fportal.igotkarmayogi.gov.in%2Fprotected%2Fv8%2Fresource%2F%3Fredirect_uri%3D%252Fapp%252Ftoc%252Fdo_1140684959683543041264%26auth_callback%3D1&scope=openid&response_type=code",
        };
      default:
        return {
          formula: "\\hat{\\theta}_i^{\\text{EB}} = \\gamma_i \\hat{\\theta}_i^{\\text{Direct}} + (1 - \\gamma_i) \\mathbf{x}_i^T \\hat{\\beta}",
          formulaExplanation: "Empirical Bayes shrinkage estimator balances direct sample estimates with regression predictions based on auxiliary covariates.",
          misconception: "Direct estimators alone are unreliable when small area sample sizes fall below statutory thresholds.",
          memoryTip: "Borrow statistical strength from administrative registries when direct sample sizes are small.",
          analyticalClue: "Assess how auxiliary information can stabilize high-variance direct estimates.",
          igotCourseId: "course-1",
          igotCourseTitle: "Small Area Estimation (SAE) for District Indicators",
          igotCourseUrl: "https://portal.igotkarmayogi.gov.in/auth/realms/sunbird/protocol/openid-connect/auth?client_id=portal&state=a559b57f-c90a-48db-85f4-a3813e6762c3&redirect_uri=https%3A%2F%2Fportal.igotkarmayogi.gov.in%2Fprotected%2Fv8%2Fresource%2F%3Fredirect_uri%3D%252Fapp%252Ftoc%252Fdo_1140684959683543041264%26auth_callback%3D1&scope=openid&response_type=code",
        };
    }
  };

  const richData = getEnrichedLearningData(question.id);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-900/45 backdrop-blur-xs p-4 animate-in fade-in duration-200">
      <div 
        id="tour-teach-me-why-modal"
        className="bg-white rounded-3xl border border-[#E6DFD3] max-w-2xl w-full max-h-[88vh] shadow-2xl overflow-hidden flex flex-col no-scrollbar"
      >
        {/* Modal Header */}
        <div className="px-6 py-5 border-b border-[#E6DFD3] bg-[#FAF8F5] flex items-center justify-between gap-4 sticky top-0 z-10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#264092] text-white flex items-center justify-center shadow-xs shrink-0">
              <BrainCircuit className="w-5 h-5 text-[#FFA730]" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#F37023] bg-[#FFF4EC] px-2.5 py-0.5 rounded-full border border-[#F37023]/25 flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-[#F37023]" />
                  Socratic Concept Guide
                </span>
                <span className="text-[10px] text-[#264092] bg-[#EEF2FB] px-2.5 py-0.5 rounded-full font-semibold border border-[#264092]/20">
                  {question.domain}
                </span>
              </div>
              <h3 className="text-base font-bold text-[#111827] font-editorial mt-1">
                How to Reason Through This Concept
              </h3>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white hover:bg-[#F5F2EB] text-[#64748B] hover:text-[#1A2233] flex items-center justify-center transition-colors border border-[#E2E8F0] shrink-0"
            title="Close Guide"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-5 overflow-y-auto no-scrollbar">
          {/* Question Scenario Card */}
          <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-[#E6DFD3] space-y-1.5">
            <div className="flex items-center justify-between text-[10px] font-bold text-[#64748B] uppercase tracking-wider">
              <span className="flex items-center gap-1">
                <HelpCircle className="w-3 h-3 text-[#264092]" />
                Question Scenario
              </span>
              <span className="text-[#264092] font-semibold lowercase">skill: {question.skill}</span>
            </div>
            <p className="text-xs font-semibold text-[#1A2233] leading-relaxed">
              {question.context || question.text || question.question}
            </p>
          </div>

          {/* Socratic Analytical Guidance (Answer Not Disclosed) */}
          <div className="p-4 rounded-2xl bg-[#EEF2FB]/60 border border-[#264092]/20 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-bold text-[#264092]">
                <Compass className="w-4 h-4 text-[#F37023]" />
                <span>Analytical Approach &amp; Reasoning Clue</span>
              </div>
              <span className="text-[10px] font-bold text-[#0D6B3C] bg-[#EBF7ED] border border-emerald-200 px-2 py-0.5 rounded-md">
                Answer Not Disclosed
              </span>
            </div>
            <p className="text-xs text-[#1A2233] leading-relaxed font-sans">
              {question.scaffoldingHint || richData.analyticalClue}
            </p>
            <p className="text-[11px] text-[#64748B] pt-1.5 border-t border-[#264092]/10 leading-snug">
              💡 <strong>Self-Deduction Principle:</strong> This guide provides the mathematical formulas and operational rules so you can deduce the correct solution independently.
            </p>
          </div>

          {/* Mathematical Formulation Card */}
          <div className="p-4 rounded-2xl bg-white border border-[#E6DFD3] shadow-xs space-y-2.5">
            <div className="flex items-center gap-2 text-xs font-bold text-[#1A2233]">
              <Calculator className="w-4 h-4 text-[#F37023]" />
              <span>Governing Formula &amp; Mathematical Definition</span>
            </div>
            <div className="p-3 rounded-xl bg-[#F8FAFC] text-[#1E293B] font-mono text-xs text-center py-2.5 border border-[#E2E8F0] overflow-x-auto">
              {richData.formula}
            </div>
            <p className="text-xs text-[#475569] leading-relaxed">
              {richData.formulaExplanation}
            </p>
          </div>

          {/* Side-by-Side: Pitfall vs Field Heuristic */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {/* Misconception Alert */}
            <div className="p-4 rounded-2xl bg-[#FFF9F5] border border-[#F37023]/25 space-y-1.5 flex flex-col justify-between">
              <div className="space-y-1.5">
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#D3540F]">
                  <AlertTriangle className="w-3.5 h-3.5 text-[#F37023]" />
                  <span>Common Pitfall</span>
                </div>
                <p className="text-[11px] text-[#475569] leading-relaxed">
                  {richData.misconception}
                </p>
              </div>
            </div>

            {/* Field Memory Rule */}
            <div className="p-4 rounded-2xl bg-[#F6FAF7] border border-emerald-300/40 space-y-1.5 flex flex-col justify-between">
              <div className="space-y-1.5">
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#0D6B3C]">
                  <Lightbulb className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Field Memory Rule</span>
                </div>
                <p className="text-[11px] font-semibold text-[#0D6B3C] leading-relaxed">
                  💡 {richData.memoryTip}
                </p>
              </div>
            </div>
          </div>

          {/* Official MoSPI Citation */}
          {question.officialCitation && (
            <div className="p-3 rounded-xl bg-[#FAF8F5] border border-[#E6DFD3] flex items-center gap-2.5 text-xs text-[#475569]">
              <BookOpen className="w-4 h-4 text-[#264092] shrink-0" />
              <span className="text-[11px] leading-relaxed">
                <strong className="text-[#1A2233]">Official MoSPI Citation:</strong> {question.officialCitation}
              </span>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 border-t border-[#E6DFD3] bg-[#FAF8F5] flex flex-col sm:flex-row items-center justify-between gap-3 sticky bottom-0 z-10">
          <button
            onClick={() => {
              if (onAskAI) {
                onClose();
                onAskAI(`Can you explain the mathematical theory and reasoning for ${question.skill} without revealing the direct multiple-choice answer: "${question.text || question.question}"?`);
              }
            }}
            className="w-full sm:w-auto px-4 py-2 rounded-xl bg-white border border-[#264092]/25 hover:bg-[#EEF2FB] text-[#264092] text-xs font-semibold flex items-center justify-center gap-2 transition-colors shadow-2xs"
          >
            <Bot className="w-4 h-4 text-[#264092]" />
            <span>Ask VidyaDhara AI for Guidance</span>
          </button>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button
              onClick={() => {
                const targetUrl = "https://portal.igotkarmayogi.gov.in/auth/realms/sunbird/protocol/openid-connect/auth?client_id=portal&state=a559b57f-c90a-48db-85f4-a3813e6762c3&redirect_uri=https%3A%2F%2Fportal.igotkarmayogi.gov.in%2Fprotected%2Fv8%2Fresource%2F%3Fredirect_uri%3D%252Fapp%252Ftoc%252Fdo_1140684959683543041264%26auth_callback%3D1&scope=openid&response_type=code";
                window.open(targetUrl, '_blank', 'noopener,noreferrer');
                if (onOpenCourse) {
                  onOpenCourse(richData.igotCourseId);
                }
                onClose();
              }}
              className="w-full sm:w-auto px-4 py-2 rounded-xl bg-[#F37023] hover:bg-[#D3540F] text-white text-xs font-semibold flex items-center justify-center gap-2 transition-all shadow-xs"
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
