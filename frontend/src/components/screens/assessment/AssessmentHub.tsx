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
  Zap,
  Check,
  ExternalLink,
  Users,
  Printer,
  FileText
} from 'lucide-react';
import { CADRE_TEST_USERS } from '@/data/cadreTestResults';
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
  getIgotCourseUrl,
  IGOT_COURSE_MODULES,
  BEFORE_AFTER_PROGRESS_DATA,
  COMPETENCY_AXES,
  MOCK_MASTERY_ITEMS,
  MOCK_DETAILED_SKILL_GAPS
} from '@/data/mockData';
import { useLanguage } from '@/context/LanguageContext';
import Badge from '@/components/common/Badge';
import LearningCommitmentCard from './LearningCommitmentCard';

export type AssessmentTab = 
  | 'take-assessment'
  | 'my-results'
  | 'recommended-training'
  | 'progress';

interface AssessmentHubProps {
  onBack: () => void;
  activeTab: AssessmentTab;
  onSelectTab: (tab: AssessmentTab) => void;
  questionSource: 'curated' | 'existing' | 'ai-generated' | 'practice';
  onSetQuestionSource: (source: any) => void;
  isAdaptiveMode: boolean;
  onToggleAdaptiveMode: () => void;
  assessmentLanguage: 'en' | 'hi' | 'mr';
  onSetLanguage: (lang: 'en' | 'hi' | 'mr') => void;
  beforeAfterScores: BeforeAfterCompetencyProgress[];
  reassessmentCount: number;
  hasSavedDraft?: boolean;
  onResumeDraft?: () => void;
  onDiscardDraft?: () => void;
  onStartAssessment: (item: AssessmentItem) => void;
  onStartReassessment: () => void;
  onViewResultHistory: (record: AssessmentHistoryRecord) => void;
  onViewEvidence?: () => void;
  onExploreCourses?: (courseId?: string) => void;
  onOpenDemoTour?: () => void;
  isGenerating?: boolean;
  sessionError?: string | null;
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
  hasSavedDraft,
  onResumeDraft,
  onDiscardDraft,
  onStartAssessment,
  onStartReassessment,
  onViewResultHistory,
  onViewEvidence,
  onExploreCourses,
  onOpenDemoTour,
}: AssessmentHubProps) {
  const { t } = useLanguage();
  const [trainingFilter, setTrainingFilter] = useState<'all' | 'igot' | 'tpac'>('all');
  const [appliedCohorts, setAppliedCohorts] = useState<Record<string, boolean>>({});
  const [activeNotification, setActiveNotification] = useState<string | null>(null);
  const [selectedUserForResults, setSelectedUserForResults] = useState<string>('user-001');

  const currentUserResults =
    CADRE_TEST_USERS.find((u) => u.id === selectedUserForResults) || CADRE_TEST_USERS[0];

  const showFeedback = (msg: string) => {
    setActiveNotification(msg);
    setTimeout(() => setActiveNotification(null), 3500);
  };

  const handleApplyTpac = (title: string, id: string) => {
    setAppliedCohorts(prev => ({ ...prev, [id]: true }));
    showFeedback(`Nomination submitted for "${title}". Forwarded to Training Division.`);
  };

  const handleStartModule = (moduleTitle: string, courseId?: string) => {
    showFeedback(`Launching "${moduleTitle}" via iGOT Karmayogi...`);
    if (onExploreCourses) {
      setTimeout(() => onExploreCourses(courseId), 800);
    }
  };

  return (
    <div className="p-8 space-y-6 max-w-6xl mx-auto animate-in fade-in duration-300 relative">
      {/* Toast Notification */}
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
          </div>
          
          <p className="text-xs sm:text-sm text-[#64748B]">
            Assess your skills, view results, and find recommended training
          </p>
        </div>

        {/* Guided Tour Action Button */}
        {onOpenDemoTour && (
          <button
            onClick={onOpenDemoTour}
            className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#FFF4EC] hover:bg-[#FFE8D6] text-[#F37023] border border-[#F37023]/30 transition-all text-xs font-bold shadow-xs hover:scale-105 shrink-0 self-start sm:self-auto"
            title="Watch Guided Assessment Demo"
          >
            <Sparkles className="w-4 h-4 text-[#F37023]" />
            <span>Assessment Guided Tour</span>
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
        <div className="space-y-6 animate-in fade-in duration-200">
          {/* Unfinished Draft Resume Banner */}
          {hasSavedDraft && (
            <div className="bg-[#FFF4EC] border border-[#F37023]/30 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs animate-in slide-in-from-top-2 duration-200">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#F37023] text-white flex items-center justify-center shrink-0">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-[#1A2233]">
                    Resume In-Progress Assessment Draft
                  </h4>
                  <p className="text-[11px] text-[#64748B]">
                    You have an unfinished assessment auto-saved locally. Continue where you left off with zero data loss.
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={onDiscardDraft}
                  className="px-3 py-1.5 rounded-xl border border-[#E2E8F0] text-xs font-semibold text-[#64748B] hover:bg-white transition-colors"
                >
                  Discard Draft
                </button>
                <button
                  onClick={onResumeDraft}
                  className="px-4 py-1.5 rounded-xl bg-[#F37023] hover:bg-[#D3540F] text-white text-xs font-semibold shadow-xs transition-colors"
                >
                  Resume Test
                </button>
              </div>
            </div>
          )}

          {/* Today's Recommended Assessment Hero */}
          <div id="tour-take-assessment" data-tour="take-assessment-card" className="bg-white rounded-2xl border border-[#E6DFD3] p-6 shadow-sm hover:border-[#264092]/30 transition-all flex flex-col md:flex-row md:items-center justify-between gap-5">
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
          {/* 5-Officer Switcher Bar */}
          <div className="bg-white rounded-2xl border border-[#E6DFD3] p-4 shadow-editorial space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <span className="text-xs font-bold text-[#1A2233] flex items-center gap-2">
                <Users className="w-4 h-4 text-[#264092]" />
                <span>Select Officer for Verified Assessment Results:</span>
              </span>
              <span className="text-[11px] text-[#64748B]">
                5 Diverse Civil Servant Profiles (SSS &amp; ISS)
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
              {CADRE_TEST_USERS.map((u) => {
                const isSelected = u.id === selectedUserForResults;

                return (
                  <button
                    key={u.id}
                    type="button"
                    onClick={() => setSelectedUserForResults(u.id)}
                    className={`p-2.5 rounded-xl border text-left transition-all duration-200 cursor-pointer flex flex-col justify-between space-y-1 ${
                      isSelected
                        ? 'bg-[#EEF2FB] border-[#264092] ring-2 ring-[#264092]/20 shadow-xs'
                        : 'bg-[#FAF8F5] border-[#E6DFD3] hover:border-[#264092]/40 hover:bg-white'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-white text-[#264092] border border-[#264092]/20">
                        {u.cadreShort}
                      </span>
                      <span className="text-[9px] font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200">
                        +{u.improvementDelta}%
                      </span>
                    </div>
                    <div className={`text-xs font-bold truncate ${isSelected ? 'text-[#264092]' : 'text-[#1A2233]'}`}>
                      {u.name}
                    </div>
                    <div className="text-[9px] text-[#64748B] truncate">{u.title}</div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Streamlined Overall Score & Progression Banner */}
          <div id="tour-score-card" data-tour="score-card" className="bg-white rounded-2xl border border-[#E6DFD3] p-5 sm:p-6 shadow-sm grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
            <div className="md:col-span-8 space-y-2">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#264092] bg-[#EEF2FB] px-2.5 py-0.5 rounded-md">
                  {currentUserResults.cadre} · Batch {currentUserResults.batch}
                </span>
                <span className="text-xs text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                  +{currentUserResults.improvementDelta}% Score Surge
                </span>
                <span className="text-xs text-[#64748B]">ID: {currentUserResults.employeeId}</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-editorial font-bold text-[#111827]">
                {currentUserResults.name} — Test Results &amp; Cadre Mastery
              </h2>
              <p className="text-xs text-[#64748B] leading-relaxed">
                {currentUserResults.title} · {currentUserResults.division} · {currentUserResults.station}
              </p>
            </div>

            <div className="md:col-span-4 flex items-center justify-around sm:justify-end gap-5 bg-[#FAF8F5] p-4 rounded-xl border border-[#E6DFD3]">
              <div className="text-center sm:text-right">
                <span className="text-3xl sm:text-4xl font-editorial font-bold text-emerald-700">
                  {currentUserResults.newScore}%
                </span>
                <span className="text-[11px] text-[#64748B] block font-medium">Verified Score</span>
              </div>
              <div className="h-10 w-px bg-[#E6DFD3]" />
              <div className="text-center sm:text-left">
                <span className="text-xs font-bold text-[#138808] bg-[#EBF7ED] px-2 py-0.5 rounded block">
                  {currentUserResults.newFracLevel.split(' ')[0]} {currentUserResults.newFracLevel.split(' ')[1]}
                </span>
                <span className="text-[11px] text-[#64748B] block font-medium mt-0.5">
                  {currentUserResults.cadreShort} Cadre Met
                </span>
              </div>
            </div>
          </div>

          {/* Competency Growth Timeline Card */}
          <div id="tour-progress-timeline" data-tour="progress-timeline" className="bg-white rounded-2xl border border-[#E6DFD3] p-5 sm:p-6 shadow-sm space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-[#F1F5F9] pb-3 gap-3">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-[#F37023]" />
                <h3 className="text-sm sm:text-base font-editorial font-bold text-[#111827]">
                  Before &amp; After Competency Growth Trajectory
                </h3>
              </div>

              <div className="flex items-center gap-2">
                {onViewEvidence && (
                  <button
                    onClick={onViewEvidence}
                    className="px-3.5 py-1.5 rounded-xl bg-[#EEF2FB] hover:bg-[#E2EAF8] text-[#264092] text-xs font-semibold shadow-xs flex items-center gap-1.5 transition-colors cursor-pointer border border-[#264092]/20"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>Open Printable Dossier</span>
                  </button>
                )}

                <button
                  onClick={onStartReassessment}
                  className="px-3.5 py-1.5 rounded-xl bg-[#264092] hover:bg-[#1A2F6E] text-white text-xs font-semibold shadow-xs flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5 text-[#FFA730]" />
                  <span>Reassess Now</span>
                </button>
              </div>
            </div>

            {/* Clean 3-Stage Stepper */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div className="p-3.5 rounded-xl bg-[#FAF8F5] border border-[#E6DFD3] text-center space-y-1">
                <span className="text-[10px] uppercase font-bold text-[#64748B]">1. Previous Baseline</span>
                <p className="text-2xl font-editorial font-bold text-[#64748B]">{currentUserResults.previousScore}%</p>
                <p className="text-[11px] text-[#64748B]">{currentUserResults.previousDate}</p>
                <p className="text-[10px] text-red-600 font-medium">Initial Diagnostic</p>
              </div>

              <a
                href={currentUserResults.courseCompleted.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3.5 rounded-xl bg-[#FFF4EC] border border-[#F37023]/25 hover:border-[#F37023] hover:shadow-xs text-center space-y-1 block group transition-all"
                title={`Open "${currentUserResults.courseCompleted.title}" on official iGOT Karmayogi portal`}
              >
                <div className="flex items-center justify-center gap-1">
                  <span className="text-[10px] uppercase font-bold text-[#F37023]">2. iGOT Course Completed</span>
                  <ExternalLink className="w-2.5 h-2.5 text-[#F37023] opacity-70 group-hover:opacity-100" />
                </div>
                <p className="text-xs font-bold text-[#111827] group-hover:text-[#F37023] pt-1 line-clamp-1 transition-colors">{currentUserResults.courseCompleted.title}</p>
                <p className="text-[11px] font-mono text-[#64748B]">{currentUserResults.courseCompleted.courseId} ({currentUserResults.courseCompleted.durationHours} hrs)</p>
                <p className="text-[10px] text-emerald-700 font-bold">+{currentUserResults.courseCompleted.karmaPoints} Karma Points · Open on iGOT ↗</p>
              </a>

              <div className="p-3.5 rounded-xl bg-[#EBF7ED] border border-[#138808]/25 text-center space-y-1">
                <span className="text-[10px] uppercase font-bold text-[#138808]">3. Verified Final Score</span>
                <p className="text-2xl font-editorial font-bold text-[#138808]">{currentUserResults.newScore}%</p>
                <p className="text-[11px] text-[#138808] font-semibold">+{currentUserResults.improvementDelta}% Score Elevation</p>
                <p className="text-[10px] text-emerald-700 font-bold">Cadre Mastery Met ✓</p>
              </div>
            </div>

            {/* Cadre Statutory Determination Pill */}
            <div className="bg-[#FAF8F5] border border-[#E6DFD3] rounded-xl p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#264092] block">
                  Cadre Mastery Determination ({currentUserResults.cadreShort} Cadre)
                </span>
                <span className="font-bold text-[#1A2233]">
                  {currentUserResults.masteryClassification}
                </span>
                <span className="text-[#64748B] block mt-0.5">
                  {currentUserResults.cadreComplianceStatus} · {currentUserResults.promotionEligibilityStatus}
                </span>
              </div>

              {onViewEvidence && (
                <button
                  onClick={onViewEvidence}
                  className="text-xs font-semibold text-[#264092] hover:underline flex items-center gap-1 shrink-0 cursor-pointer"
                >
                  <span>View Full Printable Dossier</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Skill Breakdown */}
          <div className="space-y-3">
            <h3 className="text-xs uppercase tracking-wider font-bold text-[#64748B]">
              Skill Breakdown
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
                    <span>Current: {axis.score}%</span>
                    <span>Target: {axis.cadreBenchmark}%</span>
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
                  Skill Gaps & Recommended Actions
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

                  <div id="tour-recommended-courses-gap" data-tour="recommended-courses-gap" className="pt-2 flex flex-col sm:flex-row gap-3">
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
                Courses matched to your skill gaps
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

                    <div className="pt-2 border-t border-[#F1F5F9] flex items-center justify-between text-xs gap-2">
                      <span className="text-[#64748B] font-medium">{course.provider}</span>
                      <div className="flex items-center gap-1.5">
                        <a
                          href={course.igotCourseUrl || getIgotCourseUrl(course.id || course.title)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-2.5 py-1.5 rounded-xl bg-[#FFF4EC] hover:bg-[#FFE8D6] text-[#F37023] border border-[#F37023]/30 font-semibold flex items-center gap-1 transition-colors shadow-xs"
                          title="Open directly on official iGOT portal"
                        >
                          <span>Open</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                        <button
                          onClick={() => {
                            const url = course.igotCourseUrl || getIgotCourseUrl(course.id || course.title);
                            window.open(url, '_blank', 'noopener,noreferrer');
                            showFeedback(`Enrolled in "${course.title}". Opening on iGOT Karmayogi...`);
                          }}
                          className="px-3 py-1.5 rounded-xl bg-[#264092] hover:bg-[#1A2F6E] text-white text-xs font-semibold transition-colors"
                        >
                          Enroll
                        </button>
                      </div>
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
                NSSTA Workshops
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
          {/* Learning Commitment & Streak Calendar */}
          <LearningCommitmentCard variant="full" />

          {/* Before vs After Overview */}
          <div id="tour-progress-timeline" className="bg-white rounded-2xl border border-[#E6DFD3] p-5 sm:p-6 shadow-sm space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#F1F5F9] pb-3">
              <div>
                <h3 className="text-base font-editorial font-bold text-[#111827]">
                  Before vs After Skill Improvement
                </h3>
                <p className="text-xs text-[#64748B]">
                  Before vs after training scores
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
