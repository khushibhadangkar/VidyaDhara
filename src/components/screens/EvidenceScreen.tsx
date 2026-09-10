'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { 
  ArrowLeft, 
  ShieldCheck, 
  Award, 
  CheckCircle2, 
  Clock, 
  FileText, 
  QrCode, 
  ExternalLink, 
  Download, 
  Copy, 
  Check, 
  Lock,
  Sparkles,
  ChevronRight,
  TrendingUp,
  Layers
} from 'lucide-react';
import { 
  MOCK_OFFICER, 
  MOCK_MASTERY_ITEMS, 
  MOCK_PROCTORED_EVIDENCE, 
  MOCK_FIELD_EVIDENCE,
  MasteryCompetency,
  ProctoredAssessmentEvidence
} from '@/data/mockData';

interface EvidenceScreenProps {
  onBack: () => void;
  onExploreCourse?: (courseId: string) => void;
  onStartAssessment?: () => void;
}

export default function EvidenceScreen({ onBack, onExploreCourse, onStartAssessment }: EvidenceScreenProps) {
  const [activeTab, setActiveTab] = useState<'mastery' | 'evidence'>('mastery');
  const [copiedHash, setCopiedHash] = useState<string | null>(null);
  const [showCertificateModal, setShowCertificateModal] = useState(false);
  const [selectedAssessmentForCert, setSelectedAssessmentForCert] = useState<ProctoredAssessmentEvidence | null>(null);

  const handleCopyHash = (hash: string) => {
    navigator.clipboard.writeText(hash);
    setCopiedHash(hash);
    setTimeout(() => setCopiedHash(null), 2000);
  };

  return (
    <div className="p-8 space-y-8 max-w-7xl mx-auto">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E6DFD3]">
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
              iGOT Karmayogi Competency Repository
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-[#EBF7ED] border border-[#138808]/25 text-[#0D6B3C] text-[10px] font-bold uppercase tracking-wider flex items-center gap-1">
              <ShieldCheck className="w-3 h-3 text-[#138808]" />
              DoPT &amp; MoSPI Verified
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-editorial font-bold text-[#1A2233] tracking-tight mt-1.5">
            Mastery &amp; Evidence
          </h1>
          <p className="text-xs sm:text-sm text-[#64748B] mt-1 font-sans">
            Cryptographic proof of competence, proctored diagnostics, and field survey audits under Mission Karmayogi
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowCertificateModal(true)}
            className="px-4 py-2.5 rounded-xl bg-[#264092] hover:bg-[#1A2F6E] text-white text-xs font-semibold flex items-center gap-2 shadow-xs transition-colors"
          >
            <Award className="w-4 h-4 text-[#FFA730]" />
            <span>National Competency Passport</span>
          </button>
        </div>
      </div>

      {/* Officer Credential Passport Summary Banner */}
      <div className="bg-white rounded-2xl border border-[#E6DFD3] p-6 shadow-editorial relative overflow-hidden">
        <div className="absolute top-0 right-0 w-48 h-full opacity-5 pointer-events-none">
          <Image
            src="/assets/emblem.png"
            alt="National Emblem Watermark"
            fill
            className="object-contain object-right"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* Officer Identity & Status */}
          <div className="lg:col-span-6 flex items-start gap-4">
            <div className="w-16 h-16 rounded-2xl bg-[#EEF2FB] border border-[#264092]/20 flex items-center justify-center text-[#264092] font-editorial font-bold text-2xl shadow-xs shrink-0">
              AS
            </div>
            <div className="space-y-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="text-lg font-bold text-[#1A2233] font-editorial truncate">
                  {MOCK_OFFICER.name}
                </h2>
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#EBF7ED] text-[#0D6B3C] border border-[#138808]/20 flex items-center gap-1">
                  <CheckCircle2 className="w-2.5 h-2.5" />
                  Verified Officer
                </span>
              </div>
              <p className="text-xs text-[#64748B]">
                {MOCK_OFFICER.title} · {MOCK_OFFICER.cadre} (Batch {MOCK_OFFICER.batch})
              </p>
              <div className="flex items-center gap-3 pt-1 text-xs">
                <span className="font-mono font-bold text-[#264092] bg-[#EEF2FB] px-2 py-0.5 rounded text-[11px]">
                  {MOCK_OFFICER.karmayogiId}
                </span>
                <span className="text-[#64748B] text-[11px]">
                  Station: {MOCK_OFFICER.station}
                </span>
              </div>
            </div>
          </div>

          {/* 3 Core Metric Badges */}
          <div className="lg:col-span-6 grid grid-cols-3 gap-3 border-t lg:border-t-0 lg:border-l border-[#F1F5F9] pt-4 lg:pt-0 lg:pl-6">
            <div className="space-y-0.5">
              <span className="text-[10px] uppercase font-bold tracking-wider text-[#64748B] block">
                Mastery Level
              </span>
              <p className="text-2xl font-bold font-editorial text-[#264092]">
                Level 3
              </p>
              <p className="text-[10px] text-[#0D6B3C] font-semibold">
                Autonomous Practitioner
              </p>
            </div>

            <div className="space-y-0.5">
              <span className="text-[10px] uppercase font-bold tracking-wider text-[#64748B] block">
                Proctored Proofs
              </span>
              <p className="text-2xl font-bold font-editorial text-[#1A2233]">
                {MOCK_PROCTORED_EVIDENCE.length}
              </p>
              <p className="text-[10px] text-[#264092] font-semibold">
                100% Cryptographic Log
              </p>
            </div>

            <div className="space-y-0.5">
              <span className="text-[10px] uppercase font-bold tracking-wider text-[#64748B] block">
                CPE Compliance
              </span>
              <p className="text-2xl font-bold font-editorial text-[#F37023]">
                18.5h
              </p>
              <p className="text-[10px] text-[#0D6B3C] font-semibold">
                Exceeds 15h Mandate
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Primary Toggle: Mastery vs Verifiable Evidence */}
      <div className="flex items-center justify-between border-b border-[#E6DFD3] pb-3">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveTab('mastery')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all duration-200 flex items-center gap-2 ${
              activeTab === 'mastery'
                ? 'bg-[#264092] text-white shadow-xs'
                : 'text-[#64748B] hover:text-[#1A2233] hover:bg-[#EBE5D8]'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>FRAC Competency Mastery ({MOCK_MASTERY_ITEMS.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('evidence')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all duration-200 flex items-center gap-2 ${
              activeTab === 'evidence'
                ? 'bg-[#264092] text-white shadow-xs'
                : 'text-[#64748B] hover:text-[#1A2233] hover:bg-[#EBE5D8]'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Verifiable Evidence &amp; Audit Logs ({MOCK_PROCTORED_EVIDENCE.length + MOCK_FIELD_EVIDENCE.length})</span>
          </button>
        </div>

        <span className="text-[11px] text-[#64748B] hidden sm:inline">
          Aligned with National Statistical Commission (NSC) Framework
        </span>
      </div>

      {/* TAB 1: FRAC Competency Mastery */}
      {activeTab === 'mastery' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {MOCK_MASTERY_ITEMS.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl border border-[#E6DFD3] p-6 shadow-editorial flex flex-col justify-between hover:border-[#264092]/40 transition-colors"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 pb-3 border-b border-[#F1F5F9]">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#264092] bg-[#EEF2FB] px-2 py-0.5 rounded-full">
                        {item.category}
                      </span>
                      <h3 className="text-base font-bold text-[#1A2233] font-editorial mt-1.5">
                        {item.name}
                      </h3>
                      <p className="text-xs text-[#F37023] font-semibold mt-0.5">
                        {item.levelTitle}
                      </p>
                    </div>

                    <div className="text-right shrink-0">
                      <span className="text-[10px] text-[#94A3B8] uppercase font-bold block">
                        FRAC Target
                      </span>
                      <span className="text-xs font-bold text-[#264092]">
                        Level {item.currentLevel} / {item.targetLevel}
                      </span>
                    </div>
                  </div>

                  <p className="text-xs text-[#475569] leading-relaxed my-3">
                    {item.description}
                  </p>

                  {/* Visual Level Progress Bar (5 Steps) */}
                  <div className="my-3 space-y-1">
                    <div className="flex items-center justify-between text-[10px] text-[#64748B]">
                      <span>Level 1: Novice</span>
                      <span>Level 3: Practitioner</span>
                      <span>Level 5: Expert</span>
                    </div>
                    <div className="grid grid-cols-5 gap-1.5">
                      {[1, 2, 3, 4, 5].map((lvl) => (
                        <div
                          key={lvl}
                          className={`h-2 rounded-full transition-all ${
                            lvl <= item.currentLevel
                              ? 'bg-[#264092]'
                              : lvl === item.targetLevel
                              ? 'bg-[#F37023]/30 border border-dashed border-[#F37023]'
                              : 'bg-[#E2E8F0]'
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Demonstrated Abilities */}
                  <div className="mt-4 space-y-1.5">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#1A2233]">
                      Verified Demonstrated Abilities:
                    </p>
                    {item.demonstratedAbilities.map((ab, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-[#475569]">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#138808] shrink-0 mt-0.5" />
                        <span>{ab}</span>
                      </div>
                    ))}
                  </div>

                  {/* Pending Requirement to Reach Next Level */}
                  <div className="mt-3 p-3 rounded-xl bg-[#FFF9F5] border border-[#F37023]/20">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#F37023]">
                      Next Level Advancement Requirement:
                    </p>
                    <p className="text-xs text-[#475569] mt-0.5">
                      {item.pendingRequirements[0]}
                    </p>
                  </div>
                </div>

                {/* Actions & Mapped iGOT Course */}
                <div className="pt-4 mt-4 border-t border-[#F1F5F9] flex items-center justify-between">
                  <div className="text-[10px] text-[#64748B]">
                    <span>Verified: {item.verifiedDate}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    {item.linkedIgotCourseId && (
                      <button
                        onClick={() => onExploreCourse && onExploreCourse(item.linkedIgotCourseId!)}
                        className="px-3 py-1.5 rounded-lg bg-[#EEF2FB] hover:bg-[#E2EAF8] text-[#264092] text-xs font-semibold transition-colors flex items-center gap-1"
                      >
                        <span>iGOT Course</span>
                        <ExternalLink className="w-3 h-3" />
                      </button>
                    )}
                    <button
                      onClick={onStartAssessment}
                      className="px-3 py-1.5 rounded-lg bg-[#264092] hover:bg-[#1A2F6E] text-white text-xs font-semibold transition-colors"
                    >
                      Diagnostic Re-Check
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: Verifiable Evidence & Audit Logs */}
      {activeTab === 'evidence' && (
        <div className="space-y-8">
          {/* Section A: Proctored Diagnostic Test History */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-[#1A2233] font-editorial flex items-center gap-2">
                  <span>Proctored Diagnostic History</span>
                  <span className="text-xs font-mono font-bold text-[#264092] bg-[#EEF2FB] px-2 py-0.5 rounded-full">
                    {MOCK_PROCTORED_EVIDENCE.length} Records
                  </span>
                </h3>
                <p className="text-xs text-[#64748B]">
                  Each assessment is timestamped and verified with SHA-256 integrity hashes on the national portal.
                </p>
              </div>
            </div>

            <div className="space-y-3">
              {MOCK_PROCTORED_EVIDENCE.map((rec) => (
                <div
                  key={rec.id}
                  className="bg-white rounded-2xl border border-[#E6DFD3] p-5 shadow-editorial flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div className="space-y-1.5 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#264092] bg-[#EEF2FB] px-2 py-0.5 rounded-full">
                        {rec.assessmentDomain}
                      </span>
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#EBF7ED] text-[#0D6B3C] border border-[#138808]/20 flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3 text-[#138808]" />
                        {rec.status}
                      </span>
                    </div>

                    <h4 className="text-sm font-bold text-[#1A2233] font-editorial">
                      {rec.title}
                    </h4>

                    <p className="text-xs text-[#64748B]">
                      {rec.citation} · Proctored by: <span className="font-semibold text-[#1A2233]">{rec.proctorName}</span>
                    </p>

                    {/* Cryptographic Hash Badge with One-Click Copy */}
                    <div className="flex items-center gap-2 pt-1">
                      <span className="text-[10px] uppercase font-bold text-[#94A3B8]">Audit Hash:</span>
                      <code className="text-[11px] font-mono bg-[#F5F2EB] px-2 py-0.5 rounded text-[#475569] border border-[#E6DFD3]">
                        {rec.verificationHash}
                      </code>
                      <button
                        type="button"
                        onClick={() => handleCopyHash(rec.verificationHash)}
                        className="text-[#64748B] hover:text-[#264092] transition-colors"
                        title="Copy Verification Hash"
                      >
                        {copiedHash === rec.verificationHash ? (
                          <Check className="w-3.5 h-3.5 text-[#138808]" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Right Score & Cert CTA */}
                  <div className="flex items-center gap-4 shrink-0 self-end md:self-center">
                    <div className="text-right">
                      <span className="text-3xl font-bold font-editorial text-[#264092] block leading-none">
                        {rec.score}%
                      </span>
                      <span className="text-[10px] font-semibold text-[#0D6B3C] mt-1 block">
                        Verified Score
                      </span>
                    </div>

                    <button
                      onClick={() => {
                        setSelectedAssessmentForCert(rec);
                        setShowCertificateModal(true);
                      }}
                      className="px-3.5 py-2 rounded-xl bg-[#EEF2FB] hover:bg-[#264092] text-[#264092] hover:text-white text-xs font-semibold transition-all duration-200 border border-[#264092]/20 flex items-center gap-1.5"
                    >
                      <Award className="w-3.5 h-3.5" />
                      <span>View Seal</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Section B: Field Survey Practice & Real Evidence Artifacts */}
          <div className="space-y-4 pt-4 border-t border-[#E6DFD3]">
            <div>
              <h3 className="text-lg font-bold text-[#1A2233] font-editorial flex items-center gap-2">
                <span>Field Operations Verification Artifacts</span>
                <span className="text-xs font-mono font-bold text-[#F37023] bg-[#FFF4EC] px-2 py-0.5 rounded-full">
                  NSSO Ground Truth
                </span>
              </h3>
              <p className="text-xs text-[#64748B]">
                Physical and digital fieldwork audits signed off by regional supervisory officers.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {MOCK_FIELD_EVIDENCE.map((field) => (
                <div
                  key={field.id}
                  className="bg-white rounded-2xl border border-[#E6DFD3] p-5 shadow-editorial space-y-3"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#F37023] bg-[#FFF4EC] px-2 py-0.5 rounded-full">
                        {field.surveyRound}
                      </span>
                      <h4 className="text-sm font-bold text-[#1A2233] font-editorial mt-1.5">
                        {field.title}
                      </h4>
                    </div>
                    <span className="text-[10px] font-bold text-[#0D6B3C] bg-[#EBF7ED] px-2 py-0.5 rounded-full border border-[#138808]/20">
                      {field.status}
                    </span>
                  </div>

                  <p className="text-xs text-[#475569] leading-relaxed">
                    {field.metricsVerified}
                  </p>

                  <div className="pt-2 border-t border-[#F1F5F9] text-[11px] text-[#64748B] flex items-center justify-between">
                    <span>{field.supervisorSignature}</span>
                    <button
                      onClick={() => alert(`Downloading verified record: ${field.title}`)}
                      className="text-[#264092] font-semibold hover:underline flex items-center gap-1"
                    >
                      <span>Audit PDF</span>
                      <Download className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Official Certificate & Competency Passport Modal */}
      {showCertificateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/45 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="bg-[#FAF8F5] rounded-3xl border-2 border-[#D4AF37]/50 max-w-2xl w-full p-8 shadow-2xl relative overflow-hidden">
            {/* National Watermark Pattern */}
            <div className="absolute inset-0 opacity-5 pointer-events-none flex items-center justify-center">
              <Image
                src="/assets/emblem.png"
                alt="Emblem Watermark"
                width={300}
                height={300}
                className="object-contain"
              />
            </div>

            {/* Certificate Header with Lion Capital */}
            <div className="text-center relative z-10 space-y-2 pb-5 border-b border-[#E6DFD3]">
              <div className="relative w-16 h-16 mx-auto mb-1">
                <Image
                  src="/assets/logo.png"
                  alt="VidyaDhara Insignia"
                  fill
                  className="object-contain"
                />
              </div>
              <p className="text-[10px] tracking-[0.22em] font-bold uppercase text-[#64748B]">
                Government of India · Ministry of Statistics &amp; P.I.
              </p>
              <h3 className="text-2xl font-bold font-editorial text-[#1A2233]">
                National Statistical Competency Passport
              </h3>
              <p className="text-xs text-[#F37023] font-semibold font-devanagari">
                मिशन कर्मयोगी · राष्ट्रीय सांख्यिकी योग्यता प्रमाणपत्र
              </p>
            </div>

            {/* Certificate Body */}
            <div className="py-6 text-center space-y-3 relative z-10">
              <p className="text-xs text-[#64748B] uppercase tracking-wider">
                This certifies that the public servant
              </p>
              <h4 className="text-xl font-bold font-editorial text-[#264092]">
                {MOCK_OFFICER.name}
              </h4>
              <p className="text-xs text-[#475569]">
                {MOCK_OFFICER.title} · Subordinate Statistical Service (SSS)
                <br />
                Karmayogi ID: <span className="font-mono font-bold text-[#1A2233]">{MOCK_OFFICER.karmayogiId}</span>
              </p>
              <p className="text-xs text-[#475569] max-w-md mx-auto leading-relaxed pt-2">
                Has successfully demonstrated Level 3 Autonomous Competence in Stratified &amp; Multistage Sampling, Survey Design, and UN-NQAF Quality Assurance with a cumulative verified score of <strong>67%</strong>.
              </p>
            </div>

            {/* Verification Hash & Signatures */}
            <div className="pt-4 border-t border-[#E6DFD3] flex items-center justify-between text-xs text-[#64748B] relative z-10">
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 rounded-lg bg-white border border-[#E6DFD3] flex items-center justify-center p-1">
                  <QrCode className="w-7 h-7 text-[#1A2233]" />
                </div>
                <div className="text-left">
                  <p className="text-[9px] uppercase font-bold text-[#94A3B8]">National Registry</p>
                  <p className="text-[10px] font-mono text-[#1A2233]">NSSTA-CERT-2025-0842</p>
                </div>
              </div>

              <div className="text-right">
                <p className="text-[10px] font-bold text-[#1A2233] font-editorial">Prof. Director General</p>
                <p className="text-[9px] text-[#64748B]">National Statistical Systems Training Academy (NSSTA)</p>
              </div>
            </div>

            {/* Modal Actions */}
            <div className="mt-6 flex items-center justify-end gap-3 relative z-10">
              <button
                onClick={() => {
                  setShowCertificateModal(false);
                  setSelectedAssessmentForCert(null);
                }}
                className="px-4 py-2 rounded-xl border border-[#E6DFD3] text-xs font-semibold text-[#64748B] hover:bg-[#EBE5D8] transition-colors"
              >
                Close
              </button>
              <button
                onClick={() => {
                  alert('Competency Passport downloaded as PDF with cryptographic signature!');
                  setShowCertificateModal(false);
                }}
                className="px-5 py-2 rounded-xl bg-[#264092] hover:bg-[#1A2F6E] text-white text-xs font-semibold shadow-xs transition-colors flex items-center gap-1.5"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download Signed PDF</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
