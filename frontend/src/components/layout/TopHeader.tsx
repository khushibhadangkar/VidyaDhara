'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Search, Globe, Bell, ChevronDown, CheckCircle2, FileText, AlertCircle, Award, Compass, Loader2 } from 'lucide-react';
import { MOCK_OFFICER } from '@/data/mockData';
import { useLanguage } from '@/context/LanguageContext';
import { useIgot } from '@/context/IgotContext';
import { Language } from '@/data/translations';

interface TopHeaderProps {
  onOpenAssistant: (query?: string) => void;
  onOpenSearch?: () => void;
  onOpenDemoTour?: () => void;
}

export default function TopHeader({ onOpenAssistant, onOpenDemoTour }: TopHeaderProps) {
  const { language, setLanguage, t, supportedLanguages, isLoading } = useLanguage();
  const { igotProfile } = useIgot();
  const [searchQuery, setSearchQuery] = useState('');
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showLangMenu, setShowLangMenu] = useState(false);

  const notifications = [
    {
      id: 1,
      title: 'NSS 80th Round Training Schedule Released',
      dept: 'Socio-Economic Surveys Division',
      time: '2 hrs ago',
      icon: <FileText className="w-4 h-4 text-[#264092]" />,
    },
    {
      id: 2,
      title: 'Periodic Labour Force Data Validation Assessment Due',
      dept: 'Training Division',
      time: 'Yesterday',
      icon: <AlertCircle className="w-4 h-4 text-[#F37023]" />,
    },
    {
      id: 3,
      title: 'Skill Milestone Achieved: Stratified Sampling',
      dept: 'iGOT Mission Karmayogi',
      time: '3 days ago',
      icon: <CheckCircle2 className="w-4 h-4 text-[#1D70B8]" />,
    },
  ];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onOpenAssistant(searchQuery);
    }
  };

  const currentLangObj = supportedLanguages.find(l => l.code === language) || {
    code: language,
    name: language,
    native: language,
    short: language.toUpperCase().slice(0, 2)
  };

  return (
    <header className="h-16 px-8 flex items-center justify-between border-b border-[#E6DFD3] bg-[#F5F2EB]/95 backdrop-blur-md sticky top-0 z-20">
      {/* Top-Left Institutional Tagline */}
      <div className="hidden lg:flex items-center gap-2.5">
        <div className="flex items-center gap-1">
          <span className="w-2 h-2 rounded-full bg-[#F37023]" />
          <span className="w-2 h-2 rounded-full bg-[#138808]" />
        </div>
        <div className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.12em] uppercase text-[#475569] font-sans">
          <span>MoSPI</span>
          <span className="text-[#CBD5E1]">·</span>
          <span className="text-[#264092]">Mission Karmayogi</span>
          <span className="text-[#CBD5E1]">|</span>
          <span className="text-[#F37023] font-bold tracking-normal normal-case font-editorial text-xs">
            {t.slogan}
          </span>
        </div>
      </div>

      {/* Center Search Bar */}
      <div className="flex-1 max-w-xl mx-4 lg:mx-8">
        <form onSubmit={handleSearchSubmit} className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#64748B] pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t.searchPlaceholder}
            className="w-full pl-11 pr-4 py-2 text-xs md:text-sm bg-[#EEF2FB]/70 hover:bg-[#EEF2FB] focus:bg-white text-[#1A2233] placeholder-[#64748B] rounded-full border border-transparent focus:border-[#264092]/40 focus:outline-none transition-all duration-200 shadow-xs"
          />
        </form>
      </div>

      {/* Right Controls: Camera Demo, Language Selector, Notifications & Profile */}
      <div className="flex items-center gap-3 relative">
        {/* Guided Tour Walkthrough Button */}
        {onOpenDemoTour && (
          <button
            type="button"
            onClick={onOpenDemoTour}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#FFF4EC] hover:bg-[#FFE8D6] text-[#F37023] border border-[#F37023]/30 transition-all text-xs font-bold shadow-xs hover:scale-105"
            title="Start Guided Feature Tour"
          >
            <Compass className="w-4 h-4 text-[#F37023]" />
            <span>Guided Tour</span>
          </button>
        )}

        {/* Language Selector Dropdown */}
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setShowLangMenu(!showLangMenu);
              setShowNotifications(false);
              setShowProfileMenu(false);
            }}
            aria-label="Select language"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#EEF2FB]/80 hover:bg-[#E2EAF8] text-[#475569] hover:text-[#264092] transition-colors border border-transparent hover:border-[#264092]/20 text-xs font-semibold"
            title="Change Language / भाषा बदलें"
          >
            {isLoading ? (
              <Loader2 className="w-4 h-4 text-[#264092] animate-spin" />
            ) : (
              <Globe className="w-4 h-4 text-[#264092]" />
            )}
            <span>{currentLangObj.short}</span>
            <ChevronDown className="w-3 h-3 text-[#64748B]" />
          </button>

          {/* Language Menu Dropdown */}
          {showLangMenu && (
            <div className="absolute right-0 mt-2 w-56 max-h-80 overflow-y-auto bg-white rounded-2xl border border-[#E6DFD3] shadow-editorial p-1.5 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
              <div className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#64748B] border-b border-[#E6DFD3] mb-1 flex items-center justify-between">
                <span>Select Language / भाषा</span>
                {isLoading && <Loader2 className="w-3 h-3 text-[#F37023] animate-spin" />}
              </div>
              {supportedLanguages.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => {
                    setLanguage(lang.code);
                    setShowLangMenu(false);
                  }}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs transition-colors ${
                    language === lang.code
                      ? 'bg-[#EEF2FB] text-[#264092] font-bold'
                      : 'text-[#475569] hover:bg-[#FAF8F5] hover:text-[#1A2233]'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span className="font-semibold">{lang.native}</span>
                    <span className="text-[10px] text-[#94A3B8]">({lang.name})</span>
                  </div>
                  {language === lang.code && (
                    <span className="w-1.5 h-1.5 rounded-full bg-[#F37023]" />
                  )}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Bell Notifications */}
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setShowNotifications(!showNotifications);
              setShowProfileMenu(false);
            }}
            aria-label="View notifications"
            className="w-9 h-9 rounded-full flex items-center justify-center bg-[#EEF2FB]/80 hover:bg-[#E2EAF8] text-[#475569] hover:text-[#264092] transition-colors relative"
          >
            <Bell className="w-4 h-4 text-[#264092]" />
            <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-[#F37023] ring-2 ring-[#F5F2EB]" />
          </button>

          {/* Notifications Dropdown */}
          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 bg-white rounded-2xl border border-[#E6DFD3] shadow-editorial p-3 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
              <div className="flex items-center justify-between pb-2 mb-2 border-b border-[#E6DFD3] px-1">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                  Notifications
                </span>
                <span className="text-[10px] text-[#F37023] font-semibold cursor-pointer hover:underline">
                  Mark all read
                </span>
              </div>
              <div className="space-y-2">
                {notifications.map((n) => (
                  <div
                    key={n.id}
                    className="p-2 rounded-xl hover:bg-[#FAF8F5] transition-colors flex items-start gap-2.5 cursor-pointer"
                  >
                    <div className="mt-0.5 p-1.5 rounded-lg bg-[#EEF2FB]">
                      {n.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium text-[#1A2233] truncate">
                        {n.title}
                      </p>
                      <p className="text-[10px] text-[#64748B] truncate mt-0.5">
                        {n.dept} · {n.time}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* User Profile Chip */}
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setShowProfileMenu(!showProfileMenu);
              setShowNotifications(false);
            }}
            className="flex items-center gap-2.5 pl-1.5 pr-2.5 py-1 rounded-full bg-[#EEF2FB]/70 hover:bg-[#E2EAF8] transition-all border border-transparent hover:border-[#264092]/20"
          >
            <div className="relative w-8 h-8 rounded-full overflow-hidden border border-white/80">
              <Image
                src={MOCK_OFFICER.avatarUrl}
                alt={igotProfile?.firstName || MOCK_OFFICER.name}
                fill
                className="object-cover"
              />
            </div>
            <div className="text-left hidden sm:block">
              <div className="text-xs font-semibold text-[#1A2233] leading-tight">
                {igotProfile ? `${igotProfile.firstName} ${igotProfile.lastName}` : MOCK_OFFICER.name}
              </div>
              <div className="text-[10px] text-[#64748B] leading-tight">
                {igotProfile?.profileDetails?.employmentDetails?.designation || MOCK_OFFICER.title}
              </div>
            </div>
            <ChevronDown className="w-3.5 h-3.5 text-[#64748B]" />
          </button>

          {/* Profile Dropdown */}
          {showProfileMenu && (
            <div className="absolute right-0 mt-2 w-72 bg-white rounded-2xl border border-[#E2E8F0] shadow-editorial p-4 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
              <div className="flex items-center gap-3 pb-3 border-b border-[#E2E8F0]">
                <div className="relative w-10 h-10 rounded-full overflow-hidden">
                  <Image
                    src={MOCK_OFFICER.avatarUrl}
                    alt={igotProfile?.firstName || MOCK_OFFICER.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#1A2233] font-editorial">
                    {igotProfile ? `${igotProfile.firstName} ${igotProfile.lastName}` : MOCK_OFFICER.name}
                  </h4>
                  <p className="text-xs text-[#264092] font-semibold">{igotProfile?.profileDetails?.employmentDetails?.designation || MOCK_OFFICER.title}</p>
                  <p className="text-[10px] text-[#64748B]">{igotProfile?.profileDetails?.employmentDetails?.cadre || MOCK_OFFICER.cadre}</p>
                </div>
              </div>

              <div className="mt-3 space-y-1.5 text-xs text-[#475569]">
                <div className="flex justify-between py-1 border-b border-stone-100">
                  <span className="text-[#64748B]">Department</span>
                  <span className="font-medium text-[#1A2233] text-right truncate max-w-[150px]">
                    {igotProfile?.profileDetails?.employmentDetails?.departmentName || "NSSO (FOD)"}
                  </span>
                </div>
                <div className="flex justify-between py-1 border-b border-stone-100">
                  <span className="text-[#64748B]">Karmayogi ID</span>
                  <span className="font-mono text-[11px] text-[#F37023] font-bold">
                    {igotProfile?.id || MOCK_OFFICER.karmayogiId}
                  </span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-[#64748B]">Skill Score</span>
                  <span className="font-bold text-[#264092]">{MOCK_OFFICER.overallProficiency}%</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
