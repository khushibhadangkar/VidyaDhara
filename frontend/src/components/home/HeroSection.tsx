'use client';

import React from 'react';
import { ArrowRight, CheckCircle2, TrendingUp, Award, Clock, Compass } from 'lucide-react';
import { MOCK_OFFICER } from '@/data/mockData';
import { useLanguage } from '@/context/LanguageContext';
import { useIgot } from '@/context/IgotContext';

interface HeroSectionProps {
  onContinueJourney: () => void;
  onBrowseCourses?: () => void;
  onOpenDemoTour?: () => void;
}

export default function HeroSection({ onContinueJourney, onBrowseCourses, onOpenDemoTour }: HeroSectionProps) {
  const { t } = useLanguage();
  const { igotProfile } = useIgot();

  const firstName = igotProfile?.firstName || MOCK_OFFICER.name.split(' ')[0];
  const fullName = igotProfile ? `${igotProfile.firstName} ${igotProfile.lastName}` : MOCK_OFFICER.name;
  const title = igotProfile?.profileDetails?.employmentDetails?.designation || MOCK_OFFICER.title;
  const department = igotProfile?.profileDetails?.employmentDetails?.departmentName || MOCK_OFFICER.division;
  const karmayogiId = igotProfile?.id || MOCK_OFFICER.karmayogiId;

  return (
    <section className="relative pt-6 pb-4 px-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      {/* Left Column: Editorial Headline & Actions (5 cols) */}
      <div className="lg:col-span-5 flex flex-col justify-between pr-2 xl:pr-6 z-10 py-2">
        <div>
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="px-3 py-1 rounded-full bg-[#EEF2FB] border border-[#264092]/20 text-[#264092] text-[10px] font-bold tracking-wider uppercase flex items-center gap-1.5 shadow-xs">
              <span className="w-1.5 h-1.5 rounded-full bg-[#F37023]" />
              VidyaDhara · Mission Karmayogi
              <span className="w-1.5 h-1.5 rounded-full bg-[#138808]" />
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl xl:text-[56px] leading-[1.06] tracking-[-0.02em] font-editorial text-[#1A2233]">
            {t.welcomeBack}<br />
            <span className="text-[#264092]">{firstName}</span>
          </h1>

          <p className="mt-4 text-xs sm:text-sm leading-relaxed text-[#475569] max-w-md font-sans">
            {t.portalSubtitle}
          </p>
        </div>

        <div className="mt-6 flex items-center gap-3 flex-wrap">
          <button
            onClick={onContinueJourney}
            className="group flex items-center gap-3 pr-4 py-1 rounded-full hover:bg-[#EEF2FB]/80 transition-all duration-200"
          >
            <div className="w-10 h-10 rounded-full bg-[#264092] group-hover:bg-[#F37023] flex items-center justify-center text-white transition-colors duration-200 shadow-sm">
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </div>
            <span className="text-sm font-semibold text-[#1A2233] tracking-tight group-hover:text-[#F37023] transition-colors">
              {t.continueJourney}
            </span>
          </button>

          {onBrowseCourses && (
            <button
              onClick={onBrowseCourses}
              className="px-4 py-2.5 rounded-full border border-[#E6DFD3] hover:border-[#264092]/30 hover:bg-white text-xs font-semibold text-[#475569] hover:text-[#264092] transition-all shadow-xs"
            >
              {t.igotCourses}
            </button>
          )}

          {onOpenDemoTour && (
            <button
              onClick={onOpenDemoTour}
              className="px-4 py-2.5 rounded-full bg-[#FFF4EC] hover:bg-[#FFE8D6] text-[#F37023] border border-[#F37023]/30 text-xs font-bold transition-all shadow-xs flex items-center gap-2 hover:scale-105"
            >
              <Compass className="w-4 h-4 text-[#F37023]" />
              <span>Guided Tour</span>
            </button>
          )}
        </div>
      </div>

      {/* Right Column: Executive Officer Competency Snapshot Card (7 cols) */}
      <div id="tour-hero-overview" data-tour="hero-overview" className="lg:col-span-7 bg-white rounded-2xl border border-[#E6DFD3] p-6 sm:p-7 shadow-editorial flex flex-col justify-between">
        {/* Officer Header */}
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#F1F5F9]">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-[#EEF2FB] border border-[#264092]/20 flex items-center justify-center text-[#264092] font-editorial font-bold text-lg shadow-xs">
              {firstName.charAt(0)}{igotProfile?.lastName?.charAt(0) || "S"}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-[#1A2233] font-editorial">
                  {fullName}
                </h3>
                <span className="px-2 py-0.5 rounded-full bg-[#EBF7ED] text-[#138808] text-[10px] font-bold uppercase tracking-wider">
                  Active
                </span>
              </div>
              <p className="text-xs text-[#64748B] mt-0.5">
                {title} · {department}
              </p>
            </div>
          </div>

          <div className="text-right hidden sm:block">
            <span className="text-[10px] uppercase font-bold tracking-wider text-[#94A3B8] block">
              Karmayogi ID
            </span>
            <span className="text-xs font-mono font-bold text-[#264092]">
              {karmayogiId}
            </span>
          </div>
        </div>

        {/* 3 Metric Pillars */}
        <div className="grid grid-cols-3 gap-4 py-5 border-b border-[#F1F5F9]">
          <div className="space-y-1">
            <div className="flex items-center gap-1.5 text-[11px] text-[#64748B] font-medium">
              <TrendingUp className="w-3.5 h-3.5 text-[#264092]" />
              <span>{t.overallProficiency}</span>
            </div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-2xl sm:text-3xl font-bold font-editorial text-[#264092]">
                {MOCK_OFFICER.overallProficiency}%
              </span>
              <span className="text-[10px] font-bold text-[#F37023] bg-[#FFF4EC] px-1.5 py-0.5 rounded">
                +14%
              </span>
            </div>
            <span className="text-[10px] text-[#94A3B8] block">Average benchmark: 53%</span>
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-1.5 text-[11px] text-[#64748B] font-medium">
              <Award className="w-3.5 h-3.5 text-[#FFA730]" />
              <span>{t.assessments}</span>
            </div>
            <div className="flex items-baseline gap-1">
              <span className="text-2xl sm:text-3xl font-bold font-editorial text-[#1A2233]">
                {MOCK_OFFICER.completedAssessments}
              </span>
              <span className="text-xs text-[#64748B]">tests</span>
            </div>
            <span className="text-[10px] text-[#264092] font-semibold block">Verified</span>
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-1.5 text-[11px] text-[#64748B] font-medium">
              <Clock className="w-3.5 h-3.5 text-[#1D70B8]" />
              <span>{t.hoursLearned}</span>
            </div>
            <div className="flex items-baseline gap-1">
              <span className="text-2xl sm:text-3xl font-bold font-editorial text-[#1A2233]">
                {MOCK_OFFICER.learningHoursThisMonth}
              </span>
              <span className="text-xs text-[#64748B]">hrs</span>
            </div>
            <span className="text-[10px] text-[#94A3B8] block">this month (Target: 15h)</span>
          </div>
        </div>

        {/* Milestone & Active Progression */}
        <div className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span className="font-semibold text-[#1A2233] truncate">
                Current Module: Sampling & Survey Design
              </span>
              <span className="font-bold text-[#264092] ml-2">68%</span>
            </div>
            <div className="w-full h-2 bg-[#EEF2F6] rounded-full overflow-hidden">
              <div
                className="h-full bg-[#264092] rounded-full transition-all duration-500"
                style={{ width: '68%' }}
              />
            </div>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-[#64748B] shrink-0">
            <CheckCircle2 className="w-4 h-4 text-[#138808]" />
            <span className="font-semibold text-[#1A2233]">{MOCK_OFFICER.completedAssessments} Assessments</span>
            <span className="text-[#64748B]">Verified</span>
          </div>
        </div>
      </div>
    </section>
  );
}
