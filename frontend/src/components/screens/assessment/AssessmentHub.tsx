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
  Layers, 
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
  Target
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

  return (
    <div className="p-8 space-y-8 max-w-7xl mx-auto animate-in fade-in duration-300">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E6DFD3]">
        <div>
          <button
            onClick={onBack}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#64748B] hover:text-[#264092] mb-2 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{t.backToOverview}</span>
          </button>
          <div className="flex items-center gap-2">
            <Badge variant="navy">Proctored Assessment Framework</Badge>
            <span className="text-xs text-[#138808] font-semibold bg-[#EBF7ED] px-2 py-0.5 rounded-full border border-[#138808]/20">
              MoSPI SSS Cadre Verified
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-editorial font-bold text-[#1A2233] tracking-tight mt-1.5">
            {t.assessmentCenter}
          </h1>
          <p className="text-xs sm:text-sm text-[#64748B] mt-1 font-sans">
            Adaptive evaluations, competency analytics, iGOT & NSSTA TPAC recommended training
          </p>
        </div>

        {onViewEvidence && (
          <button
            onClick={onViewEvidence}
            className="px-4 py-2.5 rounded-xl bg-white border border-[#E6DFD3] hover:border-[#264092]/30 text-xs font-semibold text-[#264092] flex items-center gap-2 shadow-xs transition-colors"
          >
            <ShieldCheck className="w-4 h-4 text-[#264092]" />
            <span>{t.assessmentResults}</span>
          </button>
        )}
      </div>

      {/* Primary 4-Tab Navigation Bar matching exact User Tree */}
      <div className="flex items-center gap-2 border-b border-[#E6DFD3] overflow-x-auto pb-1">
        <button
          onClick={() => onSelectTab('take-assessment')}
          className={`pb-3 px-5 text-xs sm:text-sm font-semibold border-b-2 transition-all flex items-center gap-2 shrink-0 ${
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
          className={`pb-3 px-5 text-xs sm:text-sm font-semibold border-b-2 transition-all flex items-center gap-2 shrink-0 ${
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
          className={`pb-3 px-5 text-xs sm:text-sm font-semibold border-b-2 transition-all flex items-center gap-2 shrink-0 ${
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
          className={`pb-3 px-5 text-xs sm:text-sm font-semibold border-b-2 transition-all flex items-center gap-2 shrink-0 relative ${
            activeTab === 'progress'
              ? 'border-[#264092] text-[#264092] font-bold'
              : 'border-transparent text-[#64748B] hover:text-[#1A2233]'
          }`}
        >
          <TrendingUp className="w-4 h-4 text-[#F37023]" />
          <span>Progress & Reassessment</span>
          <span className="w-2 h-2 rounded-full bg-[#F37023] animate-ping" />
        </button>
      </div>

      {/* TAB 1: TAKE ASSESSMENT */}
      {activeTab === 'take-assessment' && (
        <div className="space-y-8 animate-in fade-in duration-200">
          {/* Controls Bar: Question Source, Adaptive Mode, Language Switcher */}
          <div className="bg-white rounded-2xl border border-[#E6DFD3] p-5 shadow-xs flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
            {/* AI vs Existing Questions Toggle */}
            <div className="space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#64748B] block">
                Question Source Selection
              </span>
              <div className="flex items-center gap-1.5 bg-[#F5F2EB] p-1 rounded-xl border border-[#E6DFD3]">
                <button
                  onClick={() => onSetQuestionSource('existing')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    questionSource === 'existing'
                      ? 'bg-white text-[#264092] shadow-xs font-bold'
                      : 'text-[#64748B] hover:text-[#1A2233]'
                  }`}
                >
                  MoSPI Cadre Question Bank
                </button>
                <button
                  onClick={() => onSetQuestionSource('ai-generated')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 ${
                    questionSource === 'ai-generated'
                      ? 'bg-white text-[#264092] shadow-xs font-bold'
                      : 'text-[#64748B] hover:text-[#1A2233]'
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#F37023]" />
                  AI-Generated (PDF Manuals)
                </button>
              </div>
            </div>

            {/* Adaptive Assessment Toggle */}
            <div className="space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#64748B] block">
                Assessment Engine Mode
              </span>
              <button
                onClick={onToggleAdaptiveMode}
                className={`px-4 py-2 rounded-xl text-xs font-semibold border flex items-center gap-2 transition-all ${
                  isAdaptiveMode
                    ? 'bg-[#FFF4EC] text-[#F37023] border-[#F37023]/40 shadow-xs'
                    : 'bg-[#F5F2EB] text-[#64748B] border-[#E6DFD3]'
                }`}
              >
                <Sparkles className="w-4 h-4" />
                <span>{isAdaptiveMode ? 'Adaptive Engine Active (Real-Time Difficulty Adjustment)' : 'Standard Fixed Test'}</span>
              </button>
            </div>

            {/* Language Switcher */}
            <div className="space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#64748B] block">
                Question Language
              </span>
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
            </div>
          </div>

          {/* Today's Priority Recommended Assessment Banner */}
          <div className="space-y-3">
            <h3 className="text-xs uppercase tracking-wider font-bold text-[#64748B]">
              Today's Recommended Priority Assessment
            </h3>
            <div className="bg-white rounded-3xl border border-[#E6DFD3] p-7 shadow-editorial relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-6 hover:border-[#264092]/30 transition-all">
              <div className="space-y-3 max-w-2xl">
                <div className="flex items-center gap-2">
                  <Badge variant="navy">{RECOMMENDED_ASSESSMENT.domain}</Badge>
                  <span className="text-xs text-[#64748B]">
                    {RECOMMENDED_ASSESSMENT.questionsCount} questions · {RECOMMENDED_ASSESSMENT.durationMinutes} mins
                  </span>
                  <span className="text-xs text-[#138808] font-bold bg-[#EBF7ED] px-2 py-0.5 rounded">
                    Instant Evaluation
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

                <div className="flex items-center gap-2 flex-wrap pt-1">
                  <span className="text-[11px] font-semibold text-[#64748B]">Mapped Sub-skills:</span>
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
                  onClick={() => onStartAssessment(RECOMMENDED_ASSESSMENT)}
                  className="px-6 py-3.5 rounded-xl bg-[#264092] hover:bg-[#1A2F6E] text-white text-xs sm:text-sm font-semibold shadow-xs transition-colors flex items-center gap-2"
                >
                  <span>Take Assessment</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Available Assessments List */}
          <div className="space-y-3">
            <h3 className="text-xs uppercase tracking-wider font-bold text-[#64748B]">
              Catalogue of Proctored Cadre Assessments
            </h3>
            <div className="bg-white rounded-2xl border border-[#E6DFD3] divide-y divide-[#F1F5F9] shadow-xs overflow-hidden">
              {AVAILABLE_ASSESSMENTS.map((item) => (
                <div
                  key={item.id}
                  className="p-5 hover:bg-[#FAF8F5] transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-[#1A2233] font-editorial">
                        {item.title}
                      </span>
                      {item.isCompleted && (
                        <Badge variant="green">
                          <CheckCircle2 className="w-3 h-3" />
                          Passed ({item.lastScore}%)
                        </Badge>
                      )}
                    </div>
                    <p className="text-xs text-[#64748B]">
                      {item.domain} · {item.questionsCount} questions · {item.durationMinutes} mins · {item.skills.join(', ')}
                    </p>
                  </div>

                  <button
                    onClick={() => onStartAssessment(item)}
                    className="px-4 py-2 rounded-xl border border-[#E6DFD3] hover:bg-[#EEF2FB] hover:text-[#264092] text-xs font-semibold text-[#475569] transition-colors self-start sm:self-auto"
                  >
                    {item.isCompleted ? t.retakeAssessment : 'Start Assessment'}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: MY RESULTS */}
      {activeTab === 'my-results' && (
        <div className="space-y-8 animate-in fade-in duration-200">
          {/* Overall Competency Score Hero Card */}
          <div className="bg-white rounded-3xl border border-[#E6DFD3] p-7 shadow-editorial grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-8 space-y-3">
              <div className="flex items-center gap-2">
                <Badge variant="navy">Verified Official Transcript</Badge>
                <span className="text-xs text-[#64748B]">National Rank: Top 18% in SSS Cadre</span>
              </div>

              <h2 className="text-2xl font-editorial font-bold text-[#111827]">
                Overall Competency Profile
              </h2>

              <p className="text-xs text-[#475569] leading-relaxed">
                Evaluated against the Ministry of Statistics & Programme Implementation (MoSPI) FRAC competency matrix across 6 core statistical axes.
              </p>

              <div className="flex items-center gap-4 text-xs font-semibold text-[#264092] pt-1">
                <span>Verified Hash: <code className="font-mono text-[10px]">0x8f2a9c41...</code></span>
                <span>·</span>
                <span>Proctoring Status: 100% Audited</span>
              </div>
            </div>

            <div className="md:col-span-4 flex flex-col items-center justify-center p-6 rounded-2xl bg-[#FAF8F5] border border-[#E6DFD3]">
              <span className="text-5xl font-editorial font-bold text-[#264092]">78%</span>
              <span className="text-xs font-bold uppercase tracking-wider text-[#64748B] mt-1">
                Overall Competency Score
              </span>
              <span className="text-[10px] text-[#138808] font-bold mt-1 bg-[#EBF7ED] px-2 py-0.5 rounded">
                FRAC Level 3 Practitioner
              </span>
            </div>
          </div>

          {/* Competency-Wise Scores */}
          <div className="space-y-3">
            <h3 className="text-xs uppercase tracking-wider font-bold text-[#64748B]">
              Competency-Wise Scores Breakdown
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {COMPETENCY_AXES.map((axis) => (
                <div key={axis.key} className="bg-white rounded-2xl border border-[#E6DFD3] p-5 shadow-xs space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#64748B]">{axis.category}</span>
                    <span className="text-base font-editorial font-bold text-[#264092]">{axis.score}%</span>
                  </div>
                  <h4 className="text-sm font-bold text-[#111827]">{axis.label}</h4>
                  <div className="w-full h-2 bg-[#F1F5F9] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#264092] rounded-full"
                      style={{ width: `${axis.score}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-[11px] text-[#64748B]">
                    <span>Cadre Target: {axis.cadreBenchmark}%</span>
                    <span>ISS Benchmark: {axis.issTarget}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Skill Gaps & Strengths */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Skill Gaps */}
            <div className="bg-white rounded-2xl border border-[#E6DFD3] p-6 shadow-xs space-y-4">
              <div className="flex items-center gap-2">
                <Target className="w-4 h-4 text-[#F37023]" />
                <h3 className="text-sm font-bold text-[#111827] uppercase tracking-wider font-editorial">
                  Identified Skill Gaps
                </h3>
              </div>
              <div className="space-y-2.5">
                <div className="p-3.5 rounded-xl bg-[#FFF4EC] border border-[#F37023]/20 text-xs text-[#1A2233]">
                  <p className="font-bold text-[#F37023]">Small Area Estimation (SAE)</p>
                  <p className="text-[11px] text-[#64748B] mt-0.5">Empirical Bayes regression modeling for district-level SDG indicators.</p>
                </div>
                <div className="p-3.5 rounded-xl bg-[#FFF4EC] border border-[#F37023]/20 text-xs text-[#1A2233]">
                  <p className="font-bold text-[#F37023]">Python Microdata Ingestion</p>
                  <p className="text-[11px] text-[#64748B] mt-0.5">Fixed-width record layout parsing & automated multiplier division.</p>
                </div>
              </div>
            </div>

            {/* Strengths */}
            <div className="bg-white rounded-2xl border border-[#E6DFD3] p-6 shadow-xs space-y-4">
              <div className="flex items-center gap-2">
                <Award className="w-4 h-4 text-[#138808]" />
                <h3 className="text-sm font-bold text-[#111827] uppercase tracking-wider font-editorial">
                  Verified Strengths & Mastery
                </h3>
              </div>
              <div className="space-y-2.5">
                {MOCK_MASTERY_ITEMS.slice(0, 2).map((item) => (
                  <div key={item.id} className="p-3.5 rounded-xl bg-[#EBF7ED] border border-[#138808]/20 text-xs text-[#1A2233]">
                    <div className="flex items-center justify-between">
                      <p className="font-bold text-[#0D6B3C]">{item.name}</p>
                      <span className="text-[10px] font-bold uppercase bg-white px-2 py-0.5 rounded text-[#0D6B3C]">
                        {item.levelTitle ? (item.levelTitle.includes('·') ? item.levelTitle.split('·')[1] : item.levelTitle) : 'Practitioner'}
                      </span>
                    </div>
                    <p className="text-[11px] text-[#475569] mt-0.5">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: RECOMMENDED TRAINING */}
      {activeTab === 'recommended-training' && (
        <div className="space-y-8 animate-in fade-in duration-200">
          {/* Section 1: iGOT Courses */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-editorial font-bold text-[#111827]">
                  iGOT Karmayogi Mapped Courses
                </h3>
                <p className="text-xs text-[#64748B]">
                  Certified courses aligned directly to your identified skill gaps
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {RECOMMENDED_COURSES.map((course) => (
                <div
                  key={course.id}
                  className="bg-white rounded-2xl border border-[#E6DFD3] p-5 shadow-xs space-y-3 hover:border-[#264092]/30 transition-all flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-[#FFF4EC] text-[#F37023]">
                        {course.competency}
                      </span>
                      <span className="text-xs text-[#64748B] font-mono">{course.duration}</span>
                    </div>
                    <h4 className="text-sm font-bold text-[#111827]">{course.title}</h4>
                    <p className="text-xs text-[#475569] leading-relaxed">{course.summary}</p>
                  </div>

                  <div className="pt-2 border-t border-[#F1F5F9] flex items-center justify-between text-xs">
                    <span className="text-[#64748B] font-semibold">{course.provider}</span>
                    <button
                      onClick={() => onExploreCourses && onExploreCourses(course.id)}
                      className="px-3.5 py-1.5 rounded-xl bg-[#264092] hover:bg-[#1A2F6E] text-white text-xs font-semibold transition-colors"
                    >
                      Enroll Now
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Section 2: iGOT Course Modules */}
          <div className="space-y-4">
            <h3 className="text-base font-editorial font-bold text-[#111827]">
              iGOT Course Modules Breakdown
            </h3>
            <div className="bg-white rounded-2xl border border-[#E6DFD3] divide-y divide-[#F1F5F9] shadow-xs overflow-hidden">
              {IGOT_COURSE_MODULES.map((mod) => (
                <div key={mod.id} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-[#264092]">Module {mod.moduleNumber}:</span>
                      <span className="text-xs font-bold text-[#111827]">{mod.title}</span>
                    </div>
                    <p className="text-[11px] text-[#64748B]">
                      {mod.courseTitle} · {mod.durationMinutes} mins · Target: {mod.learningTarget}
                    </p>
                  </div>

                  <button
                    onClick={() => alert(`Starting Module: ${mod.title}`)}
                    className="px-3.5 py-1.5 rounded-xl border border-[#E6DFD3] hover:bg-[#EEF2FB] text-xs font-semibold text-[#264092] transition-colors self-start sm:self-auto"
                  >
                    {mod.status === 'Completed' ? 'Review Module' : 'Start Module'}
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Section 3: NSSTA TPAC Programmes */}
          <div className="space-y-4">
            <div>
              <div className="flex items-center gap-2">
                <Building2 className="w-4 h-4 text-[#F37023]" />
                <h3 className="text-base font-editorial font-bold text-[#111827]">
                  NSSTA TPAC Programmes (National Statistical Systems Training Academy)
                </h3>
              </div>
              <p className="text-xs text-[#64748B] mt-0.5">
                Official residency & blended training masterclasses approved by the Training Program Advisory Committee
              </p>
            </div>

            <div className="space-y-4">
              {NSSTA_TPAC_PROGRAMMES.map((prog) => (
                <div
                  key={prog.id}
                  className="bg-white rounded-2xl border border-[#E6DFD3] p-6 shadow-editorial space-y-4 hover:border-[#264092]/30 transition-all"
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#F1F5F9] pb-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-[#EEF2FB] text-[#264092]">
                          {prog.category}
                        </span>
                        <span className="text-xs font-mono text-[#64748B]">{prog.code}</span>
                      </div>
                      <h4 className="text-base font-bold text-[#111827]">{prog.title}</h4>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="text-xs font-semibold text-[#F37023] bg-[#FFF4EC] px-3 py-1 rounded-xl border border-[#F37023]/25">
                        {prog.seatsRemaining} seats left
                      </span>
                      <button
                        onClick={() => alert(`Applied for ${prog.title}!`)}
                        className="px-4 py-2 rounded-xl bg-[#264092] hover:bg-[#1A2F6E] text-white text-xs font-semibold shadow-xs transition-colors"
                      >
                        Apply for TPAC Cohort
                      </button>
                    </div>
                  </div>

                  <p className="text-xs text-[#475569] leading-relaxed">{prog.summary}</p>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs text-[#64748B]">
                    <div>
                      <span className="font-semibold text-[#111827] block">Venue:</span>
                      <span>{prog.venue}</span>
                    </div>
                    <div>
                      <span className="font-semibold text-[#111827] block">Duration:</span>
                      <span>{prog.duration}</span>
                    </div>
                    <div>
                      <span className="font-semibold text-[#111827] block">Next Cohort:</span>
                      <span>{prog.nextCohortDate}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: PROGRESS & REASSESSMENT */}
      {activeTab === 'progress' && (
        <div className="space-y-8 animate-in fade-in duration-200">
          {/* Before vs After Comparative Analytics Banner */}
          <div className="bg-white rounded-3xl border border-[#E6DFD3] p-7 shadow-editorial space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#F1F5F9] pb-4">
              <div>
                <Badge variant="saffron">Longitudinal Skill Elevation</Badge>
                <h2 className="text-2xl font-editorial font-bold text-[#111827] mt-1">
                  Before vs After Competency Growth
                </h2>
                <p className="text-xs text-[#64748B]">
                  Baseline Entry Assessment (Pre-Learning) vs Post-Learning Evaluation
                </p>
              </div>

              {/* Reassessment Launcher CTA ("this is what i want") */}
              <div className="shrink-0">
                <button
                  onClick={onStartReassessment}
                  className="px-5 py-3 rounded-2xl bg-[#264092] hover:bg-[#1A2F6E] text-white text-xs sm:text-sm font-bold shadow-md hover:shadow-lg transition-all flex items-center gap-2"
                >
                  <RotateCcw className="w-4 h-4 text-[#FFA730]" />
                  <span>Take Reassessment (Measure Uplift)</span>
                </button>
              </div>
            </div>

            {/* Before vs After Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {beforeAfterScores.map((item) => (
                <div key={item.competencyKey} className="p-4 rounded-2xl bg-[#FAF8F5] border border-[#E6DFD3] space-y-3">
                  <div className="flex items-center justify-between text-xs font-bold text-[#111827]">
                    <span>{item.competencyName}</span>
                    <span className="text-[#138808] font-bold bg-[#EBF7ED] px-2 py-0.5 rounded">
                      +{item.delta}%
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-xs py-1">
                    <div className="text-center">
                      <span className="text-[10px] text-[#64748B] block uppercase">Before</span>
                      <span className="text-lg font-bold font-editorial text-[#94A3B8]">{item.beforeScore}%</span>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#264092]" />
                    <div className="text-center">
                      <span className="text-[10px] text-[#264092] block font-bold uppercase">After</span>
                      <span className="text-lg font-bold font-editorial text-[#264092]">{item.afterScore}%</span>
                    </div>
                  </div>

                  <div className="w-full h-2 bg-[#E2E8F0] rounded-full overflow-hidden relative">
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

          {/* Learning Progress Timeline & History */}
          <div className="space-y-4">
            <h3 className="text-base font-editorial font-bold text-[#111827]">
              Completed Proctored Reassessment Logs ({reassessmentCount} Evaluated)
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
                    <ArrowRight className="w-4 h-4 text-[#94A3B8]" />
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
