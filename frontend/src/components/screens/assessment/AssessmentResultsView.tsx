'use client';

import React, { useState } from 'react';
import { 
  ArrowLeft, 
  CheckCircle2, 
  XCircle, 
  RotateCcw, 
  ShieldCheck, 
  ShieldAlert,
  AlertTriangle,
  BookOpen, 
  ArrowRight,
  HelpCircle,
  Award,
  Sparkles,
  Target,
  GraduationCap,
  Building2,
  TrendingUp,
  BarChart3,
  Printer,
  ExternalLink,
  BrainCircuit,
  Code2,
  Copy,
  Check
} from 'lucide-react';
import { AssessmentHistoryRecord, AssessmentQuestion, DetailedSkillGap } from '@/types';
import { MistakePattern } from '@/lib/api';
import { 
  MOCK_ASSESSMENT_QUESTIONS, 
  COMPETENCY_AXES, 
  MOCK_MASTERY_ITEMS, 
  MOCK_DETAILED_SKILL_GAPS,
  getIgotCourseUrl
} from '@/data/mockData';
import { useLanguage } from '@/context/LanguageContext';
import Badge from '@/components/common/Badge';
import TeachMeWhyModal from './TeachMeWhyModal';

interface AssessmentResultsViewProps {
  result: AssessmentHistoryRecord;
  questions?: AssessmentQuestion[];
  selectedAnswers?: Record<number, number>;
  onBackToHub: () => void;
  onRetake: () => void;
  onViewEvidence?: () => void;
  onExploreCourse?: (courseId: string) => void;
  onAskAI?: (query: string) => void;
  mistakeDna?: MistakePattern[];
  aiConfidence?: number | null;
  onGeneratePractice?: () => void;
  onLaunchMission?: () => void;
  isGenerating?: boolean;
}

export default function AssessmentResultsView({
  result,
  questions = MOCK_ASSESSMENT_QUESTIONS,
  selectedAnswers = { 0: 1, 1: 1, 2: 0, 3: 1, 4: 1 },
  onBackToHub,
  onRetake,
  onViewEvidence,
  onExploreCourse,
  onAskAI,
  mistakeDna = [],
  aiConfidence,
  onGeneratePractice,
  onLaunchMission,
  isGenerating,
}: AssessmentResultsViewProps) {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<'gap-analysis' | 'explanations'>('gap-analysis');
  const [appliedCohorts, setAppliedCohorts] = useState<Record<string, boolean>>({});
  const [activeNotification, setActiveNotification] = useState<string | null>(null);
  const [selectedTeachMeWhyQuestion, setSelectedTeachMeWhyQuestion] = useState<{
    question: AssessmentQuestion;
    userChoice?: number;
  } | null>(null);

  const showFeedback = (msg: string) => {
    setActiveNotification(msg);
    setTimeout(() => setActiveNotification(null), 3500);
  };
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const isPassed = result.score >= 70;

  return (
    <div className="p-8 space-y-8 max-w-6xl mx-auto animate-in fade-in duration-300 relative">
      {/* Official Government Print Header (Shown only when printing) */}
      <div className="hidden print:block mb-6 pb-4 border-b-2 border-[#1A2233] text-center space-y-1">
        <p className="text-xs font-bold uppercase tracking-widest text-[#264092]">
          Government of India · Ministry of Statistics and Programme Implementation (MoSPI)
        </p>
        <h1 className="text-lg font-bold font-editorial text-black">
          Official Skill Test Record &amp; Summary
        </h1>
        <p className="text-[10px] text-stone-600">
          Mission Karmayogi ID: KY-2024-8841 · Cadre: Subordinate Statistical Service (SSS) · Issued: <span suppressHydrationWarning>{new Date().toLocaleDateString('en-IN')}</span>
        </p>
      </div>

      {/* Toast Feedback Notification */}
      {activeNotification && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#1A2233] text-white px-4 py-3 rounded-2xl shadow-xl flex items-center gap-2.5 text-xs font-semibold animate-in slide-in-from-bottom-3 duration-200 border border-white/10 no-print">
          <CheckCircle2 className="w-4 h-4 text-[#138808]" />
          <span>{activeNotification}</span>
        </div>
      )}
      {/* Top Navigation & Action Bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-[#E6DFD3] no-print">
        <button
          onClick={onBackToHub}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#64748B] hover:text-[#264092] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Assessment Hub</span>
        </button>

        <div className="flex items-center gap-3">
          {/* Print / PDF Export Button */}
          <button
            onClick={() => window.print()}
            className="px-4 py-2.5 rounded-xl bg-white border border-[#E6DFD3] hover:border-[#264092]/30 text-xs font-semibold text-[#1A2233] flex items-center gap-1.5 transition-colors shadow-xs"
            title="Print or Save as Official PDF Report"
          >
            <Printer className="w-4 h-4 text-[#F37023]" />
            <span>Print / Export PDF</span>
          </button>

          {/* Reassess Action Button */}
          <button
            id="tour-reassess-action"
            onClick={onRetake}
            className="px-5 py-2.5 rounded-xl bg-[#264092] hover:bg-[#1A2F6E] text-white text-xs font-semibold flex items-center gap-2 shadow-xs transition-all hover:scale-105"
          >
            <RotateCcw className="w-3.5 h-3.5 text-[#FFA730]" />
            <span>Reassess Now (Measure Improvement)</span>
          </button>

          {onViewEvidence && (
            <button
              onClick={onViewEvidence}
              className="px-4 py-2.5 rounded-xl bg-white border border-[#E6DFD3] hover:border-[#264092]/30 text-xs font-semibold text-[#264092] flex items-center gap-1.5 transition-colors"
            >
              <ShieldCheck className="w-4 h-4 text-[#264092]" />
              <span>Download Record</span>
            </button>
          )}
        </div>
      </div>

      {/* Main Overall Score & Evaluation Banner */}
      <div 
        id="tour-score-card"
        className="bg-white rounded-3xl border border-[#E6DFD3] p-7 shadow-editorial relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6"
      >
        <div className="space-y-3 text-center md:text-left">
          <div className="flex items-center gap-2 justify-center md:justify-start">
            <Badge variant={isPassed ? 'green' : 'saffron'}>
              <CheckCircle2 className="w-3.5 h-3.5" />
              Skill Evaluation: {isPassed ? 'Passed (Verified)' : 'Practice Needed'}
            </Badge>
            <span className="px-2.5 py-0.5 rounded-full bg-[#EEF2FB] text-[#264092] text-[10px] font-bold uppercase tracking-wider">
              MoSPI Skill Matrix
            </span>
          </div>

          <div>
            <h2 className="text-2xl sm:text-3xl font-editorial font-bold text-[#111827]">
              {result.title}
            </h2>
            <p className="text-xs sm:text-sm text-[#64748B] mt-1 max-w-lg leading-relaxed">
              Test completed. Your scores are updated in your learning profile.
            </p>
          </div>

          <div className="flex items-center gap-4 text-xs font-semibold text-[#64748B] pt-1 justify-center md:justify-start">
            <span>Verification ID: <code className="font-mono text-[10px] text-[#264092]">0x8f2a9c41...</code></span>
            <span>·</span>
            <span>National Standing: <strong className="text-[#1A2233]">Top 18%</strong></span>
          </div>
        </div>

        {/* Big Circular Overall Score Display */}
        <div className="flex flex-col items-center justify-center p-6 rounded-2xl bg-[#FAF8F5] border border-[#E6DFD3] min-w-[180px] shadow-xs">
          <span className="text-5xl font-editorial font-bold text-[#264092]">
            {result.score}%
          </span>
          <span className="text-[10px] uppercase font-bold text-[#64748B] mt-1 tracking-wider">
            Overall Test Score
          </span>
          <span className="text-[10px] text-[#138808] font-bold mt-1 bg-[#EBF7ED] px-2 py-0.5 rounded">
            Level 3 Practitioner
          </span>
        </div>
      </div>

      {/* Proctoring & Integrity Audit Summary Card */}
      {(() => {
        const switchCount = result.tabSwitchCount !== undefined 
          ? result.tabSwitchCount 
          : (result.proctoringViolations ? result.proctoringViolations.length : 0);
        const status = result.proctoringStatus || (switchCount === 0 ? 'Clean' : switchCount >= 3 ? 'Flagged' : 'Audited');
        const violations = result.proctoringViolations || [];

        return (
          <div className={`rounded-3xl border p-6 space-y-4 shadow-editorial transition-all ${
            status === 'Clean'
              ? 'bg-[#EBF7ED]/30 border-[#138808]/30'
              : status === 'Audited'
              ? 'bg-[#FFF4EC]/40 border-[#F37023]/30'
              : 'bg-[#FEF2F2]/40 border-[#DC2626]/30'
          }`}>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#F1F5F9] pb-4">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 ${
                  status === 'Clean'
                    ? 'bg-[#EBF7ED] text-[#138808] border border-[#138808]/20'
                    : status === 'Audited'
                    ? 'bg-[#FFF4EC] text-[#F37023] border border-[#F37023]/25'
                    : 'bg-[#FEF2F2] text-[#DC2626] border border-[#DC2626]/25'
                }`}>
                  {status === 'Clean' ? (
                    <ShieldCheck className="w-5 h-5" />
                  ) : status === 'Audited' ? (
                    <AlertTriangle className="w-5 h-5" />
                  ) : (
                    <ShieldAlert className="w-5 h-5" />
                  )}
                </div>
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="text-base font-editorial font-bold text-[#111827]">
                      Proctored Environment &amp; Integrity Audit
                    </h3>
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                      status === 'Clean'
                        ? 'bg-[#EBF7ED] text-[#0D6B3C] border border-[#138808]/30'
                        : status === 'Audited'
                        ? 'bg-[#FFF4EC] text-[#D3540F] border border-[#F37023]/30'
                        : 'bg-[#FEF2F2] text-[#DC2626] border border-[#DC2626]/30'
                    }`}>
                      {status === 'Clean' ? 'Verified Clean Protocol' : status === 'Audited' ? 'Audited with Warnings' : 'Security Flagged'}
                    </span>
                  </div>
                  <p className="text-xs text-[#64748B] mt-0.5">
                    Continuous focus monitoring and tab-switch audit under Mission Karmayogi evaluation standards.
                  </p>
                </div>
              </div>

              {/* Counter Pill */}
              <div className="flex items-center gap-2 self-start sm:self-auto bg-white px-3.5 py-2 rounded-2xl border border-[#E6DFD3] shadow-xs">
                <span className="text-[10px] uppercase font-bold text-[#64748B]">Tab Switches:</span>
                <span className={`text-xs font-bold font-mono px-2 py-0.5 rounded ${
                  switchCount === 0
                    ? 'bg-[#EBF7ED] text-[#0D6B3C]'
                    : switchCount < 3
                    ? 'bg-[#FFF4EC] text-[#F37023]'
                    : 'bg-[#FEF2F2] text-[#DC2626]'
                }`}>
                  {switchCount} / 3 Allowed
                </span>
              </div>
            </div>

            {/* Audit Status Description */}
            <div className="text-xs text-[#475569] leading-relaxed">
              {status === 'Clean' ? (
                <p>
                  ✅ <strong>Full Integrity Verified:</strong> 0 tab switches or focus departures were recorded during the active test session. This assessment satisfies Level 2 verification requirements.
                </p>
              ) : status === 'Audited' ? (
                <p>
                  ⚠️ <strong>Audit Notice:</strong> {switchCount} tab switch event(s) were logged during the session. While the score remains valid, the events have been appended to the official MoSPI digital log.
                </p>
              ) : (
                <p>
                  🚨 <strong>Security Threshold Exceeded:</strong> Maximum allowed tab-switch limit ({switchCount} violations) was reached during the test. This evaluation is flagged for administrative review.
                </p>
              )}
            </div>

            {/* Recorded Violations List if any */}
            {violations.length > 0 && (
              <div className="pt-2 border-t border-[#E6DFD3]/60 space-y-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#64748B] block">
                  Timestamped Violation Incident Log:
                </span>
                <div className="space-y-1.5">
                  {violations.map((v, vIdx) => (
                    <div
                      key={v.id || vIdx}
                      className={`p-2.5 rounded-xl border text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2 ${
                        v.severity === 'critical'
                          ? 'bg-white border-[#DC2626]/30 text-[#DC2626]'
                          : 'bg-white border-[#F37023]/30 text-[#475569]'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span className={`w-2 h-2 rounded-full ${v.severity === 'critical' ? 'bg-[#DC2626]' : 'bg-[#F37023]'}`} />
                        <span className="font-semibold text-[#1A2233]">
                          Incident #{vIdx + 1} ({v.type === 'tab_switch' ? 'Tab Switch' : 'Focus Loss'}):
                        </span>
                        <span className="text-[11px]">{v.message}</span>
                      </div>
                      <span className="text-[10px] font-mono font-bold text-[#64748B] shrink-0 bg-[#FAF8F5] px-2 py-0.5 rounded border border-[#E6DFD3]">
                        {v.timestamp}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        );
      })()}

      {/* Metacognitive Self-Awareness & Confidence Calibration Card */}
      {(() => {
        const calibration = result.metacognitiveCalibration || {
          selfAwarenessScore: 84,
          calibrationCategory: 'Well-Calibrated' as const,
          predictedScore: 75,
          actualScore: result.score || 82,
          scoreDelta: Math.abs(75 - (result.score || 82)),
          highConfidenceCorrect: 3,
          highConfidenceIncorrect: 1,
          lowConfidenceCorrect: 1,
          lowConfidenceIncorrect: 0,
          blindSpots: [
            {
              questionIndex: 2,
              questionText: 'Which formula represents the optimal allocation of sample size in stratified sampling?',
              chosenOption: 'Proportional allocation disregarding stratum variance',
              correctOption: 'Neyman allocation proportional to stratum size and standard deviation',
              skill: 'Stratified Sampling',
            },
          ],
        };

        return (
          <div className="bg-white rounded-3xl border border-[#E6DFD3] p-6 sm:p-7 shadow-editorial space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#F1F5F9] pb-4">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#264092] to-[#1A2F6E] text-white flex items-center justify-center shrink-0 shadow-xs">
                  <BrainCircuit className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="text-base sm:text-lg font-editorial font-bold text-[#111827]">
                      Self-Awareness &amp; Confidence Calibration
                    </h3>
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                      calibration.calibrationCategory === 'Well-Calibrated'
                        ? 'bg-[#EBF7ED] text-[#0D6B3C] border border-[#138808]/30'
                        : calibration.calibrationCategory === 'Overconfident'
                        ? 'bg-[#FFF4EC] text-[#D3540F] border border-[#F37023]/30'
                        : 'bg-[#EEF2FB] text-[#264092] border border-[#264092]/30'
                    }`}>
                      {calibration.calibrationCategory === 'Well-Calibrated'
                        ? '🎯 Sharp Self-Awareness'
                        : calibration.calibrationCategory === 'Overconfident'
                        ? '⚠️ Overconfidence Bias Detected'
                        : '💡 Developing Calibration'}
                    </span>
                  </div>
                  <p className="text-xs text-[#64748B] mt-0.5">
                    Scientific calibration of what you know vs what you assumed you knew to prevent field errors.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 bg-[#FAF8F5] px-4 py-2.5 rounded-2xl border border-[#E6DFD3] self-start sm:self-auto">
                <div className="text-center">
                  <span className="text-2xl sm:text-3xl font-editorial font-bold text-[#264092]">
                    {calibration.selfAwarenessScore}%
                  </span>
                  <span className="text-[9px] uppercase tracking-wider font-bold text-[#64748B] block mt-0.5">
                    Calibration Index
                  </span>
                </div>
                <div className="h-8 w-px bg-[#E6DFD3]" />
                <div className="text-center">
                  <span className="text-sm font-bold text-[#111827]">
                    {calibration.predictedScore !== undefined ? `${calibration.predictedScore}%` : 'N/A'}
                  </span>
                  <span className="text-[9px] uppercase tracking-wider font-bold text-[#64748B] block mt-0.5">
                    Predicted
                  </span>
                </div>
                <div className="h-8 w-px bg-[#E6DFD3]" />
                <div className="text-center">
                  <span className="text-sm font-bold text-[#138808]">
                    {calibration.actualScore}%
                  </span>
                  <span className="text-[9px] uppercase tracking-wider font-bold text-[#64748B] block mt-0.5">
                    Actual
                  </span>
                </div>
              </div>
            </div>

            {/* 4 Metacognitive Zones */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {/* Zone 1: Solid Mastery */}
              <div className="p-4 rounded-2xl bg-[#EBF7ED]/60 border border-[#138808]/30 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#0D6B3C] flex items-center gap-1.5">
                    🎯 Solid Mastery
                  </span>
                  <span className="text-lg font-editorial font-bold text-[#0D6B3C]">
                    {calibration.highConfidenceCorrect}
                  </span>
                </div>
                <p className="text-[11px] text-[#475569] leading-snug">
                  High confidence &amp; correct. Concepts you genuinely know and can apply in official surveys.
                </p>
              </div>

              {/* Zone 2: Blind Spots */}
              <div className={`p-4 rounded-2xl border space-y-1.5 ${
                calibration.highConfidenceIncorrect > 0
                  ? 'bg-[#FFF4EC] border-[#F37023]/40 ring-1 ring-[#F37023]/30'
                  : 'bg-[#FAF8F5] border-[#E6DFD3]'
              }`}>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#D3540F] flex items-center gap-1.5">
                    🚨 Blind Spots
                  </span>
                  <span className="text-lg font-editorial font-bold text-[#D3540F]">
                    {calibration.highConfidenceIncorrect}
                  </span>
                </div>
                <p className="text-[11px] text-[#475569] leading-snug">
                  High confidence but incorrect. Critical misconceptions requiring focused conceptual review.
                </p>
              </div>

              {/* Zone 3: Intuitive Strengths */}
              <div className="p-4 rounded-2xl bg-[#EEF2FB]/60 border border-[#264092]/20 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#264092] flex items-center gap-1.5">
                    💡 Intuitive Knowledge
                  </span>
                  <span className="text-lg font-editorial font-bold text-[#264092]">
                    {calibration.lowConfidenceCorrect}
                  </span>
                </div>
                <p className="text-[11px] text-[#475569] leading-snug">
                  Unsure but correct. Concepts where your intuition was sound; practice builds confidence.
                </p>
              </div>

              {/* Zone 4: Recognized Gaps */}
              <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-[#E6DFD3] space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#64748B] flex items-center gap-1.5">
                    📚 Honest Gaps
                  </span>
                  <span className="text-lg font-editorial font-bold text-[#64748B]">
                    {calibration.lowConfidenceIncorrect}
                  </span>
                </div>
                <p className="text-[11px] text-[#475569] leading-snug">
                  Unsure &amp; incorrect. Accurate recognition of unknown concepts—great self-awareness!
                </p>
              </div>
            </div>

            {/* Highlighted Blind Spot Warning Banner (if any exist) */}
            {calibration.blindSpots && calibration.blindSpots.length > 0 && (
              <div className="p-4 rounded-2xl bg-[#FFF4EC] border border-[#F37023]/30 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-[#F37023]" />
                    <span className="text-xs font-bold text-[#111827]">
                      Critical Blind Spot Alert: Immediate Focus
                    </span>
                  </div>
                  <button
                    onClick={() => setActiveTab('explanations')}
                    className="text-[11px] font-bold text-[#F37023] hover:underline flex items-center gap-1"
                  >
                    <span>View in Explanations</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
                {calibration.blindSpots.map((b, bIdx) => (
                  <div key={bIdx} className="p-3 rounded-xl bg-white border border-[#F37023]/20 text-xs space-y-1">
                    <div className="flex items-center justify-between font-semibold text-[#111827]">
                      <span>Question #{b.questionIndex} · {b.skill}</span>
                      <span className="text-[10px] text-[#DC2626] font-bold bg-[#FEF2F2] px-2 py-0.5 rounded">High Confidence Error</span>
                    </div>
                    <p className="text-[11px] text-[#475569]">{b.questionText}</p>
                    <div className="text-[10px] text-[#64748B] pt-1 flex items-center gap-3">
                      <span>Selected: <span className="line-through text-[#DC2626]">{b.chosenOption}</span></span>
                      <span>·</span>
                      <span className="text-[#0D6B3C] font-semibold">Correct: {b.correctOption}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        );
      })()}

      {/* Sub-Navigation Tabs */}
      <div className="flex items-center gap-2 border-b border-[#E6DFD3]">
        <button
          onClick={() => setActiveTab('gap-analysis')}
          className={`pb-3 px-5 text-xs sm:text-sm font-semibold border-b-2 transition-all flex items-center gap-2 ${
            activeTab === 'gap-analysis'
              ? 'border-[#264092] text-[#264092] font-bold'
              : 'border-transparent text-[#64748B] hover:text-[#1A2233]'
          }`}
        >
          <Target className="w-4 h-4 text-[#F37023]" />
          <span>Skill-Gap Analysis & Recommended Training</span>
        </button>
        <button
          onClick={() => setActiveTab('explanations')}
          className={`pb-3 px-5 text-xs sm:text-sm font-semibold border-b-2 transition-all flex items-center gap-2 ${
            activeTab === 'explanations'
              ? 'border-[#264092] text-[#264092] font-bold'
              : 'border-transparent text-[#64748B] hover:text-[#1A2233]'
          }`}
        >
          <HelpCircle className="w-4 h-4 text-[#264092]" />
          <span>Question Explanations & Citations ({questions.length})</span>
        </button>
      </div>

      {/* AI Learning Loop Actions */}
      {(onGeneratePractice || onLaunchMission) && (
        <div className="flex flex-wrap items-center gap-3 p-4 bg-[#EEF2FB] rounded-2xl border border-[#264092]/20">
          {aiConfidence != null && (
            <span className="text-[10px] font-semibold text-[#264092]">
              AI confidence: {(aiConfidence * 100).toFixed(0)}%
            </span>
          )}
          {onGeneratePractice && (
            <button
              onClick={onGeneratePractice}
              disabled={isGenerating}
              className="px-4 py-2 rounded-xl bg-[#264092] text-white text-xs font-semibold disabled:opacity-50"
            >
              {isGenerating ? 'Generating...' : 'Generate Adaptive Practice'}
            </button>
          )}
          {onLaunchMission && (
            <button
              onClick={onLaunchMission}
              className="px-4 py-2 rounded-xl bg-white border border-[#264092]/30 text-[#264092] text-xs font-semibold"
            >
              Launch Real-World Mission
            </button>
          )}
        </div>
      )}

      {/* Mistake DNA */}
      {mistakeDna && mistakeDna.length > 0 && (
        <div className="bg-white rounded-2xl border border-[#E6DFD3] p-5 space-y-3">
          <h3 className="text-sm font-bold text-[#111827] flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#F37023]" /> Mistake DNA
          </h3>
          {mistakeDna.map((m, i) => (
            <div key={i} className="text-xs border-l-2 border-[#F37023] pl-3 py-1">
              <span className="font-semibold text-[#264092]">{m.pattern}</span>
              <span className="text-[#64748B] ml-2">({m.severity}, ×{m.frequency})</span>
              <p className="text-[#475569] mt-0.5">{m.interpretation}</p>
            </div>
          ))}
        </div>
      )}

      {/* TAB 1: AUTOMATED SKILL-GAP ANALYSIS & TRAINING RECOMMENDATIONS */}
      {activeTab === 'gap-analysis' && (
        <div className="space-y-8 animate-in fade-in duration-200">
          {/* SECTION 1: Before → Training → After Competency Improvement Workflow */}
          <div className="bg-white rounded-3xl border border-[#E6DFD3] p-7 shadow-editorial space-y-5">
            <div className="flex items-center justify-between border-b border-[#F1F5F9] pb-4">
              <div className="space-y-0.5">
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-[#F37023]" />
                  <h3 className="text-base font-editorial font-bold text-[#111827]">
                    Skill Growth Timeline (Before → Training → After)
                  </h3>
                </div>
                <p className="text-xs text-[#64748B]">
                  Skill improvement achieved after completing recommended training modules
                </p>
              </div>

              {/* Reassess Action */}
              <button
                onClick={onRetake}
                className="px-4 py-2 rounded-xl bg-[#264092] hover:bg-[#1A2F6E] text-white text-xs font-semibold shadow-xs flex items-center gap-1.5 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5 text-[#FFA730]" />
                <span>Reassess Now</span>
              </button>
            </div>

            {/* 3-Step Visual Progression Card */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
              {/* Step 1: BEFORE */}
              <div className="p-5 rounded-2xl bg-[#F5F2EB] border border-[#E6DFD3] space-y-2 text-center">
                <span className="text-[10px] uppercase tracking-wider font-bold text-[#64748B] block">
                  1. Baseline Evaluation (Before)
                </span>
                <span className="text-3xl font-editorial font-bold text-[#64748B]">48%</span>
                <p className="text-[11px] text-[#64748B]">Initial Diagnostic Score (Level 1)</p>
                <span className="inline-block px-2.5 py-0.5 rounded text-[10px] font-semibold bg-white text-[#64748B] border border-[#CBD5E1]">
                  Pre-Learning
                </span>
              </div>

              {/* Step 2: TRAINING */}
              <div className="p-5 rounded-2xl bg-[#FFF4EC] border border-[#F37023]/30 space-y-2 text-center relative">
                <span className="text-[10px] uppercase tracking-wider font-bold text-[#F37023] block">
                  2. Active Training (iGOT &amp; TPAC)
                </span>
                <div className="flex items-center justify-center gap-2 my-1">
                  <GraduationCap className="w-5 h-5 text-[#F37023]" />
                  <span className="text-base font-bold text-[#111827]">3 Modules Completed</span>
                </div>
                <p className="text-[11px] text-[#475569]">iGOT Sampling + NSSTA TPAC Workshop</p>
                <span className="inline-block px-2.5 py-0.5 rounded text-[10px] font-semibold bg-white text-[#F37023] border border-[#F37023]/30">
                  Targeted Learning
                </span>
              </div>

              {/* Step 3: AFTER */}
              <div className="p-5 rounded-2xl bg-[#EBF7ED] border border-[#138808]/30 space-y-2 text-center">
                <span className="text-[10px] uppercase tracking-wider font-bold text-[#0D6B3C] block">
                  3. Re-Evaluated Score (After)
                </span>
                <span className="text-3xl font-editorial font-bold text-[#0D6B3C]">81%</span>
                <p className="text-[11px] text-[#0D6B3C] font-bold">+33% Score Growth (Level 3 Practitioner)</p>
                <span className="inline-block px-2.5 py-0.5 rounded text-[10px] font-bold bg-white text-[#0D6B3C] border border-[#138808]/30">
                  Verified Mastery
                </span>
              </div>
            </div>
          </div>

          {/* SECTION 2: Topic-Wise Scores vs Target Levels */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-editorial font-bold text-[#111827]">
                Topic-Wise Scores &amp; Target Benchmarks
              </h3>
              <span className="text-xs text-[#64748B]">Official MoSPI Benchmarks</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {COMPETENCY_AXES.map((axis) => {
                const isMeetingTarget = axis.score >= axis.cadreBenchmark;
                return (
                  <div
                    key={axis.key}
                    className="bg-white rounded-2xl border border-[#E6DFD3] p-5 shadow-xs space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#64748B]">
                        {axis.category}
                      </span>
                      <span className={`text-xs font-bold px-2 py-0.5 rounded ${
                        isMeetingTarget ? 'bg-[#EBF7ED] text-[#0D6B3C]' : 'bg-[#FFF4EC] text-[#F37023]'
                      }`}>
                        {isMeetingTarget ? 'Meeting Target' : 'Gap Identified'}
                      </span>
                    </div>

                    <div>
                      <h4 className="text-sm font-bold text-[#111827]">{axis.label}</h4>
                      <div className="flex items-baseline justify-between mt-1">
                        <span className="text-xl font-editorial font-bold text-[#264092]">{axis.score}%</span>
                        <span className="text-xs text-[#64748B]">Target: {axis.cadreBenchmark}%</span>
                      </div>
                    </div>

                    <div className="w-full h-2.5 bg-[#F1F5F9] rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${
                          isMeetingTarget ? 'bg-[#264092]' : 'bg-[#F37023]'
                        }`}
                        style={{ width: `${axis.score}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* SECTION 3: Strengths & Mastered Skills */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Award className="w-4 h-4 text-[#138808]" />
              <h3 className="text-base font-editorial font-bold text-[#111827]">
                Verified Strengths &amp; Mastered Skills
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {MOCK_MASTERY_ITEMS.slice(0, 2).map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl border border-[#138808]/30 p-5 shadow-xs space-y-2 bg-gradient-to-r from-[#EBF7ED]/40 to-white"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#0D6B3C]">{item.name}</span>
                    <span className="text-[10px] font-bold uppercase bg-[#EBF7ED] text-[#0D6B3C] px-2 py-0.5 rounded border border-[#138808]/20">
                      {item.levelTitle ? (item.levelTitle.includes('·') ? item.levelTitle.split('·')[1] : item.levelTitle) : 'Practitioner'}
                    </span>
                  </div>
                  <p className="text-xs text-[#475569] leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* SECTION 4: CENTERPIECE - Adaptive Competency Diagnostics & Skill Gaps */}
          <div id="tour-skill-gaps" className="space-y-5">
            <div className="border-b border-[#E6DFD3] pb-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-[#F37023]" />
                  <h3 className="text-lg font-editorial font-bold text-[#111827]">
                    Adaptive Competency Diagnostics &amp; Skill Pathways
                  </h3>
                </div>
                <p className="text-xs text-[#64748B] mt-0.5">
                  The adaptive engine analyzes the exact extent of weakness in each field and designs a 3-step pathway to raise competency levels.
                </p>
              </div>

              <button
                onClick={onRetake}
                className="px-4 py-2 rounded-xl bg-[#264092] hover:bg-[#1A2F6E] text-white text-xs font-semibold flex items-center gap-1.5 shrink-0 shadow-xs transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5 text-[#FFA730]" />
                <span>Start Adaptive Booster Test</span>
              </button>
            </div>

            {/* Gap Analysis Cards with 3-Step Competency Ladders */}
            <div className="space-y-5">
              {MOCK_DETAILED_SKILL_GAPS.map((gap, gIdx) => {
                const isCritical = gap.currentScore < 55;
                const gapExtentLabel = isCritical ? 'Foundational Gap (Level 1 Focus)' : 'Developing (Level 2 Focus)';

                return (
                  <div
                    key={gap.id}
                    className="bg-white rounded-3xl border border-[#E6DFD3] p-6 shadow-editorial space-y-5 hover:border-[#264092]/30 transition-all"
                  >
                    {/* Gap Header: Name, Current vs Target Level */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#F1F5F9] pb-4">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-[#F37023] bg-[#FFF4EC] px-2.5 py-0.5 rounded border border-[#F37023]/25">
                            {gap.competencyCategory}
                          </span>
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${
                            isCritical 
                              ? 'bg-[#FEF2F2] text-[#DC2626] border-[#DC2626]/20' 
                              : 'bg-[#FFF4EC] text-[#D3540F] border-[#F37023]/20'
                          }`}>
                            {gapExtentLabel}
                          </span>
                        </div>
                        <h4 className="text-lg font-bold text-[#111827] mt-1">{gap.skillName}</h4>
                      </div>

                      {/* Score comparison pill */}
                      <div className="flex items-center gap-3 bg-[#FAF8F5] px-4 py-2 rounded-2xl border border-[#E6DFD3]">
                        <div>
                          <span className="text-[10px] text-[#64748B] block uppercase font-bold">Current</span>
                          <span className="text-sm font-bold text-[#F37023] font-editorial">{gap.currentScore}% ({gap.currentLevelTitle.split('·')[0]})</span>
                        </div>
                        <ArrowRight className="w-4 h-4 text-[#94A3B8]" />
                        <div>
                          <span className="text-[10px] text-[#264092] block uppercase font-bold">Target</span>
                          <span className="text-sm font-bold text-[#264092] font-editorial">{gap.targetBenchmark}% ({gap.targetLevelTitle.split('·')[0]})</span>
                        </div>
                      </div>
                    </div>

                    {/* Extent of Weakness Diagnosis */}
                    <div className="p-4 rounded-2xl bg-[#FFF4EC]/60 border border-[#F37023]/20 space-y-1.5">
                      <span className="text-xs font-bold text-[#F37023] flex items-center gap-1.5">
                        <Target className="w-3.5 h-3.5" />
                        Diagnosed Gap &amp; Extent of Weakness:
                      </span>
                      <p className="text-xs text-[#1A2233] leading-relaxed font-sans">
                        {gap.explanationWhatNeedsImprovement}
                      </p>
                    </div>

                    {/* 3-Step Competency Elevation Ladder */}
                    <div className="space-y-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#64748B] block">
                        Step-by-Step Competency Ladder (Difficulty Progression):
                      </span>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        {/* Step 1: Foundational */}
                        <div className={`p-3.5 rounded-xl border space-y-1 ${
                          isCritical ? 'bg-[#FFF4EC] border-[#F37023]/40 ring-1 ring-[#F37023]/30' : 'bg-[#FAF8F5] border-[#E6DFD3]'
                        }`}>
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] font-bold uppercase text-[#D3540F]">Level 1: Foundational</span>
                            {isCritical && <span className="text-[9px] font-bold bg-[#F37023] text-white px-1.5 py-0.2 rounded">Current Focus</span>}
                          </div>
                          <p className="text-xs font-semibold text-[#111827]">Core Definitions &amp; Rules</p>
                          <p className="text-[11px] text-[#64748B]">Complete iGOT micro-module to eliminate baseline misconceptions.</p>
                        </div>

                        {/* Step 2: Intermediate */}
                        <div className={`p-3.5 rounded-xl border space-y-1 ${
                          !isCritical ? 'bg-[#EEF2FB] border-[#264092]/40 ring-1 ring-[#264092]/30' : 'bg-[#FAF8F5] border-[#E6DFD3]'
                        }`}>
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] font-bold uppercase text-[#264092]">Level 2: Practical</span>
                            {!isCritical && <span className="text-[9px] font-bold bg-[#264092] text-white px-1.5 py-0.2 rounded">Current Focus</span>}
                          </div>
                          <p className="text-xs font-semibold text-[#111827]">Formulas &amp; Calculation</p>
                          <p className="text-[11px] text-[#64748B]">Practice standard MoSPI calculations, DEFF formulas, and data validation.</p>
                        </div>

                        {/* Step 3: Advanced */}
                        <div className="p-3.5 rounded-xl border bg-[#FAF8F5] border-[#E6DFD3] space-y-1">
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] font-bold uppercase text-[#64748B]">Level 3: Mastery</span>
                            <span className="text-[9px] font-bold text-[#64748B]">Goal</span>
                          </div>
                          <p className="text-xs font-semibold text-[#111827]">Institutional Case Studies</p>
                          <p className="text-[11px] text-[#64748B]">Solve complex multi-stage survey problems and achieve verified excellence.</p>
                        </div>
                      </div>
                    </div>

                    {/* Connected Recommended Training: iGOT Modules & NSSTA TPAC */}
                    <div id="tour-recommended-courses-gap" className="space-y-3 pt-1">
                      <span className="text-xs font-bold uppercase tracking-wider text-[#64748B] block">
                        Recommended Courses for this Step:
                      </span>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {/* Linked iGOT Course Module */}
                        {gap.linkedIgotModule && (
                          <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-[#E6DFD3] flex flex-col justify-between space-y-3 hover:bg-[#EEF2FB]/50 transition-colors">
                            <div className="space-y-1">
                              <div className="flex items-center justify-between">
                                <span className="text-[10px] font-bold uppercase tracking-wider text-[#264092] bg-[#EEF2FB] px-2 py-0.5 rounded">
                                  iGOT Module
                                </span>
                                <span className="text-[11px] font-mono text-[#64748B]">{gap.linkedIgotModule.durationMinutes} mins</span>
                              </div>
                              <h5 className="text-xs font-bold text-[#111827]">{gap.linkedIgotModule.moduleTitle}</h5>
                              <p className="text-[11px] text-[#64748B]">{gap.linkedIgotModule.courseTitle}</p>
                            </div>

                            <button
                              onClick={() => {
                                const moduleTitle = gap.linkedIgotModule?.moduleTitle || 'iGOT Module';
                                const courseUrl = gap.linkedIgotModule?.igotCourseUrl || getIgotCourseUrl(gap.linkedIgotModule?.courseId || gap.linkedIgotModule?.courseTitle);
                                window.open(courseUrl, '_blank', 'noopener,noreferrer');
                                showFeedback(`Opening "${moduleTitle}" on iGOT Karmayogi...`);
                              }}
                              className="w-full py-2.5 rounded-xl bg-[#264092] hover:bg-[#1A2F6E] text-white text-xs font-semibold transition-all flex items-center justify-center gap-1.5 shadow-xs"
                            >
                              <GraduationCap className="w-3.5 h-3.5 text-[#FFA730]" />
                              <span>Start iGOT Module</span>
                              <ExternalLink className="w-3 h-3 ml-0.5 opacity-80" />
                            </button>
                          </div>
                        )}

                        {/* Linked NSSTA TPAC Programme */}
                        {gap.linkedTpacProgramme && (
                          <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-[#E6DFD3] flex flex-col justify-between space-y-3 hover:bg-[#EEF2FB]/50 transition-colors">
                            <div className="space-y-1">
                              <div className="flex items-center justify-between">
                                <span className="text-[10px] font-bold uppercase tracking-wider text-[#F37023] bg-[#FFF4EC] px-2 py-0.5 rounded">
                                  NSSTA Workshop
                                </span>
                                <span className="text-[11px] font-mono text-[#64748B]">{gap.linkedTpacProgramme.code}</span>
                              </div>
                              <h5 className="text-xs font-bold text-[#111827]">{gap.linkedTpacProgramme.title}</h5>
                              <p className="text-[11px] text-[#64748B]">{gap.linkedTpacProgramme.category} · {gap.linkedTpacProgramme.venue}</p>
                            </div>

                            <button
                              onClick={() => {
                                setAppliedCohorts(prev => ({ ...prev, [gap.linkedTpacProgramme!.id]: true }));
                                showFeedback(`Nomination submitted for "${gap.linkedTpacProgramme?.title}".`);
                              }}
                              className={`w-full py-2 rounded-xl text-xs font-semibold transition-colors flex items-center justify-center gap-1.5 ${
                                appliedCohorts[gap.linkedTpacProgramme.id]
                                  ? 'bg-[#EBF7ED] text-[#138808] border border-[#138808]/30 font-bold'
                                  : 'border border-[#264092] text-[#264092] hover:bg-[#264092] hover:text-white'
                              }`}
                            >
                              <Building2 className="w-3.5 h-3.5" />
                              <span>{appliedCohorts[gap.linkedTpacProgramme.id] ? 'Nomination Submitted' : 'Apply for Workshop'}</span>
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: QUESTION EXPLANATIONS & CITATIONS */}
      {activeTab === 'explanations' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          {questions.map((q, idx) => {
            const userAns = selectedAnswers[idx];
            const correctIdx = typeof q.correctIndex === 'number' && q.correctIndex >= 0 
              ? q.correctIndex 
              : ((q as any).correct_index ?? (q as any).correct_answer ?? 0);
            const isCorrect = userAns === correctIdx;

            const explanationText = q.pedagogicalRationale || q.explanation || (q as any).pedagogical_rationale || (q as any).explanation || (q as any).rationale;
            const citationText = q.officialCitation || q.sourceManual || (q as any).official_citation || (q as any).source || (q.domain && q.skill ? `MoSPI Technical Guidelines · ${q.domain} (${q.skill})` : 'MoSPI Official Guidelines & iGOT Framework');

            return (
              <div
                key={q.id || idx}
                className={`bg-white rounded-2xl border p-6 shadow-xs space-y-4 transition-all ${
                  isCorrect ? 'border-[#138808]/40 bg-white' : 'border-[#DC2626]/30 bg-[#FFF5F5]/30'
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#64748B]">
                        Question {idx + 1} · {q.domain || 'Survey Design & Sampling'}
                      </span>
                      {isCorrect ? (
                        <span className="px-2.5 py-0.5 rounded-full bg-[#EBF7ED] text-[#0D6B3C] border border-[#138808]/30 text-[10px] font-bold flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3 text-[#138808]" /> Correct
                        </span>
                      ) : (
                        <span className="px-2.5 py-0.5 rounded-full bg-[#FEF2F2] text-[#DC2626] border border-[#DC2626]/30 text-[10px] font-bold flex items-center gap-1">
                          <XCircle className="w-3 h-3 text-[#DC2626]" /> Incorrect
                        </span>
                      )}
                      {(() => {
                        const userRating = (result.confidenceRatings && result.confidenceRatings[idx]) || 'medium';
                        return (
                          <>
                            {userRating === 'high' && isCorrect && (
                              <span className="px-2 py-0.5 rounded-full bg-[#EBF7ED] text-[#0D6B3C] text-[10px] font-bold border border-[#138808]/25">
                                🎯 Solid Mastery
                              </span>
                            )}
                            {userRating === 'high' && !isCorrect && (
                              <span className="px-2 py-0.5 rounded-full bg-[#FFF4EC] text-[#D3540F] text-[10px] font-bold border border-[#F37023]/30">
                                🚨 Blind Spot (False Confidence)
                              </span>
                            )}
                            {userRating === 'low' && isCorrect && (
                              <span className="px-2 py-0.5 rounded-full bg-[#EEF2FB] text-[#264092] text-[10px] font-bold border border-[#264092]/25">
                                💡 Intuitive Knowledge
                              </span>
                            )}
                            {userRating === 'low' && !isCorrect && (
                              <span className="px-2 py-0.5 rounded-full bg-[#FAF8F5] text-[#64748B] text-[10px] font-bold border border-[#CBD5E1]">
                                📚 Recognized Gap
                              </span>
                            )}
                            <span className="text-[10px] font-medium text-[#64748B] bg-[#FAF8F5] px-2 py-0.5 rounded border border-[#E6DFD3]">
                              Confidence: {userRating.charAt(0).toUpperCase() + userRating.slice(1)}
                            </span>
                          </>
                        );
                      })()}
                    </div>
                    <h4 className="text-sm sm:text-base font-bold text-[#111827]">
                      {q.text || q.question}
                    </h4>
                  </div>
                  {q.competencyImpact && (
                    <span className="text-xs font-bold text-[#264092] bg-[#EEF2FB] px-2.5 py-1 rounded-lg shrink-0">
                      {q.competencyImpact}
                    </span>
                  )}
                </div>

                {/* Options Review */}
                <div className="grid grid-cols-1 gap-2.5">
                  {q.options.map((opt: string, optIdx: number) => {
                    const isUserChoice = userAns === optIdx;
                    const isRightChoice = correctIdx === optIdx;

                    let bgClass = 'bg-[#FAF8F5] border-[#E6DFD3] text-[#475569]';
                    if (isRightChoice) {
                      bgClass = 'bg-[#EBF7ED] border-[#138808] text-[#0D6B3C] font-semibold shadow-xs';
                    } else if (isUserChoice && !isRightChoice) {
                      bgClass = 'bg-[#FEF2F2] border-[#DC2626] text-[#DC2626] font-semibold shadow-xs';
                    }

                    return (
                      <div
                        key={optIdx}
                        className={`p-3.5 rounded-xl border text-xs flex items-center justify-between transition-all ${bgClass}`}
                      >
                        <div className="flex items-center gap-2.5 pr-2">
                          <span className="font-bold shrink-0">{String.fromCharCode(65 + optIdx)}.</span>
                          <span className="leading-relaxed">{opt}</span>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          {isRightChoice && isUserChoice && (
                            <span className="text-[10px] uppercase font-bold text-[#0D6B3C] bg-white px-2.5 py-1 rounded-lg border border-[#138808]/40 shadow-2xs flex items-center gap-1">
                              <CheckCircle2 className="w-3 h-3 text-[#138808]" /> Your Choice (Correct)
                            </span>
                          )}
                          {isRightChoice && !isUserChoice && (
                            <span className="text-[10px] uppercase font-bold text-[#0D6B3C] bg-white px-2.5 py-1 rounded-lg border border-[#138808]/40 shadow-2xs flex items-center gap-1">
                              <CheckCircle2 className="w-3 h-3 text-[#138808]" /> Correct Answer
                            </span>
                          )}
                          {isUserChoice && !isRightChoice && (
                            <span className="text-[10px] uppercase font-bold text-[#DC2626] bg-white px-2.5 py-1 rounded-lg border border-[#DC2626]/40 shadow-2xs flex items-center gap-1">
                              <XCircle className="w-3 h-3 text-[#DC2626]" /> Your Choice (Incorrect)
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Where the User Went Wrong (Diagnostic Misconception Breakdown) */}
                {!isCorrect && userAns !== undefined && (
                  <div className="p-4 rounded-2xl bg-[#FFF1F2] border border-[#FECDD3] space-y-2 text-xs">
                    <div className="flex items-center gap-2 text-[#9F1239] font-bold text-xs">
                      <AlertTriangle className="w-4 h-4 text-[#E11D48] shrink-0" />
                      <span>Where You Went Wrong & Root Cause Diagnostic:</span>
                    </div>
                    <p className="text-[#881337] leading-relaxed pl-6">
                      {typeof q.whereWentWrong === 'object' && q.whereWentWrong !== null
                        ? (q.whereWentWrong as any)[userAns] || `You chose option ${String.fromCharCode(65 + userAns)}. This choice reflects a common misconception in ${q.skill || 'statistical estimation'} where key variance or weighting parameters are conflated.`
                        : (typeof q.whereWentWrong === 'string' && q.whereWentWrong)
                        ? q.whereWentWrong
                        : `You selected option ${String.fromCharCode(65 + userAns)}. In ${q.domain || 'this domain'}, choosing this option ignores the standard guidelines and introduces systemic bias or inflated variance into the estimate.`}
                    </p>
                  </div>
                )}

                {/* Pedagogical Rationale & Official Citation */}
                <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-[#E6DFD3] space-y-3 text-xs">
                  <div>
                    <span className="font-bold text-[#111827] flex items-center gap-1.5 mb-1 text-xs">
                      <BookOpen className="w-4 h-4 text-[#264092]" />
                      Pedagogical Rationale & Comprehensive Solution:
                    </span>
                    <p className="text-[#334155] leading-relaxed pl-5.5">
                      {q.pedagogicalRationale || q.explanation || `Review core statistical concepts for ${q.skill || q.domain || 'this topic'} in MoSPI official documentation and iGOT training modules.`}
                    </p>
                  </div>

                  <div className="pt-2.5 border-t border-[#E6DFD3] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    {q.officialCitation ? (
                      <div className="flex items-center gap-2 text-[#264092] font-semibold text-[11px]">
                        <ShieldCheck className="w-4 h-4 text-[#F37023] shrink-0" />
                        <span>Official Cadre Citation: {q.officialCitation}</span>
                      </div>
                    ) : <div />}

                    <button
                      onClick={() => setSelectedTeachMeWhyQuestion({ question: q, userChoice: userAns })}
                      className="px-3 py-1.5 rounded-xl bg-[#FFF4EC] hover:bg-[#FFE8D6] text-[#F37023] border border-[#F37023]/30 text-xs font-bold flex items-center gap-1.5 transition-all shadow-xs shrink-0 self-start sm:self-auto"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Teach Me Why (How to Solve)</span>
                    </button>
                  </div>
                </div>

                {/* Python Verification & Computational Proof Code Block */}
                {q.codeSnippet && (
                  <div className="rounded-2xl border border-[#334155] bg-[#0F172A] text-slate-100 overflow-hidden text-xs shadow-md">
                    <div className="flex items-center justify-between px-4 py-2.5 bg-[#1E293B] border-b border-[#334155]">
                      <div className="flex items-center gap-2">
                        <Code2 className="w-4 h-4 text-[#38BDF8]" />
                        <span className="font-mono text-[11px] font-semibold text-[#E2E8F0]">
                          Python Microdata Verification Script
                        </span>
                        <span className="text-[10px] px-2 py-0.5 rounded bg-[#334155] text-slate-300 font-mono">
                          Python 3.11
                        </span>
                      </div>
                      <button
                        onClick={() => {
                          if (q.codeSnippet) {
                            navigator.clipboard.writeText(q.codeSnippet);
                            setCopiedIndex(idx);
                            setTimeout(() => setCopiedIndex(null), 2000);
                          }
                        }}
                        className="flex items-center gap-1 text-[11px] font-mono text-slate-300 hover:text-white px-2.5 py-1 rounded bg-[#334155] hover:bg-[#475569] transition-colors"
                      >
                        {copiedIndex === idx ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#4ADE80]" />
                            <span className="text-[#4ADE80]">Copied!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5 text-slate-400" />
                            <span>Copy Code</span>
                          </>
                        )}
                      </button>
                    </div>
                    <pre className="p-4 font-mono text-[11px] leading-relaxed overflow-x-auto text-[#7DD3FC] whitespace-pre">
                      <code>{q.codeSnippet}</code>
                    </pre>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Teach Me Why Deep Explainer Modal */}
      {selectedTeachMeWhyQuestion && (
        <TeachMeWhyModal
          isOpen={true}
          onClose={() => setSelectedTeachMeWhyQuestion(null)}
          question={selectedTeachMeWhyQuestion.question}
          selectedOptionIndex={selectedTeachMeWhyQuestion.userChoice}
          onAskAI={onAskAI}
          onOpenCourse={onExploreCourse}
        />
      )}
    </div>
  );
}
