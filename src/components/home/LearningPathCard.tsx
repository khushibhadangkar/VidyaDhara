'use client';

import React from 'react';
import Image from 'next/image';
import { ChevronRight, ArrowRight } from 'lucide-react';
import { LEARNING_PATH_STEPS } from '@/data/mockData';

interface LearningPathCardProps {
  onContinueJourney: () => void;
  onSelectStep: (stepNumber: number) => void;
}

export default function LearningPathCard({ onContinueJourney, onSelectStep }: LearningPathCardProps) {
  return (
    <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 shadow-editorial flex flex-col justify-between hover:shadow-editorial-hover transition-all duration-300">
      {/* Header */}
      <div>
        <h3 className="text-base font-bold text-[#1A2233] tracking-tight font-editorial">
          My Learning
        </h3>
        <p className="text-xs text-[#64748B] mt-0.5 font-sans">
          Prescribed training modules for your cadre.
        </p>
      </div>

      {/* Main Content: Split into Steps (Left) + Dark Foliage Promo Card (Right) */}
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3.5 my-2 items-stretch">
        {/* Steps List (approx 7 cols) */}
        <div className="sm:col-span-7 space-y-2 flex flex-col justify-between">
          {LEARNING_PATH_STEPS.map((step) => {
            const isCompleted = step.number === 1;
            const isActive = step.number === 2;

            return (
              <div
                key={step.number}
                onClick={() => onSelectStep(step.number)}
                className={`p-2.5 rounded-xl border transition-all duration-200 flex items-center justify-between group cursor-pointer ${
                  isActive
                    ? 'bg-[#FFF4EC] border-[#F37023]/40 shadow-xs'
                    : 'bg-white border-[#F1F5F9] hover:border-[#CBD5E1]'
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  {/* Number Badge */}
                  <div
                    className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-semibold shrink-0 ${
                      isActive
                        ? 'bg-[#F37023] text-white'
                        : isCompleted
                        ? 'bg-[#264092] text-white'
                        : 'bg-[#EEF2FB] text-[#64748B]'
                    }`}
                  >
                    {step.number}
                  </div>

                  {/* Title & Subtitle */}
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-[#1A2233] group-hover:text-[#F37023] transition-colors truncate">
                      {step.title}
                    </div>
                    <div className="text-[10px] text-[#64748B] truncate">
                      {step.subtitle}
                    </div>
                  </div>
                </div>

                <ChevronRight className="w-3.5 h-3.5 text-[#94A3B8] group-hover:text-[#F37023] group-hover:translate-x-0.5 transition-all shrink-0" />
              </div>
            );
          })}
        </div>

        {/* Right Promo Card (approx 5 cols) */}
        <div 
          onClick={onContinueJourney}
          className="sm:col-span-5 relative rounded-xl overflow-hidden p-4 flex flex-col justify-between text-white cursor-pointer group shadow-sm min-h-[220px]"
        >
          {/* Background image of foliage */}
          <Image
            src="/assets/foliage_banner.png"
            alt="SSS Cadre Training Plan"
            fill
            className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
          />

          {/* iGOT Royal Navy Blue gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#132252]/95 via-[#264092]/70 to-[#1A2F6E]/50" />

          {/* Content */}
          <div className="relative z-10 pt-2">
            <span className="text-[10px] uppercase font-bold tracking-wider text-[#FFA730] block mb-1">
              Cadre Training Plan
            </span>
            <h4 className="text-xl sm:text-2xl font-editorial leading-tight text-white font-medium">
              Subordinate<br />
              Statistical<br />
              Service<br />
              Level 2.
            </h4>
          </div>

          <div className="relative z-10 flex flex-col gap-2 pt-4">
            <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm group-hover:bg-[#F37023] group-hover:text-white flex items-center justify-center text-white transition-all">
              <ArrowRight className="w-4 h-4" />
            </div>
            <span className="text-[11px] font-medium text-white/90 group-hover:text-white flex items-center gap-1">
              Open My Learning →
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
