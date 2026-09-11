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

// Dedicated Screens
import ConstellationScreen from '@/components/screens/ConstellationScreen';
import LearningJourneyScreen from '@/components/screens/LearningJourneyScreen';
import AssessmentScreen from '@/components/screens/AssessmentScreen';
import PdfLabScreen from '@/components/screens/PdfLabScreen';
import IGotResourcesScreen from '@/components/screens/IGotResourcesScreen';
import ProgressScreen from '@/components/screens/ProgressScreen';
import EvidenceScreen from '@/components/screens/EvidenceScreen';
import CompetencyLifecycleScreen from '@/components/screens/CompetencyLifecycleScreen';

// AI Drawer, Tour & Preloader
import AskVidyaDharaDrawer from '@/components/assistant/AskVidyaDharaDrawer';
import FloatingVidyaDhara from '@/components/assistant/FloatingVidyaDhara';
import InteractiveDemoTour from '@/components/common/InteractiveDemoTour';
import Preloader from '@/components/common/Preloader';

// iGOT Bharat Portal Mock & Subsystem Integration
import IgotPortalMock from '@/components/igot-mock/IgotPortalMock';
import IntegrationTransition from '@/components/igot-mock/IntegrationTransition';
import IgotIntegrationModal from '@/components/igot-mock/IgotIntegrationModal';

import { CourseItem, RECOMMENDED_COURSES, getIgotCourseUrl } from '@/data/mockData';
import { X, Clock, BarChart, CheckCircle2, ExternalLink, GraduationCap, Sparkles } from 'lucide-react';
import Image from 'next/image';

import { AssessmentTab } from '@/components/screens/assessment/AssessmentHub';

export default function VidyaDharaApp() {
  // Active Portal: defaults to 'igot' on reload so evaluators/users see the mock iGOT clone first!
  const [activePortal, setActivePortal] = useState<'igot' | 'vidyadhara'>('igot');
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [transitionTarget, setTransitionTarget] = useState<'vidyadhara' | 'igot'>('vidyadhara');
  const [targetScreenAfterTransition, setTargetScreenAfterTransition] = useState<NavScreen>('home');
  const [isIntegrationModalOpen, setIsIntegrationModalOpen] = useState(false);

  const [currentScreen, setCurrentScreen] = useState<NavScreen>('home');
  const [assessmentTab, setAssessmentTab] = useState<AssessmentTab | undefined>('take-assessment');
  const [isAssistantOpen, setIsAssistantOpen] = useState(false);
  const [isDemoTourOpen, setIsDemoTourOpen] = useState(false);
  const [tourMode, setTourMode] = useState<'general' | 'assessment'>('general');
  const [assistantInitialQuery, setAssistantInitialQuery] = useState<string | undefined>(undefined);
  const [selectedCourseModal, setSelectedCourseModal] = useState<CourseItem | null>(null);
  const [globalToast, setGlobalToast] = useState<string | null>(null);
  const [pendingAiCourse, setPendingAiCourse] = useState<{ id: string; title: string } | null>(null);

  const [enrolledCourseIds, setEnrolledCourseIds] = useState<string[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('vidyadhara_enrolled_courses');
      if (saved) {
        try {
          return JSON.parse(saved);
        } catch {}
      }
    }
    return ['course-1'];
  });

  const showGlobalToast = (msg: string) => {
    setGlobalToast(msg);
    setTimeout(() => setGlobalToast(null), 3500);
  };

  const handleEnrollCourse = (course: CourseItem) => {
    setEnrolledCourseIds((prev) => {
      const updated = prev.includes(course.id) ? prev : [...prev, course.id];
      if (typeof window !== 'undefined') {
        localStorage.setItem('vidyadhara_enrolled_courses', JSON.stringify(updated));
      }
      return updated;
    });
    showGlobalToast(`Successfully enrolled in "${course.title}" via Mission Karmayogi ID!`);
  };

  const handleOpenAssistant = (initialQuery?: string) => {
    setAssistantInitialQuery(initialQuery);
    setIsAssistantOpen(true);
  };

  const handleOpenTour = (mode: 'general' | 'assessment' = 'general') => {
    setTourMode(mode);
    setIsDemoTourOpen(true);
  };

  const handleSelectCourse = (course: CourseItem) => {
    setSelectedCourseModal(course);
  };

  const handleLaunchVidyadhara = (screen: string = 'home') => {
    setTransitionTarget('vidyadhara');
    setTargetScreenAfterTransition((screen as NavScreen) || 'home');
    setIsTransitioning(true);
  };

  const handleReturnToIgot = () => {
    setTransitionTarget('igot');
    setIsTransitioning(true);
  };

  const handleTransitionComplete = () => {
    setIsTransitioning(false);
    if (transitionTarget === 'vidyadhara') {
      setActivePortal('vidyadhara');
      setCurrentScreen(targetScreenAfterTransition);
    } else {
      setActivePortal('igot');
    }
  };

  return (
    <>
      <Preloader />

      {/* Seamless Transition Overlay between iGOT and VidyaDhara */}
      <IntegrationTransition
        isOpen={isTransitioning}
        target={transitionTarget}
        onComplete={handleTransitionComplete}
      />

      {/* Architectural Integration Modal */}
      <IgotIntegrationModal
        isOpen={isIntegrationModalOpen}
        onClose={() => setIsIntegrationModalOpen(false)}
        onLaunchVidyadhara={() => {
          setIsIntegrationModalOpen(false);
          handleLaunchVidyadhara('home');
        }}
      />

      {activePortal === 'igot' ? (
        <IgotPortalMock onLaunchVidyadhara={handleLaunchVidyadhara} />
      ) : (
        <div className="min-h-screen bg-[#FDFBF7] text-[#111827] flex flex-col font-sans">
          {/* Top iGOT Integration Dock Bar */}
          <div className="bg-[#0F172A] text-white px-4 sm:px-8 py-2 flex items-center justify-between text-xs border-b border-slate-700/80 z-30 shadow-md no-print">
            <div className="flex items-center gap-3">
              <button
                onClick={handleReturnToIgot}
                className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold transition-all shadow-xs cursor-pointer"
              >
                <span>⟵ Back to iGOT Bharat Portal</span>
              </button>
              <div className="hidden sm:flex items-center gap-2 text-slate-300">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>iGOT SSO Session: <strong className="text-white">Ananya Sharma (SSS-2023-0492)</strong></span>
                <span className="text-slate-500">·</span>
                <span className="text-amber-300">MoSPI Cadre Specialization Active</span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsIntegrationModalOpen(true)}
                className="flex items-center gap-1.5 text-xs text-blue-300 hover:text-white px-3 py-1 rounded-lg bg-white/10 hover:bg-white/15 transition-colors cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                <span>Showcase Integration Blueprint</span>
              </button>
            </div>
          </div>

          {/* GIGW 3.0 Mandatory Top Accessibility Bar */}
          <div className="no-print">
            <GovAccessibilityBar />
          </div>

          <div className="flex flex-1">
            {/* Main Navigation Sidebar */}
            <Sidebar
              currentScreen={currentScreen}
              onSelectScreen={(screen: NavScreen) => {
                setCurrentScreen(screen);
                if (screen !== 'assessment') {
                  setAssessmentTab(undefined);
                }
              }}
              onOpenAssistant={() => handleOpenAssistant()}
            />

        {/* Center Canvas */}
        <main className="flex-1 flex flex-col min-w-0 pb-16">
          <TopHeader
            onOpenAssistant={(q?: string) => handleOpenAssistant(q)}
            onOpenDemoTour={() => handleOpenTour('general')}
          />

          <Breadcrumbs
            currentScreen={currentScreen}
            onNavigateHome={() => setCurrentScreen('home')}
          />

          {/* Screen Switcher */}
          {currentScreen === 'home' && (
            <div className="space-y-6 max-w-[1536px] mx-auto animate-in fade-in duration-200">
              <HeroSection
                onContinueJourney={() => setCurrentScreen('journey')}
                onBrowseCourses={() => setCurrentScreen('courses')}
                onOpenDemoTour={() => handleOpenTour('general')}
                onOpenLifecycle={() => setCurrentScreen('lifecycle')}
              />

              {/* Middle 3-Column Row: Constellation (4), Growth Areas (4), Learning Path (4) */}
              <div className="px-8 grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
                {/* 1: Constellation Card (4 cols) */}
                <div className="md:col-span-4 flex flex-col">
                  <ConstellationCard
                    onViewDetails={() => setCurrentScreen('competencies')}
                  />
                </div>

                {/* 2: Top Growth Areas (4 cols) */}
                <div className="md:col-span-4 flex flex-col">
                  <GrowthAreasCard
                    onExploreGrowthArea={(id: string) => {
                      setAssessmentTab('my-results');
                      setCurrentScreen('assessment');
                    }}
                  />
                </div>

                {/* 3: Your Learning Path with Foliage Card (4 cols) */}
                <div className="md:col-span-4 flex flex-col">
                  <LearningPathCard
                    onContinueJourney={() => setCurrentScreen('journey')}
                    onSelectStep={() => setCurrentScreen('journey')}
                  />
                </div>
              </div>

              {/* Bottom Row: Recommended Courses (8/9 cols) + Next Action (4/3 cols) */}
              <div className="px-8 grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
                {/* Recommended Courses */}
                <div className="lg:col-span-8 xl:col-span-9">
                  <RecommendedCourses
                    onViewAll={() => setCurrentScreen('courses')}
                    onSelectCourse={handleSelectCourse}
                  />
                </div>

                {/* Right Widget: Next Action */}
                <div className="lg:col-span-4 xl:col-span-3 flex flex-col">
                  <NextActionCard onStartAssessment={() => setCurrentScreen('assessment')} />
                </div>
              </div>
            </div>
          )}

          {currentScreen === 'lifecycle' && (
            <CompetencyLifecycleScreen
              onBack={() => setCurrentScreen('home')}
              onExploreCourses={() => setCurrentScreen('courses')}
              onViewCompetencies={() => setCurrentScreen('competencies')}
              onViewEvidence={() => setCurrentScreen('evidence')}
            />
          )}

          {currentScreen === 'competencies' && (
            <ConstellationScreen
              onBack={() => setCurrentScreen('home')}
              onStartAssessment={() => {
                setAssessmentTab('take-assessment');
                setCurrentScreen('assessment');
              }}
              onExploreCourse={(topic: string) => setCurrentScreen('courses')}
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
              pendingAiCourse={pendingAiCourse}
              onClearPendingAiCourse={() => setPendingAiCourse(null)}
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
              enrolledCourseIds={enrolledCourseIds}
              onEnrollCourse={handleEnrollCourse}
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

          {/* GIGW 3.0 Statutory Government Footer */}
          <GovFooter />
        </main>
      </div>

      {/* Course Detail Modal */}
      {selectedCourseModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl border border-[#E5E7EB] max-w-lg w-full overflow-hidden shadow-2xl relative">
            {selectedCourseModal.image ? (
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
            ) : (
              <div className="p-6 pb-0 flex items-center justify-between">
                <span className="px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider bg-[#EEF2FB] text-[#264092] font-mono border border-[#264092]/20">
                  {selectedCourseModal.provider}
                </span>
                <button
                  onClick={() => setSelectedCourseModal(null)}
                  className="text-[#94A3B8] hover:text-[#111827] transition-colors p-1"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            )}

            <div className="p-6 space-y-4">
              <div className="space-y-2">
                <span className="text-[11px] font-bold text-[#264092] uppercase tracking-wider">
                  {selectedCourseModal.competency}
                </span>
                <h3 className="text-xl font-bold font-editorial text-[#111827] leading-snug">
                  {selectedCourseModal.title}
                </h3>
                <p className="text-xs text-[#475569] leading-relaxed">
                  {selectedCourseModal.summary || selectedCourseModal.description}
                </p>
              </div>

              <div className="flex items-center gap-4 py-3 border-y border-[#F1F5F9] text-xs text-[#64748B] flex-wrap">
                <span className="flex items-center gap-1 font-medium">
                  <Clock className="w-3.5 h-3.5" />
                  {selectedCourseModal.duration}
                </span>
                <span className="flex items-center gap-1 font-medium">
                  <BarChart className="w-3.5 h-3.5" />
                  {selectedCourseModal.level}
                </span>
                <span>⭐ {selectedCourseModal.rating}</span>
                <span>{selectedCourseModal.enrolledCount}</span>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3">
                <button
                  onClick={() => setSelectedCourseModal(null)}
                  className="w-full sm:w-auto px-4 py-2.5 rounded-xl border border-[#E5E7EB] text-xs font-semibold text-[#475569] hover:bg-[#EDE8DD] transition-colors"
                >
                  Close
                </button>

                <div className="flex items-center gap-2 w-full sm:w-auto flex-wrap justify-end">
                  {/* Generate AI Assessment Button */}
                  <button
                    onClick={() => {
                      setPendingAiCourse({ id: selectedCourseModal.id, title: selectedCourseModal.title });
                      setSelectedCourseModal(null);
                      setCurrentScreen('assessment');
                      setAssessmentTab('take-assessment');
                    }}
                    className="w-full sm:w-auto px-4 py-2 rounded-xl border border-[#264092]/30 bg-[#EEF2FB] text-[#264092] text-xs font-semibold hover:bg-[#264092]/10 transition-colors flex items-center justify-center gap-1.5"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-[#F37023]" />
                    <span>AI Assessment</span>
                  </button>

                  {/* Open on iGOT Karmayogi Portal */}
                  <button
                    onClick={() => {
                      const courseTitle = selectedCourseModal.title;
                      const igotUrl = selectedCourseModal.igotCourseUrl || getIgotCourseUrl(selectedCourseModal.id || selectedCourseModal.title);
                      window.open(igotUrl, '_blank', 'noopener,noreferrer');
                      setSelectedCourseModal(null);
                      showGlobalToast(`Opened "${courseTitle}" on official iGOT Karmayogi portal!`);
                    }}
                    className="w-full sm:w-auto px-4 py-2 rounded-xl bg-[#FFF4EC] hover:bg-[#FFE8D6] text-[#F37023] border border-[#F37023]/30 text-xs font-semibold shadow-2xs flex items-center justify-center gap-1.5 transition-all"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Open iGOT</span>
                  </button>

                  {/* Enroll Button */}
                  <button
                    onClick={() => handleEnrollCourse(selectedCourseModal)}
                    className={`w-full sm:w-auto px-5 py-2 rounded-xl text-xs font-semibold shadow-xs transition-colors flex items-center justify-center gap-1.5 ${
                      enrolledCourseIds.includes(selectedCourseModal.id)
                        ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                        : 'bg-[#264092] hover:bg-[#1A2F6E] text-white'
                    }`}
                  >
                    {enrolledCourseIds.includes(selectedCourseModal.id) ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Enrolled</span>
                      </>
                    ) : (
                      <>
                        <GraduationCap className="w-3.5 h-3.5 text-[#FFA730]" />
                        <span>Enroll Now</span>
                      </>
                    )}
                  </button>
                </div>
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

      {/* Floating Ask VidyaDhara Trigger Widget */}
      <FloatingVidyaDhara onOpen={() => handleOpenAssistant()} />

      {/* Slide-over Ask VidyaDhara AI Chat Drawer */}
      <AskVidyaDharaDrawer
        isOpen={isAssistantOpen}
        onClose={() => setIsAssistantOpen(false)}
        initialQuery={assistantInitialQuery}
      />

      {/* Interactive Feature Demo Tour Overlay */}
      <InteractiveDemoTour
        isOpen={isDemoTourOpen}
        onClose={() => setIsDemoTourOpen(false)}
        tourMode={tourMode}
        onSelectScreen={(screen: NavScreen, tab?: AssessmentTab) => {
          setCurrentScreen(screen);
          if (tab) setAssessmentTab(tab);
        }}
        onOpenAssistant={(q?: string) => handleOpenAssistant(q)}
      />
        </div>
      )}
    </>
  );
}

