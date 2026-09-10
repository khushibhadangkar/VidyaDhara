'use client';

import React from 'react';
import { ArrowUpRight, Code, ShieldCheck, ArrowRight } from 'lucide-react';
import { TOP_GROWTH_AREAS } from '@/data/mockData';
import { useLanguage } from '@/context/LanguageContext';

interface GrowthAreasCardProps {
  onExploreGrowthArea: (id: string) => void;
}

export default function GrowthAreasCard({ onExploreGrowthArea }: GrowthAreasCardProps) {
  const { t } = useLanguage();

  const getIcon = (type: string) => {
    switch (type) {
      case 'sampling':
        return <ArrowUpRight className="w-4 h-4 text-[#F37023]" strokeWidth={2.2} />;
      case 'python':
        return <Code className="w-4 h-4 text-[#264092]" strokeWidth={2.2} />;
      case 'quality':
        return <ShieldCheck className="w-4 h-4 text-[#1D70B8]" strokeWidth={2.2} />;
      default:
        return <ArrowUpRight className="w-4 h-4 text-[#F37023]" />;
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 shadow-editorial flex flex-col justify-between hover:shadow-editorial-hover transition-all duration-300">
      {/* Header */}
      <div>
        <h3 className="text-base font-bold text-[#1A2233] tracking-tight font-editorial">
          {t.priorityGrowthAreas}
        </h3>
        <p className="text-xs text-[#64748B] mt-0.5 font-sans">
          Identified from recent assessments and cadre requirements
        </p>
      </div>

      {/* Growth Items List */}
      <div className="my-3 space-y-4">
        {TOP_GROWTH_AREAS.map((item) => {
          const progressPercent = (item.current / item.target) * 100;
          return (
            <div
              key={item.id}
              onClick={() => onExploreGrowthArea(item.id)}
              className="flex items-center gap-3.5 group cursor-pointer"
            >
              {/* Icon Circle */}
              <div
                className="w-9 h-9 rounded-full flex items-center justify-center transition-transform group-hover:scale-105 shrink-0"
                style={{ backgroundColor: item.bgLight }}
              >
                {getIcon(item.iconType)}
              </div>

              {/* Text & Target */}
              <div className="flex-1 min-w-0">
                <div className="text-xs font-semibold text-[#1A2233] group-hover:text-[#F37023] transition-colors truncate">
                  {item.title}
                </div>
                <div className="flex items-center gap-1.5 text-[11px] text-[#64748B] mt-0.5 font-sans">
                  <span className="font-semibold text-[#1A2233]">{item.current}%</span>
                  <span>→</span>
                  <span>Target {item.target}%</span>
                </div>

                {/* Subtle progress bar */}
                <div className="w-full h-1 bg-[#EEF2F6] rounded-full mt-1.5 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-700"
                    style={{
                      width: `${progressPercent}%`,
                      backgroundColor: item.color,
                    }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom Actionable Focus Callout Strip */}
      <div 
        onClick={() => onExploreGrowthArea('growth-1')}
        className="p-3 rounded-xl bg-[#F5F2EB] border border-[#E6DFD3] flex items-center justify-between gap-3 cursor-pointer group hover:bg-[#EEF2FB] transition-colors"
      >
        <div className="min-w-0">
          <span className="text-[10px] uppercase font-bold text-[#F37023] block tracking-wider">
            Priority Action
          </span>
          <p className="text-xs font-semibold text-[#1A2233] truncate">
            Variance Estimation &amp; Field Protocols
          </p>
        </div>
        <div className="w-7 h-7 rounded-full bg-white group-hover:bg-[#264092] group-hover:text-white flex items-center justify-center text-[#64748B] transition-colors shadow-xs shrink-0 border border-[#E6DFD3]">
          <ArrowRight className="w-3.5 h-3.5" />
        </div>
      </div>
    </div>
  );
}
