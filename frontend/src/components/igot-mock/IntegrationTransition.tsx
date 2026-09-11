'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { ArrowRight, Check } from 'lucide-react';

interface IntegrationTransitionProps {
  isOpen: boolean;
  target: 'vidyadhara' | 'igot';
  onComplete: () => void;
}

export default function IntegrationTransition({ isOpen, target, onComplete }: IntegrationTransitionProps) {
  const [step, setStep] = useState(1);

  useEffect(() => {
    if (!isOpen) {
      setStep(1);
      return;
    }

    const t1 = setTimeout(() => setStep(2), 250);
    const t2 = setTimeout(() => setStep(3), 550);
    const t3 = setTimeout(() => {
      onComplete();
    }, 900);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [isOpen, onComplete]);

  if (!isOpen) return null;

  const isGoingToVidyadhara = target === 'vidyadhara';

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0B1120]/95 backdrop-blur-md text-white animate-in fade-in duration-200">
      <div className="max-w-md w-full mx-4 p-8 rounded-3xl bg-[#131C31] border border-blue-500/30 shadow-2xl text-center space-y-6">
        
        {/* Animated Connecting Badges */}
        <div className="flex items-center justify-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-white p-2 flex items-center justify-center shadow-lg border border-amber-500/30">
            <Image 
              src="/assets/karmayogi_logo.png" 
              alt="iGOT Karmayogi" 
              width={40} 
              height={40} 
              className="object-contain" 
            />
          </div>

          <div className="flex items-center gap-1">
            <div className={`w-2 h-2 rounded-full ${step >= 1 ? 'bg-blue-400 animate-ping' : 'bg-slate-600'}`} />
            <ArrowRight className="w-5 h-5 text-blue-400" />
            <div className={`w-2 h-2 rounded-full ${step >= 2 ? 'bg-emerald-400 animate-ping' : 'bg-slate-600'}`} />
          </div>

          <div className="w-14 h-14 rounded-2xl bg-[#1A2233] p-2 flex items-center justify-center shadow-lg border border-emerald-500/30">
            <Image 
              src="/assets/logo.png" 
              alt="VidyaDhara" 
              width={40} 
              height={40} 
              className="object-contain" 
            />
          </div>
        </div>

        {/* Title & Status */}
        <div className="space-y-2">
          <span className="text-[10px] font-bold uppercase tracking-wider text-blue-400 bg-blue-500/10 px-3 py-1 rounded-full border border-blue-500/20">
            {isGoingToVidyadhara ? 'Subsystem Docking Pipeline' : 'Returning to Primary Portal'}
          </span>
          <h3 className="text-xl font-bold font-editorial">
            {isGoingToVidyadhara 
              ? 'Docking VidyaDhara into iGOT Bharat...' 
              : 'Returning to iGOT Karmayogi Bharat...'}
          </h3>
          <p className="text-xs text-slate-400">
            {isGoingToVidyadhara 
              ? 'Handing off session for Officer Ananya Sharma (SSS-2023-0492)' 
              : 'Synchronizing assessment badges and competency milestones'}
          </p>
        </div>

        {/* Verification Checklist */}
        <div className="bg-slate-900/60 rounded-2xl p-4 text-left text-xs space-y-2.5 border border-slate-800">
          <div className="flex items-center gap-2">
            <div className={`w-4 h-4 rounded-full flex items-center justify-center text-[10px] ${
              step >= 1 ? 'bg-emerald-500 text-white' : 'bg-slate-700 text-slate-400'
            }`}>
              <Check className="w-3 h-3" />
            </div>
            <span className={step >= 1 ? 'text-slate-200 font-medium' : 'text-slate-500'}>
              {isGoingToVidyadhara ? 'DoPT / iGOT SSO Session Verified' : 'Session Tokens Preserved'}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <div className={`w-4 h-4 rounded-full flex items-center justify-center text-[10px] ${
              step >= 2 ? 'bg-emerald-500 text-white' : 'bg-slate-700 text-slate-400'
            }`}>
              <Check className="w-3 h-3" />
            </div>
            <span className={step >= 2 ? 'text-slate-200 font-medium' : 'text-slate-500'}>
              {isGoingToVidyadhara ? 'MoSPI Cadre Specialization Loaded' : 'Passbook Competencies Synced'}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <div className={`w-4 h-4 rounded-full flex items-center justify-center text-[10px] ${
              step >= 3 ? 'bg-emerald-500 text-white' : 'bg-slate-700 text-slate-400'
            }`}>
              <Check className="w-3 h-3" />
            </div>
            <span className={step >= 3 ? 'text-slate-200 font-medium' : 'text-slate-500'}>
              {isGoingToVidyadhara ? 'Intelligent IRT Engine Initialized' : 'Navigating to Dashboard'}
            </span>
          </div>
        </div>

        <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
          <div 
            className="bg-gradient-to-r from-blue-500 to-emerald-400 h-full transition-all duration-300 ease-out"
            style={{ width: `${(step / 3) * 100}%` }}
          />
        </div>
      </div>
    </div>
  );
}
