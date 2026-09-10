'use client';

import React, { useState } from 'react';
import {
  ShieldCheck,
  CheckCircle2,
  Copy,
  Check,
  ExternalLink,
  BookOpen,
  ArrowRight,
  Clock,
  BarChart,
  Sparkles,
  Search,
} from 'lucide-react';
import Image from 'next/image';
import {
  MOCK_PROCTORED_EVIDENCE,
  RECOMMENDED_COURSES,
  CourseItem,
  TODAY_THOUGHTS,
} from '@/data/mockData';

interface MasteryProofSectionProps {
  onViewEvidence: () => void;
  onSelectCourse: (course: CourseItem) => void;
  onBrowseCourses: () => void;
  onOpenAssistant: (query?: string) => void;
}

export default function MasteryProofSection({
  onViewEvidence,
  onSelectCourse,
  onBrowseCourses,
  onOpenAssistant,
}: MasteryProofSectionProps) {
  const [copiedHash, setCopiedHash] = useState<string | null>(null);
  const [assistantQuery, setAssistantQuery] = useState('');

  const handleCopyHash = (hash: string) => {
    navigator.clipboard.writeText(hash);
    setCopiedHash(hash);
    setTimeout(() => setCopiedHash(null), 2000);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (assistantQuery.trim()) {
      onOpenAssistant(assistantQuery);
      setAssistantQuery('');
    }
  };

  // Select 2 gap-targeted courses
  const gapClosingCourses = RECOMMENDED_COURSES.slice(0, 2);

  const thought = TODAY_THOUGHTS[0];

  return (
    <section className="px-8 pb-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left Column: Cryptographically Verified Mastery Evidence (approx 6 cols) */}
        <div className="lg:col-span-6 bg-white rounded-2xl border border-[#E6DFD3] p-6 sm:p-7 shadow-editorial flex flex-col justify-between">
          <div>
            {/* Header */}
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#E6DFD3]">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[10px] font-mono uppercase font-bold tracking-widest text-[#138808] bg-[#F0FDF4] px-2 py-0.5 rounded border border-[#138808]/20 flex items-center gap-1">
                    <ShieldCheck className="w-3 h-3" />
                    Immutable Audit Trail
                  </span>
                </div>
                <h3 className="text-xl font-bold font-editorial text-[#1A2233]">
                  Cryptographically Verified Mastery
                </h3>
                <p className="text-xs text-[#64748B] mt-0.5 font-sans">
                  Official diagnostic records certified by NSSTA boards with tamper-evident SHA-256 hashes.
                </p>
              </div>

              <button
                onClick={onViewEvidence}
                className="text-xs font-semibold text-[#264092] hover:text-[#1A2F6E] flex items-center gap-1 shrink-0 group pt-1"
              >
                <span>Full Ledger</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
              </button>
            </div>

            {/* List of Latest Verified Proofs */}
            <div className="divide-y divide-[#F1EFEA] pt-1">
              {MOCK_PROCTORED_EVIDENCE.map((item) => (
                <div key={item.id} className="py-3.5 space-y-2 group">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="text-[10px] font-semibold text-[#264092] uppercase tracking-wider block">
                        {item.assessmentDomain}
                      </span>
                      <h4 className="text-xs sm:text-sm font-bold text-[#1A2233] leading-snug group-hover:text-[#264092] transition-colors">
                        {item.title}
                      </h4>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="text-xs sm:text-sm font-bold font-mono text-[#138808] bg-[#F0FDF4] px-2 py-0.5 rounded border border-[#138808]/15">
                        {item.score}% Proctored
                      </span>
                      <span className="text-[10px] text-[#94A3B8] block mt-0.5">
                        {item.status}
                      </span>
                    </div>
                  </div>

                  <p className="text-[11px] text-[#64748B]">
                    <strong className="text-[#475569]">Grounding:</strong> {item.citation}
                  </p>

                  <div className="flex items-center justify-between gap-2 pt-1 text-[10px] font-mono text-[#64748B] bg-[#FBF9F5] px-2.5 py-1.5 rounded-lg border border-[#E6DFD3]/60">
                    <span className="truncate">
                      Hash: <span className="text-[#1A2233]">{item.verificationHash}</span>
                    </span>
                    <button
                      onClick={() => handleCopyHash(item.verificationHash)}
                      className="text-[#264092] hover:text-[#1A2F6E] font-sans font-semibold flex items-center gap-1 shrink-0"
                      title="Copy cryptographic hash"
                    >
                      {copiedHash === item.verificationHash ? (
                        <>
                          <Check className="w-3 h-3 text-[#138808]" />
                          <span className="text-[#138808]">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Passport Link Banner */}
          <div className="mt-4 pt-3.5 border-t border-[#E6DFD3] flex items-center justify-between">
            <div className="text-[11px] text-[#475569]">
              Connected to <strong className="text-[#1A2233]">National Competency Passport</strong> (FRAC v2.4)
            </div>
            <button
              onClick={onViewEvidence}
              className="px-3.5 py-1.5 rounded-lg bg-[#EEF2FB] hover:bg-[#264092] text-[#264092] hover:text-white text-xs font-semibold transition-colors flex items-center gap-1.5"
            >
              <span>Inspect Passport</span>
              <ExternalLink className="w-3 h-3" />
            </button>
          </div>
        </div>

        {/* Right Column: Gap-Closing iGOT Modules & Integrated Thought (approx 6 cols) */}
        <div className="lg:col-span-6 flex flex-col justify-between gap-6">
          {/* Top: Gap-Targeted Learning Modules */}
          <div className="bg-white rounded-2xl border border-[#E6DFD3] p-6 sm:p-7 shadow-editorial flex-1 flex flex-col justify-between">
            <div>
              <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#E6DFD3]">
                <div>
                  <span className="text-[10px] font-mono uppercase font-bold tracking-widest text-[#264092]">
                    Targeted Remediation
                  </span>
                  <h3 className="text-xl font-bold font-editorial text-[#1A2233]">
                    Gap-Closing iGOT Modules
                  </h3>
                  <p className="text-xs text-[#64748B] mt-0.5 font-sans">
                    Accredited courses curated specifically to close your identified competency deltas.
                  </p>
                </div>

                <button
                  onClick={onBrowseCourses}
                  className="text-xs font-semibold text-[#264092] hover:text-[#1A2F6E] flex items-center gap-1 shrink-0 group pt-1"
                >
                  <span>All Courses</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                </button>
              </div>

              {/* 2 Focused Gap-Closing Courses */}
              <div className="space-y-3.5 pt-4">
                {gapClosingCourses.map((course, idx) => (
                  <div
                    key={course.id}
                    onClick={() => onSelectCourse(course)}
                    className="p-3 rounded-xl border border-[#E6DFD3] hover:border-[#264092]/40 bg-[#FCFBF8] hover:bg-white transition-all duration-200 cursor-pointer flex flex-col sm:flex-row gap-3.5 items-start sm:items-center justify-between group shadow-2xs"
                  >
                    <div className="relative w-16 h-16 rounded-lg overflow-hidden bg-[#EAE5DA] shrink-0 border border-[#E6DFD3]">
                      <Image
                        src={course.image}
                        alt={course.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1 flex-wrap">
                        <span className="text-[9px] font-mono uppercase font-bold px-2 py-0.5 rounded bg-[#FFF4EC] text-[#F37023] border border-[#F37023]/20">
                          {idx === 0 ? 'Resolves: -29% Python Gap' : 'Resolves: -18% UN-NQAF Gap'}
                        </span>
                        <span className="text-[10px] text-[#64748B]">
                          {course.accreditation}
                        </span>
                      </div>
                      <h4 className="text-xs sm:text-sm font-bold text-[#1A2233] truncate group-hover:text-[#264092] transition-colors">
                        {course.title}
                      </h4>
                      <div className="flex items-center gap-3 text-[11px] text-[#64748B] mt-1">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {course.duration}
                        </span>
                        <span>·</span>
                        <span className="flex items-center gap-1">
                          <BarChart className="w-3 h-3" />
                          {course.level}
                        </span>
                        <span>·</span>
                        <span className="font-mono text-[#264092] font-semibold">
                          +{course.karmaPoints} Karma
                        </span>
                      </div>
                    </div>

                    <button className="text-xs font-semibold text-[#264092] group-hover:text-[#F37023] shrink-0 flex items-center gap-1">
                      <span>Enroll</span>
                      <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-0.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-[#F1EFEA] flex items-center justify-between text-xs text-[#64748B]">
              <span>Curated in partnership with NSSTA Greater Noida</span>
              <span className="font-mono font-bold text-[#264092]">Mission Karmayogi</span>
            </div>
          </div>

          {/* Bottom: Calm Institutional Thought & Copilot Prompt Bar */}
          <div className="bg-white rounded-2xl border border-[#E6DFD3] p-5 shadow-editorial space-y-4">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-[#EEF2FB] border border-[#264092]/20 flex items-center justify-center text-[#264092] font-editorial font-bold text-xs shrink-0">
                PCM
              </div>
              <div>
                <p className="text-xs font-editorial italic text-[#1A2233] leading-relaxed">
                  {thought.quote}
                </p>
                <div className="mt-1 text-[10px] text-[#64748B] font-mono">
                  {thought.author} · <span className="text-[#264092]">{thought.role}</span>
                </div>
              </div>
            </div>

            {/* Quiet Integrated AI Prompt Bar */}
            <form
              onSubmit={handleSearchSubmit}
              className="relative flex items-center border border-[#E6DFD3] rounded-xl overflow-hidden bg-[#FCFBF8] focus-within:border-[#264092] focus-within:ring-1 focus-within:ring-[#264092] transition-all"
            >
              <Search className="w-4 h-4 text-[#94A3B8] ml-3 shrink-0" />
              <input
                type="text"
                value={assistantQuery}
                onChange={(e) => setAssistantQuery(e.target.value)}
                placeholder="Ask VidyaDhara about sampling, PLFS microdata, or MoSPI manuals..."
                className="w-full py-2.5 px-3 bg-transparent text-xs text-[#1A2233] placeholder-[#94A3B8] focus:outline-none font-sans"
              />
              <button
                type="submit"
                className="mr-1.5 px-3 py-1.5 rounded-lg bg-[#264092] text-white text-[11px] font-semibold hover:bg-[#1A2F6E] transition-colors shrink-0 flex items-center gap-1"
              >
                <Sparkles className="w-3 h-3" />
                <span>Ask AI</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
