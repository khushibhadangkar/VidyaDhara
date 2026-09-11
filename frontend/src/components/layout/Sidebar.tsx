'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { 
  Compass, 
  Layers, 
  CheckSquare, 
  Route, 
  BookOpen, 
  ShieldCheck, 
  TrendingUp, 
  Sparkles,
  Bot,
  ChevronLeft,
  ChevronRight,
  Workflow
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export type NavScreen = 
  | 'home'
  | 'lifecycle'
  | 'competencies'
  | 'assessment'
  | 'journey'
  | 'courses'
  | 'evidence'
  | 'progress'
  | 'pdflab';

interface SidebarProps {
  currentScreen: NavScreen;
  onSelectScreen: (screen: NavScreen) => void;
  onOpenAssistant: () => void;
  isCollapsed?: boolean;
  onToggleCollapse?: () => void;
}

export default function Sidebar({ 
  currentScreen, 
  onSelectScreen, 
  onOpenAssistant,
  isCollapsed: controlledIsCollapsed,
  onToggleCollapse
}: SidebarProps) {
  const { t } = useLanguage();
  const [internalIsCollapsed, setInternalIsCollapsed] = useState(false);
  
  const isCollapsed = controlledIsCollapsed !== undefined ? controlledIsCollapsed : internalIsCollapsed;
  const toggleCollapse = onToggleCollapse || (() => setInternalIsCollapsed(!internalIsCollapsed));

  const navItems: { id: NavScreen; label: string; icon: React.ReactNode; badge?: string }[] = [
    { id: 'home', label: t.overview, icon: <Compass className="w-4 h-4" strokeWidth={1.75} /> },
    { id: 'lifecycle', label: t.competencyLifecycle || 'Competency Pipeline', icon: <Workflow className="w-4 h-4" strokeWidth={1.75} />, badge: '7-Step' },
    { id: 'competencies', label: t.myCompetencies, icon: <Layers className="w-4 h-4" strokeWidth={1.75} /> },
    { id: 'assessment', label: t.assessments, icon: <CheckSquare className="w-4 h-4" strokeWidth={1.75} /> },
    { id: 'journey', label: t.myLearning, icon: <Route className="w-4 h-4" strokeWidth={1.75} /> },
    { id: 'courses', label: t.igotCourses, icon: <BookOpen className="w-4 h-4" strokeWidth={1.75} />, badge: 'iGOT' },
    { id: 'evidence', label: t.assessmentResults, icon: <ShieldCheck className="w-4 h-4" strokeWidth={1.75} /> },
    { id: 'progress', label: t.progress, icon: <TrendingUp className="w-4 h-4" strokeWidth={1.75} /> },
  ];

  return (
    <aside 
      className={`h-screen sticky top-0 flex flex-col justify-between border-r border-[#E6DFD3] bg-[#F5F2EB] select-none z-30 transition-all duration-300 ease-in-out relative ${
        isCollapsed ? 'w-20 min-w-[80px]' : 'w-64 min-w-[256px]'
      }`}
    >
      {/* Collapse/Expand Toggle Button on Sidebar Border */}
      <button
        onClick={toggleCollapse}
        title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        className="absolute -right-3.5 top-7 bg-white hover:bg-[#EEF2FB] text-[#475569] hover:text-[#264092] p-1.5 rounded-full border border-[#E6DFD3] shadow-md transition-all duration-200 hover:scale-110 z-40 focus:outline-none"
      >
        {isCollapsed ? (
          <ChevronRight className="w-3.5 h-3.5 text-[#264092]" />
        ) : (
          <ChevronLeft className="w-3.5 h-3.5 text-[#264092]" />
        )}
      </button>

      {/* Top Branding Section */}
      <div className={`pt-6 ${isCollapsed ? 'px-3' : 'px-5'}`}>
        <div 
          onClick={() => onSelectScreen('home')}
          className="flex flex-col items-center text-center cursor-pointer group"
        >
          {/* VidyaDhara Insignia */}
          <div className={`relative rounded-full overflow-hidden shadow-sm border border-[#E6DFD3] ring-2 ring-[#264092]/15 bg-white p-1.5 transition-all duration-300 group-hover:scale-105 group-hover:ring-[#F37023]/30 ${
            isCollapsed ? 'w-11 h-11 mb-1' : 'w-[68px] h-[68px] mb-2.5'
          }`}>
            <Image
              src="/assets/logo.png"
              alt="VidyaDhara"
              width={68}
              height={68}
              className="w-full h-full object-contain rounded-full"
              priority
            />
          </div>

          {!isCollapsed && (
            <>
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
            </>
          )}
        </div>

        {/* Navigation Items (Prioritized IA) */}
        <nav className={`space-y-1 ${isCollapsed ? 'mt-6' : 'mt-5'}`}>
          {navItems.map((item) => {
            const isActive = currentScreen === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onSelectScreen(item.id)}
                title={isCollapsed ? item.label : undefined}
                className={`w-full flex items-center rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 relative group ${
                  isCollapsed ? 'justify-center p-2.5' : 'justify-between px-3.5 py-2.5'
                } ${
                  isActive
                    ? 'bg-[#EEF2FB] text-[#264092] font-semibold shadow-xs border border-[#264092]/15'
                    : 'text-[#475569] hover:bg-[#EBE5D8] hover:text-[#1A2233]'
                }`}
              >
                <div className={`flex items-center ${isCollapsed ? 'justify-center' : 'gap-3'}`}>
                  <span className={isActive ? 'text-[#264092]' : 'text-[#64748B]'}>
                    {item.icon}
                  </span>
                  {!isCollapsed && <span>{item.label}</span>}
                </div>

                {!isCollapsed && (
                  <div className="flex items-center gap-1.5">
                    {item.badge && (
                      <span className="text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-[#FFF4EC] text-[#F37023] border border-[#F37023]/25">
                        {item.badge}
                      </span>
                    )}
                    {isActive && (
                      <span className="w-1.5 h-1.5 rounded-full bg-[#F37023]" />
                    )}
                  </div>
                )}

                {/* Floating Tooltip when Collapsed */}
                {isCollapsed && (
                  <div className="absolute left-full ml-3 px-2.5 py-1.5 bg-[#1A2233] text-white text-xs font-medium rounded-lg shadow-xl opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity duration-200 z-50 whitespace-nowrap flex items-center gap-2">
                    <span>{item.label}</span>
                    {item.badge && (
                      <span className="text-[9px] font-bold uppercase px-1 py-0.2 rounded bg-[#F37023] text-white">
                        {item.badge}
                      </span>
                    )}
                  </div>
                )}
              </button>
            );
          })}
        </nav>

        {/* Embedded AI Tools */}
        <div className={`mt-4 pt-3 border-t border-[#E6DFD3] space-y-1`}>
          {!isCollapsed && (
            <div className="px-3 pb-1 flex items-center justify-between">
              <span className="text-[9px] font-bold uppercase tracking-[0.16em] text-[#94A3B8]">
                {t.aiTools}
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#138808]" />
            </div>
          )}

          <button
            onClick={() => onSelectScreen('pdflab')}
            title={isCollapsed ? t.questionGenerator : undefined}
            className={`w-full flex items-center rounded-xl text-xs font-medium transition-all relative group ${
              isCollapsed ? 'justify-center p-2.5' : 'justify-between px-3 py-2'
            } ${
              currentScreen === 'pdflab'
                ? 'bg-[#EEF2FB] text-[#264092] font-semibold border border-[#264092]/15'
                : 'text-[#475569] hover:bg-[#EBE5D8] hover:text-[#1A2233]'
            }`}
          >
            <div className={`flex items-center ${isCollapsed ? 'justify-center' : 'gap-2.5'}`}>
              <Sparkles className="w-3.5 h-3.5 text-[#F37023]" />
              {!isCollapsed && <span>{t.questionGenerator}</span>}
            </div>

            {isCollapsed && (
              <div className="absolute left-full ml-3 px-2.5 py-1.5 bg-[#1A2233] text-white text-xs font-medium rounded-lg shadow-xl opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity duration-200 z-50 whitespace-nowrap">
                {t.questionGenerator}
              </div>
            )}
          </button>

          <button
            onClick={onOpenAssistant}
            title={isCollapsed ? t.askVidyaDhara : undefined}
            className={`w-full flex items-center rounded-xl text-xs font-medium text-[#475569] hover:bg-[#EEF2FB] hover:text-[#264092] transition-colors group relative ${
              isCollapsed ? 'justify-center p-2.5' : 'justify-between px-3 py-2'
            }`}
          >
            <div className={`flex items-center ${isCollapsed ? 'justify-center' : 'gap-2.5'}`}>
              <Bot className="w-3.5 h-3.5 text-[#264092] group-hover:text-[#F37023] transition-colors" />
              {!isCollapsed && <span>{t.askVidyaDhara}</span>}
            </div>

            {isCollapsed && (
              <div className="absolute left-full ml-3 px-2.5 py-1.5 bg-[#1A2233] text-white text-xs font-medium rounded-lg shadow-xl opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity duration-200 z-50 whitespace-nowrap">
                {t.askVidyaDhara}
              </div>
            )}
          </button>
        </div>
      </div>

      {/* Bottom Section: India Image + Slogan + Accent */}
      <div className={`pb-5 relative overflow-hidden ${isCollapsed ? 'px-2' : 'px-6'}`}>
        {!isCollapsed ? (
          <>
            {/* India Image */}
            <div className="relative w-full h-36 mb-4 rounded-xl overflow-hidden">
              <Image
                src="/assets/indiaimage.png"
                alt="India"
                fill
                className="object-cover object-center"
                sizes="220px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#FAF8F5]/60 to-transparent" />
            </div>

            {/* Editorial Slogan with Official Institutional Cues */}
            <div className="space-y-0.5 text-left">
              <p className="text-[10px] text-[#F37023] font-bold tracking-wider uppercase font-sans">
                {t.nationalMission}
              </p>
              <p className="text-xs font-bold text-[#1A2233] tracking-tight font-editorial">
                {t.slogan}
              </p>
            </div>

            {/* Tricolor Accent Indicator Bar */}
            <div className="flex items-center gap-1.5 mt-2.5 mb-2.5">
              <div className="w-6 h-[3px] rounded-full bg-[#F37023]" />
              <div className="w-6 h-[3px] rounded-full bg-[#264092]" />
              <div className="w-6 h-[3px] rounded-full bg-[#138808]" />
            </div>

            <div className="mt-2 pt-2 border-t border-[#E6DFD3] space-y-1">
              <div className="text-[9px] tracking-[0.16em] text-[#64748B] uppercase text-center font-semibold">
                {t.govIndia}
              </div>
              <div className="text-center">
                <span className="text-[10px] font-mono font-bold text-[#264092]">KMY-GOV-992147</span>
              </div>
            </div>
          </>
        ) : (
          /* Collapsed Bottom View */
          <div className="flex flex-col items-center space-y-3 relative group">
            {/* Small Tricolor Bar */}
            <div className="flex items-center gap-1">
              <div className="w-2.5 h-[3px] rounded-full bg-[#F37023]" />
              <div className="w-2.5 h-[3px] rounded-full bg-[#264092]" />
              <div className="w-2.5 h-[3px] rounded-full bg-[#138808]" />
            </div>
            <div className="text-[9px] font-mono font-bold text-[#264092]">MoSPI</div>

            {/* Hover tooltip for collapsed bottom */}
            <div className="absolute left-full ml-3 bottom-0 px-3 py-2 bg-[#1A2233] text-white text-xs font-medium rounded-lg shadow-xl opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity duration-200 z-50 whitespace-nowrap space-y-0.5">
              <div className="text-[#F37023] font-bold text-[10px] uppercase">{t.nationalMission}</div>
              <div>{t.slogan}</div>
              <div className="text-[10px] text-[#94A3B8]">{t.govIndia}</div>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}

