'use client';

import React from 'react';
import { useAccessibility } from '@/context/AccessibilityContext';
import { Eye, Type, Volume2, ShieldCheck, ExternalLink } from 'lucide-react';

export default function GovAccessibilityBar() {
  const { fontSize, setFontSize, contrast, toggleContrast, skipToContent } = useAccessibility();

  return (
    <div className="w-full bg-[#1A2233] text-[#E2E8F0] border-b border-stone-800 text-[11px] font-sans relative z-30 no-print">
      {/* Hidden Skip-to-content Link for screen readers & keyboard tab navigation */}
      <button
        onClick={skipToContent}
        className="sr-only focus:not-sr-only focus:absolute focus:top-1 focus:left-4 focus:z-50 focus:px-4 focus:py-1.5 focus:bg-[#F37023] focus:text-white focus:font-bold focus:rounded-md focus:shadow-lg focus:outline-none"
      >
        मुख्य सामग्री पर जाएं / Skip to Main Content
      </button>

      <div className="max-w-[1700px] mx-auto px-4 sm:px-8 py-1.5 flex flex-wrap items-center justify-between gap-3">
        {/* Left Side: Institutional Identity */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 font-medium">
            <span className="text-[#F37023] font-bold">भारत सरकार</span>
            <span className="text-stone-500">|</span>
            <span className="text-stone-300">Government of India</span>
          </div>
          <span className="hidden md:inline text-stone-600">·</span>
          <div className="hidden md:flex items-center gap-1.5 text-stone-400">
            <span>MoSPI</span>
            <span className="text-stone-600">·</span>
            <span className="text-emerald-400 font-medium">Mission Karmayogi</span>
          </div>
        </div>

        {/* Right Side: Accessibility Controls (GIGW 3.0 Compliance) */}
        <div className="flex items-center gap-4 text-[10px] sm:text-[11px]">
          {/* Skip link button (visible option) */}
          <button
            onClick={skipToContent}
            className="hidden lg:flex items-center gap-1 text-stone-400 hover:text-white transition-colors"
            title="Skip to main content"
          >
            <span>Skip to Content</span>
          </button>

          <span className="hidden lg:inline text-stone-700">|</span>

          {/* Screen Reader Access indicator */}
          <span className="hidden sm:flex items-center gap-1 text-stone-400" title="Screen Reader Compatible (WCAG 2.1 AA)">
            <Volume2 className="w-3.5 h-3.5 text-emerald-400" />
            <span className="hidden xl:inline">Screen Reader Ready</span>
          </span>

          <span className="hidden sm:inline text-stone-700">|</span>

          {/* Text Size Resizer: A- A A+ */}
          <div className="flex items-center gap-1 bg-stone-800/90 rounded-md p-0.5 border border-stone-700">
            <button
              onClick={() => setFontSize('normal')}
              className={`px-1.5 py-0.5 rounded text-[10px] font-bold transition-colors ${
                fontSize === 'normal'
                  ? 'bg-[#264092] text-white shadow-xs'
                  : 'text-stone-400 hover:text-white'
              }`}
              title="Standard Font Size"
            >
              A-
            </button>
            <button
              onClick={() => setFontSize('large')}
              className={`px-1.5 py-0.5 rounded text-[11px] font-bold transition-colors ${
                fontSize === 'large'
                  ? 'bg-[#264092] text-white shadow-xs'
                  : 'text-stone-400 hover:text-white'
              }`}
              title="Large Font Size"
            >
              A
            </button>
            <button
              onClick={() => setFontSize('xlarge')}
              className={`px-1.5 py-0.5 rounded text-[12px] font-bold transition-colors ${
                fontSize === 'xlarge'
                  ? 'bg-[#264092] text-white shadow-xs'
                  : 'text-stone-400 hover:text-white'
              }`}
              title="Extra Large Font Size"
            >
              A+
            </button>
          </div>

          <span className="text-stone-700">|</span>

          {/* Contrast Mode Toggle */}
          <button
            onClick={toggleContrast}
            className={`flex items-center gap-1.5 px-2 py-0.5 rounded-md border text-[10px] sm:text-[11px] font-medium transition-all ${
              contrast === 'high'
                ? 'bg-[#FFA730] text-black border-[#FFA730] font-bold shadow-xs'
                : 'bg-stone-800/90 text-stone-300 border-stone-700 hover:text-white hover:border-stone-500'
            }`}
            title="Toggle High Contrast Mode for Visually Impaired"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>{contrast === 'high' ? 'High Contrast: ON' : 'High Contrast'}</span>
          </button>

          <span className="hidden md:inline text-stone-700">|</span>

          {/* Official National Portal link */}
          <a
            href="https://www.india.gov.in"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:flex items-center gap-1 text-stone-400 hover:text-white transition-colors"
            title="Open National Portal of India (india.gov.in)"
          >
            <span>india.gov.in</span>
            <ExternalLink className="w-3 h-3 text-stone-500" />
          </a>
        </div>
      </div>

      {/* Tricolor accent bar */}
      <div className="h-[2px] w-full flex">
        <div className="w-1/3 bg-[#F37023]" />
        <div className="w-1/3 bg-white" />
        <div className="w-1/3 bg-[#138808]" />
      </div>
    </div>
  );
}
