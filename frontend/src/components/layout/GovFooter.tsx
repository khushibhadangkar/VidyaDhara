'use client';

import React from 'react';
import { ShieldCheck, ExternalLink, HelpCircle, Mail, Phone, Lock } from 'lucide-react';

export default function GovFooter() {
  const currentYear = new Date().getFullYear();

  return (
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
              <a href="#privacy-policy" className="hover:text-white transition-colors">
                Privacy Policy & DPDP Act Compliance
              </a>
            </li>
            <li>
              <a href="#hyperlinking-policy" className="hover:text-white transition-colors">
                Hyperlinking Policy
              </a>
            </li>
            <li>
              <a href="#copyright-policy" className="hover:text-white transition-colors">
                Copyright Policy
              </a>
            </li>
            <li>
              <a href="#accessibility-statement" className="hover:text-white transition-colors">
                Accessibility Statement
              </a>
            </li>
            <li>
              <a href="#terms-of-use" className="hover:text-white transition-colors">
                Terms of Use & Disclaimer
              </a>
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
              <span>support-vidyadhara@mospi.gov.in</span>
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
  );
}
