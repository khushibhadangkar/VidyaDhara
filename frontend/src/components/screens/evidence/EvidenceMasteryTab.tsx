'use client';

import React from 'react';
import { Award, ArrowRight, BookOpen } from 'lucide-react';
import { MasteryCompetency, MOCK_MASTERY_ITEMS } from '@/data/mockData';
import Badge from '@/components/common/Badge';

interface EvidenceMasteryTabProps {
  onExploreCourse?: (courseId: string) => void;
  onStartAssessment?: () => void;
}

export default function EvidenceMasteryTab({
  onExploreCourse,
  onStartAssessment,
}: EvidenceMasteryTabProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-bold uppercase tracking-wider text-[#64748B]">
          Cadre Competency Mastery Ledger
        </h3>
        <span className="text-xs text-[#64748B]">FRAC Standard Mapped</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {MOCK_MASTERY_ITEMS.map((item) => {
          const isMastered = item.status === 'Mastered';
          return (
            <div
              key={item.id}
              className="bg-white rounded-2xl border border-[#E6DFD3] p-5 shadow-xs flex flex-col justify-between space-y-4 hover:border-[#264092]/30 transition-all"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <Badge variant={isMastered ? 'green' : 'saffron'}>
                    {item.status}
                  </Badge>
                  <span className="text-xs font-mono font-bold text-[#264092]">
                    Score: {item.score}%
                  </span>
                </div>

                <div>
                  <h4 className="text-base font-bold text-[#1A2233] font-editorial">
                    {item.name}
                  </h4>
                  <p className="text-xs text-[#64748B] mt-0.5">{item.levelTitle}</p>
                </div>

                <p className="text-xs text-[#475569] leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="pt-3 border-t border-[#F1F5F9] flex items-center justify-between text-xs">
                <span className="text-[#64748B]">Verified: {item.verifiedDate}</span>
                {item.linkedIgotCourseId && onExploreCourse && (
                  <button
                    onClick={() => onExploreCourse(item.linkedIgotCourseId!)}
                    className="font-semibold text-[#264092] hover:text-[#F37023] flex items-center gap-1 transition-colors"
                  >
                    <span>View iGOT Module</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
