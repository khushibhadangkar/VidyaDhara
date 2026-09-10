'use client';

import React from 'react';
import { CheckCircle2, Circle, ChevronRight, ArrowRight } from 'lucide-react';
import { LEARNING_PATH_STEPS } from '@/data/mockData';

interface LearningPathCardProps {
  onContinueJourney: () => void;
  onSelectStep: (stepNumber: number) => void;
}

export default function LearningPathCard({ onContinueJourney, onSelectStep }: LearningPathCardProps) {
  const completedCount = LEARNING_PATH_STEPS.filter(s => s.isCompleted).length;
  const totalCount = LEARNING_PATH_STEPS.length;
  const progressPct = Math.round((completedCount / totalCount) * 100);

  return (
    <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 shadow-editorial flex flex-col gap-4 hover:shadow-editorial-hover transition-all duration-300">
      {/* Header */}
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="text-base font-bold text-[#1A2233] tracking-tight font-editorial">
            My Learning
          </h3>
          <p className="text-xs text-[#64748B] mt-0.5">
            Phase {completedCount + 1} of {totalCount} · SSS Cadre Plan
          </p>
        </div>
        <span className="text-xs font-bold text-[#264092] bg-[#EEF2FB] px-2.5 py-1 rounded-full border border-[#264092]/20 shrink-0">
          {progressPct}%
        </span>
      </div>

      {/* Progress bar */}
      <div className="w-full h-1.5 bg-[#EEF2F6] rounded-full overflow-hidden">
        <div
          className="h-full bg-[#264092] rounded-full transition-all duration-700"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      {/* Phase list */}
      <div className="space-y-1.5">
        {LEARNING_PATH_STEPS.map((step) => {
          const isActive = step.isActive;
          const isCompleted = step.isCompleted;
          const isLocked = !isActive && !isCompleted;

          return (
            <div
              key={step.number}
              onClick={() => !isLocked && onSelectStep(step.number)}
              className={`flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl border transition-all duration-200 ${
                isActive
                  ? 'bg-[#FFF4EC] border-[#F37023]/35 cursor-pointer'
                  : isCompleted
                  ? 'bg-[#F5F2EB] border-[#E6DFD3] cursor-pointer'
                  : 'bg-white border-[#F1F5F9] opacity-50 cursor-default'
              }`}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                {isCompleted ? (
                  <CheckCircle2 className="w-4 h-4 text-[#264092] shrink-0" />
                ) : isActive ? (
                  <div className="w-4 h-4 rounded-full border-2 border-[#F37023] shrink-0 flex items-center justify-center">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#F37023]" />
                  </div>
                ) : (
                  <Circle className="w-4 h-4 text-[#CBD5E1] shrink-0" />
                )}

                <div className="min-w-0">
                  <p className={`text-xs font-semibold truncate ${
                    isActive ? 'text-[#F37023]' : isCompleted ? 'text-[#64748B]' : 'text-[#94A3B8]'
                  }`}>
                    {step.title}
                  </p>
                  <p className="text-[10px] text-[#94A3B8] truncate">{step.estimatedHours} · {step.modulesCount} modules</p>
                </div>
              </div>

              {!isLocked && (
                <ChevronRight className="w-3.5 h-3.5 text-[#CBD5E1] shrink-0" />
              )}
            </div>
          );
        })}
      </div>

      {/* Footer CTA */}
      <button
        onClick={onContinueJourney}
        className="group w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-[#264092] hover:bg-[#1A2F6E] text-white text-xs font-semibold transition-colors shadow-xs"
      >
        <span>Resume Phase 2</span>
        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
      </button>
    </div>
  );
}
