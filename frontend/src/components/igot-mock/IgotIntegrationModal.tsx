'use client';

import React, { useState } from 'react';
import { 
  X, 
  CheckCircle2, 
  Layers, 
  BrainCircuit, 
  ArrowRight, 
  ExternalLink, 
  ShieldCheck, 
  BookOpen, 
  Award,
  Sparkles,
  Zap,
  Lock
} from 'lucide-react';
import Image from 'next/image';

interface IgotIntegrationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLaunchVidyadhara: () => void;
}

export default function IgotIntegrationModal({
  isOpen,
  onClose,
  onLaunchVidyadhara,
}: IgotIntegrationModalProps) {
  const [activeStep, setActiveStep] = useState(0);

  if (!isOpen) return null;

  const steps = [
    {
      id: 'sso',
      title: '1. DoPT / iGOT SSO & Cadre Detection',
      icon: <ShieldCheck className="w-5 h-5 text-blue-500" />,
      badge: 'Zero-Friction Authentication',
      description: 'When an officer logs into iGOT Karmayogi Bharat, their cadre metadata (e.g. Subordinate Statistical Service - SSS or Indian Statistical Service - ISS) is detected automatically via OAuth2 / SAML.',
      benefit: 'No separate login or siloed account needed. The officer remains in the verified Government of India security perimeter.',
      visualTag: 'Single Sign-On (SSO)',
    },
    {
      id: 'subsystem',
      title: '2. Native Sidebar & Dashboard Docking',
      icon: <Layers className="w-5 h-5 text-purple-500" />,
      badge: 'Micro-Frontend Architecture',
      description: 'VidyaDhara registers directly inside the iGOT Bharat navigation drawer and dashboard as a specialized Ministry Domain Hub (MoSPI).',
      benefit: 'Non-statistical civil servants see standard iGOT modules, while MoSPI officers get their cadre competency matrix docked directly into their interface.',
      visualTag: 'Modular Micro-Frontend',
    },
    {
      id: 'assessment',
      title: '3. Adaptive IRT Testing vs. Static Quizzes',
      icon: <BrainCircuit className="w-5 h-5 text-emerald-500" />,
      badge: 'Computerized Adaptive Testing (CAT)',
      description: 'Standard iGOT assessments are static multiple-choice tests. VidyaDhara injects an intelligent Item Response Theory (IRT) engine with dynamic difficulty escalation to probe actual cognitive ceilings.',
      benefit: 'Isolates precise operational bottlenecks (e.g. multistage variance, secondary suppression) instead of giving generic scores.',
      visualTag: 'Intelligent IRT Engine',
    },
    {
      id: 'passbook',
      title: '4. Bi-Directional iGOT Passbook Sync',
      icon: <Award className="w-5 h-5 text-amber-500" />,
      badge: 'Unified Civil Service Record',
      description: 'When an officer completes a VidyaDhara verified assessment, the verified competency badge is stamped directly into the official iGOT Learner Passbook under "Domain Competencies".',
      benefit: 'All achievements are recognized on the officer’s permanent DoPT Karmayogi service record for promotion and deployment.',
      visualTag: 'Karmayogi Passbook API',
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-md p-4 animate-in fade-in duration-200">
      <div className="bg-[#111827] text-white rounded-3xl border border-slate-700 max-w-2xl w-full overflow-hidden shadow-2xl flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="p-6 pb-4 border-b border-slate-800 flex items-center justify-between bg-gradient-to-r from-slate-900 via-[#131C31] to-slate-900">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white p-1.5 flex items-center justify-center">
              <Image 
                src="/assets/karmayogi_logo.png" 
                alt="iGOT Karmayogi" 
                width={30} 
                height={30} 
                className="object-contain" 
              />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base sm:text-lg font-bold">VidyaDhara Integration Blueprint</h3>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-400 border border-blue-500/30">
                  iGOT Bharat Native
                </span>
              </div>
              <p className="text-xs text-slate-400">
                How MoSPI Cadre Specialization docks seamlessly into Mission Karmayogi
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Step Selector Pills */}
        <div className="px-6 py-3 bg-slate-900/60 border-b border-slate-800 flex items-center gap-2 overflow-x-auto no-scrollbar">
          {steps.map((s, idx) => (
            <button
              key={s.id}
              onClick={() => setActiveStep(idx)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-1.5 cursor-pointer ${
                activeStep === idx 
                  ? 'bg-blue-600 text-white shadow-sm' 
                  : 'bg-slate-800 text-slate-400 hover:text-slate-200 hover:bg-slate-700'
              }`}
            >
              <span>{s.icon}</span>
              <span>Step {idx + 1}</span>
            </button>
          ))}
        </div>

        {/* Main Content Area */}
        <div className="p-6 space-y-5 overflow-y-auto flex-1">
          {/* Active Step Card */}
          <div className="bg-slate-800/60 rounded-2xl p-5 border border-slate-700/80 space-y-3">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <span className="text-xs font-bold text-blue-400 uppercase tracking-wider">
                {steps[activeStep].badge}
              </span>
              <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-slate-700 text-slate-300 font-mono">
                {steps[activeStep].visualTag}
              </span>
            </div>

            <h4 className="text-base font-bold text-white flex items-center gap-2">
              {steps[activeStep].title}
            </h4>

            <p className="text-xs text-slate-300 leading-relaxed">
              {steps[activeStep].description}
            </p>

            <div className="p-3.5 rounded-xl bg-blue-950/40 border border-blue-800/40 text-xs text-blue-200 flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold text-white">Govt Value & Compliance: </span>
                {steps[activeStep].benefit}
              </div>
            </div>
          </div>

          {/* Interactive Architecture Flow Diagram */}
          <div className="bg-[#0B101E] rounded-2xl p-4 border border-slate-800 text-xs space-y-3">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Live Session Data Handshake
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-center">
              <div className="p-3 rounded-xl bg-slate-900 border border-slate-700">
                <div className="text-[10px] text-slate-400">Primary Host</div>
                <div className="font-bold text-white text-xs mt-0.5">iGOT Bharat</div>
                <div className="text-[9px] text-emerald-400 mt-1">Ananya Sharma (SSS)</div>
              </div>
              <div className="p-3 rounded-xl bg-blue-950/60 border border-blue-800 flex flex-col items-center justify-center">
                <div className="text-[9px] text-blue-300">Bi-Directional API</div>
                <div className="text-[11px] font-mono text-blue-200 mt-0.5">REST / Webhook</div>
                <div className="text-[9px] text-blue-400 mt-0.5">Karmayogi SSO Token</div>
              </div>
              <div className="p-3 rounded-xl bg-slate-900 border border-slate-700">
                <div className="text-[10px] text-slate-400">Cadre Subsystem</div>
                <div className="font-bold text-amber-400 text-xs mt-0.5">VidyaDhara Engine</div>
                <div className="text-[9px] text-emerald-400 mt-1">CAT & 7-Stage Lifecycle</div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 sm:p-6 border-t border-slate-800 bg-slate-900/80 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 text-xs text-slate-400">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <span>Ready for Live Presentation Demo</span>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              onClick={() => {
                if (activeStep < steps.length - 1) {
                  setActiveStep(activeStep + 1);
                } else {
                  setActiveStep(0);
                }
              }}
              className="flex-1 sm:flex-none px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs text-slate-200 font-semibold transition-colors"
            >
              Next Step ({activeStep + 1}/4)
            </button>

            <button
              onClick={() => {
                onClose();
                onLaunchVidyadhara();
              }}
              className="flex-1 sm:flex-none px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-xs shadow-lg shadow-blue-500/20 flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              <span>Launch Live Integration</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
