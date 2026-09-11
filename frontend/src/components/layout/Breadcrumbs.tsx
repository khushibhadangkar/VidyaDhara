'use client';

import React from 'react';
import { ChevronRight, Home } from 'lucide-react';
import { NavScreen } from './Sidebar';

interface BreadcrumbsProps {
  currentScreen: NavScreen;
  onNavigateHome: () => void;
  extraLabel?: string;
}

export default function Breadcrumbs({ currentScreen, onNavigateHome, extraLabel }: BreadcrumbsProps) {
  if (currentScreen === 'home' && !extraLabel) {
    return null;
  }

  const getScreenDetails = (screen: NavScreen): { category: string; title: string } => {
    switch (screen) {
      case 'competencies':
        return { category: 'My Profile', title: 'My Skills' };
      case 'assessment':
        return { category: 'Assessments', title: 'Skill Assessments' };
      case 'journey':
        return { category: 'Courses', title: 'Personalized Journey' };
      case 'courses':
        return { category: 'Courses', title: 'iGOT Courses' };
      case 'evidence':
        return { category: 'Records', title: 'Test Results & Certificates' };
      case 'progress':
        return { category: 'Records', title: 'My Progress' };
      case 'pdflab':
        return { category: 'Tools', title: 'Document Lab' };
      default:
        return { category: 'Portal', title: 'Overview' };
    }
  };

  const details = getScreenDetails(currentScreen);

  return (
    <nav
      aria-label="Breadcrumb"
      className="px-8 py-2.5 bg-white/70 border-b border-[#E6DFD3] text-xs font-sans text-[#64748B] flex items-center gap-2 overflow-x-auto no-scrollbar no-print"
    >
      <button
        onClick={onNavigateHome}
        className="flex items-center gap-1.5 hover:text-[#264092] font-medium transition-colors shrink-0"
        title="Go to Home Overview"
      >
        <Home className="w-3.5 h-3.5 text-[#264092]" />
        <span>Home</span>
      </button>

      <ChevronRight className="w-3.5 h-3.5 text-[#CBD5E1] shrink-0" />
      <span className="font-medium text-[#64748B] shrink-0">{details.category}</span>

      <ChevronRight className="w-3.5 h-3.5 text-[#CBD5E1] shrink-0" />
      <span className="font-bold text-[#1A2233] truncate">
        {extraLabel || details.title}
      </span>
    </nav>
  );
}
