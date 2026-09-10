'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';

interface PreloaderProps {
  minDuration?: number; // Minimum display time in ms (default 1200ms)
}

export default function Preloader({ minDuration = 1400 }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const [statusIndex, setStatusIndex] = useState(0);

  const statusMessages = [
    'Initializing VidyaDhara Learning System...',
    'Loading Statistical Competency Framework...',
    'Syncing with iGOT Karmayogi Bharat...',
    'Readying Assessment & Analytics Engine...'
  ];

  useEffect(() => {
    setIsMounted(true);

    // Dynamic smooth progress simulation
    const startTime = Date.now();
    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const calculatedProgress = Math.min(100, Math.floor((elapsed / minDuration) * 100));
      setProgress(calculatedProgress);

      // Cycle status messages
      if (calculatedProgress > 25 && calculatedProgress <= 55) {
        setStatusIndex(1);
      } else if (calculatedProgress > 55 && calculatedProgress <= 85) {
        setStatusIndex(2);
      } else if (calculatedProgress > 85) {
        setStatusIndex(3);
      }

      if (elapsed >= minDuration) {
        clearInterval(interval);
        setProgress(100);
        setTimeout(() => {
          setIsLoaded(true);
        }, 200);
      }
    }, 30);

    return () => clearInterval(interval);
  }, [minDuration]);

  // If loading finished and transition completed, don't render DOM nodes
  const [shouldRemove, setShouldRemove] = useState(false);
  useEffect(() => {
    if (isLoaded) {
      const timer = setTimeout(() => {
        setShouldRemove(true);
      }, 600);
      return () => clearTimeout(timer);
    }
  }, [isLoaded]);

  if (shouldRemove) return null;

  return (
    <div
      aria-label="Loading VidyaDhara Portal"
      role="progressbar"
      aria-valuenow={progress}
      aria-valuemin={0}
      aria-valuemax={100}
      className={`fixed inset-0 z-[99999] flex flex-col items-center justify-center bg-[#F5F2EB] transition-all duration-600 ease-out select-none ${
        isLoaded ? 'opacity-0 pointer-events-none scale-105' : 'opacity-100'
      }`}
      style={{
        background: 'radial-gradient(circle at center, #FFFFFF 0%, #FAF8F5 45%, #F5F2EB 100%)'
      }}
    >
      {/* Background Decorative Rings */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none flex items-center justify-center">
        <div className="w-[500px] h-[500px] rounded-full border border-[#264092]/5 animate-ping duration-1000 opacity-20" />
        <div className="w-[360px] h-[360px] rounded-full border border-[#F37023]/10" />
      </div>

      <div className="relative flex flex-col items-center max-w-sm px-6 text-center z-10">
        {/* Animated Glow & Logo Container */}
        <div className="relative mb-6">
          {/* Subtle Outer Spinner Ring */}
          <div className="absolute -inset-2.5 rounded-full border-2 border-transparent border-t-[#F37023] border-r-[#264092] border-b-[#138808] animate-spin opacity-80" />
          
          {/* Subtle Outer Pulse Glow */}
          <div className="absolute -inset-1 rounded-full bg-gradient-to-tr from-[#264092]/20 via-[#F37023]/20 to-[#138808]/20 blur-md animate-pulse" />

          {/* Logo Frame */}
          <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-white p-2 shadow-2xl ring-4 ring-white flex items-center justify-center overflow-hidden border border-[#E6DFD3]">
            <Image
              src="/assets/Logo.JPG"
              alt="VidyaDhara National Portal"
              width={112}
              height={112}
              priority
              className="w-full h-full object-contain rounded-full transform transition-transform duration-500 hover:scale-105"
            />
          </div>
        </div>

        {/* Title & Branding */}
        <h1 className="text-2xl font-bold font-editorial text-[#1A2233] tracking-tight mb-0.5">
          VidyaDhara
        </h1>
        <p className="text-xs font-semibold text-[#64748B] font-devanagari tracking-wide mb-1">
          विद्याधारा
        </p>
        <p className="text-[11px] font-medium text-[#475569] max-w-xs mb-5">
          National Statistical Learning &amp; Skill Development Portal
        </p>

        {/* Official Tag Badges */}
        <div className="flex items-center gap-1.5 mb-6 text-[9.5px] font-semibold uppercase tracking-wider text-[#64748B] bg-white/80 backdrop-blur-sm px-3 py-1 rounded-full border border-[#E2E8F0] shadow-xs">
          <span>MoSPI</span>
          <span className="w-1 h-1 rounded-full bg-[#CBD5E1]" />
          <span className="text-[#F37023]">Mission Karmayogi</span>
          <span className="w-1 h-1 rounded-full bg-[#CBD5E1]" />
          <span className="text-[#138808]">GIGW 3.0</span>
        </div>

        {/* Progress Bar Container */}
        <div className="w-56 h-1.5 bg-[#E2E8F0] rounded-full overflow-hidden mb-3 relative shadow-inner">
          <div
            className="h-full bg-gradient-to-r from-[#264092] via-[#F37023] to-[#138808] rounded-full transition-all duration-100 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Dynamic Status Text */}
        <div className="h-4 flex items-center justify-center">
          <span className="text-[11px] font-medium text-[#64748B] animate-pulse">
            {statusMessages[statusIndex]}
          </span>
        </div>
      </div>

      {/* Bottom Subtext */}
      <div className="absolute bottom-6 text-center text-[10px] text-[#94A3B8]">
        Government of India · Ministry of Statistics and Programme Implementation
      </div>
    </div>
  );
}
