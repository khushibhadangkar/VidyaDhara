'use client';

import React, { useState } from 'react';
import { ArrowRight, ShieldCheck, Award, Compass, Search, BookOpen } from 'lucide-react';
import { MOCK_OFFICER } from '@/data/mockData';

interface HeroSectionProps {
  onStartAssessment: () => void;
  onViewCompetencies: () => void;
  onViewEvidence: () => void;
  onBrowseCourses?: () => void;
  activeLifecycleStep?: number;
  onSelectLifecycleStep?: (step: number) => void;
}

export const LIFECYCLE_STEPS = [
  {
    step: 1,
    id: 'understand',
    title: 'Understand Capability',
    subtitle: 'Diagnostic Profiling',
    description: 'Establish high-fidelity proficiency baselines across 6 official FRAC statistical competency axes.',
    metric: '6 Axes Mapped',
    tag: 'Phase 01',
    icon: Compass,
  },
  {
    step: 2,
    id: 'gaps',
    title: 'Identify Gaps',
    subtitle: 'Cadre Benchmark Delta',
    description: 'Pinpoint precision deficits against SSS Senior Officer benchmarks and ISS leadership standards.',
    metric: '-13% to Cadre Target',
    tag: 'Phase 02',
    icon: Search,
  },
  {
    step: 3,
    id: 'learn',
    title: 'Targeted iGOT Learning',
    subtitle: 'Accredited Curricula',
    description: 'Bridge specific statistical shortcomings through curated, NSSTA-accredited micro-courses.',
    metric: '4 Courses Mapped',
    tag: 'Phase 03',
    icon: BookOpen,
  },
  {
    step: 4,
    id: 'mastery',
    title: 'Prove Mastery',
    subtitle: 'Cryptographic Evidence',
    description: 'Undergo proctored diagnostic exams; mint tamper-evident SHA-256 evidence on your Competency Passport.',
    metric: '14 Verified Records',
    tag: 'Phase 04',
    icon: Award,
  },
];

export default function HeroSection({
  onStartAssessment,
  onViewCompetencies,
  onViewEvidence,
  onBrowseCourses,
  activeLifecycleStep = 1,
  onSelectLifecycleStep,
}: HeroSectionProps) {
  const [selectedStep, setSelectedStep] = useState(activeLifecycleStep);

  const handleStepClick = (stepNum: number) => {
    setSelectedStep(stepNum);
    if (onSelectLifecycleStep) {
      onSelectLifecycleStep(stepNum);
    }
  };

  return (
    <section className="relative pt-6 pb-2 px-8">
      {/* Top National Context Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 pb-6 border-b border-[#E6DFD3]/80">
        <div className="flex items-center gap-2.5 flex-wrap">
          <span className="px-3 py-1 rounded-full bg-[#EEF2FB] border border-[#264092]/20 text-[#264092] text-[10px] font-bold tracking-wider uppercase flex items-center gap-1.5 shadow-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-[#F37023]" />
            VidyaDhara · MoSPI National Statistical Intelligence
            <span className="w-1.5 h-1.5 rounded-full bg-[#138808]" />
          </span>
          <span className="text-xs text-[#64748B] hidden sm:inline">
            Official Competency Ecosystem under Mission Karmayogi
          </span>
        </div>

        {/* Officer Verified Identity Strip */}
        <div className="flex items-center gap-4 text-xs text-[#475569]">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-[#264092] text-white flex items-center justify-center font-editorial font-bold text-xs shadow-xs">
              AS
            </div>
            <div>
              <span className="font-bold text-[#1A2233] font-editorial block leading-none">
                {MOCK_OFFICER.name}
              </span>
              <span className="text-[10px] text-[#64748B] font-mono">
                {MOCK_OFFICER.karmayogiId} · {MOCK_OFFICER.cadre}
              </span>
            </div>
          </div>
          <div className="h-5 w-px bg-[#E6DFD3] hidden sm:block" />
          <div className="hidden sm:flex items-center gap-1.5 text-[11px] text-[#264092] font-semibold bg-[#EEF2FB] px-2.5 py-1 rounded-lg border border-[#264092]/15">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Verified Officer Credential</span>
          </div>
        </div>
      </div>

      {/* Main Editorial Hero Narrative */}
      <div className="pt-7 pb-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
        {/* Left Column: Editorial Statement */}
        <div className="lg:col-span-8 space-y-3">
          <span className="text-xs uppercase font-bold tracking-widest text-[#264092] font-mono block">
            The Sovereign Competency Lifecycle
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-[44px] leading-[1.12] tracking-[-0.025em] font-editorial text-[#1A2233]">
            Understand your capability.<br />
            Identify gaps. Learn on iGOT.<br />
            <span className="italic font-normal text-[#264092]">Prove verifiable mastery.</span>
          </h1>
          <p className="text-sm leading-relaxed text-[#475569] max-w-2xl pt-1 font-sans">
            VidyaDhara is not a course catalog—it is India&apos;s national competency intelligence layer for the official statistical cadre. Transforming raw training into measurable sovereign capacity for <span className="font-semibold text-[#1A2233]">“Better Data, Brighter Bharat.”</span>
          </p>
        </div>

        {/* Right Column: Quick Callouts & Actions */}
        <div className="lg:col-span-4 flex flex-col items-start lg:items-end justify-between gap-4">
          <div className="flex items-center gap-3 w-full lg:w-auto">
            <button
              onClick={onStartAssessment}
              className="flex-1 lg:flex-initial px-5 py-2.5 rounded-full bg-[#264092] hover:bg-[#1A2F6E] text-white text-xs font-semibold shadow-sm hover:shadow-md transition-all flex items-center justify-center gap-2 group"
            >
              <span>Launch Diagnostic Assessment</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
            </button>
            <button
              onClick={onViewCompetencies}
              className="px-4 py-2.5 rounded-full border border-[#E6DFD3] hover:border-[#264092]/30 hover:bg-white text-xs font-semibold text-[#1A2233] transition-colors shadow-xs"
            >
              My Matrix
            </button>
          </div>

          <div className="flex items-center gap-4 text-xs text-[#64748B] pt-1">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#138808]" />
              <strong>67%</strong> Verified Score
            </span>
            <span>·</span>
            <span className="flex items-center gap-1.5">
              <Award className="w-3.5 h-3.5 text-[#F37023]" />
              <strong>14</strong> Proctored Tests
            </span>
            <span>·</span>
            <span>{MOCK_OFFICER.peerPercentile}</span>
          </div>
        </div>
      </div>

      {/* The 4-Stage Competency Intelligence Lifecycle Navigation */}
      <div className="bg-white rounded-2xl border border-[#E6DFD3] p-2 shadow-editorial mb-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
          {LIFECYCLE_STEPS.map((step) => {
            const Icon = step.icon;
            const isSelected = selectedStep === step.step;

            return (
              <button
                key={step.id}
                onClick={() => handleStepClick(step.step)}
                className={`text-left p-4 rounded-xl transition-all duration-200 relative group flex flex-col justify-between ${
                  isSelected
                    ? 'bg-[#EEF2FB] border border-[#264092]/30 shadow-xs'
                    : 'hover:bg-[#F9F7F2] border border-transparent'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[10px] font-mono uppercase font-bold tracking-wider text-[#264092]">
                      {step.tag}
                    </span>
                    <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs transition-colors ${
                      isSelected
                        ? 'bg-[#264092] text-white'
                        : 'bg-[#F1EFEA] text-[#64748B] group-hover:text-[#1A2233]'
                    }`}>
                      <Icon className="w-3.5 h-3.5" />
                    </span>
                  </div>

                  <h4 className="text-sm font-bold font-editorial text-[#1A2233] leading-snug">
                    {step.title}
                  </h4>
                  <p className="text-[11px] text-[#64748B] mt-1 leading-relaxed line-clamp-2">
                    {step.description}
                  </p>
                </div>

                <div className="mt-3 pt-2.5 border-t border-[#E6DFD3]/60 flex items-center justify-between text-[10px]">
                  <span className="font-medium text-[#475569]">
                    {step.subtitle}
                  </span>
                  <span className={`font-mono font-bold ${
                    isSelected ? 'text-[#264092]' : 'text-[#64748B]'
                  }`}>
                    {step.metric}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

