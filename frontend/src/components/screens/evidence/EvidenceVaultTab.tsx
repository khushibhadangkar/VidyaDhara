'use client';

import React from 'react';
import { ShieldCheck, Download, ExternalLink, QrCode } from 'lucide-react';
import { ProctoredAssessmentEvidence, MOCK_PROCTORED_EVIDENCE } from '@/data/mockData';
import Badge from '@/components/common/Badge';

interface EvidenceVaultTabProps {
  onOpenCertificate: (item: ProctoredAssessmentEvidence) => void;
}

export default function EvidenceVaultTab({ onOpenCertificate }: EvidenceVaultTabProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-bold uppercase tracking-wider text-[#64748B]">
          Official Test Records &amp; Certificates
        </h3>
        <span className="text-xs text-[#0D6B3C] font-semibold flex items-center gap-1">
          <ShieldCheck className="w-4 h-4 text-[#138808]" />
          Official Records
        </span>
      </div>

      <div className="bg-white rounded-2xl border border-[#E6DFD3] divide-y divide-[#F1F5F9] shadow-xs overflow-hidden">
        {MOCK_PROCTORED_EVIDENCE.map((item) => (
          <div key={item.id} className="p-5 hover:bg-[#FAF8F5] transition-colors flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1 max-w-xl">
              <div className="flex items-center gap-2">
                <h4 className="text-sm font-bold text-[#1A2233] font-editorial">{item.title}</h4>
                <Badge variant="green">Verified</Badge>
              </div>
              <p className="text-xs text-[#64748B]">
                {item.assessmentDomain} · Date: {item.proctoredDate} · Evaluator: {item.proctorName}
              </p>
              <div className="flex items-center gap-2 pt-1 font-mono text-[10px] text-[#264092]">
                <span>Verification ID: {item.verificationHash.slice(0, 18)}...</span>
                <span>·</span>
                <span>Cert ID: {item.certificateId}</span>
              </div>
            </div>

            <div className="flex items-center gap-4 shrink-0">
              <div className="text-right">
                <span className="text-lg font-bold font-editorial text-[#264092] block">{item.score}%</span>
                <span className="text-[10px] text-[#138808] font-medium block">Passed</span>
              </div>

              <button
                onClick={() => onOpenCertificate(item)}
                className="px-4 py-2 rounded-xl bg-[#EEF2FB] hover:bg-[#E2EAF8] text-[#264092] text-xs font-semibold flex items-center gap-1.5 border border-[#264092]/20 transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Certificate</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
