'use client';

import React from 'react';
import { ChevronRight } from 'lucide-react';
import { LEARNING_PATH_STEPS } from '@/data/mockData';
import { useLanguage } from '@/context/LanguageContext';

interface LearningPathCardProps {
  onContinueJourney: () => void;
  onSelectStep: (stepNumber: number) => void;
}

export default function LearningPathCard({ onContinueJourney, onSelectStep }: LearningPathCardProps) {
  const { t } = useLanguage();

  return (
    <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 shadow-editorial hover:shadow-editorial-hover transition-all duration-300 flex flex-col">
      {/* Header */}
      <div className="mb-5">
        <h3 className="text-base font-bold text-[#1A2233] tracking-tight font-editorial">
          {t.learningPathTitle}
        </h3>
        <p className="text-xs text-[#64748B] mt-0.5 font-sans">
          4 training phases for your cadre.
        </p>
      </div>

      {/* Timeline */}
      <div className="flex flex-col flex-1">
        {LEARNING_PATH_STEPS.map((step, idx) => {
          const isCompleted = step.isCompleted;
          const isActive    = step.isActive;
          const isLocked    = !isCompleted && !isActive;
          const isLast      = idx === LEARNING_PATH_STEPS.length - 1;

          return (
            <div key={step.number} className="flex items-stretch gap-4">
              {/* Left: number + connector line */}
              <div className="flex flex-col items-center shrink-0">
                {/* Circle badge */}
                <button
                  onClick={() => onSelectStep(step.number)}
                  className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold shrink-0 transition-transform hover:scale-105 ${
                    isLocked
                      ? 'bg-[#CBD5E1] text-white'
                      : 'bg-[#1A2233] text-white shadow-md'
                  }`}
                  style={isActive ? { background: '#264092' } : undefined}
                >
                  {step.number}
                </button>
                {/* Connector line */}
                {!isLast && (
                  <div className="w-px flex-1 my-1.5 bg-[#E2E8F0]" style={{ minHeight: 20 }} />
                )}
              </div>

              {/* Right: text row */}
              <div
                className={`flex-1 flex items-center justify-between gap-2 cursor-pointer group pb-${isLast ? '0' : '4'}`}
                style={{ paddingBottom: isLast ? 0 : 20 }}
                onClick={() => isLocked ? undefined : onSelectStep(step.number)}
              >
                <div className="min-w-0">
                  <p className={`text-sm font-bold leading-snug truncate transition-colors ${
                    isLocked
                      ? 'text-[#94A3B8]'
                      : 'text-[#1A2233] group-hover:text-[#264092]'
                  }`}>
                    {step.title.replace(/^Phase \d+: /, '')}
                  </p>
                  <p className={`text-[11px] mt-0.5 truncate ${
                    isLocked ? 'text-[#CBD5E1]' : 'text-[#64748B]'
                  }`}>
                    {step.subtitle}
                  </p>
                </div>
                <ChevronRight
                  className={`w-4 h-4 shrink-0 transition-all group-hover:translate-x-0.5 ${
                    isLocked ? 'text-[#CBD5E1]' : 'text-[#94A3B8] group-hover:text-[#264092]'
                  }`}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer link */}
      <button
        onClick={onContinueJourney}
        className="mt-4 pt-3 border-t border-[#F1F5F9] w-full text-left text-xs font-semibold text-[#264092] hover:text-[#F37023] transition-colors flex items-center gap-1"
      >
        {t.viewFullPlan}
      </button>
    </div>
  );
}
