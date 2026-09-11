'use client';

import React from 'react';
import { ShieldCheck, Info, FileKey, CheckCircle2 } from 'lucide-react';

export default function SecurityPrivacyCard() {
  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-[#E6DFD3] space-y-5">
      <div className="flex items-center gap-3 border-b border-[#F1F5F9] pb-4">
        <div className="w-12 h-12 bg-[#EEF2FB] rounded-2xl flex items-center justify-center shrink-0 border border-[#264092]/10">
          <ShieldCheck className="w-6 h-6 text-[#264092]" />
        </div>
        <div>
          <h2 className="text-xl font-editorial font-bold text-[#1A2233]">Security & Privacy</h2>
          <p className="text-xs text-[#64748B]">SIH Prototype Architecture</p>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-start gap-3">
          <Info className="w-4 h-4 text-[#F37023] shrink-0 mt-0.5" />
          <p className="text-xs text-[#475569] leading-relaxed">
            <strong className="text-[#1A2233]">Synthetic Data Only:</strong> This demonstration uses fictional employee profiles. No Aadhaar, real phone numbers, or sensitive government identifiers are used.
          </p>
        </div>

        <div className="flex items-start gap-3">
          <FileKey className="w-4 h-4 text-[#F37023] shrink-0 mt-0.5" />
          <p className="text-xs text-[#475569] leading-relaxed">
            <strong className="text-[#1A2233]">Secure Credentials:</strong> API keys (e.g., Gemini) and secrets are managed via environment variables and never exposed to the frontend.
          </p>
        </div>

        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-4 h-4 text-[#F37023] shrink-0 mt-0.5" />
          <p className="text-xs text-[#475569] leading-relaxed">
            <strong className="text-[#1A2233]">Auditable Activity:</strong> Employee context is tied to an active session. Assessments, generated evidence, and recommendations are fully auditable.
          </p>
        </div>

        <div className="p-4 bg-[#FAF8F5] rounded-xl border border-[#E6DFD3] mt-2">
          <p className="text-[10px] text-[#64748B] leading-relaxed">
            <strong>Note on Production Security:</strong> A production deployment of this system would utilize HTTPS, encrypted databases, rigorous authentication (e.g., NIC/Parichay), role-based access control (RBAC), and adhere to approved government cybersecurity policies. This prototype intentionally simplifies auth for demonstration purposes.
          </p>
        </div>
      </div>
    </div>
  );
}
