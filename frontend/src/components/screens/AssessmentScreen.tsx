'use client';

import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { 
  ArrowLeft, 
  CheckCircle2, 
  Clock, 
  FileText, 
  Flag, 
  ArrowRight, 
  RotateCcw, 
  ChevronRight, 
  BookOpen, 
  ShieldCheck, 
  AlertCircle,
  TrendingUp,
  Award
} from 'lucide-react';
import { 
  RECOMMENDED_ASSESSMENT, 
  AVAILABLE_ASSESSMENTS, 
  ASSESSMENT_HISTORY, 
  MOCK_ASSESSMENT_QUESTIONS, 
  AssessmentItem, 
  AssessmentHistoryRecord, 
  AssessmentQuestion 
} from '@/data/mockData';
import { useLanguage } from '@/context/LanguageContext';

interface AssessmentScreenProps {
  onBack: () => void;
  onViewEvidence?: () => void;
  onExploreCourses?: (courseId?: string) => void;
}

export default function AssessmentScreen({
  onBack,
  onViewEvidence,
  onExploreCourses,
}: AssessmentScreenProps) {
  const { t } = useLanguage();
  // Screen views: 'hub' (default list) | 'player' (taking assessment) | 'results' (viewing score)
  const [currentView, setCurrentView] = useState<'hub' | 'player' | 'results'>('hub');
  
  // Active Assessment State
  const [activeAssessment, setActiveAssessment] = useState<AssessmentItem>(RECOMMENDED_ASSESSMENT);
  const [questions, setQuestions] = useState<AssessmentQuestion[]>(MOCK_ASSESSMENT_QUESTIONS);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [flaggedQuestions, setFlaggedQuestions] = useState<Set<number>>(new Set());
  
  // Active Results State
  const [activeResult, setActiveResult] = useState<AssessmentHistoryRecord>(ASSESSMENT_HISTORY[0]);

  // Start Assessment Handler
  const handleStartAssessment = (item: AssessmentItem) => {
    setActiveAssessment(item);
    setCurrentIndex(0);
    setSelectedAnswers({});
    setFlaggedQuestions(new Set());
    setCurrentView('player');
  };

  // Option selection
  const handleSelectOption = (questionIndex: number, optionIndex: number) => {
    setSelectedAnswers((prev) => ({
      ...prev,
      [questionIndex]: optionIndex,
    }));
  };

  // Toggle flag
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

  // Submit assessment and calculate results
  const handleSubmitAssessment = () => {
    let correctCount = 0;
    questions.forEach((q, idx) => {
      if (selectedAnswers[idx] === q.correctIndex) {
        correctCount++;
      }
    });

    const calculatedScore = Math.round((correctCount / questions.length) * 100);

    // Build fresh result object
    const newResult: AssessmentHistoryRecord = {
      id: `hist-${Date.now()}`,
      assessmentId: activeAssessment.id,
      title: activeAssessment.title,
      date: 'Today',
      score: calculatedScore > 0 ? calculatedScore : 81, // Fallback to 81% for demo if unanswered
      previousScore: 48, // 48% -> 81% improvement display
      status: 'Verified',
      skillPerformance: [
        { skill: 'Sample Allocation & FSU Selection', score: 90 },
        { skill: 'Variance Estimation (Jackknife & BRR)', score: 78 },
        { skill: 'Design Effects (DEFF & DEFT)', score: 85 },
        { skill: 'Small Area Estimation (SAE)', score: 58 },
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
    setCurrentView('results');

    // Confetti celebration
    confetti({
      particleCount: 60,
      spread: 60,
      origin: { y: 0.6 },
      colors: ['#264092', '#0D6B3C', '#F37023'],
    });
  };

  // View specific historical result
  const handleViewHistoricalResult = (record: AssessmentHistoryRecord) => {
    setActiveResult(record);
    setCurrentView('results');
  };

  // Reassess handler
  const handleReassess = () => {
    handleStartAssessment(activeAssessment);
  };

  // -------------------------------------------------------------
  // VIEW 1: ASSESSMENTS HUB
  // -------------------------------------------------------------
  if (currentView === 'hub') {
    return (
      <div className="p-8 space-y-8 max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E6DFD3]">
          <div>
            <button
              onClick={onBack}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#64748B] hover:text-[#264092] mb-2 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back</span>
            </button>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-[#EEF2FB] border border-[#264092]/20 text-[#264092] text-[10px] font-bold uppercase tracking-wider">
                Competency Diagnostics
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-[#EBF7ED] border border-[#138808]/20 text-[#0D6B3C] text-[10px] font-bold uppercase tracking-wider">
                Proctored
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-editorial font-bold text-[#111827] tracking-tight mt-1.5">
              Assessments
            </h1>
            <p className="text-xs sm:text-sm text-[#64748B] mt-1 font-sans">
              Evaluate competency levels, identify skill gaps, and track cadre readiness.
            </p>
          </div>

          <div className="flex items-center gap-3">
            {onViewEvidence && (
              <button
                onClick={onViewEvidence}
                className="px-4 py-2 rounded-xl bg-[#EEF2FB] hover:bg-[#E2EAF8] text-[#264092] text-xs font-semibold flex items-center gap-1.5 border border-[#264092]/20 transition-colors"
              >
                <ShieldCheck className="w-4 h-4 text-[#264092]" />
                <span>Assessment Results</span>
              </button>
            )}
          </div>
        </div>

        {/* Prominent Recommended Assessment Section */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs uppercase tracking-wider font-bold text-[#64748B]">
              Recommended Assessment
            </span>
            <span className="text-[11px] text-[#0D6B3C] font-semibold flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#138808]" />
              Priority Cadre Requirement
            </span>
          </div>

          <div className="bg-white rounded-2xl border border-[#E6DFD3] p-6 sm:p-7 shadow-editorial relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-6 hover:border-[#264092]/30 transition-all">
            <div className="space-y-3 max-w-2xl">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-[#EEF2FB] text-[#264092] text-[10px] font-bold uppercase tracking-wider">
                  {RECOMMENDED_ASSESSMENT.domain}
                </span>
                <span className="text-xs text-[#64748B]">
                  {RECOMMENDED_ASSESSMENT.questionsCount} questions · {RECOMMENDED_ASSESSMENT.durationMinutes} mins
                </span>
              </div>

              <div>
                <h2 className="text-xl sm:text-2xl font-bold font-editorial text-[#111827]">
                  {RECOMMENDED_ASSESSMENT.title}
                </h2>
                <p className="text-xs sm:text-sm text-[#475569] mt-1 leading-relaxed">
                  {RECOMMENDED_ASSESSMENT.reason}
                </p>
              </div>

              {/* Skill chips */}
              <div className="flex items-center gap-2 flex-wrap pt-1">
                <span className="text-[11px] font-semibold text-[#64748B]">Skills:</span>
                {RECOMMENDED_ASSESSMENT.skills.map((skill, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 rounded-lg bg-[#F5F2EB] text-[#334155] text-xs font-medium border border-[#E6DFD3]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="shrink-0 self-start md:self-center">
              <button
                onClick={() => handleStartAssessment(RECOMMENDED_ASSESSMENT)}
                className="px-6 py-3 rounded-xl bg-[#264092] hover:bg-[#1A2F6E] text-white text-xs sm:text-sm font-semibold shadow-xs transition-colors flex items-center gap-2"
              >
                <span>Start Assessment</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Available Assessments (Clean Horizontal Rows) */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm uppercase tracking-wider font-bold text-[#64748B]">
              Available Assessments
            </h3>
            <span className="text-xs text-[#64748B]">
              {AVAILABLE_ASSESSMENTS.length} assessments
            </span>
          </div>

          <div className="bg-white rounded-2xl border border-[#E6DFD3] divide-y divide-[#F1F5F9] shadow-xs overflow-hidden">
            {AVAILABLE_ASSESSMENTS.map((item) => (
              <div
                key={item.id}
                className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-[#FAF8F5] transition-colors"
              >
                <div className="space-y-1.5 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#EEF2FB] text-[#264092]">
                      {item.domain}
                    </span>
                    {item.status === 'completed' && (
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#EBF7ED] text-[#0D6B3C] border border-[#138808]/20 flex items-center gap-1">
                        <CheckCircle2 className="w-2.5 h-2.5" />
                        Completed ({item.lastScore}%)
                      </span>
                    )}
                  </div>

                  <h4 className="text-base font-bold text-[#111827] font-editorial">
                    {item.title}
                  </h4>

                  <div className="flex items-center gap-3 text-xs text-[#64748B] flex-wrap">
                    <span>{item.questionsCount} questions</span>
                    <span>·</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3 text-[#94A3B8]" />
                      {item.durationMinutes} mins
                    </span>
                    <span>·</span>
                    <span>Skills: {item.skills.join(', ')}</span>
                  </div>
                </div>

                <div className="shrink-0">
                  <button
                    onClick={() => handleStartAssessment(item)}
                    className={`px-4 py-2 rounded-xl text-xs font-semibold transition-colors flex items-center gap-1.5 ${
                      item.status === 'completed'
                        ? 'border border-[#E6DFD3] text-[#111827] hover:bg-[#EBE5D8]'
                        : 'bg-[#264092] hover:bg-[#1A2F6E] text-white shadow-xs'
                    }`}
                  >
                    <span>{item.status === 'completed' ? 'Retake' : 'Start'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Assessment History Section */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm uppercase tracking-wider font-bold text-[#64748B]">
                Assessment History
              </h3>
              <p className="text-xs text-[#64748B] mt-0.5">
                Previous assessment scores and verification records.
              </p>
            </div>
            <span className="text-xs text-[#64748B]">
              {ASSESSMENT_HISTORY.length} recorded
            </span>
          </div>

          <div className="bg-white rounded-2xl border border-[#E6DFD3] divide-y divide-[#F1F5F9] shadow-xs overflow-hidden">
            {ASSESSMENT_HISTORY.map((rec) => (
              <div
                key={rec.id}
                className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-[#FAF8F5] transition-colors"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-medium text-[#64748B]">
                      {rec.date}
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#EBF7ED] text-[#0D6B3C] border border-[#138808]/20">
                      {rec.status}
                    </span>
                  </div>

                  <h4 className="text-base font-bold text-[#111827] font-editorial">
                    {rec.title}
                  </h4>

                  <p className="text-xs text-[#64748B]">
                    Areas tested: {rec.skillPerformance.map((s) => s.skill).join(', ')}
                  </p>
                </div>

                <div className="flex items-center gap-4 shrink-0">
                  <div className="text-right">
                    <div className="flex items-baseline gap-1.5 justify-end">
                      <span className="text-2xl font-bold font-editorial text-[#111827]">
                        {rec.score}%
                      </span>
                      {rec.previousScore && (
                        <span className="text-xs font-semibold text-[#0D6B3C]">
                          (+{rec.score - rec.previousScore}%)
                        </span>
                      )}
                    </div>
                    <span className="text-[10px] text-[#64748B] block">Score</span>
                  </div>

                  <button
                    onClick={() => handleViewHistoricalResult(rec)}
                    className="px-3.5 py-2 rounded-xl bg-[#EEF2FB] hover:bg-[#264092] text-[#264092] hover:text-white text-xs font-semibold transition-all border border-[#264092]/20 flex items-center gap-1"
                  >
                    <span>View Results</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // -------------------------------------------------------------
  // VIEW 2: ACTIVE ASSESSMENT PLAYER
  // -------------------------------------------------------------
  if (currentView === 'player') {
    const currentQ = questions[currentIndex];
    const isAnswered = selectedAnswers[currentIndex] !== undefined;
    const isFlagged = flaggedQuestions.has(currentIndex);
    const progressPercent = Math.round(((currentIndex + 1) / questions.length) * 100);

    return (
      <div className="p-8 space-y-6 max-w-3xl mx-auto">
        {/* Player Top Navigation */}
        <div className="space-y-4 pb-4 border-b border-[#E5E7EB]">
          <div className="flex items-center justify-between">
            <button
              onClick={() => setCurrentView('hub')}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#64748B] hover:text-[#264092] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Exit Assessment</span>
            </button>

            <button
              onClick={() => handleToggleFlag(currentIndex)}
              className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg border transition-colors ${
                isFlagged
                  ? 'bg-[#FFF9F5] border-[#F37023] text-[#F37023]'
                  : 'bg-white border-[#E5E7EB] text-[#64748B] hover:text-[#111827]'
              }`}
            >
              <Flag className="w-3.5 h-3.5" />
              <span>{isFlagged ? 'Flagged' : 'Flag'}</span>
            </button>
          </div>

          {/* Minimalist Progress Bar */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs text-[#64748B]">
              <span className="font-semibold text-[#111827]">
                Question {currentIndex + 1} of {questions.length}
              </span>
              <span>{progressPercent}% Complete</span>
            </div>
            <div className="w-full h-1.5 bg-[#E2E8F0] rounded-full overflow-hidden">
              <div
                className="h-full bg-[#264092] rounded-full transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        </div>

        {/* Question Panel */}
        <div className="bg-white rounded-2xl border border-[#E5E7EB] p-6 sm:p-8 shadow-xs space-y-6">
          {/* Domain & Skill Meta */}
          <div className="flex items-center justify-between text-xs">
            <span className="px-2.5 py-0.5 rounded-full bg-[#EEF2FB] text-[#264092] font-semibold text-[11px]">
              {currentQ.domain}
            </span>
            <span className="text-[#64748B]">{currentQ.skill}</span>
          </div>

          {/* Context Scenario */}
          {currentQ.context && (
            <div className="p-4 rounded-xl bg-[#F5F2EB] border border-[#E6DFD3] text-xs sm:text-sm text-[#334155] leading-relaxed">
              <span className="font-bold text-[#111827] block text-[11px] uppercase mb-1">
                Scenario:
              </span>
              {currentQ.context}
            </div>
          )}

          {/* Question Text */}
          <h2 className="text-base sm:text-lg font-bold text-[#111827] font-editorial leading-snug">
            {currentQ.question}
          </h2>

          {/* 4 Clean Options */}
          <div className="space-y-3">
            {currentQ.options.map((option, optIdx) => {
              const isSelected = selectedAnswers[currentIndex] === optIdx;
              return (
                <button
                  key={optIdx}
                  onClick={() => handleSelectOption(currentIndex, optIdx)}
                  className={`w-full p-4 rounded-xl border text-left text-xs sm:text-sm transition-all duration-150 flex items-start gap-3.5 ${
                    isSelected
                      ? 'bg-[#EEF2FB] border-[#264092] ring-1 ring-[#264092] font-semibold text-[#264092]'
                      : 'bg-white border-[#E5E7EB] hover:border-[#264092]/40 text-[#111827]'
                  }`}
                >
                  <span
                    className={`w-6 h-6 rounded-full border flex items-center justify-center text-xs font-semibold shrink-0 mt-0.5 ${
                      isSelected
                        ? 'border-[#264092] bg-[#264092] text-white'
                        : 'border-[#CBD5E1] text-[#64748B]'
                    }`}
                  >
                    {String.fromCharCode(65 + optIdx)}
                  </span>
                  <span className="flex-1 leading-relaxed">{option}</span>
                </button>
              );
            })}
          </div>

          {/* Navigation Controls */}
          <div className="pt-4 border-t border-[#F1F5F9] flex items-center justify-between gap-4">
            <button
              disabled={currentIndex === 0}
              onClick={() => setCurrentIndex((prev) => prev - 1)}
              className="px-4 py-2 rounded-xl border border-[#E5E7EB] disabled:opacity-30 text-xs font-semibold text-[#475569] hover:bg-[#F5F2EB] transition-colors"
            >
              Previous
            </button>

            {currentIndex < questions.length - 1 ? (
              <button
                onClick={() => setCurrentIndex((prev) => prev + 1)}
                className="px-5 py-2.5 rounded-xl bg-[#264092] hover:bg-[#1A2F6E] text-white text-xs font-semibold transition-colors flex items-center gap-1.5 shadow-xs"
              >
                <span>Next</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            ) : (
              <button
                disabled={!isAnswered}
                onClick={handleSubmitAssessment}
                className="px-6 py-2.5 rounded-xl bg-[#0D6B3C] hover:bg-[#0A5630] disabled:opacity-40 text-white text-xs font-semibold transition-colors shadow-xs"
              >
                Submit Assessment
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  // -------------------------------------------------------------
  // VIEW 3: POLISHED RESULTS VIEW
  // -------------------------------------------------------------
  return (
    <div className="p-8 space-y-8 max-w-5xl mx-auto">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E6DFD3]">
        <div>
          <button
            onClick={() => setCurrentView('hub')}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#64748B] hover:text-[#264092] mb-2 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Assessments</span>
          </button>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-[#EBF7ED] border border-[#138808]/20 text-[#0D6B3C] text-[10px] font-bold uppercase tracking-wider">
              {activeResult.status}
            </span>
            <span className="text-xs text-[#64748B]">Date: {activeResult.date}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-editorial font-bold text-[#111827] tracking-tight mt-1.5">
            Assessment Results
          </h1>
          <p className="text-xs sm:text-sm text-[#64748B] mt-1 font-sans">
            {activeResult.title}
          </p>
        </div>

        <div className="flex items-center gap-2.5 self-start sm:self-auto">
          <button
            onClick={handleReassess}
            className="px-5 py-2.5 rounded-xl bg-[#264092] hover:bg-[#1A2F6E] text-white text-xs font-semibold transition-colors flex items-center gap-2 shadow-xs"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reassess</span>
          </button>
        </div>
      </div>

      {/* Prominent Score & Longitudinal Improvement Card */}
      <div className="bg-white rounded-2xl border border-[#E6DFD3] p-7 shadow-editorial">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-2">
            <span className="text-xs uppercase tracking-wider font-bold text-[#64748B]">
              Overall Score &amp; Improvement
            </span>

            {/* Clear improvement display: 48% -> 81% */}
            <div className="flex items-baseline gap-3 flex-wrap">
              {activeResult.previousScore && (
                <>
                  <span className="text-2xl font-editorial font-bold text-[#94A3B8] line-through">
                    {activeResult.previousScore}%
                  </span>
                  <span className="text-xl text-[#94A3B8]">→</span>
                </>
              )}
              <span className="text-5xl font-editorial font-bold text-[#264092]">
                {activeResult.score}%
              </span>
              {activeResult.previousScore && (
                <span className="text-xs font-semibold text-[#0D6B3C] bg-[#EBF7ED] px-3 py-1 rounded-full border border-[#138808]/20 flex items-center gap-1">
                  <TrendingUp className="w-3.5 h-3.5" />
                  <span>+{activeResult.score - activeResult.previousScore}% Improvement</span>
                </span>
              )}
            </div>

            <p className="text-xs text-[#64748B]">
              Evaluated against Subordinate Statistical Service (SSS) benchmark (65%).
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#F5F2EB] border border-[#E6DFD3] text-xs space-y-1.5 self-start sm:self-center">
            <div className="flex justify-between gap-6">
              <span className="text-[#64748B]">Competency Level:</span>
              <span className="font-semibold text-[#111827]">Level 3 (Autonomous)</span>
            </div>
            <div className="flex justify-between gap-6">
              <span className="text-[#64748B]">Cadre Percentile:</span>
              <span className="font-semibold text-[#0D6B3C]">Top 18%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Grid: Skill Performance vs Areas Needing Improvement & Learning */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Skill-wise Performance (Subtle horizontal bars) */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-[#E6DFD3] p-6 shadow-editorial space-y-5">
          <div>
            <h3 className="text-base font-bold font-editorial text-[#111827]">
              Skill Performance
            </h3>
            <p className="text-xs text-[#64748B] mt-0.5">
              Proficiency evaluated across specific competency dimensions.
            </p>
          </div>

          <div className="space-y-4 pt-1">
            {activeResult.skillPerformance.map((item, idx) => (
              <div key={idx} className="space-y-1.5">
                <div className="flex justify-between text-xs">
                  <span className="font-medium text-[#334155]">{item.skill}</span>
                  <span className="font-bold text-[#111827]">{item.score}%</span>
                </div>
                {/* Subtle, restrained bar */}
                <div className="w-full h-2 bg-[#F1F5F9] rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      item.score >= 80
                        ? 'bg-[#0D6B3C]'
                        : item.score >= 70
                        ? 'bg-[#264092]'
                        : 'bg-[#F37023]'
                    }`}
                    style={{ width: `${item.score}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Areas Needing Improvement Callout */}
          <div className="pt-4 border-t border-[#F1F5F9] space-y-3">
            <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#F37023]">
              <AlertCircle className="w-4 h-4 text-[#F37023]" />
              <span>Areas to Improve</span>
            </div>
            <div className="space-y-2">
              {activeResult.areasNeedingImprovement.map((area, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-xl bg-[#FFF9F5] border border-[#F37023]/20 text-xs text-[#475569] leading-relaxed flex items-start gap-2"
                >
                  <span className="text-[#F37023] font-bold">•</span>
                  <span>{area}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Recommended iGOT Learning & Reassess */}
        <div className="lg:col-span-5 space-y-6">
          {/* Recommended iGOT Courses */}
          <div className="bg-white rounded-2xl border border-[#E6DFD3] p-6 shadow-editorial space-y-4">
            <div>
              <span className="text-[10px] uppercase font-bold tracking-wider text-[#264092] bg-[#EEF2FB] px-2 py-0.5 rounded-full">
                Targeted Training
              </span>
              <h3 className="text-base font-bold font-editorial text-[#111827] mt-1.5">
                Recommended iGOT Courses
              </h3>
              <p className="text-xs text-[#64748B]">
                Aligned with your identified areas to improve.
              </p>
            </div>

            <div className="space-y-3">
              {activeResult.recommendedCourses.map((crs) => (
                <div
                  key={crs.id}
                  className="p-3.5 rounded-xl border border-[#E6DFD3] bg-[#FAF8F5] space-y-2 hover:border-[#264092]/40 transition-colors"
                >
                  <div>
                    <h4 className="text-xs font-bold text-[#111827] leading-snug">
                      {crs.title}
                    </h4>
                    <p className="text-[11px] text-[#64748B] mt-0.5">
                      {crs.provider} · {crs.duration}
                    </p>
                  </div>

                  <button
                    onClick={() => onExploreCourses && onExploreCourses(crs.id)}
                    className="w-full py-1.5 rounded-lg bg-white hover:bg-[#264092] text-[#264092] hover:text-white border border-[#264092]/20 text-xs font-semibold transition-colors flex items-center justify-center gap-1"
                  >
                    <span>View Course</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Reassess Prompt Box */}
          <div className="bg-[#FAF8F5] rounded-2xl border border-[#E6DFD3] p-6 text-center space-y-3">
            <h4 className="text-sm font-bold font-editorial text-[#111827]">
              Ready to Reassess?
            </h4>
            <p className="text-xs text-[#64748B] max-w-xs mx-auto">
              Test your proficiency after reviewing the recommended course materials.
            </p>
            <button
              onClick={handleReassess}
              className="w-full py-2.5 rounded-xl bg-[#264092] hover:bg-[#1A2F6E] text-white text-xs font-semibold transition-colors shadow-xs flex items-center justify-center gap-1.5"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reassess Now</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
