'use client';

import React from 'react';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

interface HeroSectionProps {
  onContinueJourney: () => void;
}

export default function HeroSection({ onContinueJourney }: HeroSectionProps) {
  return (
    <section className="relative pt-6 pb-4 px-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
      {/* Left Column: Editorial Headline & Actions (approx 5 cols) */}
      <div className="lg:col-span-5 flex flex-col justify-center pr-2 xl:pr-6 z-10">
        <div className="inline-flex items-center gap-2 mb-3">
          <span className="px-2.5 py-0.5 rounded-full bg-[#EEF2FB] border border-[#264092]/20 text-[#264092] text-[10px] font-bold tracking-wider uppercase">
            iGOT Karmayogi Competency Hub
          </span>
        </div>

        <h1 className="text-5xl sm:text-6xl xl:text-[68px] leading-[1.04] tracking-[-0.02em] font-editorial text-[#1A2233]">
          Your<br />
          Growth<br />
          Strengthens<br />
          India&apos;s Story.
        </h1>

        <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-[#475569] max-w-md font-sans">
          Build the skills to turn data into better decisions. Personalised learning
          for a stronger Official Statistical System under Mission Karmayogi.
        </p>

        <div className="mt-7 flex items-center">
          <button
            onClick={onContinueJourney}
            className="group flex items-center gap-3.5 pr-5 py-1.5 rounded-full hover:bg-[#EEF2FB]/80 transition-all duration-200"
          >
            <div className="w-10 h-10 rounded-full bg-[#264092] group-hover:bg-[#F37023] flex items-center justify-center text-white transition-colors duration-200 shadow-sm">
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </div>
            <span className="text-sm font-semibold text-[#1A2233] tracking-tight group-hover:text-[#F37023] transition-colors">
              Continue Your Journey
            </span>
          </button>
        </div>
      </div>

      {/* Right Column: Monumental India Gate Archway Vista & Connected Spine (approx 7 cols) */}
      <div className="lg:col-span-7 relative w-full h-[360px] sm:h-[400px] xl:h-[430px] rounded-2xl overflow-hidden shadow-arch border border-[#264092]/10">
        <Image
          src="/assets/hero_arch.png"
          alt="India Gate Monumental Archway with MoSPI Statistical Officer"
          fill
          className="object-cover object-center"
          priority
        />

        {/* Subtle top edge gradient overlay for depth */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent pointer-events-none" />
      </div>
    </section>
  );
}
