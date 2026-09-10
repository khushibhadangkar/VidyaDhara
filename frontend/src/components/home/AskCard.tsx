'use client';

import React from 'react';
import { Sparkles, ArrowRight } from 'lucide-react';

interface AskCardProps {
  onOpenAssistant: () => void;
}

export default function AskCard({ onOpenAssistant }: AskCardProps) {
  return (
    <div
      onClick={onOpenAssistant}
      className="bg-white rounded-2xl border border-[#E2E8F0] p-4 shadow-editorial flex items-center justify-between gap-3 hover:shadow-editorial-hover transition-all duration-300 cursor-pointer group hover:border-[#264092]/40"
    >
      <div className="flex items-center gap-3 min-w-0">
        {/* iGOT Navy Circular Icon with Karmayogi Amber Glyph */}
        <div className="w-10 h-10 rounded-full bg-[#264092] flex items-center justify-center text-[#FFA730] group-hover:scale-105 transition-transform shrink-0 shadow-xs">
          <Sparkles className="w-5 h-5 text-[#FFA730]" />
        </div>

        {/* Text */}
        <div className="min-w-0">
          <h4 className="text-sm font-bold text-[#1A2233] group-hover:text-[#264092] transition-colors font-editorial flex items-center gap-1.5">
            Ask VidyaDhara
            <span className="text-[9px] font-devanagari text-[#7C8BA1] font-normal">विद्याधारा</span>
          </h4>
          <p className="text-[11px] text-[#64748B] truncate mt-0.5 font-sans">
            Ask questions on manuals, formulas, and survey methods.
          </p>
        </div>
      </div>

      {/* Circle Arrow Action Button */}
      <div className="w-8 h-8 rounded-full bg-[#EEF2FB] group-hover:bg-[#F37023] group-hover:text-white flex items-center justify-center text-[#264092] transition-all shrink-0 border border-[#264092]/10">
        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
      </div>
    </div>
  );
}
