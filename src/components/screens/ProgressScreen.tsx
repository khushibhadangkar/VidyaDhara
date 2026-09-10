'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { 
  ArrowLeft, 
  TrendingUp, 
  Award, 
  Download, 
  CheckCircle2, 
  Calendar, 
  ShieldCheck, 
  Sparkles,
  QrCode
} from 'lucide-react';
import { MOCK_OFFICER } from '@/data/mockData';

interface ProgressScreenProps {
  onBack: () => void;
  onViewEvidence?: () => void;
}

export default function ProgressScreen({ onBack, onViewEvidence }: ProgressScreenProps) {
  const [showCertificateModal, setShowCertificateModal] = useState(false);

  const monthlyHistory = [
    { month: 'Oct 2024', score: 42 },
    { month: 'Nov 2024', score: 46 },
    { month: 'Dec 2024', score: 49 },
    { month: 'Jan 2025', score: 53 },
    { month: 'Feb 2025', score: 58 },
    { month: 'Mar 2025', score: 62 },
    { month: 'Apr 2025', score: 67 },
  ];

  return (
    <div className="p-8 space-y-8 max-w-6xl mx-auto">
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
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-[#EEF2FB] border border-[#264092]/20 text-[#264092] text-[10px] font-bold uppercase tracking-wider">
              Cadre Progression &amp; Compliance
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-editorial font-bold text-[#111827] tracking-tight mt-1.5">
            Progress &amp; Capability Growth
          </h1>
          <p className="text-xs sm:text-sm text-[#64748B] mt-1 font-sans">
            Longitudinal competency analytics, 15h continuous learning compliance &amp; SSS-to-ISS promotion trajectory
          </p>
        </div>

        <div className="flex items-center gap-2.5 self-start sm:self-auto flex-wrap">
          {onViewEvidence && (
            <button
              onClick={onViewEvidence}
              className="px-4 py-2.5 rounded-xl bg-[#EEF2FB] hover:bg-[#E2EAF8] text-[#264092] text-xs font-semibold flex items-center gap-2 border border-[#264092]/20 shadow-xs transition-colors"
            >
              <ShieldCheck className="w-4 h-4 text-[#264092]" />
              <span>Mastery &amp; Evidence Log</span>
            </button>
          )}
          <button
            onClick={() => setShowCertificateModal(true)}
            className="px-4 py-2.5 rounded-xl bg-[#264092] hover:bg-[#1A2F6E] text-white text-xs font-semibold flex items-center gap-2 shadow-xs transition-colors"
          >
            <Award className="w-4 h-4 text-[#FFA730]" />
            <span>View Verified Certificate</span>
          </button>
        </div>
      </div>

      {/* Trajectory KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-[#E5E7EB] shadow-xs">
          <span className="text-xs uppercase tracking-wider font-semibold text-[#64748B]">
            Quarterly Competency Velocity
          </span>
          <div className="flex items-baseline gap-2 mt-2">
            <span className="text-4xl font-editorial font-bold text-[#264092]">
              +14%
            </span>
            <span className="text-xs font-medium text-[#64748B]">vs national SSS avg of +6%</span>
          </div>
          <p className="text-xs text-[#64748B] mt-2">
            Highest acceleration in NSS Multi-stage Stratification and Sampling Variance.
          </p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-[#E5E7EB] shadow-xs">
          <span className="text-xs uppercase tracking-wider font-semibold text-[#64748B]">
            Assessments Completed
          </span>
          <div className="flex items-baseline gap-2 mt-2">
            <span className="text-4xl font-editorial font-bold text-[#111827]">
              {MOCK_OFFICER.completedAssessments}
            </span>
            <span className="text-xs font-semibold text-[#264092] bg-[#EEF2FB] px-2.5 py-0.5 rounded-full">
              100% Proctored
            </span>
          </div>
          <p className="text-xs text-[#64748B] mt-2">
            Includes PLFS Round 80 and Annual Survey of Industries (ASI) validation rounds.
          </p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-[#E5E7EB] shadow-xs">
          <span className="text-xs uppercase tracking-wider font-semibold text-[#64748B]">
            Active Learning Investment
          </span>
          <div className="flex items-baseline gap-2 mt-2">
            <span className="text-4xl font-editorial font-bold text-[#111827]">
              {MOCK_OFFICER.learningHoursThisMonth} hrs
            </span>
            <span className="text-xs text-[#64748B]">this month</span>
          </div>
          <p className="text-xs text-[#64748B] mt-2">
            Exceeds the mandatory Mission Karmayogi continuous learning target of 15 hrs.
          </p>
        </div>
      </div>

      {/* Longitudinal Growth Chart in SVG */}
      <div className="bg-white rounded-2xl border border-[#E5E7EB] p-6 shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold font-editorial text-[#111827]">
              12-Month Capability Elevation Curve
            </h3>
            <p className="text-xs text-[#64748B]">
              Progress plotted against Subordinate Statistical Service entry baseline (40%) and ISS threshold (80%).
            </p>
          </div>
          <div className="flex items-center gap-4 text-xs">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-[#264092]" />
              <span className="text-[#334155] font-medium">Officer Score</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-1 bg-[#CBD5E1]" />
              <span className="text-[#94A3B8]">Cadre Baseline</span>
            </div>
          </div>
        </div>

        {/* SVG Graph */}
        <div className="w-full h-64 pt-4 select-none">
          <svg viewBox="0 0 700 200" className="w-full h-full overflow-visible">
            <defs>
              <linearGradient id="areaGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#264092" stopOpacity="0.25" />
                <stop offset="100%" stopColor="#264092" stopOpacity="0.0" />
              </linearGradient>
            </defs>

            {/* Baseline threshold line at 40% (y = 120) */}
            <line x1="50" y1="120" x2="650" y2="120" stroke="#E5E7EB" strokeWidth="1" strokeDasharray="4,4" />
            <text x="655" y="123" className="text-[9px] fill-[#94A3B8]">SSS Entry (40%)</text>

            {/* Target line at 80% (y = 40) */}
            <line x1="50" y1="40" x2="650" y2="40" stroke="#F37023" strokeWidth="1" strokeDasharray="4,4" opacity="0.7" />
            <text x="655" y="43" className="text-[9px] fill-[#F37023] font-semibold">ISS Readiness (80%)</text>

            {/* Path */}
            <path
              d="M 60 116 L 150 108 L 240 102 L 330 94 L 420 84 L 510 76 L 600 66 L 600 160 L 60 160 Z"
              fill="url(#areaGradient)"
            />
            <path
              d="M 60 116 L 150 108 L 240 102 L 330 94 L 420 84 L 510 76 L 600 66"
              fill="none"
              stroke="#264092"
              strokeWidth="2.5"
            />

            {/* Data Dots & Labels */}
            {monthlyHistory.map((pt, i) => {
              const x = 60 + i * 90;
              const y = 200 - pt.score * 2;
              return (
                <g key={i}>
                  <circle cx={x} cy={y} r="4" fill="#FFFFFF" stroke="#264092" strokeWidth="2" />
                  <text x={x} y={y - 10} textAnchor="middle" className="text-[10px] font-bold fill-[#111827]">
                    {pt.score}%
                  </text>
                  <text x={x} y={180} textAnchor="middle" className="text-[10px] fill-[#64748B]">
                    {pt.month}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </div>

      {/* Verified Certificate Modal */}
      {showCertificateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs">
          <div className="bg-[#FAF8F5] rounded-3xl border-2 border-[#D9D3C7] max-w-2xl w-full p-8 shadow-2xl relative space-y-6 animate-in zoom-in-95 duration-200">
            {/* Certificate Header with Emblem */}
            <div className="text-center space-y-2 border-b border-[#E8E4DB] pb-6">
              <div className="relative w-12 h-14 mx-auto">
                <Image
                  src="/assets/emblem.png"
                  alt="National Emblem"
                  fill
                  className="object-contain"
                />
              </div>
              <span className="text-[10px] uppercase tracking-[0.25em] font-bold text-[#7A756C]">
                GOVERNMENT OF INDIA · MoSPI
              </span>
              <h2 className="text-2xl font-editorial font-bold text-[#181816] tracking-tight">
                National Certificate of Statistical Competency
              </h2>
              <p className="text-xs text-[#7A756C] font-serif italic">
                Issued under the authority of National Statistical Systems Training Academy (NSSTA)
              </p>
            </div>

            {/* Recipient */}
            <div className="text-center space-y-1">
              <p className="text-xs text-[#7A756C] uppercase tracking-wider font-semibold">
                This is to officially certify that
              </p>
              <h3 className="text-3xl font-editorial font-bold text-[#181816]">
                {MOCK_OFFICER.name}
              </h3>
              <p className="text-xs text-[#264092] font-semibold">
                {MOCK_OFFICER.title} · {MOCK_OFFICER.cadre}
              </p>
              <p className="text-xs text-[#7A756C] max-w-lg mx-auto pt-2 leading-relaxed">
                has successfully demonstrated proficiency in <strong>Survey Design, Sampling Mathematics, and UN-NQAF Quality Standards</strong> with an evaluated national percentile rank of <strong>{MOCK_OFFICER.peerPercentile}</strong>.
              </p>
            </div>

            {/* Verification Footer */}
            <div className="pt-6 border-t border-[#E8E4DB] flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-lg bg-white p-1 border border-[#D9D3C7] flex items-center justify-center">
                  <QrCode className="w-10 h-10 text-[#181816]" />
                </div>
                <div className="text-left text-[10px] text-[#7A756C]">
                  <p className="font-mono font-bold text-[#181816]">ID: {MOCK_OFFICER.employeeId}</p>
                  <p>Cryptographically Signed</p>
                  <p>Valid through 2028</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => setShowCertificateModal(false)}
                  className="px-4 py-2 rounded-xl border border-[#E8E4DB] text-xs font-semibold text-[#59554E] hover:bg-white transition-colors"
                >
                  Close
                </button>
                <button
                  onClick={() => alert('Certificate downloaded to official government record!')}
                  className="px-4 py-2 rounded-xl bg-[#264092] hover:bg-[#1A2F6E] text-white text-xs font-semibold flex items-center gap-2 shadow-xs transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download Signed PDF</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
