'use client';

import React, { useState } from 'react';
import { 
  ArrowLeft, 
  ArrowRight, 
  ShieldCheck, 
  CheckCircle2, 
  Sparkles, 
  BookOpen, 
  Award, 
  TrendingUp, 
  RotateCcw, 
  Clock, 
  Languages, 
  ChevronRight,
  GraduationCap,
  Calendar,
  Building2,
  FileCheck2,
  BrainCircuit,
  BarChart3,
  Target,
  SlidersHorizontal,
  Zap,
  Check
} from 'lucide-react';
import { 
  AssessmentItem, 
  AssessmentHistoryRecord,
  NsstaTpacProgramme,
  IgotCourseModule,
  BeforeAfterCompetencyProgress
} from '@/types';
import { 
  RECOMMENDED_ASSESSMENT, 
  AVAILABLE_ASSESSMENTS, 
  ASSESSMENT_HISTORY,
  RECOMMENDED_COURSES,
  NSSTA_TPAC_PROGRAMMES,
  IGOT_COURSE_MODULES,
  BEFORE_AFTER_PROGRESS_DATA,
  COMPETENCY_AXES,
  MOCK_MASTERY_ITEMS,
  MOCK_DETAILED_SKILL_GAPS
} from '@/data/mockData';
import { useLanguage } from '@/context/LanguageContext';
import Badge from '@/components/common/Badge';

export type AssessmentTab = 
  | 'take-assessment'
  | 'my-results'
  | 'recommended-training'
  | 'progress';

interface AssessmentHubProps {
  onBack: () => void;
  activeTab: AssessmentTab;
  onSelectTab: (tab: AssessmentTab) => void;
  questionSource: 'existing' | 'ai-generated';
  onSetQuestionSource: (source: 'existing' | 'ai-generated') => void;
  isAdaptiveMode: boolean;
  onToggleAdaptiveMode: () => void;
  assessmentLanguage: 'en' | 'hi' | 'mr';
  onSetLanguage: (lang: 'en' | 'hi' | 'mr') => void;
  beforeAfterScores: BeforeAfterCompetencyProgress[];
  reassessmentCount: number;
  onStartAssessment: (item: AssessmentItem) => void;
  onStartReassessment: () => void;
  onViewResultHistory: (record: AssessmentHistoryRecord) => void;
  onViewEvidence?: () => void;
  onExploreCourses?: (courseId?: string) => void;
}

export default function AssessmentHub({
  onBack,
  activeTab,
  onSelectTab,
  questionSource,
  onSetQuestionSource,
  isAdaptiveMode,
  onToggleAdaptiveMode,
  assessmentLanguage,
  onSetLanguage,
  beforeAfterScores,
  reassessmentCount,
  onStartAssessment,
  onStartReassessment,
  onViewResultHistory,
  onViewEvidence,
  onExploreCourses,
}: AssessmentHubProps) {
  const { t } = useLanguage();
  const [trainingFilter, setTrainingFilter] = useState<'all' | 'igot' | 'tpac'>('all');
  const [appliedCohorts, setAppliedCohorts] = useState<Record<string, boolean>>({});
  const [activeNotification, setActiveNotification] = useState<string | null>(null);

  const showFeedback = (msg: string) => {
    setActiveNotification(msg);
    setTimeout(() => setActiveNotification(null), 3500);
  };

  const handleApplyTpac = (title: string, id: string) => {
    setAppliedCohorts(prev => ({ ...prev, [id]: true }));
    showFeedback(`Nomination submitted for "${title}". Cadre review pending.`);
  };

  const handleStartModule = (moduleTitle: string, courseId?: string) => {
    showFeedback(`Launching "${moduleTitle}" via iGOT Karmayogi...`);
    if (onExploreCourses) {
      setTimeout(() => onExploreCourses(courseId), 800);
    }
  };

  return (
    <div className="p-6 sm:p-8 space-y-6 max-w-6xl mx-auto animate-in fade-in duration-300 relative">
      {/* Toast Feedback Notification Banner */}
      {activeNotification && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#1A2233] text-white px-4 py-3 rounded-2xl shadow-xl flex items-center gap-2.5 text-xs font-semibold animate-in slide-in-from-bottom-3 duration-200 border border-white/10">
          <CheckCircle2 className="w-4 h-4 text-[#138808]" />
          <span>{activeNotification}</span>
        </div>
      )}

      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#E6DFD3]">
        <div className="space-y-1">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#64748B] hover:text-[#264092] mb-1 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{t.backToOverview}</span>
          </button>
          
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-editorial font-bold text-[#1A2233] tracking-tight">
              {t.assessmentCenter}
            </h1>
            <span className="hidden sm:inline-block text-[11px] text-[#264092] font-semibold bg-[#EEF2FB] px-2.5 py-0.5 rounded-full border border-[#264092]/15">
              MoSPI SSS Framework
            </span>
          </div>
          
          <p className="text-xs sm:text-sm text-[#64748B]">
            Adaptive evaluations, competency analytics, and targeted training recommendations
          </p>
        </div>

        {onViewEvidence && (
          <button
            onClick={onViewEvidence}
            className="px-3.5 py-2 rounded-xl bg-white border border-[#E6DFD3] hover:border-[#264092]/30 text-xs font-semibold text-[#264092] flex items-center gap-1.5 shadow-xs transition-colors self-start sm:self-center"
          >
            <ShieldCheck className="w-4 h-4 text-[#264092]" />
            <span>View Transcript</span>
          </button>
        )}
      </div>

      {/* Primary 4-Tab Navigation Bar */}
      <div className="flex items-center gap-1 border-b border-[#E6DFD3] overflow-x-auto pb-px">
        <button
          onClick={() => onSelectTab('take-assessment')}
          className={`pb-3 px-4 text-xs sm:text-sm font-semibold border-b-2 transition-all flex items-center gap-2 shrink-0 ${
            activeTab === 'take-assessment'
              ? 'border-[#264092] text-[#264092] font-bold'
              : 'border-transparent text-[#64748B] hover:text-[#1A2233]'
          }`}
        >
          <BrainCircuit className="w-4 h-4 text-[#F37023]" />
          <span>Take Assessment</span>
        </button>

        <button
          onClick={() => onSelectTab('my-results')}
          className={`pb-3 px-4 text-xs sm:text-sm font-semibold border-b-2 transition-all flex items-center gap-2 shrink-0 ${
            activeTab === 'my-results'
              ? 'border-[#264092] text-[#264092] font-bold'
              : 'border-transparent text-[#64748B] hover:text-[#1A2233]'
          }`}
        >
          <BarChart3 className="w-4 h-4 text-[#264092]" />
          <span>My Results</span>
        </button>

        <button
          onClick={() => onSelectTab('recommended-training')}
          className={`pb-3 px-4 text-xs sm:text-sm font-semibold border-b-2 transition-all flex items-center gap-2 shrink-0 ${
            activeTab === 'recommended-training'
              ? 'border-[#264092] text-[#264092] font-bold'
              : 'border-transparent text-[#64748B] hover:text-[#1A2233]'
          }`}
        >
          <GraduationCap className="w-4 h-4 text-[#138808]" />
          <span>Recommended Training</span>
        </button>

        <button
          onClick={() => onSelectTab('progress')}
          className={`pb-3 px-4 text-xs sm:text-sm font-semibold border-b-2 transition-all flex items-center gap-2 shrink-0 ${
            activeTab === 'progress'
              ? 'border-[#264092] text-[#264092] font-bold'
              : 'border-transparent text-[#64748B] hover:text-[#1A2233]'
          }`}
        >
          <TrendingUp className="w-4 h-4 text-[#F37023]" />
          <span>Progress & History</span>
        </button>
      </div>

      {/* ========================================================================= */}
      {/* TAB 1: TAKE ASSESSMENT                                                    */}
      {/* ========================================================================= */}
      {activeTab === 'take-assessment' && (
        <div id="tour-take-assessment" data-tour="take-assessment-hub" className="space-y-6 animate-in fade-in duration-200">
          {/* Sleek, Compact Filter Bar */}
          <div className="bg-white rounded-2xl border border-[#E6DFD3] p-3 shadow-xs flex flex-wrap items-center justify-between gap-3">
            {/* Question Source */}
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-[#64748B] hidden md:inline">Source:</span>
              <div className="flex items-center bg-[#F5F2EB] p-0.5 rounded-xl border border-[#E6DFD3]/80">
                <button
                  onClick={() => onSetQuestionSource('existing')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    questionSource === 'existing'
                      ? 'bg-white text-[#264092] shadow-xs font-bold'
                      : 'text-[#64748B] hover:text-[#1A2233]'
                  }`}
                >
                  Cadre Bank
                </button>
                <button
                  onClick={() => onSetQuestionSource('ai-generated')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1 ${
                    questionSource === 'ai-generated'
                      ? 'bg-white text-[#264092] shadow-xs font-bold'
                      : 'text-[#64748B] hover:text-[#1A2233]'
                  }`}
                >
                  <Sparkles className="w-3 h-3 text-[#F37023]" />
                  AI Generated
                </button>
              </div>
            </div>

            {/* Adaptive Engine Mode */}
            <button
              onClick={onToggleAdaptiveMode}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold border flex items-center gap-1.5 transition-all ${
                isAdaptiveMode
                  ? 'bg-[#FFF4EC] text-[#F37023] border-[#F37023]/30 shadow-xs'
                  : 'bg-[#FAF8F5] text-[#64748B] border-[#E6DFD3] hover:text-[#1A2233]'
              }`}
            >
              <Zap className="w-3.5 h-3.5" />
              <span>{isAdaptiveMode ? 'Adaptive Mode (On)' : 'Standard Mode'}</span>
            </button>

            {/* Language Switcher */}
            <div className="flex items-center gap-1 bg-[#F5F2EB] p-0.5 rounded-xl border border-[#E6DFD3]/80">
              <Languages className="w-3.5 h-3.5 text-[#64748B] ml-2 mr-1" />
              {(['en', 'hi', 'mr'] as const).map((lang) => (
                <button
                  key={lang}
                  onClick={() => onSetLanguage(lang)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
                    assessmentLanguage === lang
                      ? 'bg-white text-[#264092] shadow-xs font-bold'
                      : 'text-[#64748B] hover:text-[#1A2233]'
                  }`}
                >
                  {lang === 'en' ? 'EN' : lang === 'hi' ? 'हिन्दी' : 'मराठी'}
                </button>
              ))}
            </div>
          </div>

          {/* Today's Recommended Assessment Hero */}
          <div className="bg-white rounded-2xl border border-[#E6DFD3] p-6 shadow-sm hover:border-[#264092]/30 transition-all flex flex-col md:flex-row md:items-center justify-between gap-5">
            <div className="space-y-2 max-w-2xl">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#264092] bg-[#EEF2FB] px-2.5 py-0.5 rounded-md">
                  {RECOMMENDED_ASSESSMENT.domain}
                </span>
                <span className="text-xs text-[#64748B] flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {RECOMMENDED_ASSESSMENT.questionsCount} questions · {RECOMMENDED_ASSESSMENT.durationMinutes} mins
                </span>
              </div>

              <div>
                <h2 className="text-xl font-editorial font-bold text-[#111827]">
                  {RECOMMENDED_ASSESSMENT.title}
                </h2>
                <p className="text-xs text-[#64748B] mt-1 leading-relaxed">
                  {RECOMMENDED_ASSESSMENT.reason}
                </p>
              </div>

              <div className="flex items-center gap-1.5 flex-wrap pt-1">
                {RECOMMENDED_ASSESSMENT.skills.map((skill, idx) => (
                  <span
                    key={idx}
                    className="px-2 py-0.5 rounded-md bg-[#FAF8F5] text-[#475569] text-[11px] font-medium border border-[#E6DFD3]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="shrink-0 self-start md:self-center">
              <button
                onClick={() => onStartAssessment(RECOMMENDED_ASSESSMENT)}
                className="px-5 py-3 rounded-xl bg-[#264092] hover:bg-[#1A2F6E] text-white text-xs sm:text-sm font-semibold shadow-xs transition-colors flex items-center gap-2"
              >
                <span>Start Assessment</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Available Assessments List */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-xs uppercase tracking-wider font-bold text-[#64748B]">
                Available Assessments ({AVAILABLE_ASSESSMENTS.length})
              </h3>
            </div>

            <div className="bg-white rounded-2xl border border-[#E6DFD3] divide-y divide-[#F1F5F9] shadow-xs overflow-hidden">
              {AVAILABLE_ASSESSMENTS.map((item) => (
                <div
                  key={item.id}
                  className="p-4 sm:p-5 hover:bg-[#FAF8F5] transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-[#1A2233]">
                        {item.title}
                      </span>
                      {item.isCompleted && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-[#EBF7ED] text-[#138808] border border-[#138808]/20">
                          <Check className="w-3 h-3" />
                          Passed ({item.lastScore}%)
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-[#64748B]">
                      {item.domain} · {item.questionsCount} questions · {item.durationMinutes} mins · {item.skills.join(', ')}
                    </p>
                  </div>

                  <button
                    onClick={() => onStartAssessment(item)}
                    className="px-3.5 py-1.5 rounded-xl border border-[#E6DFD3] hover:bg-[#EEF2FB] hover:text-[#264092] hover:border-[#264092]/30 text-xs font-semibold text-[#475569] transition-colors self-start sm:self-auto"
                  >
                    {item.isCompleted ? 'Retake' : 'Start'}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 2: MY RESULTS                                                         */}
      {/* ========================================================================= */}
      {activeTab === 'my-results' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          {/* Streamlined Overall Score & Progression Banner */}
          <div className="bg-white rounded-2xl border border-[#E6DFD3] p-5 sm:p-6 shadow-sm grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
            <div className="md:col-span-8 space-y-2">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#264092] bg-[#EEF2FB] px-2.5 py-0.5 rounded-md">
                  Official MoSPI Transcript
                </span>
                <span className="text-xs text-[#64748B]">Top 18% in SSS Cadre</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-editorial font-bold text-[#111827]">
                Competency Profile & Skill-Gap Analysis
              </h2>
              <p className="text-xs text-[#64748B] leading-relaxed">
                Evaluated against the MoSPI FRAC competency matrix across 6 core statistical axes.
              </p>
            </div>

            <div className="md:col-span-4 flex items-center justify-around sm:justify-end gap-5 bg-[#FAF8F5] p-4 rounded-xl border border-[#E6DFD3]">
              <div className="text-center sm:text-right">
                <span className="text-3xl sm:text-4xl font-editorial font-bold text-[#264092]">78%</span>
                <span className="text-[11px] text-[#64748B] block font-medium">Overall Score</span>
              </div>
              <div className="h-10 w-px bg-[#E6DFD3]" />
              <div className="text-center sm:text-left">
                <span className="text-xs font-bold text-[#138808] bg-[#EBF7ED] px-2 py-0.5 rounded block">
                  Level 3
                </span>
                <span className="text-[11px] text-[#64748B] block font-medium mt-0.5">Practitioner</span>
              </div>
            </div>
          </div>

          {/* Competency Growth Timeline Card */}
          <div id="tour-progress-timeline" data-tour="progress-timeline" className="bg-white rounded-2xl border border-[#E6DFD3] p-5 sm:p-6 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-[#F1F5F9] pb-3">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-[#F37023]" />
                <h3 className="text-sm sm:text-base font-editorial font-bold text-[#111827]">
                  Growth Timeline (Before → Training → After)
                </h3>
              </div>

              <button
                onClick={onStartReassessment}
                className="px-3.5 py-1.5 rounded-xl bg-[#264092] hover:bg-[#1A2F6E] text-white text-xs font-semibold shadow-xs flex items-center gap-1.5 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5 text-[#FFA730]" />
                <span>Reassess Now</span>
              </button>
            </div>

            {/* Clean 3-Stage Stepper */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div className="p-3.5 rounded-xl bg-[#FAF8F5] border border-[#E6DFD3] text-center space-y-1">
                <span className="text-[10px] uppercase font-bold text-[#64748B]">1. Baseline</span>
                <p className="text-2xl font-editorial font-bold text-[#64748B]">48%</p>
                <p className="text-[11px] text-[#64748B]">Initial Diagnostic</p>
              </div>

              <div className="p-3.5 rounded-xl bg-[#FFF4EC] border border-[#F37023]/25 text-center space-y-1">
                <span className="text-[10px] uppercase font-bold text-[#F37023]">2. Training Completed</span>
                <p className="text-sm font-bold text-[#111827] pt-1">3 Modules</p>
                <p className="text-[11px] text-[#64748B]">iGOT & TPAC Workshop</p>
              </div>

              <div className="p-3.5 rounded-xl bg-[#EBF7ED] border border-[#138808]/25 text-center space-y-1">
                <span className="text-[10px] uppercase font-bold text-[#138808]">3. Current Evaluation</span>
                <p className="text-2xl font-editorial font-bold text-[#138808]">81%</p>
                <p className="text-[11px] text-[#138808] font-semibold">+33% Skill Uplift</p>
              </div>
            </div>
          </div>

          {/* Competency-Wise Scores Breakdown */}
          <div className="space-y-3">
            <h3 className="text-xs uppercase tracking-wider font-bold text-[#64748B]">
              Competency Breakdown
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {COMPETENCY_AXES.map((axis) => (
                <div key={axis.key} className="bg-white rounded-xl border border-[#E6DFD3] p-4 shadow-xs space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#64748B]">{axis.category}</span>
                    <span className="text-sm font-editorial font-bold text-[#264092]">{axis.score}%</span>
                  </div>
                  <h4 className="text-xs font-bold text-[#111827]">{axis.label}</h4>
                  <div className="w-full h-1.5 bg-[#F1F5F9] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#264092] rounded-full"
                      style={{ width: `${axis.score}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-[10px] text-[#64748B]">
                    <span>Cadre: {axis.cadreBenchmark}%</span>
                    <span>Target: {axis.issTarget}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Weak Skills & Skill-Gap Analysis */}
          <div id="tour-skill-gaps" data-tour="skill-gaps" className="space-y-4">
            <div className="border-b border-[#E6DFD3] pb-2">
              <div className="flex items-center gap-2">
                <Target className="w-4 h-4 text-[#F37023]" />
                <h3 className="text-base font-editorial font-bold text-[#111827]">
                  Targeted Skill Gaps & Action Pathways
                </h3>
              </div>
              <p className="text-xs text-[#64748B] mt-0.5">
                Identified areas for improvement with direct links to certified training.
              </p>
            </div>

            <div className="space-y-4">
              {MOCK_DETAILED_SKILL_GAPS.map((gap) => (
                <div
                  key={gap.id}
                  className="bg-white rounded-2xl border border-[#E6DFD3] p-5 shadow-sm space-y-3 hover:border-[#264092]/30 transition-all"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#F1F5F9] pb-3">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#F37023] bg-[#FFF4EC] px-2 py-0.5 rounded">
                        {gap.competencyCategory}
                      </span>
                      <h4 className="text-sm font-bold text-[#111827] mt-1">{gap.skillName}</h4>
                    </div>

                    <div className="flex items-center gap-2 text-xs bg-[#FAF8F5] px-3 py-1.5 rounded-xl border border-[#E6DFD3]">
                      <span className="text-[#F37023] font-bold">Current: {gap.currentScore}%</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#94A3B8]" />
                      <span className="text-[#264092] font-bold">Target: {gap.targetBenchmark}%</span>
                    </div>
                  </div>

                  <p className="text-xs text-[#475569] leading-relaxed">
                    <span className="font-semibold text-[#111827]">Focus: </span>
                    {gap.explanationWhatNeedsImprovement}
                  </p>

                  <div className="pt-2 flex flex-col sm:flex-row gap-3">
                    {gap.linkedIgotModule && (
                      <div className="flex-1 p-3 rounded-xl bg-[#FAF8F5] border border-[#E6DFD3] flex items-center justify-between gap-3">
                        <div className="space-y-0.5">
                          <span className="text-[10px] font-bold text-[#264092]">iGOT Module</span>
                          <p className="text-xs font-semibold text-[#111827] line-clamp-1">{gap.linkedIgotModule.moduleTitle}</p>
                        </div>
                        <button
                          onClick={() => handleStartModule(gap.linkedIgotModule!.moduleTitle, gap.linkedIgotModule?.courseTitle)}
                          className="px-3 py-1.5 rounded-lg bg-[#264092] hover:bg-[#1A2F6E] text-white text-xs font-semibold transition-colors shrink-0"
                        >
                          Start
                        </button>
                      </div>
                    )}

                    {gap.linkedTpacProgramme && (
                      <div className="flex-1 p-3 rounded-xl bg-[#FAF8F5] border border-[#E6DFD3] flex items-center justify-between gap-3">
                        <div className="space-y-0.5">
                          <span className="text-[10px] font-bold text-[#F37023]">NSSTA Workshop</span>
                          <p className="text-xs font-semibold text-[#111827] line-clamp-1">{gap.linkedTpacProgramme.title}</p>
                        </div>
                        <button
                          onClick={() => handleApplyTpac(gap.linkedTpacProgramme!.title, gap.linkedTpacProgramme!.id)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors shrink-0 ${
                            appliedCohorts[gap.linkedTpacProgramme.id]
                              ? 'bg-[#EBF7ED] text-[#138808] border border-[#138808]/30 font-bold'
                              : 'border border-[#264092] text-[#264092] hover:bg-[#264092] hover:text-white'
                          }`}
                        >
                          {appliedCohorts[gap.linkedTpacProgramme.id] ? 'Applied' : 'Apply'}
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 3: RECOMMENDED TRAINING                                               */}
      {/* ========================================================================= */}
      {activeTab === 'recommended-training' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          {/* Sub-filter Toggle */}
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <div>
              <h3 className="text-sm sm:text-base font-editorial font-bold text-[#111827]">
                Recommended Training Pathways
              </h3>
              <p className="text-xs text-[#64748B]">
                Curated courses and residency programmes addressing your skill gaps
              </p>
            </div>

            <div className="flex items-center bg-white p-1 rounded-xl border border-[#E6DFD3] shadow-xs">
              <button
                onClick={() => setTrainingFilter('all')}
                className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                  trainingFilter === 'all'
                    ? 'bg-[#264092] text-white'
                    : 'text-[#64748B] hover:text-[#1A2233]'
                }`}
              >
                All
              </button>
              <button
                onClick={() => setTrainingFilter('igot')}
                className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                  trainingFilter === 'igot'
                    ? 'bg-[#264092] text-white'
                    : 'text-[#64748B] hover:text-[#1A2233]'
                }`}
              >
                iGOT Karmayogi
              </button>
              <button
                onClick={() => setTrainingFilter('tpac')}
                className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                  trainingFilter === 'tpac'
                    ? 'bg-[#264092] text-white'
                    : 'text-[#64748B] hover:text-[#1A2233]'
                }`}
              >
                NSSTA TPAC
              </button>
            </div>
          </div>

          {/* iGOT Courses Section */}
          {(trainingFilter === 'all' || trainingFilter === 'igot') && (
            <div className="space-y-3">
              <h4 className="text-xs uppercase tracking-wider font-bold text-[#64748B]">
                iGOT Karmayogi Online Courses
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {RECOMMENDED_COURSES.map((course) => (
                  <div
                    key={course.id}
                    className="bg-white rounded-2xl border border-[#E6DFD3] p-5 shadow-sm space-y-3 hover:border-[#264092]/30 transition-all flex flex-col justify-between"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-[#FFF4EC] text-[#F37023]">
                          {course.competency}
                        </span>
                        <span className="text-xs text-[#64748B]">{course.duration}</span>
                      </div>
                      <h5 className="text-sm font-bold text-[#111827]">{course.title}</h5>
                      <p className="text-xs text-[#64748B] leading-relaxed">{course.summary}</p>
                    </div>

                    <div className="pt-2 border-t border-[#F1F5F9] flex items-center justify-between text-xs">
                      <span className="text-[#64748B] font-medium">{course.provider}</span>
                      <button
                        onClick={() => {
                          if (onExploreCourses) {
                            onExploreCourses(course.id);
                          } else {
                            showFeedback(`Enrolled in "${course.title}". Added to active courses.`);
                          }
                        }}
                        className="px-3 py-1.5 rounded-xl bg-[#264092] hover:bg-[#1A2F6E] text-white text-xs font-semibold transition-colors"
                      >
                        Enroll Now
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* NSSTA TPAC Programmes Section */}
          {(trainingFilter === 'all' || trainingFilter === 'tpac') && (
            <div className="space-y-3 pt-2">
              <h4 className="text-xs uppercase tracking-wider font-bold text-[#64748B]">
                NSSTA TPAC Masterclasses & Workshops
              </h4>
              <div className="space-y-3">
                {NSSTA_TPAC_PROGRAMMES.map((prog) => (
                  <div
                    key={prog.id}
                    className="bg-white rounded-2xl border border-[#E6DFD3] p-5 shadow-sm space-y-3 hover:border-[#264092]/30 transition-all"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#F1F5F9] pb-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-[#EEF2FB] text-[#264092]">
                            {prog.category}
                          </span>
                          <span className="text-xs font-mono text-[#64748B]">{prog.code}</span>
                        </div>
                        <h5 className="text-sm font-bold text-[#111827] mt-1">{prog.title}</h5>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className="text-xs font-semibold text-[#F37023]">
                          {prog.seatsRemaining} seats left
                        </span>
                        <button
                          onClick={() => handleApplyTpac(prog.title, prog.id)}
                          className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
                            appliedCohorts[prog.id]
                              ? 'bg-[#EBF7ED] text-[#138808] border border-[#138808]/30 font-bold'
                              : 'bg-[#264092] hover:bg-[#1A2F6E] text-white'
                          }`}
                        >
                          {appliedCohorts[prog.id] ? 'Nomination Submitted' : 'Apply Cohort'}
                        </button>
                      </div>
                    </div>

                    <p className="text-xs text-[#475569] leading-relaxed">{prog.summary}</p>

                    <div className="flex flex-wrap gap-4 text-xs text-[#64748B]">
                      <span><strong className="text-[#111827]">Venue:</strong> {prog.venue}</span>
                      <span><strong className="text-[#111827]">Duration:</strong> {prog.duration}</span>
                      <span><strong className="text-[#111827]">Next Cohort:</strong> {prog.nextCohortDate}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 4: PROGRESS & REASSESSMENT                                            */}
      {/* ========================================================================= */}
      {activeTab === 'progress' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          {/* Before vs After Overview */}
          <div className="bg-white rounded-2xl border border-[#E6DFD3] p-5 sm:p-6 shadow-sm space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#F1F5F9] pb-3">
              <div>
                <h3 className="text-base font-editorial font-bold text-[#111827]">
                  Before vs After Competency Growth
                </h3>
                <p className="text-xs text-[#64748B]">
                  Baseline Diagnostic vs Post-Learning Re-evaluations
                </p>
              </div>

              <button
                onClick={onStartReassessment}
                className="px-4 py-2 rounded-xl bg-[#264092] hover:bg-[#1A2F6E] text-white text-xs font-semibold shadow-xs flex items-center gap-2 transition-colors self-start sm:self-auto"
              >
                <RotateCcw className="w-3.5 h-3.5 text-[#FFA730]" />
                <span>Take Reassessment</span>
              </button>
            </div>

            {/* Before vs After Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {beforeAfterScores.map((item) => (
                <div key={item.competencyKey} className="p-3.5 rounded-xl bg-[#FAF8F5] border border-[#E6DFD3] space-y-2">
                  <div className="flex items-center justify-between text-xs font-bold text-[#111827]">
                    <span className="truncate">{item.competencyName}</span>
                    <span className="text-[#138808] font-bold bg-[#EBF7ED] px-1.5 py-0.5 rounded text-[11px]">
                      +{item.delta}%
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-xs py-0.5">
                    <div>
                      <span className="text-[10px] text-[#64748B] block">Before</span>
                      <span className="text-sm font-bold font-editorial text-[#94A3B8]">{item.beforeScore}%</span>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-[#264092]" />
                    <div>
                      <span className="text-[10px] text-[#264092] block font-bold">After</span>
                      <span className="text-sm font-bold font-editorial text-[#264092]">{item.afterScore}%</span>
                    </div>
                  </div>

                  <div className="w-full h-1.5 bg-[#E2E8F0] rounded-full overflow-hidden relative">
                    <div
                      className="h-full bg-[#94A3B8] absolute left-0"
                      style={{ width: `${item.beforeScore}%` }}
                    />
                    <div
                      className="h-full bg-[#264092] absolute left-0 opacity-80"
                      style={{ width: `${item.afterScore}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Completed Evaluations Log */}
          <div className="space-y-3">
            <h3 className="text-xs uppercase tracking-wider font-bold text-[#64748B]">
              Evaluation History ({reassessmentCount} Evaluated)
            </h3>

            <div className="bg-white rounded-2xl border border-[#E6DFD3] divide-y divide-[#F1F5F9] shadow-xs overflow-hidden">
              {ASSESSMENT_HISTORY.map((record) => (
                <div
                  key={record.id}
                  onClick={() => onViewResultHistory(record)}
                  className="p-4 hover:bg-[#FAF8F5] transition-colors flex items-center justify-between cursor-pointer"
                >
                  <div className="space-y-0.5">
                    <p className="text-xs font-bold text-[#1A2233]">{record.title}</p>
                    <p className="text-[11px] text-[#64748B]">
                      {record.date} · Baseline {record.previousScore}% → Post-Learning {record.score}%
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-bold font-editorial text-[#264092]">{record.score}%</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#94A3B8]" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
