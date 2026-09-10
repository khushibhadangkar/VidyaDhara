'use client';

import React, { useState } from 'react';
import Sidebar, { NavScreen } from '@/components/layout/Sidebar';
import TopHeader from '@/components/layout/TopHeader';
import GovAccessibilityBar from '@/components/layout/GovAccessibilityBar';
import GovFooter from '@/components/layout/GovFooter';
import Breadcrumbs from '@/components/layout/Breadcrumbs';
import HeroSection from '@/components/home/HeroSection';
import ConstellationCard from '@/components/home/ConstellationCard';
import GrowthAreasCard from '@/components/home/GrowthAreasCard';
import LearningPathCard from '@/components/home/LearningPathCard';
import RecommendedCourses from '@/components/home/RecommendedCourses';
import NextActionCard from '@/components/home/NextActionCard';
import AskCard from '@/components/home/AskCard';

// Dedicated Screens
import ConstellationScreen from '@/components/screens/ConstellationScreen';
import LearningJourneyScreen from '@/components/screens/LearningJourneyScreen';
import AssessmentScreen from '@/components/screens/AssessmentScreen';
import PdfLabScreen from '@/components/screens/PdfLabScreen';
import IGotResourcesScreen from '@/components/screens/IGotResourcesScreen';
import ProgressScreen from '@/components/screens/ProgressScreen';
import EvidenceScreen from '@/components/screens/EvidenceScreen';

// AI Drawer, Tour & Preloader
import AskVidyaDharaDrawer from '@/components/assistant/AskVidyaDharaDrawer';
import FloatingVidyaDhara from '@/components/assistant/FloatingVidyaDhara';
import InteractiveDemoTour from '@/components/common/InteractiveDemoTour';
import Preloader from '@/components/common/Preloader';

import { CourseItem, RECOMMENDED_COURSES } from '@/data/mockData';
import { X, Clock, BarChart, Bookmark, CheckCircle2 } from 'lucide-react';
import Image from 'next/image';

import { AssessmentTab } from '@/components/screens/assessment/AssessmentHub';

export default function VidyaDharaApp() {
  const [currentScreen, setCurrentScreen] = useState<NavScreen>('home');
  const [assessmentTab, setAssessmentTab] = useState<AssessmentTab | undefined>('take-assessment');
  const [isAssistantOpen, setIsAssistantOpen] = useState(false);
  const [isDemoTourOpen, setIsDemoTourOpen] = useState(false);
  const [tourMode, setTourMode] = useState<'general' | 'assessment'>('general');
  const [assistantInitialQuery, setAssistantInitialQuery] = useState<string | undefined>(undefined);
  const [selectedCourseModal, setSelectedCourseModal] = useState<CourseItem | null>(null);
  const [globalToast, setGlobalToast] = useState<string | null>(null);

  const showGlobalToast = (msg: string) => {
    setGlobalToast(msg);
    setTimeout(() => setGlobalToast(null), 3500);
  };

  const handleNavigate = (screen: NavScreen, tab?: AssessmentTab) => {
    if (tab) setAssessmentTab(tab);
    setCurrentScreen(screen);
  };

  const handleOpenAssistant = (query?: string) => {
    setAssistantInitialQuery(query);
    setIsAssistantOpen(true);
  };

  const handleSelectCourse = (course: CourseItem) => {
    setSelectedCourseModal(course);
  };

  const handleOpenTour = (mode: 'general' | 'assessment' = 'general') => {
    setTourMode(mode);
    setIsDemoTourOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#F5F2EB] text-[#111827] flex flex-col antialiased selection:bg-[#EEF2FB] selection:text-[#264092]">
      {/* Visual Splash & Portal Preloader */}
      <Preloader />

      {/* Top Mandatory GIGW 3.0 Government Accessibility & Identity Bar */}
      <GovAccessibilityBar />

      <div className="flex-1 flex flex-row min-w-0">
        {/* Left Sidebar */}
        <Sidebar
          currentScreen={currentScreen}
          onSelectScreen={(screen) => setCurrentScreen(screen)}
          onOpenAssistant={() => handleOpenAssistant()}
        />

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col min-w-0 bg-[#F5F2EB]">
          {/* Top Header */}
          <TopHeader
            onOpenAssistant={(q) => handleOpenAssistant(q)}
            onOpenDemoTour={() => handleOpenTour('general')}
          />

          {/* Institutional Breadcrumb Trail */}
          <Breadcrumbs
            currentScreen={currentScreen}
            onNavigateHome={() => setCurrentScreen('home')}
          />

          {/* Dynamic Screen Rendering */}
          <main id="main-content" tabIndex={-1} className="flex-1 pb-16 outline-none">
            {currentScreen === 'home' && (
              <div className="space-y-6 max-w-[1536px] mx-auto">
                {/* Hero Section */}
                <HeroSection
                  onContinueJourney={() => setCurrentScreen('journey')}
                  onBrowseCourses={() => setCurrentScreen('courses')}
                  onOpenDemoTour={() => handleOpenTour('general')}
                />

                {/* Middle 3-Column Row */}
                <div className="px-8 grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
                  {/* 1: Constellation Card (approx 4 cols) */}
                  <div className="md:col-span-4 flex flex-col">
                    <ConstellationCard
                      onViewDetails={() => setCurrentScreen('competencies')}
                    />
                  </div>

                  {/* 2: Top Growth Areas (approx 4 cols) */}
                  <div className="md:col-span-4 flex flex-col">
                    <GrowthAreasCard
                      onExploreGrowthArea={() => setCurrentScreen('competencies')}
                    />
                  </div>

                  {/* 3: Your Learning Path with Foliage Card (approx 4 cols) */}
                  <div className="md:col-span-4 flex flex-col">
                    <LearningPathCard
                      onContinueJourney={() => setCurrentScreen('journey')}
                      onSelectStep={() => setCurrentScreen('journey')}
                    />
                  </div>
                </div>

                {/* Bottom Row */}
                <div className="px-8 grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
                  {/* Recommended Courses */}
                  <div className="lg:col-span-8 xl:col-span-9">
                    <RecommendedCourses
                      onViewAll={() => setCurrentScreen('courses')}
                      onSelectCourse={handleSelectCourse}
                    />
                  </div>

                  {/* Right Widget: Next Action */}
                  <div className="lg:col-span-4 xl:col-span-3">
                    <NextActionCard onStartAssessment={() => setCurrentScreen('assessment')} />
                  </div>
                </div>
              </div>
            )}

            {currentScreen === 'competencies' && (
              <ConstellationScreen
                onBack={() => setCurrentScreen('home')}
                onStartAssessment={() => setCurrentScreen('assessment')}
                onExploreCourse={() => setCurrentScreen('courses')}
              />
            )}

            {currentScreen === 'assessment' && (
              <AssessmentScreen
                onBack={() => setCurrentScreen('home')}
                activeTab={assessmentTab}
                onSelectTab={(tab) => setAssessmentTab(tab)}
                onViewEvidence={() => setCurrentScreen('evidence')}
                onExploreCourses={() => setCurrentScreen('courses')}
                onOpenAssistant={(q) => handleOpenAssistant(q)}
                onOpenDemoTour={() => handleOpenTour('assessment')}
              />
            )}

            {currentScreen === 'journey' && (
              <LearningJourneyScreen
                onBack={() => setCurrentScreen('home')}
                onTakeAssessment={() => setCurrentScreen('assessment')}
                onExploreCourses={() => setCurrentScreen('courses')}
              />
            )}

            {currentScreen === 'courses' && (
              <IGotResourcesScreen
                onBack={() => setCurrentScreen('home')}
                onSelectCourse={handleSelectCourse}
              />
            )}

            {currentScreen === 'evidence' && (
              <EvidenceScreen
                onBack={() => setCurrentScreen('home')}
                onExploreCourse={() => setCurrentScreen('courses')}
                onStartAssessment={() => setCurrentScreen('assessment')}
              />
            )}

            {currentScreen === 'progress' && (
              <ProgressScreen
                onBack={() => setCurrentScreen('home')}
                onViewEvidence={() => setCurrentScreen('evidence')}
              />
            )}

            {currentScreen === 'pdflab' && (
              <PdfLabScreen
                onBack={() => setCurrentScreen('home')}
                onOpenAssistant={(q) => handleOpenAssistant(q)}
              />
            )}
          </main>

          {/* GIGW 3.0 Statutory Government Footer */}
          <GovFooter />
        </div>
      </div>

      {/* Course Detail Modal */}
      {selectedCourseModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl border border-[#E5E7EB] max-w-lg w-full overflow-hidden shadow-2xl relative">
            <div className="relative w-full h-44 bg-[#EAE5DA]">
              <Image
                src={selectedCourseModal.image}
                alt={selectedCourseModal.title}
                fill
                className="object-cover"
              />
              <button
                onClick={() => setSelectedCourseModal(null)}
                className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/60 hover:bg-black text-white flex items-center justify-center transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
              <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider bg-white/95 text-[#264092] font-mono shadow-xs">
                {selectedCourseModal.provider}
              </span>
            </div>

            <div className="p-6 space-y-4">
              <div className="space-y-1">
                <span className="text-xs font-semibold text-[#264092]">
                  {selectedCourseModal.competency}
                </span>
                <h3 className="text-xl font-bold font-editorial text-[#111827]">
                  {selectedCourseModal.title}
                </h3>
              </div>

              <p className="text-xs text-[#475569] leading-relaxed">
                {selectedCourseModal.summary}
              </p>

              <div className="flex items-center gap-4 py-2 border-y border-[#F1F5F9] text-xs text-[#64748B]">
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {selectedCourseModal.duration}
                </span>
                <span className="flex items-center gap-1">
                  <BarChart className="w-3.5 h-3.5" />
                  {selectedCourseModal.level}
                </span>
                <span>⭐ {selectedCourseModal.rating}</span>
                <span>{selectedCourseModal.enrolledCount}</span>
              </div>

              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  onClick={() => setSelectedCourseModal(null)}
                  className="px-4 py-2 rounded-xl border border-[#E5E7EB] text-xs font-semibold text-[#475569] hover:bg-[#EDE8DD] transition-colors"
                >
                  Close
                </button>
                <button
                  onClick={() => {
                    const courseTitle = selectedCourseModal.title;
                    setSelectedCourseModal(null);
                    showGlobalToast(`Successfully enrolled in "${courseTitle}" via Mission Karmayogi ID!`);
                  }}
                  className="px-5 py-2 rounded-xl bg-[#264092] hover:bg-[#1A2F6E] text-white text-xs font-semibold shadow-xs transition-colors"
                >
                  Enroll
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Global Toast Notification */}
      {globalToast && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#1A2233] text-white px-4 py-3 rounded-2xl shadow-xl flex items-center gap-2.5 text-xs font-semibold animate-in slide-in-from-bottom-3 duration-200 border border-white/10">
          <CheckCircle2 className="w-4 h-4 text-[#138808]" />
          <span>{globalToast}</span>
        </div>
      )}

      {/* Global Ask VidyaDhara Assistant Drawer */}
      <AskVidyaDharaDrawer
        isOpen={isAssistantOpen}
        onClose={() => setIsAssistantOpen(false)}
        initialQuery={assistantInitialQuery}
      />

      {/* Always-visible 3D Floating Assistant Button */}
      <FloatingVidyaDhara onOpen={() => handleOpenAssistant()} />

      {/* Interactive Camera Style Guided Feature Walkthrough Demo */}
      <InteractiveDemoTour
        isOpen={isDemoTourOpen}
        onClose={() => setIsDemoTourOpen(false)}
        onSelectScreen={handleNavigate}
        onOpenAssistant={(q) => handleOpenAssistant(q)}
        tourMode={tourMode}
      />
    </div>
  );
}
