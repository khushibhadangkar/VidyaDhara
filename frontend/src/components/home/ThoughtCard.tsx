'use client';

import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { TODAY_THOUGHTS } from '@/data/mockData';

export default function ThoughtCard() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevThought = () => {
    setCurrentIndex((prev) => (prev === 0 ? TODAY_THOUGHTS.length - 1 : prev - 1));
  };

  const nextThought = () => {
    setCurrentIndex((prev) => (prev === TODAY_THOUGHTS.length - 1 ? 0 : prev + 1));
  };

  const thought = TODAY_THOUGHTS[currentIndex];

  return (
    <div className="bg-white rounded-2xl border border-[#E2E8F0] p-4 shadow-editorial flex flex-col justify-between hover:shadow-editorial-hover transition-all duration-300 relative overflow-hidden">
      {/* Header with Carousel Controls */}
      <div className="flex items-center justify-between">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
          Statistical Principle
        </h4>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={prevThought}
            aria-label="Previous quote"
            className="w-6 h-6 rounded-full flex items-center justify-center hover:bg-[#EEF2FB] text-[#64748B] hover:text-[#264092] transition-colors"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={nextThought}
            aria-label="Next quote"
            className="w-6 h-6 rounded-full flex items-center justify-center hover:bg-[#EEF2FB] text-[#64748B] hover:text-[#264092] transition-colors"
          >
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Quote Content */}
      <div className="my-2 z-10">
        <p className="text-xs sm:text-sm font-editorial italic text-[#1A2233] leading-snug">
          {thought.quote}
        </p>
        <p className="text-[10px] text-[#64748B] font-medium mt-1">
          — {thought.author}
        </p>
      </div>

      {/* Subtle Statistical Normal Curve / Density Wave in SVG */}
      <div className="w-full h-8 mt-1 select-none pointer-events-none opacity-40">
        <svg viewBox="0 0 300 40" className="w-full h-full overflow-visible">
          <defs>
            <linearGradient id="waveGradientIgot" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#264092" stopOpacity="0.4" />
              <stop offset="50%" stopColor="#1D70B8" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#F37023" stopOpacity="0.5" />
            </linearGradient>
          </defs>
          <path
            d="M 0 35 Q 70 34 110 25 Q 150 2 180 20 Q 220 35 300 32"
            fill="none"
            stroke="url(#waveGradientIgot)"
            strokeWidth="1.75"
          />
          <path
            d="M 0 38 Q 90 37 130 20 Q 160 8 190 26 Q 240 38 300 37"
            fill="none"
            stroke="#CBD5E1"
            strokeWidth="1"
            strokeDasharray="2,2"
          />
        </svg>
      </div>
    </div>
  );
}
