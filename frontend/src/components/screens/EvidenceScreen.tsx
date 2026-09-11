'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { ArrowLeft, ShieldCheck, Award } from 'lucide-react';
import { MOCK_OFFICER, ProctoredAssessmentEvidence } from '@/data/mockData';
import { useLanguage } from '@/context/LanguageContext';
import CertificateModal from '@/components/common/CertificateModal';
import EvidenceMasteryTab from './evidence/EvidenceMasteryTab';
import EvidenceVaultTab from './evidence/EvidenceVaultTab';
import ConfidentialNotes from '../security/ConfidentialNotes';

interface EvidenceScreenProps {
  onBack: () => void;
  onExploreCourse?: (courseId: string) => void;
  onStartAssessment?: () => void;
}

export default function EvidenceScreen({ onBack, onExploreCourse, onStartAssessment }: EvidenceScreenProps) {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<'mastery' | 'evidence' | 'notes'>('mastery');
  const [showCertificateModal, setShowCertificateModal] = useState(false);
  const [selectedCert, setSelectedCert] = useState<ProctoredAssessmentEvidence | null>(null);

  const handleOpenCert = (item: ProctoredAssessmentEvidence) => {
    setSelectedCert(item);
    setShowCertificateModal(true);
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
            <span>{t.backToOverview}</span>
          </button>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-[#EBF7ED] border border-[#138808]/25 text-[#0D6B3C] text-[10px] font-bold uppercase tracking-wider flex items-center gap-1">
              <ShieldCheck className="w-3 h-3 text-[#138808]" />
              Verified
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-editorial font-bold text-[#1A2233] tracking-tight mt-1.5">
            {t.assessmentResults}
          </h1>
          <p className="text-xs sm:text-sm text-[#64748B] mt-1 font-sans">
            {t.assessmentResultsSub}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowCertificateModal(true)}
            className="px-4 py-2.5 rounded-xl bg-[#264092] hover:bg-[#1A2F6E] text-white text-xs font-semibold flex items-center gap-2 shadow-xs transition-colors"
          >
            <Award className="w-4 h-4 text-[#FFA730]" />
            <span>View Certificate</span>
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
          <div className="lg:col-span-6 flex items-start gap-4">
            <div className="w-16 h-16 rounded-2xl bg-[#EEF2FB] border border-[#264092]/20 flex items-center justify-center text-[#264092] font-editorial font-bold text-2xl shadow-xs shrink-0">
              AS
            </div>
            <div className="space-y-1 min-w-0">
              <h2 className="text-lg font-bold text-[#1A2233] font-editorial truncate">
                {MOCK_OFFICER.name}
              </h2>
              <p className="text-xs text-[#64748B]">
                {MOCK_OFFICER.title} · {MOCK_OFFICER.division}
              </p>
              <p className="text-[10px] font-mono font-bold text-[#264092]">
                {MOCK_OFFICER.karmayogiId}
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 flex items-center justify-between border-t lg:border-t-0 lg:border-l border-[#F1F5F9] pt-4 lg:pt-0 lg:pl-6">
            <div>
              <span className="text-[10px] uppercase font-bold text-[#94A3B8]">Overall Skill Score</span>
              <span className="text-2xl font-bold font-editorial text-[#264092] block">{MOCK_OFFICER.overallProficiency}%</span>
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold text-[#94A3B8]">Learning Hours</span>
              <span className="text-2xl font-bold font-editorial text-[#1A2233] block">{MOCK_OFFICER.learningHoursThisMonth} hrs</span>
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold text-[#94A3B8]">Assessments Completed</span>
              <span className="text-2xl font-bold font-editorial text-[#0D6B3C] block">{MOCK_OFFICER.completedAssessments}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-[#E6DFD3]">
        <button
          onClick={() => setActiveTab('mastery')}
          className={`px-5 py-3 text-xs font-bold transition-all border-b-2 ${
            activeTab === 'mastery'
              ? 'border-[#264092] text-[#264092]'
              : 'border-transparent text-[#64748B] hover:text-[#1A2233]'
          }`}
        >
          Skills Overview
        </button>
        <button
          onClick={() => setActiveTab('evidence')}
          className={`px-5 py-3 text-xs font-bold transition-all border-b-2 ${
            activeTab === 'evidence'
              ? 'border-[#264092] text-[#264092]'
              : 'border-transparent text-[#64748B] hover:text-[#1A2233]'
          }`}
        >
          Certificates & Evidence
        </button>
        <button
          onClick={() => setActiveTab('notes')}
          className={`px-5 py-3 text-xs font-bold transition-all border-b-2 ${
            activeTab === 'notes'
              ? 'border-[#264092] text-[#264092]'
              : 'border-transparent text-[#64748B] hover:text-[#1A2233]'
          }`}
        >
          Private Notes
        </button>
      </div>

      {/* Tab Contents */}
      {activeTab === 'mastery' && (
        <EvidenceMasteryTab
          onExploreCourse={onExploreCourse}
          onStartAssessment={onStartAssessment}
        />
      )}
      {activeTab === 'evidence' && (
        <EvidenceVaultTab
          onOpenCertificate={handleOpenCert}
        />
      )}
      {activeTab === 'notes' && (
        <div className="pt-2">
          <ConfidentialNotes />
        </div>
      )}

      {/* Reusable Certificate Modal */}
      <CertificateModal
        isOpen={showCertificateModal}
        onClose={() => setShowCertificateModal(false)}
        title={selectedCert ? selectedCert.title : 'National Statistical Competency Certification'}
        score={selectedCert ? selectedCert.score : MOCK_OFFICER.overallProficiency}
        date={selectedCert ? selectedCert.proctoredDate : 'March 2025'}
        verificationHash={selectedCert ? selectedCert.verificationHash : '0x8f9b4e21a89c'}
      />
    </div>
  );
}
