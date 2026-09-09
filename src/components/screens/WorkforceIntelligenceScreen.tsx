'use client';

import React, { useState } from 'react';
import { 
  ArrowLeft, 
  Globe, 
  Users, 
  TrendingUp, 
  AlertTriangle, 
  CheckCircle2, 
  Download, 
  ShieldCheck,
  Building2,
  ChevronRight
} from 'lucide-react';
import { ZONAL_WORKFORCE, ZonalWorkforceData } from '@/data/mockData';

interface WorkforceIntelligenceScreenProps {
  onBack: () => void;
}

export default function WorkforceIntelligenceScreen({ onBack }: WorkforceIntelligenceScreenProps) {
  const [selectedZone, setSelectedZone] = useState<ZonalWorkforceData>(ZONAL_WORKFORCE[0]);

  return (
    <div className="p-8 space-y-8 max-w-7xl mx-auto">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E5E7EB]">
        <div>
          <button
            onClick={onBack}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#64748B] hover:text-[#264092] mb-2 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Dashboard</span>
          </button>
          <div className="flex items-center gap-3">
            <h1 className="text-3xl sm:text-4xl font-editorial font-bold text-[#111827] tracking-tight">
              National Workforce Intelligence
            </h1>
            <span className="text-xs uppercase font-bold tracking-wider px-2.5 py-1 rounded-full bg-[#264092] text-white">
              DG Level View
            </span>
          </div>
          <p className="text-xs sm:text-sm text-[#64748B] mt-1 font-sans">
            Strategic capability distribution across NSSO Field Operations, CSO, and Central Ministries
          </p>
        </div>

        <button
          onClick={() => alert('Exporting Comprehensive National Cadre Report (PDF)...')}
          className="px-4 py-2.5 rounded-xl border border-[#E5E7EB] bg-white hover:bg-[#F8F9FB] text-xs font-semibold flex items-center gap-2 shadow-xs transition-colors self-start sm:self-auto"
        >
          <Download className="w-3.5 h-3.5 text-[#264092]" />
          <span>Export Cadre Intelligence Report</span>
        </button>
      </div>

      {/* Macro Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-[#E5E7EB] shadow-xs">
          <span className="text-xs uppercase tracking-wider font-semibold text-[#64748B]">
            Total Active Workforce
          </span>
          <div className="flex items-baseline gap-2 mt-2">
            <span className="text-3xl font-editorial font-bold text-[#111827]">
              11,620
            </span>
            <span className="text-xs text-[#264092] font-semibold">Across 36 States/UTs</span>
          </div>
          <p className="text-xs text-[#64748B] mt-2">
            Subordinate Statistical Service (SSS) &amp; Indian Statistical Service (ISS).
          </p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-[#E5E7EB] shadow-xs">
          <span className="text-xs uppercase tracking-wider font-semibold text-[#64748B]">
            National Average Proficiency
          </span>
          <div className="flex items-baseline gap-2 mt-2">
            <span className="text-3xl font-editorial font-bold text-[#264092]">
              69.2%
            </span>
            <span className="text-xs text-[#64748B]">Target 75%</span>
          </div>
          <p className="text-xs text-[#64748B] mt-2">
            Highest in Southern Zone (74%), Lowest in Central Zone (65%).
          </p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-[#E5E7EB] shadow-xs">
          <span className="text-xs uppercase tracking-wider font-semibold text-[#64748B]">
            Critical Capability Bottleneck
          </span>
          <div className="flex items-baseline gap-2 mt-2">
            <span className="text-2xl font-editorial font-bold text-[#F37023]">
              Python &amp; Automation
            </span>
          </div>
          <p className="text-xs text-[#64748B] mt-2">
            34% gap identified in regional field offices for microdata processing.
          </p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-[#E5E7EB] shadow-xs">
          <span className="text-xs uppercase tracking-wider font-semibold text-[#64748B]">
            Karmayogi Compliance
          </span>
          <div className="flex items-baseline gap-2 mt-2">
            <span className="text-3xl font-editorial font-bold text-[#111827]">
              88.4%
            </span>
            <span className="text-xs text-[#264092] font-semibold bg-[#EEF2FB] px-2 py-0.5 rounded-full">+12% YoY</span>
          </div>
          <p className="text-xs text-[#64748B] mt-2">
            Officers meeting minimum 15 hours continuous professional education.
          </p>
        </div>
      </div>

      {/* Zonal Grid & Detailed Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: 6 Zonal Cards (7 cols) */}
        <div className="lg:col-span-7 space-y-3">
          <h2 className="text-lg font-bold font-editorial text-[#111827]">
            Regional Zones of the Official Statistical System
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {ZONAL_WORKFORCE.map((zone) => {
              const isSelected = selectedZone.zone === zone.zone;

              return (
                <div
                  key={zone.zone}
                  onClick={() => setSelectedZone(zone)}
                  className={`p-4 rounded-2xl border transition-all duration-200 cursor-pointer flex flex-col justify-between ${
                    isSelected
                      ? 'bg-white border-[#264092] shadow-md ring-1 ring-[#264092]'
                      : 'bg-white border-[#E5E7EB] hover:border-[#264092]/40 shadow-xs'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-[#111827] font-editorial text-base">
                        {zone.zone}
                      </span>
                      <span className="text-xs font-bold text-[#264092] bg-[#EEF2FB] px-2.5 py-0.5 rounded-full">
                        {zone.averageProficiency}% Avg
                      </span>
                    </div>
                    <p className="text-[11px] text-[#64748B] mt-0.5">
                      HQ: {zone.headquarters}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#F1F5F9] space-y-1.5 text-xs text-[#475569]">
                    <div className="flex justify-between">
                      <span className="text-[#94A3B8]">Personnel:</span>
                      <span className="font-semibold text-[#111827]">
                        {zone.officersCount.toLocaleString()} Officers
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#94A3B8]">Priority Gap:</span>
                      <span className="font-semibold text-[#F37023] truncate max-w-[150px]">
                        {zone.criticalShortageArea}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Selected Zone Inspector & Training Deployment (5 cols) */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-[#E5E7EB] p-6 shadow-xs sticky top-24 space-y-5">
          <div className="pb-4 border-b border-[#E5E7EB]">
            <span className="text-xs uppercase tracking-wider font-bold text-[#264092]">
              Zonal Deep-Dive
            </span>
            <h3 className="text-2xl font-bold font-editorial text-[#111827] mt-1">
              {selectedZone.zone}
            </h3>
            <p className="text-xs text-[#64748B] mt-0.5">
              Headquarters: {selectedZone.headquarters}
            </p>
          </div>

          {/* Cadre Breakdown */}
          <div className="space-y-3 text-xs">
            <h4 className="font-semibold uppercase tracking-wider text-[#475569] text-[11px]">
              Cadre Strength Distribution
            </h4>
            <div className="space-y-2">
              <div className="flex justify-between py-1.5 px-3 rounded-lg bg-[#F8F9FB]">
                <span>Indian Statistical Service (ISS)</span>
                <span className="font-bold text-[#111827]">{selectedZone.cadres.iss} Officers</span>
              </div>
              <div className="flex justify-between py-1.5 px-3 rounded-lg bg-[#F8F9FB]">
                <span>Subordinate Statistical Service (SSS)</span>
                <span className="font-bold text-[#111827]">{selectedZone.cadres.sss} Officers</span>
              </div>
              <div className="flex justify-between py-1.5 px-3 rounded-lg bg-[#F8F9FB]">
                <span>Field Operations Investigators (FOD)</span>
                <span className="font-bold text-[#111827]">{selectedZone.cadres.fieldInvestigators} Investigators</span>
              </div>
            </div>
          </div>

          {/* Critical Shortage Alert */}
          <div className="p-4 rounded-xl bg-[#FFF5EE] border border-[#FDD9C2] space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold text-[#F37023]">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>Priority Training Intervention Triggered</span>
            </div>
            <p className="text-xs text-[#334155] leading-relaxed">
              Zonal assessment results indicate an urgent deficit in <strong>{selectedZone.criticalShortageArea}</strong> ahead of the upcoming 81st National Sample Survey round.
            </p>
          </div>

          {/* Deployment Action */}
          <button
            onClick={() => alert(`Initiated automated Mission Karmayogi cohort training deployment for ${selectedZone.zone}!`)}
            className="w-full py-3 rounded-xl bg-[#264092] hover:bg-[#1A2F6E] text-white text-xs font-semibold flex items-center justify-center gap-2 shadow-xs transition-colors"
          >
            <span>Deploy Targeted Training Cohort ({selectedZone.zone})</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
