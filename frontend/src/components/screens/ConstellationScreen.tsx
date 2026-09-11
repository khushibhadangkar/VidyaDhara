'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { fetchCompetencyProfile, CompetencyProfileEntry } from '@/lib/api';
import { 
  ArrowLeft, 
  Sparkles, 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  Award, 
  TrendingUp, 
  ChevronRight,
  ShieldCheck,
  Download
} from 'lucide-react';
import { COMPETENCY_AXES, MOCK_OFFICER } from '@/data/mockData';
import { useLanguage } from '@/context/LanguageContext';

interface ConstellationScreenProps {
  onBack: () => void;
  onStartAssessment: () => void;
  onExploreCourse: (topic: string) => void;
}

export default function ConstellationScreen({
  onBack,
  onStartAssessment,
  onExploreCourse,
}: ConstellationScreenProps) {
  const { t } = useLanguage();
  const [selectedAxisKey, setSelectedAxisKey] = useState<string>('computing');
  const [profileScores, setProfileScores] = useState<CompetencyProfileEntry[]>([]);
  const [evidenceTotal, setEvidenceTotal] = useState(0);

  useEffect(() => {
    fetchCompetencyProfile('user-001')
      .then((p) => {
        setProfileScores(p.competencies);
        setEvidenceTotal(p.evidence_total);
      })
      .catch(() => {});
  }, []);

  const axesWithEvidence = useMemo(() => {
    return COMPETENCY_AXES.map((axis) => {
      const match = profileScores.find((p) => p.key === axis.key);
      if (match && match.has_evidence) {
        return {
          ...axis,
          score: Math.round(match.score),
          evidenceSources: match.sources,
        };
      }
      return axis;
    });
  }, [profileScores]);

  const selectedAxis =
    axesWithEvidence.find((a) => a.key === selectedAxisKey) || axesWithEvidence[0];

  return (
    <div className="p-8 space-y-8 max-w-7xl mx-auto">
      {/* Editorial Top Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E2E8F0]">
        <div>
          <button
            onClick={onBack}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#64748B] hover:text-[#264092] mb-2 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{t.overview}</span>
          </button>

          <h1 className="text-3xl sm:text-4xl font-editorial font-bold text-[#1A2233] tracking-tight mt-1.5">
            {t.myCompetencies}
          </h1>
          <p className="text-xs sm:text-sm text-[#64748B] mt-1 font-sans">
<<<<<<< HEAD
            Your skill levels across key areas.
=======
            Competency passport — {evidenceTotal > 0 ? `${evidenceTotal} evidence records` : 'baseline profile'}.
>>>>>>> 02140cd (yash changes backend and ai with gemini)
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => {
              const link = document.createElement('a');
              link.href = '#';
              link.setAttribute('download', 'MoSPI_Skill_Profile.pdf');
            }}
            className="px-3 py-2 rounded-xl border border-[#E2E8F0] hover:bg-white text-xs font-semibold text-[#475569] flex items-center gap-1.5 transition-colors shadow-xs"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download Profile</span>
          </button>

          <button
            onClick={onStartAssessment}
            className="px-4 py-2 rounded-xl bg-[#F37023] hover:bg-[#D3540F] text-white text-xs font-semibold flex items-center gap-2 shadow-xs transition-colors"
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Start Assessment</span>
          </button>
        </div>
      </div>

      {/* Flat stats row */}
      <div className="flex items-stretch divide-x divide-[#E6DFD3]">
        <div className="pr-8 space-y-1">
          <span className="text-[10px] uppercase tracking-wider font-semibold text-[#94A3B8]">Overall Skill Score</span>
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-editorial font-bold text-[#1A2233]">
              {MOCK_OFFICER.overallProficiency}%
            </span>
            <span className="text-[11px] font-bold text-[#138808]">+14% this quarter</span>
          </div>
          <p className="text-[11px] text-[#94A3B8]">Across 6 key skill areas</p>
        </div>

        <div className="px-8 space-y-1">
          <span className="text-[10px] uppercase tracking-wider font-semibold text-[#94A3B8]">Completed Assessments</span>
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-editorial font-bold text-[#1A2233]">
              {MOCK_OFFICER.completedAssessments}
            </span>
            <span className="text-[11px] font-semibold text-[#264092]">Verified</span>
          </div>
          <p className="text-[11px] text-[#94A3B8]">MoSPI & iGOT certified</p>
        </div>

        <div className="pl-8 space-y-1">
          <span className="text-[10px] uppercase tracking-wider font-semibold text-[#94A3B8]">Learning Hours</span>
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-editorial font-bold text-[#264092]">{MOCK_OFFICER.learningHoursThisMonth}</span>
            <span className="text-[11px] text-[#94A3B8]">hrs this month</span>
          </div>
          <p className="text-[11px] text-[#94A3B8]">Target: 15h monthly</p>
        </div>
      </div>

      {/* Interactive 6 Pillars Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: 6 Pillar Selector Cards (7 cols) */}
        <div className="lg:col-span-7 space-y-3">
          <h2 className="text-lg font-bold text-[#1A2233] font-editorial">
            Skill Areas
          </h2>

          <div className="divide-y divide-[#F1F5F9]">
            {axesWithEvidence.map((axis) => {
              const isSelected = selectedAxisKey === axis.key;
              const target = axis.cadreBenchmark;

              return (
                <div
                  key={axis.key}
                  onClick={() => setSelectedAxisKey(axis.key)}
                  className={`py-4 px-3 transition-all duration-200 cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-xl ${
                    isSelected
                      ? 'bg-[#F8F9FF]'
                      : 'hover:bg-[#FAFAFA]'
                  }`}
                  style={isSelected ? { borderLeft: '3px solid #264092', paddingLeft: 12 } : { borderLeft: '3px solid transparent', paddingLeft: 12 }}
                >
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-[#94A3B8]">
                        {axis.category}
                      </span>
                      {axis.score >= target ? (
                        <span className="text-[9px] font-bold text-[#138808] bg-[#EBF7ED] px-1.5 py-0.5 rounded">
                          ↑ Above
                        </span>
                      ) : (
                        <span className="text-[9px] font-bold text-[#F37023] bg-[#FFF4EC] px-1.5 py-0.5 rounded">
                          ↓ Gap
                        </span>
                      )}
                    </div>
                    <h3 className={`text-sm font-bold font-editorial transition-colors ${isSelected ? 'text-[#264092]' : 'text-[#1A2233]'}`}>
                      {axis.label}
                    </h3>
                    <p className="text-[11px] text-[#94A3B8] max-w-md line-clamp-1 hidden sm:block">
                      {axis.description}
                    </p>
                  </div>

                  <div className="sm:text-right shrink-0 flex sm:flex-col items-center sm:items-end gap-3 sm:gap-0">
                    <div className="flex items-baseline sm:justify-end gap-1.5">
                      <span className="text-xl font-bold font-editorial text-[#1A2233]">
                        {axis.score}%
                      </span>
                      <span className="text-[11px] text-[#94A3B8]">
                        / {target}%
                      </span>
                    </div>

                    <div>
                      {axis.score >= target ? (
                        <span className="text-[10px] font-bold text-[#138808]">
                          +{axis.score - target}%
                        </span>
                      ) : (
                        <span className="text-[10px] font-bold text-[#F37023]">
                          −{target - axis.score}%
                        </span>
                      )}
                    </div>

                    <div className="w-28 h-1.5 bg-[#EEF2F6] rounded-full overflow-hidden sm:mt-1.5 sm:ml-auto hidden sm:block">
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{
                          width: `${axis.score}%`,
                          backgroundColor:
                            axis.score >= target ? '#264092' : '#F37023',
                        }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Selected Pillar Deep-Dive Inspector (5 cols) */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-[#E2E8F0] p-6 shadow-editorial sticky top-24">
          <div className="pb-4 border-b border-[#E2E8F0]">
            <span className="text-xs uppercase tracking-wider font-bold text-[#F37023]">
              {selectedAxis.category}
            </span>
            <h3 className="text-xl font-bold text-[#1A2233] font-editorial mt-1">
              {selectedAxis.label}
            </h3>
            <p className="text-xs text-[#64748B] mt-1.5 leading-relaxed">
              {selectedAxis.description}
            </p>
          </div>

          {/* Sub-skills Breakdown */}
          <div className="my-5 space-y-4">
            <h4 className="text-xs uppercase font-semibold tracking-wider text-[#475569]">
              Detailed Breakdown
            </h4>

            {selectedAxis.subskills.map((sub, i) => (
              <div key={i} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-[#1A2233]">{sub.name}</span>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-[#1A2233]">{sub.score}%</span>
                    <span
                      className={`text-[9px] uppercase px-1.5 py-0.5 rounded font-bold ${
                        sub.status === 'proficient'
                          ? 'bg-[#EEF2FB] text-[#264092]'
                          : sub.status === 'in-progress'
                          ? 'bg-[#FFF4EC] text-[#F37023]'
                          : 'bg-[#FDEEEC] text-[#B02925]'
                      }`}
                    >
                      {sub.status}
                    </span>
                  </div>
                </div>
                <div className="w-full h-1.5 bg-[#EEF2F6] rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${sub.score}%`,
                      backgroundColor:
                        sub.status === 'proficient'
                          ? '#264092'
                          : sub.status === 'in-progress'
                          ? '#F37023'
                          : '#B02925',
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Action Plan */}
          <div className="pt-4 border-t border-[#E6DFD3] space-y-3">
            <div className="p-3 rounded-xl bg-[#F5F2EB] border border-[#E6DFD3] text-xs text-[#475569] flex items-start gap-2.5">
              <ShieldCheck className="w-4 h-4 text-[#264092] shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-[#1A2233]">
                  Recommended Training
                </p>
                <p className="text-[11px] text-[#64748B] mt-0.5">
                  Complete module 2.2 on NSS microdata parsing to reach the 70% target.
                </p>
              </div>
            </div>

            <button
              onClick={() => onExploreCourse(selectedAxis.label)}
              className="w-full py-2.5 rounded-xl bg-[#264092] hover:bg-[#1A2F6E] text-white text-xs font-semibold flex items-center justify-center gap-2 transition-colors shadow-xs"
            >
              <span>View Recommended Courses</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
