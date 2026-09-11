'use client';

import React from 'react';
import Image from 'next/image';
import { X, Award, Download, ShieldCheck, QrCode } from 'lucide-react';
import { MOCK_OFFICER } from '@/data/mockData';
import { useLanguage } from '@/context/LanguageContext';

interface CertificateModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  score?: number;
  date?: string;
  verificationHash?: string;
  officerName?: string;
  officerTitle?: string;
}

export default function CertificateModal({
  isOpen,
  onClose,
  title = 'National Statistical Skill Certification',
  score = 81,
  date = 'March 2025',
  verificationHash = '0x8f9b...4e21a',
  officerName,
  officerTitle,
}: CertificateModalProps) {
  const { t } = useLanguage();
  const displayName = officerName || MOCK_OFFICER.name;
  const displayTitle = officerTitle || `${MOCK_OFFICER.title} · ${MOCK_OFFICER.division}`;

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-[#1A2233]/70 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="bg-[#FAF8F5] rounded-3xl border-2 border-[#E6DFD3] shadow-2xl max-w-2xl w-full p-6 sm:p-8 relative overflow-hidden space-y-6">
        {/* Watermark Emblem */}
        <div className="absolute top-0 right-0 w-64 h-full opacity-5 pointer-events-none">
          <Image
            src="/assets/emblem.png"
            alt="National Emblem Watermark"
            fill
            className="object-contain object-right"
          />
        </div>

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-[#EEF2FB] hover:bg-[#E2EAF8] text-[#475569] flex items-center justify-center transition-colors z-10"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Header Badges */}
        <div className="flex items-center justify-between border-b border-[#E6DFD3] pb-4">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#F37023]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#264092]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#138808]" />
            <span className="text-[11px] font-bold tracking-[0.16em] uppercase text-[#264092] ml-1">
              MoSPI · Mission Karmayogi
            </span>
          </div>
          <div className="flex items-center gap-1 text-[10px] font-bold text-[#138808] bg-[#EBF7ED] px-2.5 py-1 rounded-full border border-[#138808]/20">
            <ShieldCheck className="w-3 h-3" />
            <span>Officially Verified</span>
          </div>
        </div>

        {/* Certificate Body */}
        <div className="text-center space-y-3 py-2">
          <p className="text-[10px] uppercase font-bold tracking-[0.2em] text-[#F37023]">
            Government of India · Ministry of Statistics &amp; Programme Implementation
          </p>
          <h2 className="text-2xl sm:text-3xl font-editorial font-bold text-[#1A2233]">
            Certificate of Skill Achievement
          </h2>
          <p className="text-xs text-[#64748B] font-sans">
            This certifies that officer
          </p>
          <h3 className="text-xl sm:text-2xl font-bold font-editorial text-[#264092]">
            {displayName}
          </h3>
          <p className="text-xs text-[#475569]">
            {displayTitle}
          </p>
          <div className="pt-2 max-w-lg mx-auto">
            <p className="text-xs text-[#1A2233] font-medium leading-relaxed bg-white p-3 rounded-xl border border-[#E6DFD3]">
              Has successfully completed the verified evaluation for <strong className="text-[#264092]">{title}</strong> with a score of <strong className="text-[#F37023]">{score}%</strong> on iGOT Karmayogi.
            </p>
          </div>
        </div>

        {/* Audit Details & Signatures */}
        <div className="grid grid-cols-2 gap-4 pt-3 border-t border-[#E6DFD3] text-xs">
          <div className="space-y-1 text-left">
            <span className="text-[10px] uppercase font-bold text-[#94A3B8] block">Date Issued</span>
            <span className="font-semibold text-[#1A2233]">{date}</span>
            <span className="text-[10px] text-[#64748B] block">Karmayogi ID: {MOCK_OFFICER.karmayogiId}</span>
          </div>
          <div className="space-y-1 text-right">
            <span className="text-[10px] uppercase font-bold text-[#94A3B8] block">Verification ID</span>
            <span className="font-mono text-[10px] font-bold text-[#264092] block truncate">{verificationHash}</span>
            <span className="text-[10px] text-[#138808] font-bold block">Verified Official Record</span>
          </div>
        </div>

        {/* Modal Action Buttons */}
        <div className="flex items-center justify-end gap-3 pt-2">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-semibold text-[#64748B] hover:bg-[#EBE5D8] transition-colors"
          >
            Close
          </button>
          <button
            onClick={() => window.print()}
            className="px-5 py-2.5 rounded-xl bg-[#264092] hover:bg-[#1A2F6E] text-white text-xs font-semibold flex items-center gap-2 shadow-xs transition-colors"
          >
            <Download className="w-4 h-4 text-[#FFA730]" />
            <span>{t.downloadCertificate}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
