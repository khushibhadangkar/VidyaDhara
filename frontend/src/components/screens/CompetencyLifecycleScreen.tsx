'use client';

import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  ExternalLink,
  Layers,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Workflow,
  AlertTriangle,
  Eye,
  Zap,
  Check,
  Download,
  Copy
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { OFFICIAL_IGOT_AUTH_URL } from '@/data/mockData';

export type LifecycleStep = 1 | 2 | 3 | 4 | 5 | 6 | 7;

export interface StageSummary {
  num: LifecycleStep;
  title: string;
  hindiTitle: string;
  tagline: string;
  whatIsDone: string;
  keyActivities: string[];
  inputs: string;
  outputs: string;
  karmayogiSignificance: string;
}

export const STAGE_SUMMARIES: Record<LifecycleStep, StageSummary> = {
  1: {
    num: 1,
    title: 'Official Profile & Baseline',
    hindiTitle: 'अधिकारी प्रोफ़ाइल एवं संवर्ग मानक',
    tagline: 'Civil Servant Baseline & Role Standards',
    whatIsDone: 'Loads verified civil servant credentials (MoSPI Cadre, Division, Karmayogi ID, Employee ID) and benchmarks baseline competencies against statutory cadre standards (SSS Benchmark 65% vs. ISS Promotion Target 85%).',
    keyActivities: [
      'Retrieving officer identification and service records from the repository',
      'Establishing initial baseline scores across all 6 core MoSPI statistical competencies',
      'Mapping current proficiency to Mission Karmayogi FRAC Levels (Level 1 to 4)',
      'Displaying statutory cadre benchmarks and career advancement readiness',
    ],
    inputs: 'Officer Karmayogi ID, Service Cadre (SSS/ISS), Baseline records',
    outputs: 'Baseline Competency Radar, Cadre Target criteria, Pre-Assessment eligibility',
    karmayogiSignificance: 'Grounds continuous learning strictly in verified role-based requirements under the Rule-to-Role transformation mandate.',
  },
  2: {
    num: 2,
    title: 'Intelligent Assessment',
    hindiTitle: 'बुद्धिमान अनुकूलित मूल्यांकन (गतिशील कठिनाई वृद्धि)',
    tagline: 'Adaptive Diagnostic with Constantly Increasing Difficulty',
    whatIsDone: 'Administers an Intelligent Adaptive Diagnostic Assessment where question difficulty constantly increases with every problem (Foundational Level 1 → Applied Level 2 → Advanced Level 3 → Complex Level 4) using dynamic difficulty escalation (CAT/IRT model) to pinpoint the officer’s exact competency ceiling and cognitive frontiers.',
    keyActivities: [
      'Systematically climbs in cognitive complexity and mathematical depth as mastery is demonstrated',
      'Computerized Adaptive Testing (CAT) probing from basic syntax (colspecs) to vectorized validation, complex variance (DEFF), and axiomatic price indices (Jevons)',
      'Real-time Item Response telemetry recording the exact cognitive ceiling and response vectors',
      'Pinpointing the precise difficulty threshold where performance breaks down into misconceptions for the Skill Gap Engine',
    ],
    inputs: 'Adaptive Cadre Question Bank, Officer’s active responses, Real-time difficulty calibration',
    outputs: 'Pre-intervention score, Cognitive ceiling threshold, Difficulty-indexed response vector',
    karmayogiSignificance: 'Eliminates static one-size-fits-all testing by constantly increasing difficulty to reveal genuine operational failure modes.',
  },
  3: {
    num: 3,
    title: 'Skill Gap Engine',
    hindiTitle: 'कौशल अंतर एवं भ्रांति विश्लेषक',
    tagline: 'Mathematical Gap & Cognitive Misconception Detection',
    whatIsDone: 'Compares assessed diagnostic scores against statutory cadre benchmarks to calculate exact deficit percentages, priority rankings, and specific operational misconceptions.',
    keyActivities: [
      'Calculating mathematical competency deficits: Gap = max(0, Cadre Target - Assessed Score)',
      'Classifying severity: Critical (High Gap ≥ 25%), Moderate (Medium 10%–24%), or Target Met',
      'Identifying Misconception DNA (e.g. read_csv vs read_fwf, manual loops vs vectorized masks, DEFF vs DEFT)',
      'Assigning training priority rankings to ensure high-deficit areas are resolved first',
    ],
    inputs: 'Diagnostic assessment scores, Statutory cadre benchmark targets (65% / 85%)',
    outputs: 'Ranked skill gap breakdown, Criticality badges, Diagnosed misconceptions, Priority intervention index',
    karmayogiSignificance: 'Translates raw assessment scores into actionable, role-specific curriculum priorities for targeted intervention.',
  },
  4: {
    num: 4,
    title: 'Curriculum Mapping',
    hindiTitle: 'पाठ्यचर्या संरेखण एवं सत्यापन',
    tagline: 'Verified iGOT Karmayogi Course Alignment',
    whatIsDone: 'Queries the iGOT Karmayogi course repository to match diagnosed skill gaps and identified misconceptions with verified, accredited training modules.',
    keyActivities: [
      'Automated semantic mapping between diagnosed misconceptions and accredited iGOT courses',
      'Filtering courses by delivery mode: Online Self-Paced (iGOT) vs. In-Person Cohorts (NSSTA / TPAC)',
      'Displaying verified course IDs, estimated hours, competency units, and Karma Points earned',
      'Generating enrollment deep-links into the official iGOT Karmayogi Bharat portal',
    ],
    inputs: 'Ranked skill gaps, Diagnosed misconceptions, Officer cadre track',
    outputs: 'Recommended course list, Karma Point projections, Direct enrollment links',
    karmayogiSignificance: 'Ensures training directly addresses diagnosed cognitive deficits through verified, accredited curriculum.',
  },
  5: {
    num: 5,
    title: 'Phased Learning',
    hindiTitle: 'चरणबद्ध शिक्षण एवं प्रायोगिक कार्य',
    tagline: 'Multi-Phase Pathway with Interactive Labs',
    whatIsDone: 'Structures the officer’s recommended courses into a sequenced 3-phase journey (Foundations → Applied Operations → Advanced Governance) with interactive Python and CAPI labs.',
    keyActivities: [
      'Structuring recommended courses into a logical prerequisite sequence across 3 phases',
      'Tracking module-by-module completion progress and cumulative learning hours',
      'Integrating interactive hands-on coding and microdata simulation exercises',
      'Unlocking post-learning verification once milestone threshold (≥ 75%) is achieved',
    ],
    inputs: 'Mapped curriculum, Prerequisite dependencies, Officer pace preferences',
    outputs: '3-phase milestone tracker, Phase completion metrics, Verification test eligibility',
    karmayogiSignificance: 'Scaffolds learning progressively from foundational concepts to complex official statistical operations.',
  },
  6: {
    num: 6,
    title: 'Verification Assessment',
    hindiTitle: 'सत्यापन मूल्यांकन (उच्च कठिनाई मानक)',
    tagline: 'Mastery Verification at Elevated Difficulty',
    whatIsDone: 'Administers an elevated post-intervention verification assessment focusing specifically on the high-difficulty concepts where previous deficits were diagnosed.',
    keyActivities: [
      'Testing at elevated difficulty (Level 3 and Level 4) to verify genuine mastery beyond baseline syntax',
      'Validating that specific misconceptions diagnosed in Stage 2 have been completely resolved',
      'Applying statutory passing threshold (≥ 75% required for competency advancement)',
      'Providing pedagogical root-cause explanations with official manual citations',
    ],
    inputs: 'Targeted high-difficulty question bank, Resolved misconception targets',
    outputs: 'Verification score, Gap resolution status (Resolved / In Progress), Advancement certification',
    karmayogiSignificance: 'Ensures training resulted in genuine, verifiable operational competence before credentials are upgraded.',
  },
  7: {
    num: 7,
    title: 'Competency Elevation',
    hindiTitle: 'दक्षता उन्नयन एवं साक्ष्य पासपोर्ट',
    tagline: 'Permanent Credential & Audit Hash Minting',
    whatIsDone: 'Permanently updates the civil servant’s competency score, increments their FRAC proficiency level, awards an official Certificate of Competency Advancement, and mints an immutable cryptographic audit hash.',
    keyActivities: [
      'Updating permanent baseline competency scores in the civil service records',
      'Promoting the officer to the next Mission Karmayogi FRAC proficiency level',
      'Generating an official, printable MoSPI Certificate of Competency Advancement',
      'Minting a SHA-256 cryptographic verification hash for tamper-proof auditability',
    ],
    inputs: 'Verified assessment score, Pre-intervention baseline, Statutory framework criteria',
    outputs: 'Updated competency profile, Elevation delta (+%), Printable certificate, Cryptographic audit hash',
    karmayogiSignificance: 'Permanently records validated competency growth in the civil servant’s official career record.',
  },
};

interface CompetencyLifecycleScreenProps {
  onBack: () => void;
  onExploreCourses?: () => void;
  onViewCompetencies?: () => void;
  onViewEvidence?: () => void;
}

export default function CompetencyLifecycleScreen({
  onBack,
  onExploreCourses,
  onViewCompetencies,
  onViewEvidence,
}: CompetencyLifecycleScreenProps) {
  const { t } = useLanguage();

  // Active step (1 to 7)
  const [activeStage, setActiveStage] = useState<LifecycleStep>(1);
  // View mode: 'single' (one stage at a time) or 'all' (all 7 visual references stacked)
  const [viewMode, setViewMode] = useState<'single' | 'all'>('single');
  const [copySuccess, setCopySuccess] = useState<string | null>(null);

  const handleCopyHash = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopySuccess('Verification Hash Copied!');
    setTimeout(() => setCopySuccess(null), 3000);
  };

  const stepsList: { num: LifecycleStep; title: string; sub: string }[] = [
    { num: 1, title: 'Official Profile', sub: 'Baseline & Standards' },
    { num: 2, title: 'Intelligent Assessment', sub: 'Dynamic Difficulty' },
    { num: 3, title: 'Skill Gap Engine', sub: 'Misconception Analysis' },
    { num: 4, title: 'Curriculum Mapping', sub: 'iGOT Alignment' },
    { num: 5, title: 'Phased Learning', sub: '3-Phase Journey' },
    { num: 6, title: 'Verification Assessment', sub: 'Elevated Mastery' },
    { num: 7, title: 'Competency Elevation', sub: 'Evidence Passport' },
  ];

  // Helper to render the Visual Reference Mockup for any given stage
  const renderVisualMockup = (stageNum: LifecycleStep) => {
    switch (stageNum) {
      case 1:
        return (
          <div className="space-y-4">
            {/* Mini Officer Banner */}
            <div className="bg-gradient-to-r from-[#264092] via-[#1F3375] to-[#162553] text-white rounded-2xl p-5 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="px-2.5 py-0.5 rounded-full bg-white/15 text-[10px] font-semibold border border-white/20">
                    Subordinate Statistical Service (SSS)
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#F37023] text-[10px] font-bold">
                    Batch 2021
                  </span>
                  <span className="text-[10px] text-white/70">ID: MOSPI-SSS-2021-0842</span>
                </div>
                <h5 className="text-lg font-bold font-editorial text-white">Ananya Sharma</h5>
                <p className="text-xs text-white/80">
                  Statistical Officer · Field Operations Division (FOD), NSSO · Ministry of Statistics & Programme Implementation
                </p>
                <p className="text-[10px] text-white/60">
                  Station: Regional Office, New Delhi · Karmayogi Portal ID: KMY-GOV-992147
                </p>
              </div>

              <div className="flex items-center gap-3 shrink-0 bg-white/10 p-3 rounded-xl border border-white/15">
                <div className="text-center px-3 border-r border-white/20">
                  <div className="text-xl font-bold text-[#F37023] font-editorial">74%</div>
                  <div className="text-[9px] uppercase font-bold text-white/70">Proficiency</div>
                </div>
                <div className="text-center px-3 border-r border-white/20">
                  <div className="text-xl font-bold text-emerald-400 font-editorial">Top 18%</div>
                  <div className="text-[9px] uppercase font-bold text-white/70">Peer Rank</div>
                </div>
                <div className="text-center px-3">
                  <div className="text-xl font-bold text-amber-300 font-editorial">96%</div>
                  <div className="text-[9px] uppercase font-bold text-white/70">Cadre Target</div>
                </div>
              </div>
            </div>

            {/* Cadre Requirements Notice */}
            <div className="bg-[#FFF4EC] border border-[#F37023]/25 rounded-xl p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-2.5">
                <Workflow className="w-4 h-4 text-[#F37023] shrink-0" />
                <span className="text-xs text-[#1A2233]">
                  <strong>Cadre Requirements:</strong> SSS Benchmark baseline is <strong>65%</strong> · ISS Fast-Track requires <strong>85%</strong>. An automated diagnostic assessment will measure operational baseline.
                </span>
              </div>
              <span className="text-[10px] font-bold text-[#F37023] bg-white px-2.5 py-1 rounded-md border border-[#F37023]/30 shrink-0">
                Diagnostic Assessment Next ➔
              </span>
            </div>

            {/* Baseline Competencies Constellation Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="bg-[#FDFBF7] border border-[#E6DFD3] rounded-xl p-3.5 space-y-2">
                <div className="flex justify-between items-center text-[10px]">
                  <span className="font-bold text-[#264092]">Python & Computing</span>
                  <span className="text-red-600 font-bold bg-red-50 px-2 py-0.5 rounded border border-red-200">
                    Deficit
                  </span>
                </div>
                <div className="flex justify-between text-xs text-[#64748B]">
                  <span>Baseline: <strong className="text-[#1A2233]">48%</strong></span>
                  <span>Target: <strong className="text-[#264092]">85%</strong></span>
                </div>
                <div className="w-full h-1.5 bg-[#EEF2F6] rounded-full overflow-hidden">
                  <div className="h-full bg-red-500 rounded-full" style={{ width: '48%' }} />
                </div>
              </div>

              <div className="bg-[#FDFBF7] border border-[#E6DFD3] rounded-xl p-3.5 space-y-2">
                <div className="flex justify-between items-center text-[10px]">
                  <span className="font-bold text-[#264092]">National Accounts & GVA</span>
                  <span className="text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                    Target Met
                  </span>
                </div>
                <div className="flex justify-between text-xs text-[#64748B]">
                  <span>Baseline: <strong className="text-[#1A2233]">82%</strong></span>
                  <span>Target: <strong className="text-[#264092]">85%</strong></span>
                </div>
                <div className="w-full h-1.5 bg-[#EEF2F6] rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-500 rounded-full" style={{ width: '82%' }} />
                </div>
              </div>

              <div className="bg-[#FDFBF7] border border-[#E6DFD3] rounded-xl p-3.5 space-y-2">
                <div className="flex justify-between items-center text-[10px]">
                  <span className="font-bold text-[#264092]">Sample Survey Design</span>
                  <span className="text-amber-700 font-bold bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                    Moderate
                  </span>
                </div>
                <div className="flex justify-between text-xs text-[#64748B]">
                  <span>Baseline: <strong className="text-[#1A2233]">71%</strong></span>
                  <span>Target: <strong className="text-[#264092]">85%</strong></span>
                </div>
                <div className="w-full h-1.5 bg-[#EEF2F6] rounded-full overflow-hidden">
                  <div className="h-full bg-[#264092] rounded-full" style={{ width: '71%' }} />
                </div>
              </div>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-4">
            {/* Header with Palette & Timer */}
            <div className="flex items-center justify-between pb-3 border-b border-[#F1F5F9] gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#F37023] bg-[#FFF4EC] px-2.5 py-0.5 rounded-full border border-[#F37023]/25">
                    Stage 2: Intelligent Pre-Assessment
                  </span>
                  <span className="text-[10px] font-bold text-[#264092] bg-[#EEF2FB] px-2 py-0.5 rounded-full flex items-center gap-1">
                    <Zap className="w-3 h-3 text-[#F37023]" /> Dynamic Difficulty Escalation (CAT / IRT)
                  </span>
                </div>
                <h5 className="text-sm font-bold text-[#1A2233] mt-1">
                  Computerized Adaptive Testing (CAT) Engine
                </h5>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <span className="text-xs font-mono font-bold text-[#64748B] bg-[#F1F5F9] px-2.5 py-1 rounded-lg flex items-center gap-1">
                  <Clock className="w-3 h-3 text-[#F37023]" /> 12:45
                </span>
                <div className="flex items-center gap-1">
                  <span className="w-6 h-6 rounded-md bg-[#264092] text-white text-[10px] font-bold flex items-center justify-center" title="Q1: Level 1 (45%)">1</span>
                  <span className="w-6 h-6 rounded-md bg-[#F37023] text-white text-[10px] font-bold flex items-center justify-center scale-105" title="Q2: Level 2 (62%) - Active">2</span>
                  <span className="w-6 h-6 rounded-md bg-[#EEF2FB] text-[#264092] text-[10px] font-bold flex items-center justify-center" title="Q3: Level 3 (78%)">3</span>
                  <span className="w-6 h-6 rounded-md bg-[#EEF2FB] text-[#264092] text-[10px] font-bold flex items-center justify-center" title="Q4: Level 3+ (86%)">4</span>
                  <span className="w-6 h-6 rounded-md bg-[#EEF2FB] text-[#264092] text-[10px] font-bold flex items-center justify-center" title="Q5: Level 4 (94%)">5</span>
                </div>
              </div>
            </div>

            {/* Dynamic Difficulty Progression Bar */}
            <div className="bg-[#FAF8F5] border border-[#E6DFD3] rounded-xl p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-[#F37023]" />
                <span className="font-bold text-[#1A2233]">Dynamic Difficulty Escalation:</span>
                <span className="text-[#264092] font-semibold font-mono text-[11px]">Q1 (45%) → Q2 (62%) → Q3 (78%) → Q4 (86%) → Q5 (94%)</span>
              </div>
              <span className="text-[10px] font-bold text-[#0D6B3C] bg-[#EBF7ED] px-2.5 py-0.5 rounded shrink-0">
                Adaptive IRT Active
              </span>
            </div>

            {/* Question Card Simulator */}
            <div className="bg-[#FDFBF7] border border-[#E6DFD3] rounded-xl p-4 space-y-3">
              <div className="flex justify-between items-center text-xs">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-[#264092] bg-[#EEF2FB] px-2 py-0.5 rounded-md">
                    Microdata Ingestion
                  </span>
                  <span className="text-[#0D6B3C] font-bold bg-[#EBF7ED] px-2 py-0.5 rounded">
                    Level 1: Foundational (45%)
                  </span>
                </div>
                <span className="text-[#F37023] font-bold flex items-center gap-1 text-[11px]">
                  <span>Escalating to Level 2 (62%)</span>
                  <ArrowRight className="w-3 h-3" />
                </span>
              </div>
              <p className="text-xs sm:text-sm font-semibold text-[#1A2233]">
                When loading NSS 78th round fixed-width microdata into Python pandas, which function correctly parses column offsets defined in the MoSPI data layout?
              </p>

              {/* Radio Choices */}
              <div className="space-y-2 text-xs">
                <div className="p-2.5 rounded-lg border border-[#E2E8F0] bg-white flex items-center gap-2.5 text-[#475569]">
                  <span className="w-5 h-5 rounded-full border border-[#CBD5E1] flex items-center justify-center text-[10px] font-bold">A</span>
                  <span>pd.read_csv(data_path, delimiter=&apos;\t&apos;)</span>
                </div>
                <div className="p-2.5 rounded-lg border-2 border-[#264092] bg-[#EEF2FB]/50 flex items-center gap-2.5 text-[#264092] font-semibold">
                  <span className="w-5 h-5 rounded-full bg-[#264092] text-white flex items-center justify-center text-[10px] font-bold">B</span>
                  <span>pd.read_fwf(data_path, colspecs=col_specs)</span>
                  <span className="ml-auto text-[10px] bg-[#264092] text-white px-2 py-0.5 rounded">Selected</span>
                </div>
                <div className="p-2.5 rounded-lg border border-[#E2E8F0] bg-white flex items-center gap-2.5 text-[#475569]">
                  <span className="w-5 h-5 rounded-full border border-[#CBD5E1] flex items-center justify-center text-[10px] font-bold">C</span>
                  <span>pd.read_table(data_path, fixed_width=True)</span>
                </div>
              </div>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-4">
            {/* Deficit Banner */}
            <div className="bg-gradient-to-r from-red-600 via-rose-600 to-amber-600 text-white rounded-2xl p-5 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <span className="px-2.5 py-0.5 rounded-full bg-white/20 text-[9px] font-bold uppercase tracking-wider">
                  Diagnosis: High Criticality Gap
                </span>
                <h5 className="text-lg font-bold font-editorial text-white">
                  Skill Gap Identified: Python & Modern Statistical Computing
                </h5>
                <p className="text-xs text-white/90">
                  Cadre Target: 85% · Diagnostic Score: 38% · Deficit: -47%
                </p>
              </div>
              <div className="bg-white/15 p-3 rounded-xl border border-white/20 text-center shrink-0">
                <div className="text-2xl sm:text-3xl font-bold font-editorial text-white">-47%</div>
                <div className="text-[9px] uppercase font-bold text-white/80">Deficit Gap</div>
              </div>
            </div>

            {/* Diagnosed Misconception Analysis */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-[#FFF5F5] border border-red-200 rounded-2xl p-4 space-y-2">
                <span className="text-xs font-bold text-red-800 uppercase tracking-wider flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4 text-red-600" /> Diagnosed Misconceptions:
                </span>
                <div className="text-xs text-red-700 space-y-1.5 bg-white p-3 rounded-xl border border-red-100">
                  <div className="font-medium">• Attempting pd.read_csv on fixed-width data without parsing colspecs</div>
                  <div className="font-medium">• Iterating with Python for-loops instead of vectorized boolean masks</div>
                  <div className="font-medium">• Conflating Design Effect (DEFF) with Design Factor (DEFT) in survey variance</div>
                </div>
              </div>

              <div className="bg-[#FDFBF7] border border-[#E6DFD3] rounded-2xl p-4 space-y-2">
                <span className="text-xs font-bold text-[#264092] uppercase tracking-wider flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-[#F37023]" /> Priority Intervention Queue:
                </span>
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between items-center p-2 rounded-lg bg-red-50 text-red-800 border border-red-200">
                    <span>1. Python Microdata Ingestion (Fixed-Width Parsing)</span>
                    <strong className="font-bold">High (Priority #1)</strong>
                  </div>
                  <div className="flex justify-between items-center p-2 rounded-lg bg-amber-50 text-amber-800 border border-amber-200">
                    <span>2. Complex Survey Variance & DEFF Calculations</span>
                    <strong className="font-bold">Medium (Priority #2)</strong>
                  </div>
                  <div className="flex justify-between items-center p-2 rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-200">
                    <span>3. UN-NQAF Quality Audit Protocol</span>
                    <strong className="font-bold">Normal (Priority #3)</strong>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-[#F1F5F9]">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#264092] bg-[#EEF2FB] px-2.5 py-0.5 rounded-full">
                  Verified Curriculum Alignment
                </span>
                <h5 className="text-sm font-bold text-[#1A2233] mt-1">
                  iGOT Karmayogi Course Alignment (3 Courses Mapped · +95 Karma Pts)
                </h5>
              </div>
            </div>

            {/* Course Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-[#FDFBF7] border border-[#E6DFD3] rounded-2xl p-4 space-y-3 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold bg-[#EEF2FB] text-[#264092] px-2.5 py-1 rounded-md">
                      iGOT-CRS-9104
                    </span>
                    <span className="text-xs font-bold text-[#F37023] bg-[#FFF4EC] px-2.5 py-0.5 rounded-full border border-[#F37023]/20">
                      +45 Pts · 12h
                    </span>
                  </div>
                  <h6 className="text-sm font-bold text-[#1A2233]">
                    Advanced Python Microdata Processing for NSS Survey Analysts
                  </h6>
                  <p className="text-xs text-[#64748B] leading-relaxed">
                    Target: Python & Modern Statistical Computing · Direct resolution for read_fwf, memory chunking, and CAPI validation.
                  </p>
                </div>
                <div className="pt-3 border-t border-[#F1F5F9] flex justify-between items-center text-xs">
                  <span className="text-emerald-700 font-bold flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Enrolled in iGOT
                  </span>
                  <a
                    href={OFFICIAL_IGOT_AUTH_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#264092] hover:text-[#F37023] flex items-center gap-1 transition-colors"
                  >
                    <span>Open on iGOT</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>

              <div className="bg-[#FDFBF7] border border-[#E6DFD3] rounded-2xl p-4 space-y-3 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold bg-[#EEF2FB] text-[#264092] px-2.5 py-1 rounded-md">
                      iGOT-CRS-8841
                    </span>
                    <span className="text-xs font-bold text-[#F37023] bg-[#FFF4EC] px-2.5 py-0.5 rounded-full border border-[#F37023]/20">
                      +30 Pts · 8h
                    </span>
                  </div>
                  <h6 className="text-sm font-bold text-[#1A2233]">
                    Statistical Disclosures & Microdata Privacy Standards
                  </h6>
                  <p className="text-xs text-[#64748B] leading-relaxed">
                    Target: Microdata Privacy & Governance · Cell suppression algorithms and UN-NQAF compliance.
                  </p>
                </div>
                <div className="pt-3 border-t border-[#F1F5F9] flex justify-between items-center text-xs">
                  <span className="text-[#64748B]">Available for Enrollment</span>
                  <a
                    href={OFFICIAL_IGOT_AUTH_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#264092] hover:text-[#F37023] flex items-center gap-1 transition-colors"
                  >
                    <span>Open on iGOT</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        );

      case 5:
        return (
          <div className="space-y-4">
            {/* Header with Progress Bar */}
            <div className="bg-[#FDFBF7] border border-[#E6DFD3] rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#F37023] bg-[#FFF4EC] px-2.5 py-0.5 rounded-full">
                  Phased Curriculum
                </span>
                <h5 className="text-sm font-bold text-[#1A2233] mt-1">
                  Mastery Pathway: Python for Official Statistics
                </h5>
                <p className="text-xs text-[#64748B]">
                  4 of 6 Modules Completed (67% Overall Progress)
                </p>
              </div>
              <div className="w-full sm:w-48 space-y-1">
                <div className="flex justify-between text-xs font-bold text-[#1A2233]">
                  <span>Progress</span>
                  <span className="text-[#264092]">67%</span>
                </div>
                <div className="w-full h-2 bg-[#EEF2F6] rounded-full overflow-hidden">
                  <div className="h-full bg-[#264092] rounded-full" style={{ width: '67%' }} />
                </div>
              </div>
            </div>

            {/* 3 Phases Timeline */}
            <div className="space-y-2.5 text-xs">
              <div className="bg-white border border-[#E2E8F0] p-3.5 rounded-xl flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-7 h-7 rounded-full bg-emerald-600 text-white flex items-center justify-center text-xs font-bold">
                    ✓
                  </div>
                  <div>
                    <span className="font-bold text-[#1A2233] block">Phase 1: Foundations of Large-Scale Microdata Ingestion</span>
                    <span className="text-[11px] text-[#64748B]">read_fwf, byte offsets, memory chunking</span>
                  </div>
                </div>
                <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                  Completed (2/2)
                </span>
              </div>

              <div className="bg-white border-2 border-[#264092] p-3.5 rounded-xl flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-7 h-7 rounded-full bg-[#264092] text-white flex items-center justify-center text-xs font-bold">
                    2
                  </div>
                  <div>
                    <span className="font-bold text-[#264092] block">Phase 2: Vectorized Operations & Validation Rules</span>
                    <span className="text-[11px] text-[#64748B]">Interactive Lab: Cleaning NSS 78th Round Microdata</span>
                  </div>
                </div>
                <span className="text-[10px] font-bold text-[#264092] bg-[#EEF2FB] px-2.5 py-1 rounded-full">
                  In Progress (1/2)
                </span>
              </div>

              <div className="bg-white border border-[#E2E8F0] p-3.5 rounded-xl flex items-center justify-between gap-3 opacity-60">
                <div className="flex items-center gap-3">
                  <div className="w-7 h-7 rounded-full bg-[#E2E8F0] text-[#64748B] flex items-center justify-center text-xs font-bold">
                    3
                  </div>
                  <div>
                    <span className="font-bold text-[#64748B] block">Phase 3: Microdata Governance & Suppression</span>
                    <span className="text-[11px] text-[#94A3B8]">Secondary cell suppression and perturbation</span>
                  </div>
                </div>
                <span className="text-[10px] font-bold text-[#64748B] bg-[#F1F5F9] px-2.5 py-1 rounded-full">
                  Locked
                </span>
              </div>
            </div>
          </div>
        );

      case 6:
        return (
          <div className="space-y-4">
            {/* Score & Mastery Banner */}
            <div className="bg-white border border-emerald-300 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs">
              <div>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold uppercase tracking-wider">
                  Score: 92% · Mastery Verified ✓
                </span>
                <h5 className="text-sm font-bold text-[#1A2233] mt-1">
                  Post-Intervention Verification Assessment (High-Difficulty Mastery Verified)
                </h5>
              </div>
              <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-lg border border-emerald-200 shrink-0">
                Threshold: ≥ 75% Met
              </span>
            </div>

            {/* Question & Code Verification Preview */}
            <div className="bg-[#FDFBF7] border border-[#E6DFD3] rounded-2xl p-4 space-y-3">
              <div className="flex justify-between items-center text-xs">
                <span className="font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded border border-emerald-200">
                  ✓ Verified: Microdata Ingestion at Level 3
                </span>
                <span className="text-[#64748B] text-[11px]">Official Citation: MoSPI NSS 78th Handbook</span>
              </div>

              {/* Code Snippet Box */}
              <div className="bg-[#0D1117] text-emerald-400 p-3.5 rounded-xl font-mono text-xs overflow-x-auto space-y-1">
                <div className="text-slate-400"># Verified MoSPI NSS fixed-width ingestion</div>
                <div>import pandas as pd</div>
                <div>colspecs = [(0, 3), (3, 8), (8, 16), (16, 24)]</div>
                <div>df = pd.read_fwf(&apos;nss_78_survey.dat&apos;, colspecs=colspecs)</div>
              </div>

              <div className="bg-emerald-50/80 p-3 rounded-xl border border-emerald-200 text-xs text-emerald-900 leading-relaxed">
                <strong>Pedagogical Root Cause:</strong> read_fwf directly accepts colspecs tuples matching MoSPI record formats without data truncation or memory leaks.
              </div>
            </div>
          </div>
        );

      case 7:
        return (
          <div className="space-y-4">
            {/* Header with Hash */}
            <div className="bg-gradient-to-r from-emerald-600 via-teal-600 to-[#264092] text-white rounded-2xl p-5 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <span className="px-2.5 py-0.5 rounded-full bg-white/20 text-[9px] font-bold uppercase tracking-wider">
                  Permanent Competency Elevation
                </span>
                <h5 className="text-lg font-bold font-editorial text-white">
                  Evidence Passport Minted · Level 3 Practitioner
                </h5>
                <div className="inline-flex items-center gap-2 font-mono text-xs text-amber-300 bg-white/10 px-3 py-1 rounded-md">
                  <ShieldCheck className="w-4 h-4 text-amber-400" />
                  <span>Audit Hash: VD-KMY-2026-0842-57CB4935</span>
                </div>
              </div>
              <div className="bg-white/15 p-3 rounded-xl border border-white/20 text-center shrink-0">
                <div className="text-2xl font-bold font-editorial text-white">+12% Growth</div>
                <div className="text-[10px] uppercase font-bold text-white/80">74% → 86%</div>
              </div>
            </div>

            {/* Official Certificate Card */}
            <div className="bg-white border-2 border-[#264092]/30 rounded-2xl p-6 shadow-xs text-center space-y-3 bg-[#FDFBF7]">
              <div className="flex justify-between items-center text-xs text-[#64748B] border-b border-[#E6DFD3] pb-2.5">
                <span className="font-bold text-[#264092]">Government of India · MoSPI</span>
                <span className="font-mono">NSSTA-KMY-2026-9041</span>
              </div>
              <div className="w-10 h-10 rounded-full bg-[#FFF4EC] text-[#F37023] flex items-center justify-center mx-auto border border-[#F37023]/30">
                <Award className="w-6 h-6" />
              </div>
              <h6 className="text-base font-bold font-editorial text-[#1A2233]">
                Certificate of Competency Advancement
              </h6>
              <p className="text-xs text-[#475569] max-w-lg mx-auto leading-relaxed">
                Awarded to <strong>Ananya Sharma</strong>, Statistical Officer, SSS, for verified operational mastery in <strong>Python & Modern Statistical Computing</strong> under Mission Karmayogi.
              </p>
              <div className="pt-3 border-t border-[#E6DFD3] flex justify-between items-center text-xs">
                <span className="text-emerald-700 font-bold">Official Verified Credential</span>
                <span className="text-[#64748B]">Director, NSSTA</span>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="p-6 md:p-8 space-y-6 max-w-[1536px] mx-auto min-h-screen font-sans">
      {/* Top Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-[#E2E8F0]">
        <div>
          <button
            onClick={onBack}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#64748B] hover:text-[#264092] mb-2 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{t.backToOverview}</span>
          </button>
          <div className="flex items-center gap-2 flex-wrap">
            <span className="px-2.5 py-0.5 rounded-full bg-[#EEF2FB] text-[#264092] text-[10px] font-bold uppercase tracking-wider border border-[#264092]/20">
              Mission Karmayogi Bharat
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-[#FFF4EC] text-[#F37023] text-[10px] font-bold uppercase tracking-wider border border-[#F37023]/20">
              FRAC Competency Framework
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-editorial font-bold text-[#1A2233] tracking-tight mt-1.5">
            Competency Development Lifecycle
          </h1>
          <p className="text-xs sm:text-sm text-[#64748B] font-sans mt-1">
            Visual Reference Guide for all 7 statutory stages under Mission Karmayogi and MoSPI FRAC framework.
          </p>
        </div>

        {/* View Mode Toggle: Active Stage vs View All */}
        <div className="flex items-center gap-3">
          <div className="bg-[#FAF8F5] p-1 rounded-xl border border-[#E6DFD3] flex items-center text-xs font-semibold">
            <button
              onClick={() => setViewMode('single')}
              className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                viewMode === 'single'
                  ? 'bg-[#264092] text-white shadow-xs'
                  : 'text-[#64748B] hover:text-[#1A2233]'
              }`}
            >
              Stage {activeStage} Visual Reference
            </button>
            <button
              onClick={() => setViewMode('all')}
              className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                viewMode === 'all'
                  ? 'bg-[#264092] text-white shadow-xs'
                  : 'text-[#64748B] hover:text-[#1A2233]'
              }`}
            >
              View All 7 Stages
            </button>
          </div>
        </div>
      </div>

      {/* 7-Stage Horizontal Stepper Bar */}
      <div className="bg-white rounded-2xl border border-[#E6DFD3] p-4 shadow-editorial overflow-x-auto space-y-3">
        <div className="flex items-center justify-between text-xs text-[#64748B] px-1">
          <span className="font-semibold text-[#1A2233] flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-[#F37023]" />
            Continuous 7-Stage Pipeline
          </span>
          <span className="text-xs text-[#64748B]">
            Stage {activeStage} of 7: <strong className="text-[#264092]">{STAGE_SUMMARIES[activeStage]?.title}</strong>
          </span>
        </div>

        <div className="flex items-center min-w-[960px] justify-between relative pt-1 pb-2">
          {stepsList.map((step, idx) => {
            const isActive = activeStage === step.num;

            return (
              <React.Fragment key={step.num}>
                {/* Step Node */}
                <div
                  className="flex flex-col items-center text-center group transition-all duration-200 z-10 cursor-pointer"
                  onClick={() => {
                    setActiveStage(step.num);
                    if (viewMode === 'all') setViewMode('single');
                  }}
                >
                  <button
                    type="button"
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-xs transition-all duration-300 shadow-xs cursor-pointer ${
                      isActive
                        ? 'bg-[#F37023] text-white ring-4 ring-[#F37023]/25 scale-110 shadow-md'
                        : 'bg-[#FAF8F5] text-[#264092] border border-[#E6DFD3] group-hover:border-[#264092]/50'
                    }`}
                  >
                    {step.num}
                  </button>

                  <span
                    className={`text-xs font-bold mt-2 truncate max-w-[130px] ${
                      isActive ? 'text-[#F37023]' : 'text-[#64748B] group-hover:text-[#264092]'
                    }`}
                  >
                    {step.title}
                  </span>

                  <span className="text-[10px] text-[#94A3B8] font-medium hidden sm:block max-w-[130px] truncate">
                    {step.sub}
                  </span>
                </div>

                {/* Connecting Line */}
                {idx < stepsList.length - 1 && (
                  <div className="flex-1 h-0.5 mx-2 bg-[#E6DFD3] relative overflow-hidden -mt-6">
                    <div
                      className={`h-full transition-all duration-500 ${
                        activeStage > step.num ? 'bg-[#264092] w-full' : 'w-0'
                      }`}
                    />
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>

      {/* ========================================================================= */}
      {/* VISUAL REFERENCES CONTENT                                                 */}
      {/* ========================================================================= */}
      
      {/* MODE 1: SINGLE STAGE VISUAL REFERENCE */}
      {viewMode === 'single' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          <div className="bg-[#FAF8F5] border border-[#E6DFD3] rounded-3xl p-6 shadow-sm space-y-6">
            
            {/* Visual Reference Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E6DFD3]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-[#264092] text-white flex items-center justify-center shadow-xs">
                  <Eye className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#FFF4EC] text-[#F37023] text-xs font-bold uppercase tracking-wider border border-[#F37023]/25">
                      Visual Reference {activeStage}/7
                    </span>
                    <h3 className="text-lg font-bold text-[#1A2233]">
                      Stage {activeStage}: {STAGE_SUMMARIES[activeStage].title}
                    </h3>
                  </div>
                  <p className="text-xs text-[#64748B] mt-0.5">
                    {STAGE_SUMMARIES[activeStage].tagline} · Hindi: {STAGE_SUMMARIES[activeStage].hindiTitle}
                  </p>
                </div>
              </div>

              {/* Prev / Next Navigation Controls */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setActiveStage((prev) => (prev > 1 ? ((prev - 1) as LifecycleStep) : 1))}
                  disabled={activeStage === 1}
                  className={`px-3.5 py-1.5 rounded-xl border text-xs font-semibold flex items-center gap-1.5 transition-colors ${
                    activeStage === 1
                      ? 'border-[#E2E8F0] text-[#94A3B8] opacity-50 cursor-not-allowed'
                      : 'border-[#264092] text-[#264092] hover:bg-[#EEF2FB] cursor-pointer'
                  }`}
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Previous</span>
                </button>

                <button
                  onClick={() => setActiveStage((prev) => (prev < 7 ? ((prev + 1) as LifecycleStep) : 7))}
                  disabled={activeStage === 7}
                  className={`px-4 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 shadow-xs transition-all ${
                    activeStage === 7
                      ? 'bg-slate-300 text-slate-500 opacity-50 cursor-not-allowed'
                      : 'bg-[#264092] hover:bg-[#1F3375] text-white cursor-pointer'
                  }`}
                >
                  <span>Next Stage</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* The Visual Mockup Component */}
            <div className="bg-white rounded-2xl border border-[#E2E8F0] p-6 shadow-xs">
              {renderVisualMockup(activeStage)}
            </div>

            {/* Stage Specifications: What is done, Inputs, Outputs, Significance */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 text-xs">
              <div className="bg-white p-4 rounded-xl border border-[#E6DFD3] space-y-1.5">
                <span className="font-bold text-[#264092] uppercase tracking-wider text-[10px] block">
                  📋 What Is Accomplished
                </span>
                <p className="text-[#475569] leading-relaxed">
                  {STAGE_SUMMARIES[activeStage].whatIsDone}
                </p>
              </div>

              <div className="bg-white p-4 rounded-xl border border-[#E6DFD3] space-y-1.5">
                <span className="font-bold text-[#F37023] uppercase tracking-wider text-[10px] block">
                  📥 Inputs &amp; Outputs
                </span>
                <div className="space-y-1 text-[#475569]">
                  <div><strong>Inputs:</strong> {STAGE_SUMMARIES[activeStage].inputs}</div>
                  <div><strong>Outputs:</strong> {STAGE_SUMMARIES[activeStage].outputs}</div>
                </div>
              </div>

              <div className="bg-white p-4 rounded-xl border border-[#E6DFD3] space-y-1.5">
                <span className="font-bold text-emerald-700 uppercase tracking-wider text-[10px] block">
                  🏛️ Karmayogi Rule-to-Role Mandate
                </span>
                <p className="text-[#475569] leading-relaxed">
                  {STAGE_SUMMARIES[activeStage].karmayogiSignificance}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODE 2: VIEW ALL 7 STAGES SEQUENTIALLY */}
      {viewMode === 'all' && (
        <div className="space-y-8 animate-in fade-in duration-200">
          {stepsList.map((step) => (
            <div
              key={step.num}
              className="bg-[#FAF8F5] border border-[#E6DFD3] rounded-3xl p-6 shadow-sm space-y-5"
            >
              {/* Header */}
              <div className="flex items-center justify-between pb-3 border-b border-[#E6DFD3]">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-[#264092] text-white flex items-center justify-center font-bold text-xs">
                    {step.num}
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#1A2233]">
                      Stage {step.num}: {STAGE_SUMMARIES[step.num].title}
                    </h3>
                    <p className="text-xs text-[#64748B]">
                      {STAGE_SUMMARIES[step.num].tagline}
                    </p>
                  </div>
                </div>

                <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-[#FFF4EC] text-[#F37023] border border-[#F37023]/25">
                  Visual Reference
                </span>
              </div>

              {/* Mockup */}
              <div className="bg-white rounded-2xl border border-[#E2E8F0] p-6 shadow-xs">
                {renderVisualMockup(step.num)}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
