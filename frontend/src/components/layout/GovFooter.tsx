'use client';

import React, { useState } from 'react';
import { 
  ShieldCheck, 
  ExternalLink, 
  HelpCircle, 
  Mail, 
  Phone, 
  Lock, 
  X, 
  FileText, 
  CheckCircle2, 
  Scale, 
  Globe, 
  Copyright, 
  Eye 
} from 'lucide-react';

type PolicyKey = 
  | 'privacy-policy' 
  | 'hyperlinking-policy' 
  | 'copyright-policy' 
  | 'accessibility-statement' 
  | 'terms-of-use';

interface PolicyData {
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  sections: { heading: string; content: string }[];
  statutoryReference: string;
}

const POLICIES: Record<PolicyKey, PolicyData> = {
  'privacy-policy': {
    title: 'Privacy Policy & DPDP Act 2023 Compliance',
    subtitle: 'Data protection and confidentiality standards for official statistical personnel',
    icon: <Lock className="w-5 h-5 text-[#264092]" />,
    statutoryReference: 'Digital Personal Data Protection (DPDP) Act, 2023 & Cert-In Guidelines',
    sections: [
      {
        heading: '1. Purpose & Scope of Data Collection',
        content: 'VidyaDhara collects officer profile metadata (Karmayogi ID, designation, cadre division, training history) exclusively for competency benchmarking, skill-gap analysis, and personalized learning pathways under Mission Karmayogi.'
      },
      {
        heading: '2. Non-Disclosure & Confidentiality',
        content: 'No officer evaluation record, diagnostic score, or assessment submission is disclosed to commercial entities, advertising networks, or unauthorized third parties. Data access is restricted to verified MoSPI training coordinators and cadre authorities.'
      },
      {
        heading: '3. Security & Cryptographic Standards',
        content: 'All data in transit is protected using TLS 1.3 encryption. Diagnostic answer sheets and performance transcripts are encrypted at rest using AES-256 standards in accordance with National Informatics Centre (NIC) cloud security protocols.'
      },
      {
        heading: '4. Officer Rights under DPDP Act 2023',
        content: 'Officers maintain the right to view their complete competency profile, verify historical assessment transcripts, and lodge audit correction requests through their designated Cadre Training Coordinator.'
      }
    ]
  },
  'hyperlinking-policy': {
    title: 'Hyperlinking Policy',
    subtitle: 'Official guidelines on outbound links and incoming hyperlinks',
    icon: <Globe className="w-5 h-5 text-[#264092]" />,
    statutoryReference: 'Guidelines for Indian Government Websites (GIGW 3.0), Section 5.2',
    sections: [
      {
        heading: '1. Links to External Websites',
        content: 'Links to external portals (such as National Portal of India, iGOT Karmayogi Bharat, OGD Platform) are provided for institutional convenience. MoSPI does not control third-party content and is not responsible for the availability or privacy practices of external domains.'
      },
      {
        heading: '2. Permission to Link to VidyaDhara',
        content: 'Prior formal authorization is not required to link to the VidyaDhara portal from verified Government of India (.gov.in / .nic.in) websites. Links must be explicitly labeled and open in a new browser window or tab without embedding VidyaDhara in non-governmental frames.'
      }
    ]
  },
  'copyright-policy': {
    title: 'Copyright Policy',
    subtitle: 'Ownership and dissemination terms for official statistical training content',
    icon: <Copyright className="w-5 h-5 text-[#264092]" />,
    statutoryReference: 'Copyright Act, 1957 (Govt. Works) & National Data Sharing and Accessibility Policy (NDSAP)',
    sections: [
      {
        heading: '1. Intellectual Property Ownership',
        content: 'All statistical curriculum materials, survey design frameworks, National Accounts methodology documents, quiz repositories, and diagnostic models published on VidyaDhara are copyrighted works of the Ministry of Statistics and Programme Implementation (MoSPI), Government of India.'
      },
      {
        heading: '2. Authorized Internal & Educational Use',
        content: 'Authorized personnel and state Directorate of Economics & Statistics (DES) officers may utilize, download, and reference these materials for internal training and capacity building, provided proper attribution is maintained and content is not modified in a derogatory or misleading manner.'
      }
    ]
  },
  'accessibility-statement': {
    title: 'Accessibility Statement',
    subtitle: 'Conformance with GIGW 3.0 & WCAG 2.1 Level AA Accessibility Standards',
    icon: <Eye className="w-5 h-5 text-[#264092]" />,
    statutoryReference: 'Rights of Persons with Disabilities Act, 2016 & GIGW 3.0 Accessibility Norms',
    sections: [
      {
        heading: '1. Accessibility Commitment',
        content: 'VidyaDhara is committed to providing an inclusive learning experience accessible to all officers, including persons with disabilities. The portal is engineered to conform with World Wide Web Consortium (W3C) Web Content Accessibility Guidelines (WCAG) 2.1 Level AA and GIGW 3.0 standards.'
      },
      {
        heading: '2. Assistive Features Implemented',
        content: 'Key assistive capabilities include high contrast toggle modes, multi-level text resizing (A-, A, A+), ARIA landmark roles, semantic HTML5 structure, skip-to-main-content keyboard bypass, and compatibility with standard screen readers (NVDA, JAWS, VoiceOver).'
      }
    ]
  },
  'terms-of-use': {
    title: 'Terms of Use & Institutional Disclaimer',
    subtitle: 'Conditions governing portal access and competency assessment evaluations',
    icon: <Scale className="w-5 h-5 text-[#264092]" />,
    statutoryReference: 'Mission Karmayogi (NPCSCB) Institutional Guidelines',
    sections: [
      {
        heading: '1. Authorized Cadre Personnel Access',
        content: 'VidyaDhara is restricted to authorized personnel of the Indian Statistical Service (ISS), Subordinate Statistical Service (SSS), state DES, and allied central ministries participating in Mission Karmayogi capacity building.'
      },
      {
        heading: '2. Assessment Integrity & Diagnostic Nature',
        content: 'Diagnostic assessments are intended to identify skill gaps and recommend tailored iGOT training modules. Submissions undergo algorithmic verification and audit trails to maintain evaluation integrity.'
      },
      {
        heading: '3. Official Disclaimer',
        content: 'While every effort is made to maintain absolute accuracy in statistical formulations and survey references, official gazette notifications and published MoSPI manuals remain the ultimate authoritative source for official statistics.'
      }
    ]
  }
};

export default function GovFooter() {
  const currentYear = new Date().getFullYear();
  const [activePolicy, setActivePolicy] = useState<PolicyKey | null>(null);

  const selectedPolicyData = activePolicy ? POLICIES[activePolicy] : null;

  return (
    <>
      <footer className="w-full bg-[#111827] text-[#94A3B8] border-t border-stone-800 text-xs font-sans mt-auto">
        {/* Upper Footer: Government Portal Directory */}
        <div className="max-w-[1536px] mx-auto px-8 py-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Col 1: Ministry & Mission Karmayogi Info */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#F37023]" />
              <h4 className="text-sm font-bold text-white tracking-tight font-editorial">
                VidyaDhara Portal
              </h4>
            </div>
            <p className="text-[11px] leading-relaxed text-stone-400">
              Official competency elevation, learning, and assessment ecosystem for India&apos;s official statistical workforce under Mission Karmayogi, Ministry of Statistics and Programme Implementation (MoSPI).
            </p>
            <div className="flex items-center gap-2 pt-1 text-[11px] text-emerald-400 font-medium">
              <ShieldCheck className="w-4 h-4" />
              <span>GIGW 3.0 & WCAG 2.1 AA Compliant</span>
            </div>
          </div>

          {/* Col 2: Important National Portals */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-stone-300">
              National Portals
            </h4>
            <ul className="space-y-2 text-[11px]">
              <li>
                <a
                  href="https://www.india.gov.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white flex items-center gap-1.5 transition-colors"
                >
                  <span>National Portal of India</span>
                  <ExternalLink className="w-3 h-3 text-stone-600" />
                </a>
              </li>
              <li>
                <a
                  href="https://www.mospi.gov.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white flex items-center gap-1.5 transition-colors"
                >
                  <span>Ministry of Statistics (MoSPI)</span>
                  <ExternalLink className="w-3 h-3 text-stone-600" />
                </a>
              </li>
              <li>
                <a
                  href="https://igotkarmayogi.gov.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white flex items-center gap-1.5 transition-colors"
                >
                  <span>iGOT Karmayogi Bharat</span>
                  <ExternalLink className="w-3 h-3 text-stone-600" />
                </a>
              </li>
              <li>
                <a
                  href="https://data.gov.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white flex items-center gap-1.5 transition-colors"
                >
                  <span>Open Government Data (OGD) Platform</span>
                  <ExternalLink className="w-3 h-3 text-stone-600" />
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Statutory Policies (Mandatory GIGW Compliance) */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-stone-300">
              Website Policies
            </h4>
            <ul className="space-y-2 text-[11px]">
              <li>
                <button
                  type="button"
                  onClick={() => setActivePolicy('privacy-policy')}
                  className="hover:text-white transition-colors text-left"
                >
                  Privacy Policy & DPDP Act Compliance
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setActivePolicy('hyperlinking-policy')}
                  className="hover:text-white transition-colors text-left"
                >
                  Hyperlinking Policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setActivePolicy('copyright-policy')}
                  className="hover:text-white transition-colors text-left"
                >
                  Copyright Policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setActivePolicy('accessibility-statement')}
                  className="hover:text-white transition-colors text-left"
                >
                  Accessibility Statement
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setActivePolicy('terms-of-use')}
                  className="hover:text-white transition-colors text-left"
                >
                  Terms of Use & Disclaimer
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Helpdesk & Technical Support */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-stone-300">
              Cadre Helpdesk & Support
            </h4>
            <div className="space-y-2 text-[11px] text-stone-400">
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#F37023]" />
                <a href="mailto:support-vidyadhara@mospi.gov.in" className="hover:text-white transition-colors">
                  support-vidyadhara@mospi.gov.in
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#F37023]" />
                <span>Toll Free: 1800-111-789 (9 AM - 6 PM)</span>
              </div>
              <div className="flex items-start gap-2 pt-1 text-[10px] text-stone-500">
                <Lock className="w-3.5 h-3.5 shrink-0 mt-0.5 text-stone-400" />
                <span>Secured with 256-bit SSL Encryption & Cert-In Guidelines</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Sub-Footer: Ownership, NIC Attribution, and Audit Notice */}
        <div className="border-t border-stone-800 bg-[#0B0F17] py-4 px-8">
          <div className="max-w-[1536px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-stone-400">
            <div>
              Website Content Managed by <strong className="text-stone-300">Ministry of Statistics and Programme Implementation (MoSPI)</strong>, Government of India.
            </div>
            <div className="flex items-center gap-3 text-[10px]">
              <span>Hosted by <strong className="text-stone-300">National Informatics Centre (NIC)</strong></span>
              <span>·</span>
              <span>Last Updated: 10 Sep {currentYear}</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Statutory Government Policy Viewer Modal */}
      {selectedPolicyData && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200"
          role="dialog"
          aria-modal="true"
          aria-labelledby="policy-modal-title"
        >
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[85vh] flex flex-col shadow-2xl border border-[#E6DFD3] animate-in zoom-in-95 duration-200 overflow-hidden">
            {/* Modal Header */}
            <div className="px-6 py-4 bg-[#1A2233] text-white flex items-center justify-between border-b border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center text-white">
                  {selectedPolicyData.icon}
                </div>
                <div>
                  <h3 id="policy-modal-title" className="text-sm font-bold font-editorial tracking-tight text-white">
                    {selectedPolicyData.title}
                  </h3>
                  <p className="text-[10px] text-stone-400">
                    {selectedPolicyData.subtitle}
                  </p>
                </div>
              </div>

              <button
                onClick={() => setActivePolicy(null)}
                className="p-1.5 rounded-lg text-stone-400 hover:text-white hover:bg-white/10 transition-colors"
                aria-label="Close policy modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Statutory Reference Ribbon */}
            <div className="px-6 py-2 bg-[#FAF8F5] border-b border-[#E6DFD3] flex items-center justify-between text-[11px] text-[#64748B]">
              <span className="font-semibold text-[#1A2233]">Statutory Authority:</span>
              <span className="font-mono text-[10px] text-[#264092] font-bold">{selectedPolicyData.statutoryReference}</span>
            </div>

            {/* Modal Body */}
            <div className="p-6 overflow-y-auto space-y-4 text-xs text-[#334155] leading-relaxed">
              {selectedPolicyData.sections.map((section, idx) => (
                <div key={idx} className="space-y-1 bg-[#FAF8F5] p-3.5 rounded-xl border border-[#E6DFD3]">
                  <h4 className="font-bold text-[#1A2233] text-xs flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#138808]" />
                    <span>{section.heading}</span>
                  </h4>
                  <p className="text-[11px] text-[#475569] pl-5">
                    {section.content}
                  </p>
                </div>
              ))}
            </div>

            {/* Modal Footer */}
            <div className="px-6 py-3.5 bg-[#FAF8F5] border-t border-[#E6DFD3] flex items-center justify-between">
              <span className="text-[10px] text-[#64748B]">
                Ministry of Statistics & Programme Implementation (MoSPI), Govt. of India
              </span>
              <button
                onClick={() => setActivePolicy(null)}
                className="px-4 py-1.5 rounded-xl bg-[#264092] hover:bg-[#1A2F6E] text-white text-xs font-semibold transition-colors shadow-xs"
              >
                Close Statement
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

