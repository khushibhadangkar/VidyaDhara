'use client';

import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { COMPETENCY_AXES } from '@/data/mockData';
import { useLanguage } from '@/context/LanguageContext';

interface ConstellationCardProps {
  onViewDetails: () => void;
}

export default function ConstellationCard({ onViewDetails }: ConstellationCardProps) {
  const { t } = useLanguage();
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  // 6 axes coordinates calculations
  const cx = 150;
  const cy = 135;
  const maxR = 76;

  const angles = [-Math.PI / 2, -Math.PI / 6, Math.PI / 6, Math.PI / 2, (5 * Math.PI) / 6, (7 * Math.PI) / 6];

  const points = COMPETENCY_AXES.map((axis, i) => {
    const r = (axis.score / 100) * maxR;
    const angle = angles[i];
    const x = Number((cx + r * Math.cos(angle)).toFixed(1));
    const y = Number((cy + r * Math.sin(angle)).toFixed(1));
    return { x, y, label: axis.label, score: axis.score, key: axis.key };
  });

  const polygonPath = points.map((p) => `${p.x},${p.y}`).join(' ');

  // Outer rings for concentric radar guides
  const rings = [0.35, 0.65, 1.0];

  return (
    <div id="tour-competencies-matrix" data-tour="competency-card" className="bg-white rounded-2xl border border-[#E2E8F0] p-5 shadow-editorial flex flex-col justify-between hover:shadow-editorial-hover transition-all duration-300">
      {/* Header */}
      <div>
        <h3 className="text-base font-bold text-[#1A2233] tracking-tight font-editorial">
          {t.competencyModelTitle}
        </h3>
        <p className="text-xs text-[#64748B] mt-0.5 font-sans">
          {t.competencyModelSub}
        </p>
      </div>

      {/* Interactive Radar SVG Chart */}
      <div className="relative w-full h-[220px] my-1 flex items-center justify-center select-none">
        <svg viewBox="0 0 300 270" className="w-full h-full overflow-visible">
          <defs>
            <radialGradient id="igotConstellationGradient" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFA730" stopOpacity="0.45" />
              <stop offset="65%" stopColor="#264092" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#1A2F6E" stopOpacity="0.15" />
            </radialGradient>
          </defs>

          {/* Concentric Guide Circles / Polygons */}
          {rings.map((factor, idx) => {
            const ringPoints = angles.map((angle) => {
              const r = maxR * factor;
              return `${(cx + r * Math.cos(angle)).toFixed(1)},${(cy + r * Math.sin(angle)).toFixed(1)}`;
            }).join(' ');
            return (
              <polygon
                key={idx}
                points={ringPoints}
                fill="none"
                stroke="#E2E8F0"
                strokeWidth={idx === 2 ? '1' : '0.75'}
                strokeDasharray={idx === 2 ? undefined : '2,2'}
              />
            );
          })}

          {/* Axis Spokes */}
          {angles.map((angle, idx) => {
            const x2 = Number((cx + maxR * Math.cos(angle)).toFixed(1));
            const y2 = Number((cy + maxR * Math.sin(angle)).toFixed(1));
            return (
              <line
                key={idx}
                x1={cx}
                y1={cy}
                x2={x2}
                y2={y2}
                stroke="#E2E8F0"
                strokeWidth="0.75"
              />
            );
          })}

          {/* Filled Constellation Shape */}
          <polygon
            points={polygonPath}
            fill="url(#igotConstellationGradient)"
            stroke="#264092"
            strokeWidth="1.75"
            className="transition-all duration-500"
          />

          {/* Axis Nodes & Interactive Dots */}
          {points.map((p, idx) => {
            const isHovered = hoveredIndex === idx;
            return (
              <g
                key={idx}
                className="cursor-pointer"
                onMouseEnter={() => setHoveredIndex(idx)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <circle
                  cx={p.x}
                  cy={p.y}
                  r={isHovered ? 5.5 : 3.5}
                  fill={isHovered ? "#F37023" : "#264092"}
                  stroke="#FFFFFF"
                  strokeWidth="1.5"
                  className="transition-all duration-200"
                />
              </g>
            );
          })}

          {/* Center Proficiency Badge */}
          <g transform={`translate(${cx}, ${cy})`} className="pointer-events-none">
            <circle r="33" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1" className="shadow-sm" />
            <text
              y="-1"
              textAnchor="middle"
              className="font-editorial font-bold text-2xl fill-[#1A2233]"
            >
              67%
            </text>
            <text
              y="14"
              textAnchor="middle"
              className="text-[8.5px] tracking-tight font-medium fill-[#64748B]"
            >
              Overall
            </text>
            <text
              y="22"
              textAnchor="middle"
              className="text-[8px] tracking-tight font-medium fill-[#64748B]"
            >
              Score
            </text>
          </g>

          {/* Axis Labels positioned exactly as in reference */}
          <text
            x={cx}
            y={cy - maxR - 14}
            textAnchor="middle"
            className="text-[10px] font-medium fill-[#334155]"
          >
            Statistical
          </text>
          <text
            x={cx}
            y={cy - maxR - 4}
            textAnchor="middle"
            className="text-[10px] font-medium fill-[#334155]"
          >
            Methods
          </text>

          <text
            x={cx + maxR * 1.18}
            y={cy - 20}
            textAnchor="start"
            className="text-[10px] font-medium fill-[#334155]"
          >
            Visualisation
          </text>

          <text
            x={cx + maxR * 1.15}
            y={cy + 42}
            textAnchor="start"
            className="text-[10px] font-medium fill-[#334155]"
          >
            Data Analysis
          </text>

          <text
            x={cx}
            y={cy + maxR + 15}
            textAnchor="middle"
            className="text-[10px] font-medium fill-[#334155]"
          >
            Python &amp;
          </text>
          <text
            x={cx}
            y={cy + maxR + 25}
            textAnchor="middle"
            className="text-[10px] font-medium fill-[#334155]"
          >
            Computing
          </text>

          <text
            x={cx - maxR * 1.18}
            y={cy + 40}
            textAnchor="end"
            className="text-[10px] font-medium fill-[#334155]"
          >
            Data
          </text>
          <text
            x={cx - maxR * 1.18}
            y={cy + 50}
            textAnchor="end"
            className="text-[10px] font-medium fill-[#334155]"
          >
            Quality
          </text>

          <text
            x={cx - maxR * 1.18}
            y={cy - 22}
            textAnchor="end"
            className="text-[10px] font-medium fill-[#334155]"
          >
            Survey
          </text>
          <text
            x={cx - maxR * 1.18}
            y={cy - 12}
            textAnchor="end"
            className="text-[10px] font-medium fill-[#334155]"
          >
            Design
          </text>
        </svg>

        {/* Hovered Skill Tooltip */}
        {hoveredIndex !== null && (
          <div className="absolute top-2 right-2 bg-[#1A2233] text-white text-[10px] px-2.5 py-1 rounded-md shadow-md border border-[#264092]/30">
            {points[hoveredIndex].label}: <span className="font-bold text-[#FFA730]">{points[hoveredIndex].score}%</span>
          </div>
        )}
      </div>

      {/* Footer Link */}
      <div className="pt-2 border-t border-[#F1F5F9]">
        <button
          onClick={onViewDetails}
          className="group inline-flex items-center gap-1.5 text-xs font-semibold text-[#1A2233] hover:text-[#F37023] transition-colors"
        >
          <span>{t.exploreAllCompetencies}</span>
          <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1 text-[#64748B] group-hover:text-[#F37023]" />
        </button>
      </div>
    </div>
  );
}
