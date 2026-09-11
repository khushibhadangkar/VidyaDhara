'use client';

import React, { useState } from 'react';
import { 
  ArrowLeft, 
  CheckCircle2, 
  XCircle, 
  RotateCcw, 
  ShieldCheck, 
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
<<<<<<< HEAD
  Printer
=======
  Code2,
  Copy,
  Check,
  AlertTriangle
>>>>>>> 02140cd (yash changes backend and ai with gemini)
} from 'lucide-react';
import { AssessmentHistoryRecord, AssessmentQuestion, DetailedSkillGap } from '@/types';
import { MistakePattern } from '@/lib/api';
import { 
  MOCK_ASSESSMENT_QUESTIONS, 
  COMPETENCY_AXES, 
  MOCK_MASTERY_ITEMS, 
  MOCK_DETAILED_SKILL_GAPS 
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
<<<<<<< HEAD
  onAskAI?: (query: string) => void;
=======
  mistakeDna?: MistakePattern[];
  aiConfidence?: number | null;
  onGeneratePractice?: () => void;
  onLaunchMission?: () => void;
  isGenerating?: boolean;
>>>>>>> 02140cd (yash changes backend and ai with gemini)
}

export default function AssessmentResultsView({
  result,
  questions = MOCK_ASSESSMENT_QUESTIONS,
  selectedAnswers = { 0: 1, 1: 1, 2: 0, 3: 1, 4: 1 },
  onBackToHub,
  onRetake,
  onViewEvidence,
  onExploreCourse,
<<<<<<< HEAD
  onAskAI,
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

=======
  mistakeDna = [],
  aiConfidence,
  onGeneratePractice,
  onLaunchMission,
  isGenerating,
}: AssessmentResultsViewProps) {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<'gap-analysis' | 'explanations'>('gap-analysis');
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
>>>>>>> 02140cd (yash changes backend and ai with gemini)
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
      {mistakeDna.length > 0 && (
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

          {/* SECTION 4: CENTERPIECE - Weak Skills & Skill-Gap Analysis */}
          <div id="tour-skill-gaps" className="space-y-5">
            <div className="border-b border-[#E6DFD3] pb-3">
              <div className="flex items-center gap-2">
                <Target className="w-5 h-5 text-[#F37023]" />
                <h3 className="text-lg font-editorial font-bold text-[#111827]">
                  Skill Gaps &amp; Recommended Courses
                </h3>
              </div>
              <p className="text-xs text-[#64748B] mt-0.5">
                Every gap is analyzed with direct links to helpful iGOT courses and NSSTA workshops.
              </p>
            </div>

            {/* Gap Analysis Cards */}
            <div className="space-y-5">
              {MOCK_DETAILED_SKILL_GAPS.map((gap) => (
                <div
                  key={gap.id}
                  className="bg-white rounded-3xl border border-[#E6DFD3] p-6 shadow-editorial space-y-5 hover:border-[#264092]/30 transition-all"
                >
                  {/* Gap Header: Name, Current vs Target Level */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#F1F5F9] pb-4">
                    <div className="space-y-1">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#F37023] bg-[#FFF4EC] px-2.5 py-0.5 rounded border border-[#F37023]/25">
                        {gap.competencyCategory}
                      </span>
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

                  {/* Explanation: What Needs Improvement */}
                  <div className="p-4 rounded-2xl bg-[#FFF4EC]/60 border border-[#F37023]/20 space-y-1">
                    <span className="text-xs font-bold text-[#F37023] flex items-center gap-1.5">
                      <Target className="w-3.5 h-3.5" />
                      What Needs Improvement:
                    </span>
                    <p className="text-xs text-[#1A2233] leading-relaxed font-sans">
                      {gap.explanationWhatNeedsImprovement}
                    </p>
                  </div>

                  {/* Connected Recommended Training: iGOT Modules & NSSTA TPAC */}
                  <div id="tour-recommended-courses-gap" className="space-y-3 pt-1">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#64748B] block">
                      Recommended Courses:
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
                              showFeedback(`Launching "${gap.linkedIgotModule?.moduleTitle}" on iGOT Karmayogi...`);
                              if (onExploreCourse) {
                                setTimeout(() => onExploreCourse('course-sampling-101'), 800);
                              }
                            }}
                            className="w-full py-2 rounded-xl bg-[#264092] hover:bg-[#1A2F6E] text-white text-xs font-semibold transition-colors flex items-center justify-center gap-1.5"
                          >
                            <GraduationCap className="w-3.5 h-3.5 text-[#FFA730]" />
                            <span>Start iGOT Module</span>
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
              ))}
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
                    <div className="flex items-center gap-2">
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

<<<<<<< HEAD
                {/* Explanation & How to Solve & Official Citation & Teach Me Why Action */}
                <div className="p-4 rounded-xl bg-[#FAF8F5] border border-[#E6DFD3] space-y-3 text-xs">
                  {q.pedagogicalRationale && (
                    <div>
                      <span className="font-bold text-[#111827] block mb-0.5">
                        Explanation &amp; How to Solve:
                      </span>
                      <p className="text-[#475569] leading-relaxed">
                        {q.pedagogicalRationale}
                      </p>
=======
                {/* Where the User Went Wrong (Diagnostic Misconception Breakdown) */}
                {!isCorrect && userAns !== undefined && (
                  <div className="p-4 rounded-2xl bg-[#FFF1F2] border border-[#FECDD3] space-y-2 text-xs">
                    <div className="flex items-center gap-2 text-[#9F1239] font-bold text-xs">
                      <AlertTriangle className="w-4 h-4 text-[#E11D48] shrink-0" />
                      <span>Where You Went Wrong & Root Cause Diagnostic:</span>
>>>>>>> 02140cd (yash changes backend and ai with gemini)
                    </div>
                    <p className="text-[#881337] leading-relaxed pl-6">
                      {typeof q.whereWentWrong === 'object' && q.whereWentWrong !== null
                        ? q.whereWentWrong[userAns] || `You chose option ${String.fromCharCode(65 + userAns)}. This choice reflects a common misconception in ${q.skill || 'statistical estimation'} where key variance or weighting parameters are conflated.`
                        : (typeof q.whereWentWrong === 'string' && q.whereWentWrong)
                        ? q.whereWentWrong
                        : `You selected option ${String.fromCharCode(65 + userAns)}. In ${q.domain || 'this domain'}, choosing this option ignores the standard guidelines and introduces systemic bias or inflated variance into the estimate.`}
                    </p>
                  </div>
                )}

<<<<<<< HEAD
                  <div className="pt-2 border-t border-[#E6DFD3] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    {q.officialCitation ? (
                      <div className="flex items-center gap-1.5 text-[#264092] font-semibold text-[11px]">
                        <BookOpen className="w-3.5 h-3.5 text-[#F37023] shrink-0" />
                        <span>Official Citation: {q.officialCitation}</span>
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
=======
                {/* Pedagogical Rationale & Official Citation */}
                <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-[#E6DFD3] space-y-3 text-xs">
                  <div>
                    <span className="font-bold text-[#111827] flex items-center gap-1.5 mb-1 text-xs">
                      <BookOpen className="w-4 h-4 text-[#264092]" />
                      Pedagogical Rationale & Comprehensive Solution:
                    </span>
                    <p className="text-[#334155] leading-relaxed pl-5.5">
                      {explanationText || `Review core statistical concepts for ${q.skill || q.domain || 'this topic'} in MoSPI official documentation and iGOT training modules.`}
                    </p>
                  </div>

                  {citationText && (
                    <div className="pt-2.5 border-t border-[#E6DFD3] flex items-center gap-2 text-[#264092] font-semibold text-[11px]">
                      <ShieldCheck className="w-4 h-4 text-[#F37023] shrink-0" />
                      <span>Official Cadre Citation: {citationText}</span>
                    </div>
                  )}
>>>>>>> 02140cd (yash changes backend and ai with gemini)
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

<<<<<<< HEAD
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
=======
>>>>>>> 02140cd (yash changes backend and ai with gemini)
    </div>
  );
}
