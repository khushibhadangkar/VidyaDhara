'use client';

import React, { useState } from 'react';
import {
  TrendingUp,
  AlertTriangle,
  BookOpen,
  ArrowRight,
  Sparkles,
  ChevronRight,
  ExternalLink,
  Layers,
  FileCheck2,
  HelpCircle,
} from 'lucide-react';
import {
  COMPETENCY_AXES,
  COMPETENCY_PROGRESSION_STAGES,
  DIAGNOSTIC_INSIGHTS,
  ProgressionStage,
  MOCK_OFFICER,
} from '@/data/mockData';

interface CompetencyIntelligenceStageProps {
  onViewCompetencies: () => void;
  onStartAssessment: () => void;
  onExploreCourse: (courseId: string) => void;
}

export default function CompetencyIntelligenceStage({
  onViewCompetencies,
  onStartAssessment,
  onExploreCourse,
}: CompetencyIntelligenceStageProps) {
  const [selectedStageId, setSelectedStageId] = useState<string>('current');
  const [focusedAxisKey, setFocusedAxisKey] = useState<string>('computing');

  // Active progression stage
  const activeStage =
    COMPETENCY_PROGRESSION_STAGES.find((s) => s.id === selectedStageId) ||
    COMPETENCY_PROGRESSION_STAGES[1];

  // Baseline stage (for persistent before/after comparison overlay)
  const baselineStage = COMPETENCY_PROGRESSION_STAGES[0];
  const targetStage = COMPETENCY_PROGRESSION_STAGES[2];

  // Active diagnostic insight
  const activeInsight =
    DIAGNOSTIC_INSIGHTS[focusedAxisKey] || DIAGNOSTIC_INSIGHTS.computing;

  // Radar geometry setup
  const cx = 175;
  const cy = 160;
  const maxR = 105;
  const angles = [
    -Math.PI / 2,
    -Math.PI / 6,
    Math.PI / 6,
    Math.PI / 2,
    (5 * Math.PI) / 6,
    (7 * Math.PI) / 6,
  ];

  // Concentric radar guide rings (30%, 60%, 80%, 100%)
  const guideRings = [0.4, 0.65, 0.8, 1.0];

  // Compute active stage polygon coordinates
  const activePoints = COMPETENCY_AXES.map((axis, i) => {
    const score = activeStage.scores[axis.key] ?? axis.score;
    const r = (score / 100) * maxR;
    const angle = angles[i];
    const x = cx + r * Math.cos(angle);
    const y = cy + r * Math.sin(angle);
    return { x, y, score, label: axis.label, key: axis.key, angle };
  });

  const activePolygonPath = activePoints
    .map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`)
    .join(' ');

  // Compute baseline polygon coordinates for comparison ghost
  const baselinePoints = COMPETENCY_AXES.map((axis, i) => {
    const score = baselineStage.scores[axis.key] ?? 40;
    const r = (score / 100) * maxR;
    const angle = angles[i];
    const x = cx + r * Math.cos(angle);
    const y = cy + r * Math.sin(angle);
    return { x, y };
  });

  const baselinePolygonPath = baselinePoints
    .map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`)
    .join(' ');

  // Compute target benchmark polygon coordinates
  const targetPoints = COMPETENCY_AXES.map((axis, i) => {
    const score = targetStage.scores[axis.key] ?? 80;
    const r = (score / 100) * maxR;
    const angle = angles[i];
    const x = cx + r * Math.cos(angle);
    const y = cy + r * Math.sin(angle);
    return { x, y };
  });

  const targetPolygonPath = targetPoints
    .map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`)
    .join(' ');

  return (
    <section className="px-8 pb-8">
      {/* Spacious Unified Editorial Card */}
      <div className="bg-white rounded-2xl border border-[#E6DFD3] shadow-editorial overflow-hidden">
        {/* Section Header Strip */}
        <div className="px-7 py-5 border-b border-[#E6DFD3] flex flex-col md:flex-row md:items-center justify-between gap-4 bg-[#FCFBF8]">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[10px] font-mono uppercase font-bold tracking-widest text-[#264092]">
                Competency Intelligence Architecture
              </span>
              <span className="w-1 h-1 rounded-full bg-[#94A3B8]" />
              <span className="text-[10px] text-[#64748B]">
                MoSPI FRAC Framework · NSSO Cadre
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold font-editorial text-[#1A2233]">
              Diagnostic Capability &amp; Cadre Progression Matrix
            </h2>
          </div>

          {/* Quick Matrix Action */}
          <button
            onClick={onViewCompetencies}
            className="self-start md:self-auto text-xs font-semibold text-[#264092] hover:text-[#1A2F6E] flex items-center gap-1 group py-1.5 px-3 rounded-lg hover:bg-[#EEF2FB] transition-colors"
          >
            <span>View Full 6-Axis Matrix</span>
            <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>

        {/* Progression Stage Selector Bar */}
        <div className="px-7 py-3 border-b border-[#E6DFD3]/80 bg-[#FBF9F5] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 text-xs text-[#64748B]">
            <Layers className="w-3.5 h-3.5 text-[#264092]" />
            <span className="font-semibold text-[#1A2233]">Progression Horizon:</span>
          </div>

          <div className="flex items-center gap-1.5 flex-wrap">
            {COMPETENCY_PROGRESSION_STAGES.map((stage) => {
              const isSelected = selectedStageId === stage.id;
              return (
                <button
                  key={stage.id}
                  onClick={() => setSelectedStageId(stage.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all duration-200 flex items-center gap-2 ${
                    isSelected
                      ? 'bg-[#264092] text-white shadow-xs font-semibold'
                      : 'bg-white text-[#475569] border border-[#E6DFD3] hover:border-[#264092]/40 hover:bg-[#FAF8F3]'
                  }`}
                >
                  <span>{stage.stageName}</span>
                  <span
                    className={`text-[10px] font-mono px-1.5 py-0.2 rounded-full ${
                      isSelected
                        ? 'bg-white/20 text-white font-bold'
                        : 'bg-[#F1EFEA] text-[#64748B]'
                    }`}
                  >
                    {stage.overallScore}%
                  </span>
                </button>
              );
            })}
          </div>

          <div className="text-[11px] text-[#64748B] hidden xl:block font-mono">
            Comparing: <strong className="text-[#1A2233]">{activeStage.label}</strong> ({activeStage.date})
          </div>
        </div>

        {/* Main 2-Column Split: Radar Visualization (Left) + Diagnostic Insights & Grounded AI (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch divide-y lg:divide-y-0 lg:divide-x divide-[#E6DFD3]">
          {/* Left Column: Visual Competency Radar & Progression Gauges (7 cols) */}
          <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between bg-white">
            {/* Top Subheading & Ghost Legend */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
              <div>
                <span className="text-xs font-semibold text-[#1A2233] block">
                  Multi-Axis Competency Topology
                </span>
                <p className="text-[11px] text-[#64748B]">
                  Click any axis node to inspect pinpointed gaps and source-grounded questions.
                </p>
              </div>

              {/* Legend */}
              <div className="flex items-center gap-3 text-[10px] text-[#64748B] shrink-0">
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-1 bg-[#264092] rounded-full inline-block" />
                  Active ({activeStage.overallScore}%)
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-0.5 border-b border-dashed border-[#94A3B8] inline-block" />
                  Baseline (42%)
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-0.5 border-b border-dashed border-[#138808] inline-block" />
                  Target (80%)
                </span>
              </div>
            </div>

            {/* The SVG Radar Visualizer */}
            <div className="relative w-full h-[320px] flex items-center justify-center select-none my-2">
              <svg
                viewBox="0 0 350 320"
                className="w-full h-full max-w-[420px] overflow-visible"
              >
                <defs>
                  <radialGradient id="competencyActiveFill" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#F37023" stopOpacity="0.25" />
                    <stop offset="60%" stopColor="#264092" stopOpacity="0.18" />
                    <stop offset="100%" stopColor="#1A2F6E" stopOpacity="0.08" />
                  </radialGradient>
                </defs>

                {/* Concentric Guide Polygons */}
                {guideRings.map((factor, idx) => {
                  const ringPoints = angles
                    .map((angle) => {
                      const r = maxR * factor;
                      return `${(cx + r * Math.cos(angle)).toFixed(1)},${(
                        cy +
                        r * Math.sin(angle)
                      ).toFixed(1)}`;
                    })
                    .join(' ');
                  return (
                    <polygon
                      key={idx}
                      points={ringPoints}
                      fill="none"
                      stroke="#EAE5DC"
                      strokeWidth={idx === 2 ? '1.25' : '0.75'}
                      strokeDasharray={idx === 2 ? '3,3' : undefined}
                    />
                  );
                })}

                {/* Axis Spokes */}
                {angles.map((angle, idx) => {
                  const x2 = cx + maxR * Math.cos(angle);
                  const y2 = cy + maxR * Math.sin(angle);
                  return (
                    <line
                      key={idx}
                      x1={cx}
                      y1={cy}
                      x2={x2}
                      y2={y2}
                      stroke="#EAE5DC"
                      strokeWidth="0.75"
                    />
                  );
                })}

                {/* Target Benchmark Horizon (80% green dashed) */}
                <polygon
                  points={targetPolygonPath}
                  fill="none"
                  stroke="#138808"
                  strokeWidth="1"
                  strokeDasharray="4,3"
                  opacity="0.6"
                />

                {/* Ghost Baseline Polygon (42% gray dashed) */}
                <polygon
                  points={baselinePolygonPath}
                  fill="none"
                  stroke="#94A3B8"
                  strokeWidth="1.25"
                  strokeDasharray="2,2"
                  opacity="0.8"
                />

                {/* Active Stage Filled Polygon */}
                <polygon
                  points={activePolygonPath}
                  fill="url(#competencyActiveFill)"
                  stroke="#264092"
                  strokeWidth="2"
                  className="transition-all duration-500 ease-out"
                />

                {/* Interactive Axis Nodes & Labels */}
                {activePoints.map((p, idx) => {
                  const isFocused = focusedAxisKey === p.key;
                  const labelR = maxR + 24;
                  const lx = cx + labelR * Math.cos(p.angle);
                  const ly = cy + labelR * Math.sin(p.angle);

                  return (
                    <g
                      key={p.key}
                      onClick={() => setFocusedAxisKey(p.key)}
                      className="cursor-pointer group"
                    >
                      {/* Interactive Pulse Ring if focused */}
                      {isFocused && (
                        <circle
                          cx={p.x}
                          cy={p.y}
                          r="9"
                          fill="none"
                          stroke="#F37023"
                          strokeWidth="1.5"
                          opacity="0.8"
                          className="animate-pulse"
                        />
                      )}

                      {/* Vertex Dot */}
                      <circle
                        cx={p.x}
                        cy={p.y}
                        r={isFocused ? '5' : '3.5'}
                        fill={isFocused ? '#F37023' : '#264092'}
                        stroke="#FFFFFF"
                        strokeWidth="1.5"
                        className="transition-all duration-300"
                      />

                      {/* Score Badge at vertex */}
                      <text
                        x={p.x}
                        y={p.y - 8}
                        textAnchor="middle"
                        fontSize="9"
                        fontWeight="bold"
                        fill={isFocused ? '#F37023' : '#1A2233'}
                        fontFamily="monospace"
                        className="transition-colors duration-200"
                      >
                        {p.score}%
                      </text>

                      {/* Axis Label */}
                      <text
                        x={lx}
                        y={ly + (ly > cy ? 4 : -2)}
                        textAnchor={
                          Math.abs(Math.cos(p.angle)) < 0.2
                            ? 'middle'
                            : Math.cos(p.angle) > 0
                            ? 'start'
                            : 'end'
                        }
                        fontSize="10"
                        fontWeight={isFocused ? '700' : '500'}
                        fill={isFocused ? '#264092' : '#475569'}
                        className="transition-colors duration-200 select-none"
                      >
                        {p.label}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Bottom Horizon Metric Strip */}
            <div className="pt-4 border-t border-[#F1EFEA] grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-2.5 rounded-xl bg-[#FBF9F5] border border-[#E6DFD3]/60">
                <span className="text-[10px] text-[#64748B] block font-mono">
                  Current Level
                </span>
                <span className="text-lg font-bold font-editorial text-[#264092]">
                  {activeStage.overallScore}%
                </span>
                <span className="text-[10px] text-[#138808] font-semibold block">
                  {selectedStageId === 'current' ? '+25% from Baseline' : activeStage.tag}
                </span>
              </div>

              <div className="p-2.5 rounded-xl bg-[#FBF9F5] border border-[#E6DFD3]/60">
                <span className="text-[10px] text-[#64748B] block font-mono">
                  Cadre Benchmark
                </span>
                <span className="text-lg font-bold font-editorial text-[#1A2233]">
                  80%
                </span>
                <span className="text-[10px] text-[#F37023] font-semibold block">
                  -13% Gap to Senior SSS
                </span>
              </div>

              <div className="p-2.5 rounded-xl bg-[#FBF9F5] border border-[#E6DFD3]/60">
                <span className="text-[10px] text-[#64748B] block font-mono">
                  Verified Records
                </span>
                <span className="text-lg font-bold font-editorial text-[#1A2233]">
                  14
                </span>
                <span className="text-[10px] text-[#64748B] block">
                  Proctored &amp; Signed
                </span>
              </div>

              <div className="p-2.5 rounded-xl bg-[#FBF9F5] border border-[#E6DFD3]/60">
                <span className="text-[10px] text-[#64748B] block font-mono">
                  National Standing
                </span>
                <span className="text-lg font-bold font-editorial text-[#264092]">
                  {MOCK_OFFICER.peerPercentile}
                </span>
                <span className="text-[10px] text-[#64748B] block">
                  SSS 2021 Cohort
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Diagnostic Gap Inspector & Source-Grounded AI Assessment (5 cols) */}
          <div className="lg:col-span-5 p-6 sm:p-7 flex flex-col justify-between bg-[#FCFBF8]">
            <div className="space-y-5">
              {/* Active Axis Header */}
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="text-[10px] font-mono uppercase font-bold tracking-wider text-[#F37023] bg-[#FFF4EC] px-2 py-0.5 rounded">
                    Active Diagnostic Focus
                  </span>
                  <h3 className="text-lg font-bold font-editorial text-[#1A2233] mt-1.5">
                    {activeInsight.axisLabel}
                  </h3>
                </div>

                <div className="text-right shrink-0">
                  <span className="text-xl font-bold font-editorial text-[#264092]">
                    {activeInsight.currentScore}%
                  </span>
                  <span className="text-[10px] block font-mono text-[#F37023] font-bold">
                    {activeInsight.gapDelta}% Gap
                  </span>
                </div>
              </div>

              {/* Diagnostic Gap Diagnosis */}
              <div className="p-3.5 rounded-xl bg-white border border-[#E6DFD3] shadow-xs space-y-2">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-[#1A2233]">
                  <AlertTriangle className="w-3.5 h-3.5 text-[#F37023] shrink-0" />
                  <span>Identified Cadre Deficiency</span>
                </div>
                <p className="text-xs text-[#475569] leading-relaxed">
                  {activeInsight.issueSummary}
                </p>
                <div className="pt-2 border-t border-[#F1EFEA] flex items-center justify-between text-[11px]">
                  <span className="text-[#64748B]">Target Standard:</span>
                  <span className="font-mono font-bold text-[#1A2233]">
                    {activeInsight.targetScore}% (FRAC Level 3)
                  </span>
                </div>
              </div>

              {/* Source-Grounded AI Assessment Snippet */}
              <div className="p-3.5 rounded-xl bg-white border border-[#264092]/15 shadow-xs space-y-2.5 relative">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-[#264092]">
                    <FileCheck2 className="w-3.5 h-3.5" />
                    <span>Source-Grounded AI Assessment</span>
                  </div>
                  <span className="text-[9px] uppercase tracking-wider font-mono font-bold px-1.5 py-0.5 rounded bg-[#EEF2FB] text-[#264092]">
                    Official MoSPI Manual
                  </span>
                </div>

                <div className="text-[11px] text-[#334155] bg-[#F8F7F3] p-2.5 rounded-lg border border-[#E6DFD3]/80 space-y-1">
                  <p className="italic font-editorial text-[#1E293B]">
                    &ldquo;{activeInsight.sampleQuestionSnippet.context}&rdquo;
                  </p>
                  <p className="font-semibold text-[#0F172A] pt-1">
                    Q: {activeInsight.sampleQuestionSnippet.question}
                  </p>
                </div>

                <div className="text-[10px] text-[#64748B] flex items-start gap-1 pt-1">
                  <span className="font-bold text-[#264092] shrink-0">Official Source:</span>
                  <span className="line-clamp-2">
                    {activeInsight.groundedSourceCitation}
                  </span>
                </div>
              </div>
            </div>

            {/* Action Bar */}
            <div className="pt-5 border-t border-[#E6DFD3] space-y-2.5">
              <button
                onClick={onStartAssessment}
                className="w-full py-2.5 px-4 rounded-xl bg-[#264092] hover:bg-[#1A2F6E] text-white text-xs font-semibold shadow-xs hover:shadow-md transition-all flex items-center justify-center gap-2 group"
              >
                <span>Launch Proctored Assessment on this Gap</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
              </button>

              <button
                onClick={() => onExploreCourse(activeInsight.resolvingIgotCourseId)}
                className="w-full py-2 px-3 rounded-xl border border-[#E6DFD3] hover:border-[#264092]/40 bg-white hover:bg-[#FAF8F3] text-[11px] font-semibold text-[#475569] hover:text-[#264092] transition-colors flex items-center justify-between"
              >
                <div className="flex items-center gap-1.5 truncate">
                  <BookOpen className="w-3 h-3 text-[#264092] shrink-0" />
                  <span className="truncate">
                    Remediate via: {activeInsight.resolvingCourseTitle}
                  </span>
                </div>
                <ChevronRight className="w-3.5 h-3.5 shrink-0 text-[#94A3B8]" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
