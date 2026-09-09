'use client';

import React from 'react';
import Image from 'next/image';
import { 
  Home, 
  Compass, 
  BookOpen, 
  CheckSquare, 
  BarChart2, 
  Users, 
  BookmarkCheck,
  Award
} from 'lucide-react';

export type NavScreen = 
  | 'home'
  | 'constellation'
  | 'journey'
  | 'learn'
  | 'assess'
  | 'pdflab'
  | 'insights'
  | 'community'
  | 'resources'
  | 'workforce';

interface SidebarProps {
  currentScreen: NavScreen;
  onSelectScreen: (screen: NavScreen) => void;
  onOpenAssistant: () => void;
}

export default function Sidebar({ currentScreen, onSelectScreen, onOpenAssistant }: SidebarProps) {
  const navItems: { id: NavScreen; label: string; icon: React.ReactNode }[] = [
    { id: 'home', label: 'Home', icon: <Home className="w-4 h-4" strokeWidth={1.75} /> },
    { id: 'journey', label: 'My Journey', icon: <Compass className="w-4 h-4" strokeWidth={1.75} /> },
    { id: 'learn', label: 'Learn', icon: <BookOpen className="w-4 h-4" strokeWidth={1.75} /> },
    { id: 'assess', label: 'Assess', icon: <CheckSquare className="w-4 h-4" strokeWidth={1.75} /> },
    { id: 'insights', label: 'Insights', icon: <BarChart2 className="w-4 h-4" strokeWidth={1.75} /> },
    { id: 'community', label: 'Community', icon: <Users className="w-4 h-4" strokeWidth={1.75} /> },
    { id: 'resources', label: 'Resources', icon: <BookmarkCheck className="w-4 h-4" strokeWidth={1.75} /> },
  ];

  return (
    <aside className="w-60 min-w-[240px] h-screen sticky top-0 flex flex-col justify-between border-r border-[#E2E8F0] bg-[#F8F9FB] select-none z-30">
      {/* Top Branding Section */}
      <div className="pt-6 px-6">
        <div 
          onClick={() => onSelectScreen('home')}
          className="flex flex-col items-center text-center cursor-pointer group"
        >
          {/* Ashoka Pillar Lion Capital Emblem */}
          <div className="relative w-12 h-14 mb-2 transition-transform duration-300 group-hover:scale-105">
            <Image
              src="/assets/emblem.png"
              alt="National Emblem of India - MoSPI"
              fill
              className="object-contain"
              priority
            />
          </div>
          <h1 className="text-xl font-bold tracking-tight text-[#1A2233] font-editorial">
            StatSaarthi
          </h1>
          <div className="flex items-center gap-1.5 mt-0.5">
            <span className="text-[10px] tracking-[0.2em] font-semibold text-[#64748B] uppercase">
              MoSPI
            </span>
            <span className="w-1 h-1 rounded-full bg-[#CBD5E1]" />
            <span className="text-[10px] font-bold text-[#F37023] uppercase tracking-wider">
              iGOT
            </span>
          </div>
        </div>

        {/* Navigation Items */}
        <nav className="mt-7 space-y-1">
          {navItems.map((item) => {
            const isActive = currentScreen === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onSelectScreen(item.id)}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-[#EEF2FB] text-[#264092] font-semibold shadow-xs border border-[#264092]/15'
                    : 'text-[#475569] hover:bg-[#F1F4F9] hover:text-[#1A2233]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className={isActive ? 'text-[#264092]' : 'text-[#64748B]'}>
                    {item.icon}
                  </span>
                  <span>{item.label}</span>
                </div>
                {isActive && (
                  <span className="w-1.5 h-1.5 rounded-full bg-[#F37023]" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Special Quick Action: MCQ Laboratory, Constellation & Workforce */}
        <div className="mt-6 pt-4 border-t border-[#E2E8F0] space-y-1">
          <button
            onClick={() => onSelectScreen('constellation')}
            className={`w-full flex items-center gap-2.5 px-3.5 py-2 rounded-lg text-xs font-medium transition-colors ${
              currentScreen === 'constellation'
                ? 'bg-[#EEF2FB] text-[#264092] font-semibold'
                : 'text-[#475569] hover:bg-[#F1F4F9] hover:text-[#1A2233]'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-[#264092]" />
            <span>Competency Radar</span>
          </button>
          <button
            onClick={() => onSelectScreen('pdflab')}
            className={`w-full flex items-center gap-2.5 px-3.5 py-2 rounded-lg text-xs font-medium transition-colors ${
              currentScreen === 'pdflab'
                ? 'bg-[#EEF2FB] text-[#264092] font-semibold'
                : 'text-[#475569] hover:bg-[#F1F4F9] hover:text-[#1A2233]'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-[#F37023]" />
            <span>PDF → MCQ Lab</span>
          </button>
          <button
            onClick={() => onSelectScreen('workforce')}
            className={`w-full flex items-center gap-2.5 px-3.5 py-2 rounded-lg text-xs font-medium transition-colors ${
              currentScreen === 'workforce'
                ? 'bg-[#EEF2FB] text-[#264092] font-semibold'
                : 'text-[#475569] hover:bg-[#F1F4F9] hover:text-[#1A2233]'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-[#1D70B8]" />
            <span>Workforce Intel</span>
          </button>
        </div>
      </div>

      {/* Bottom Section: Slogan, iGOT Saffron + Navy Accent & Watermark */}
      <div className="px-6 pb-6 relative overflow-hidden">
        {/* Editorial Slogan */}
        <div className="space-y-0.5 text-xs text-[#64748B] font-editorial italic text-left">
          <p>Data</p>
          <p>People</p>
          <p>Progress</p>
          <p className="font-semibold text-[#1A2233] not-italic">A Stronger India</p>
        </div>

        {/* Dual Bar (Karmayogi Saffron & iGOT Royal Blue) */}
        <div className="flex items-center gap-1.5 mt-3 mb-4">
          <div className="w-7 h-[3px] rounded-full bg-[#F37023]" />
          <div className="w-7 h-[3px] rounded-full bg-[#264092]" />
        </div>

        {/* Watermark Illustration of Parliament / Rashtrapati Bhavan Dome */}
        <div className="relative w-full h-24 opacity-45 pointer-events-none mt-2 mix-blend-multiply">
          <Image
            src="/assets/parliament_watermark.png"
            alt="National Architecture Watermark"
            fill
            className="object-contain object-bottom filter grayscale contrast-125"
          />
        </div>

        <div className="text-[9px] tracking-[0.18em] text-[#64748B] uppercase text-center font-medium mt-1">
          STATISTICS FOR A BRIGHTER BHARAT
        </div>
      </div>
    </aside>
  );
}
