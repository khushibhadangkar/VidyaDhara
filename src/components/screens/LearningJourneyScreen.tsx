'use client';

import React, { useState } from 'react';
import { 
  ArrowLeft, 
  CheckCircle2, 
  Circle, 
  Clock, 
  BookOpen, 
  Award, 
  ChevronRight, 
  Sparkles
} from 'lucide-react';
import { MOCK_OFFICER } from '@/data/mockData';

interface LearningJourneyScreenProps {
  onBack: () => void;
  onTakeAssessment: () => void;
  onExploreCourses?: () => void;
}

interface PhaseModule {
  id: string;
  title: string;
  duration: string;
  type: 'theory' | 'lab' | 'case_study' | 'quiz';
  isCompleted: boolean;
}

interface Phase {
  number: number;
  title: string;
  subtitle: string;
  status: 'completed' | 'active' | 'locked';
  progress: number;
  totalHours: string;
  description: string;
  modules: PhaseModule[];
}

export default function LearningJourneyScreen({
  onBack,
  onTakeAssessment,
  onExploreCourses,
}: LearningJourneyScreenProps) {
  const [phases, setPhases] = useState<Phase[]>([
    {
      number: 1,
      title: 'Phase 1: Foundational Statistical Rigour',
      subtitle: 'Sampling Theory & Classical Inference',
      status: 'completed',
      progress: 100,
      totalHours: '12 hrs',
      description: 'Unequal probability sampling, Horvitz-Thompson estimator, stratification schemes, and Neyman optimum allocation.',
      modules: [
        { id: 'm-1-1', title: 'Probability Proportional to Size (PPS) Selection in FSUs', duration: '2.5 hrs', type: 'theory', isCompleted: true },
        { id: 'm-1-2', title: 'Variance Estimation & Standard Error Formulas in NSS', duration: '3.0 hrs', type: 'theory', isCompleted: true },
        { id: 'm-1-3', title: 'Calculating Design Effects (DEFF & DEFT) on Field Data', duration: '3.5 hrs', type: 'lab', isCompleted: true },
        { id: 'm-1-4', title: 'Foundations Assessment: 25 Proctored Questions', duration: '3.0 hrs', type: 'quiz', isCompleted: true },
      ],
    },
    {
      number: 2,
      title: 'Phase 2: Python for Official Statistics',
      subtitle: 'Modernizing Microdata Processing & CAPI Automation',
      status: 'active',
      progress: 41,
      totalHours: '18 hrs',
      description: 'Transitioning from manual tabulations to vectorized Python data pipelines. Parsing fixed-width files and generating automated validation flags.',
      modules: [
        { id: 'm-2-1', title: 'Pandas & Polars for Multi-Gigabyte Survey Datasets', duration: '4.0 hrs', type: 'lab', isCompleted: true },
        { id: 'm-2-2', title: 'Parsing NSS Fixed-Width Microdata with Layout Files', duration: '4.5 hrs', type: 'lab', isCompleted: true },
        { id: 'm-2-3', title: 'Automated Logic Checks & Cross-Item Consistency Validation', duration: '5.0 hrs', type: 'lab', isCompleted: false },
        { id: 'm-2-4', title: 'Hands-on Lab: Replicating PLFS Activity Rates in Python', duration: '4.5 hrs', type: 'case_study', isCompleted: false },
      ],
    },
    {
      number: 3,
      title: 'Phase 3: Field Operations & NSS Methodologies',
      subtitle: 'CAPI Implementation, Listing & Supervision Protocols',
      status: 'locked',
      progress: 0,
      totalHours: '14 hrs',
      description: 'Mastering Computer Assisted Personal Interviewing (CAPI) tablets, GPS boundary validation of Census Enumeration Blocks, and field audit standards.',
      modules: [
        { id: 'm-3-1', title: 'Urban Frame Survey (UFS) Digital Block Mapping', duration: '3.5 hrs', type: 'theory', isCompleted: false },
        { id: 'm-3-2', title: 'Non-sampling Error Mitigation & Interviewer Bias Audit', duration: '3.5 hrs', type: 'theory', isCompleted: false },
        { id: 'm-3-3', title: 'Field Operations Division (FOD) Supervision Checklist', duration: '3.5 hrs', type: 'case_study', isCompleted: false },
        { id: 'm-3-4', title: 'Simulated Household Field Interview in CAPI Environment', duration: '3.5 hrs', type: 'lab', isCompleted: false },
      ],
    },
    {
      number: 4,
      title: 'Phase 4: National Accounts & Macro Indicators',
      subtitle: 'GVA, CPI, IIP & Sustainable Development Goals',
      status: 'locked',
      progress: 0,
      totalHours: '16 hrs',
      description: 'National Income Accounting under SNA 2008, Supply and Use Tables (SUT), double deflation methodologies, and SDG monitoring.',
      modules: [
        { id: 'm-4-1', title: 'Compilation of Consumer Price Index (Base 2012=100)', duration: '4.0 hrs', type: 'theory', isCompleted: false },
        { id: 'm-4-2', title: 'Index of Industrial Production (IIP) Weighting Scheme', duration: '4.0 hrs', type: 'theory', isCompleted: false },
        { id: 'm-4-3', title: 'Gross Value Added (GVA) by Economic Activity', duration: '4.5 hrs', type: 'case_study', isCompleted: false },
        { id: 'm-4-4', title: 'Final Comprehensive Cadre Capstone Examination', duration: '3.5 hrs', type: 'quiz', isCompleted: false },
      ],
    },
  ]);

  const toggleModule = (phaseIndex: number, moduleId: string) => {
    setPhases((prev) => {
      const copy = [...prev];
      const targetPhase = { ...copy[phaseIndex] };
      targetPhase.modules = targetPhase.modules.map((m) =>
        m.id === moduleId ? { ...m, isCompleted: !m.isCompleted } : m
      );
      const completedCount = targetPhase.modules.filter((m) => m.isCompleted).length;
      targetPhase.progress = Math.round((completedCount / targetPhase.modules.length) * 100);
      copy[phaseIndex] = targetPhase;
      return copy;
    });
  };

  return (
    <div className="p-8 space-y-8 max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E2E8F0]">
        <div>
          <button
            onClick={onBack}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#64748B] hover:text-[#264092] mb-2 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Overview</span>
          </button>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-[#EEF2FB] text-[#264092] text-[10px] font-bold uppercase tracking-wider">
              Mission Karmayogi Roadmap
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-editorial font-bold text-[#1A2233] tracking-tight mt-1">
            Personalised Learning Journey
          </h1>
          <p className="text-xs sm:text-sm text-[#64748B] mt-1 font-sans">
            Institutional curriculum tailored for {MOCK_OFFICER.name} · {MOCK_OFFICER.cadre}
          </p>
        </div>

        <div className="flex items-center gap-2.5 self-start sm:self-auto flex-wrap">
          {onExploreCourses && (
            <button
              onClick={onExploreCourses}
              className="px-4 py-2 rounded-xl bg-[#EEF2FB] hover:bg-[#E2EAF8] text-[#264092] text-xs font-semibold flex items-center gap-2 border border-[#264092]/20 shadow-xs transition-colors"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Browse Mapped iGOT Courses</span>
            </button>
          )}
          <button
            onClick={onTakeAssessment}
            className="px-4 py-2 rounded-xl bg-[#F37023] hover:bg-[#D3540F] text-white text-xs font-semibold flex items-center gap-2 shadow-xs transition-colors"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#FFA730]" />
            <span>Verify Milestones (Diagnostic)</span>
          </button>
        </div>
      </div>

      {/* Overview Tracker */}
      <div className="bg-white p-6 rounded-2xl border border-[#E2E8F0] shadow-editorial flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-1 text-center md:text-left">
          <span className="text-xs uppercase tracking-wider font-semibold text-[#64748B]">
            iGOT Curriculum Status
          </span>
          <h3 className="text-xl font-bold font-editorial text-[#1A2233]">
            Phase 2 of 4 Active · 14 of 32 Karmayogi Credits Acquired
          </h3>
          <p className="text-xs text-[#64748B]">
            Estimated 24 hours remaining to complete Subordinate Statistical Service Level 2 Certification.
          </p>
        </div>

        <div className="w-full md:w-64 space-y-2">
          <div className="flex justify-between text-xs font-semibold text-[#1A2233]">
            <span>Overall Roadmap Progress</span>
            <span className="text-[#264092]">48%</span>
          </div>
          <div className="w-full h-2.5 bg-[#EEF2F6] rounded-full overflow-hidden">
            <div className="h-full bg-[#264092] rounded-full" style={{ width: '48%' }} />
          </div>
        </div>
      </div>

      {/* Phased Roadmap Timeline */}
      <div className="space-y-6">
        {phases.map((phase, pIdx) => {
          const isCompleted = phase.status === 'completed';
          const isActive = phase.status === 'active';

          return (
            <div
              key={phase.number}
              className={`bg-white rounded-2xl border transition-all duration-300 overflow-hidden shadow-editorial ${
                isActive
                  ? 'border-[#264092]/50 ring-1 ring-[#264092]/30'
                  : 'border-[#E2E8F0]'
              }`}
            >
              {/* Phase Header */}
              <div className="p-6 border-b border-[#F1F5F9] flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#F5F2EB]/60">
                <div className="flex items-start sm:items-center gap-3">
                  <div
                    className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm shrink-0 ${
                      isCompleted
                        ? 'bg-[#264092] text-white'
                        : isActive
                        ? 'bg-[#F37023] text-white'
                        : 'bg-[#EEF2FB] text-[#64748B]'
                    }`}
                  >
                    {isCompleted ? <CheckCircle2 className="w-5 h-5" /> : phase.number}
                  </div>

                  <div>
                    <div className="flex items-center gap-2">
                      <span
                        className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                          isCompleted
                            ? 'bg-[#EEF2FB] text-[#264092] border border-[#264092]/20'
                            : isActive
                            ? 'bg-[#FFF4EC] text-[#F37023] border border-[#F37023]/20'
                            : 'bg-[#EEF2F6] text-[#64748B]'
                        }`}
                      >
                        {phase.status.toUpperCase()}
                      </span>
                      <span className="text-xs text-[#64748B] flex items-center gap-1">
                        <Clock className="w-3 h-3 text-[#94A3B8]" /> {phase.totalHours}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold font-editorial text-[#1A2233] mt-1">
                      {phase.title}
                    </h3>
                    <p className="text-xs text-[#64748B]">{phase.subtitle}</p>
                  </div>
                </div>

                {/* Progress bar */}
                <div className="sm:text-right w-full sm:w-40 space-y-1">
                  <span className="text-xs font-semibold text-[#1A2233]">
                    {phase.progress}% Completed
                  </span>
                  <div className="w-full h-1.5 bg-[#EEF2F6] rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${phase.progress}%`,
                        backgroundColor: isCompleted ? '#264092' : '#F37023',
                      }}
                    />
                  </div>
                </div>
              </div>

              {/* Modules List */}
              <div className="p-6 space-y-3">
                <p className="text-xs text-[#475569] leading-relaxed mb-4">
                  {phase.description}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {phase.modules.map((m) => (
                    <div
                      key={m.id}
                      onClick={() => toggleModule(pIdx, m.id)}
                      className={`p-3.5 rounded-xl border transition-all duration-200 flex items-center justify-between gap-3 cursor-pointer group ${
                        m.isCompleted
                          ? 'bg-[#F5F2EB] border-[#E6DFD3]'
                          : 'bg-white border-[#F1F5F9] hover:border-[#CBD5E1]'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <button
                          type="button"
                          className="shrink-0 text-[#264092] transition-transform group-hover:scale-110"
                        >
                          {m.isCompleted ? (
                            <CheckCircle2 className="w-5 h-5 fill-[#264092] text-white" />
                          ) : (
                            <Circle className="w-5 h-5 text-[#CBD5E1]" />
                          )}
                        </button>
                        <div className="min-w-0">
                          <p
                            className={`text-xs font-medium truncate ${
                              m.isCompleted
                                ? 'line-through text-[#64748B]'
                                : 'text-[#1A2233] group-hover:text-[#264092]'
                            }`}
                          >
                            {m.title}
                          </p>
                          <span className="text-[10px] text-[#94A3B8] uppercase font-semibold">
                            {m.type} · {m.duration}
                          </span>
                        </div>
                      </div>

                      <ChevronRight className="w-4 h-4 text-[#94A3B8] group-hover:text-[#264092] transition-colors shrink-0" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
