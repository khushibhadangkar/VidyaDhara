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
  | 'resources';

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
    <aside className="w-60 min-w-[240px] h-screen sticky top-0 flex flex-col justify-between border-r border-[#E6DFD3] bg-[#F5F2EB] select-none z-30">
      {/* Top Branding Section */}
      <div className="pt-6 px-6">
        <div 
          onClick={() => onSelectScreen('home')}
          className="flex flex-col items-center text-center cursor-pointer group"
        >
          {/* VidyaDhara Insignia */}
          <div className="relative w-14 h-14 mb-2 rounded-2xl overflow-hidden shadow-xs border border-[#E6DFD3] bg-white p-1 transition-transform duration-300 group-hover:scale-105">
            <Image
              src="/assets/logo.png"
              alt="VidyaDhara - National Statistical Learning Ecosystem"
              width={56}
              height={56}
              className="w-full h-full object-contain"
              priority
            />
          </div>
          <h1 className="text-xl font-bold tracking-tight text-[#1A2233] font-editorial">
            VidyaDhara
          </h1>
          <p className="text-[11px] font-medium text-[#7C8BA1] font-devanagari tracking-wide -mt-0.5">
            विद्याधारा
          </p>
          <div className="flex items-center gap-1.5 mt-1">
            <span className="text-[9px] tracking-[0.18em] font-semibold text-[#64748B] uppercase">
              MoSPI
            </span>
            <span className="w-1 h-1 rounded-full bg-[#CBD5E1]" />
            <span className="text-[9px] font-bold text-[#F37023] uppercase tracking-wider">
              iGOT
            </span>
            <span className="w-1 h-1 rounded-full bg-[#CBD5E1]" />
            <span className="text-[9px] font-bold text-[#138808] uppercase tracking-wider">
              Karmayogi
            </span>
          </div>
        </div>

        {/* Navigation Items */}
        <nav className="mt-6 space-y-1">
          {navItems.map((item) => {
            const isActive = currentScreen === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onSelectScreen(item.id)}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-[#EEF2FB] text-[#264092] font-semibold shadow-xs border border-[#264092]/15'
                    : 'text-[#475569] hover:bg-[#EBE5D8] hover:text-[#1A2233]'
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

        {/* Special Quick Action: MCQ Laboratory & Constellation */}
        <div className="mt-5 pt-3.5 border-t border-[#E6DFD3] space-y-1">
          <button
            onClick={() => onSelectScreen('constellation')}
            className={`w-full flex items-center gap-2.5 px-3.5 py-2 rounded-lg text-xs font-medium transition-colors ${
              currentScreen === 'constellation'
                ? 'bg-[#EEF2FB] text-[#264092] font-semibold'
                : 'text-[#475569] hover:bg-[#EBE5D8] hover:text-[#1A2233]'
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
                : 'text-[#475569] hover:bg-[#EBE5D8] hover:text-[#1A2233]'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-[#F37023]" />
            <span>PDF → MCQ Lab</span>
          </button>
        </div>
      </div>

      {/* Bottom Section: Slogan, iGOT Saffron + Navy + Green Accent & Watermark */}
      <div className="px-6 pb-5 relative overflow-hidden">
        {/* Editorial Slogan with Official Institutional Cues */}
        <div className="space-y-0.5 text-left">
          <p className="text-[10px] text-[#F37023] font-bold tracking-wider uppercase font-sans">
            National Mission
          </p>
          <p className="text-xs font-bold text-[#1A2233] tracking-tight font-editorial">
            Better Data, Brighter Bharat
          </p>
          <p className="text-[10px] text-[#64748B] font-devanagari">
            बेटर डेटा, ब्राइटर भारत
          </p>
        </div>

        {/* Tricolor Accent Indicator Bar (Saffron, Karmayogi Navy, Institutional Green) */}
        <div className="flex items-center gap-1.5 mt-2.5 mb-2.5">
          <div className="w-6 h-[3px] rounded-full bg-[#F37023]" />
          <div className="w-6 h-[3px] rounded-full bg-[#264092]" />
          <div className="w-6 h-[3px] rounded-full bg-[#138808]" />
        </div>

        {/* Watermark Illustration of Parliament / Rashtrapati Bhavan Dome */}
        <div className="relative w-full h-20 opacity-35 pointer-events-none mt-1 mix-blend-multiply">
          <Image
            src="/assets/parliament_watermark.png"
            alt="National Architecture Watermark"
            fill
            className="object-contain object-bottom filter grayscale contrast-125"
          />
        </div>

        <div className="text-[9px] tracking-[0.16em] text-[#64748B] uppercase text-center font-semibold mt-1">
          Government of India · MoSPI
        </div>
      </div>
    </aside>
  );
}
