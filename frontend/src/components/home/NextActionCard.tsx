'use client';

import React from 'react';
import { CheckSquare, Clock, ArrowRight, AlertTriangle } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

interface NextActionCardProps {
  onStartAssessment: () => void;
}

export default function NextActionCard({ onStartAssessment }: NextActionCardProps) {
  const { t } = useLanguage();

  return (
    <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 shadow-editorial flex flex-col justify-between hover:shadow-editorial-hover transition-all duration-300">
      {/* Header */}
      <div className="flex items-start justify-between gap-2 mb-4">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#F37023]">
            {t.nextRecommendedAction}
          </span>
          <h3 className="text-base font-bold text-[#1A2233] tracking-tight font-editorial mt-0.5">
            Stratified Sampling Assessment
          </h3>
        </div>
        <div className="w-8 h-8 rounded-xl bg-[#FFF4EC] border border-[#F37023]/20 flex items-center justify-center shrink-0">
          <AlertTriangle className="w-4 h-4 text-[#F37023]" />
        </div>
      </div>

      {/* Main action card */}
      <div className="flex-1 p-4 rounded-xl bg-[#F5F2EB] border border-[#E6DFD3] space-y-3">
        <div className="flex items-center gap-2">
          <CheckSquare className="w-4 h-4 text-[#264092] shrink-0" />
          <span className="text-xs font-bold text-[#1A2233]">
            Stratified &amp; Multi-Stage Sampling
          </span>
        </div>

        <p className="text-[11px] text-[#475569] leading-relaxed pl-6">
          Your Variance Estimation score is 68% — below the 70% SSS benchmark. Take this 5-question assessment to verify your current level.
        </p>

        <div className="flex items-center gap-3 pl-6 text-[11px] text-[#64748B]">
          <span className="flex items-center gap-1">
            <Clock className="w-3 h-3 text-[#94A3B8]" />
            15 min
          </span>
          <span>·</span>
          <span>5 questions</span>
          <span>·</span>
          <span className="text-[#F37023] font-semibold">Core Methodology</span>
        </div>
      </div>

      {/* CTA */}
      <button
        onClick={onStartAssessment}
        className="mt-4 w-full flex items-center justify-between px-4 py-2.5 rounded-xl bg-[#264092] hover:bg-[#1A2F6E] text-white text-xs font-semibold transition-colors shadow-xs group"
      >
        <span>{t.takeAssessment}</span>
        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
      </button>
    </div>
  );
}
