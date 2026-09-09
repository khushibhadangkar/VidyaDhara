'use client';

import React, { useState } from 'react';
import Sidebar, { NavScreen } from '@/components/layout/Sidebar';
import TopHeader from '@/components/layout/TopHeader';
import HeroSection from '@/components/home/HeroSection';
import ConstellationCard from '@/components/home/ConstellationCard';
import GrowthAreasCard from '@/components/home/GrowthAreasCard';
import LearningPathCard from '@/components/home/LearningPathCard';
import RecommendedCourses from '@/components/home/RecommendedCourses';
import ThoughtCard from '@/components/home/ThoughtCard';
import AskCard from '@/components/home/AskCard';

// Dedicated Screens
import ConstellationScreen from '@/components/screens/ConstellationScreen';
import LearningJourneyScreen from '@/components/screens/LearningJourneyScreen';
import AssessmentScreen from '@/components/screens/AssessmentScreen';
import PdfLabScreen from '@/components/screens/PdfLabScreen';
import IGotResourcesScreen from '@/components/screens/IGotResourcesScreen';
import ProgressScreen from '@/components/screens/ProgressScreen';
import WorkforceIntelligenceScreen from '@/components/screens/WorkforceIntelligenceScreen';

// AI Drawer
import AskStatSaarthiDrawer from '@/components/assistant/AskStatSaarthiDrawer';

import { CourseItem, RECOMMENDED_COURSES } from '@/data/mockData';
import { X, Clock, BarChart, Bookmark, CheckCircle2 } from 'lucide-react';
import Image from 'next/image';

export default function StatSaarthiApp() {
  const [currentScreen, setCurrentScreen] = useState<NavScreen>('home');
  const [isAssistantOpen, setIsAssistantOpen] = useState(false);
  const [assistantInitialQuery, setAssistantInitialQuery] = useState<string | undefined>(undefined);
  const [selectedCourseModal, setSelectedCourseModal] = useState<CourseItem | null>(null);

  const handleOpenAssistant = (query?: string) => {
    setAssistantInitialQuery(query);
    setIsAssistantOpen(true);
  };

  const handleSelectCourse = (course: CourseItem) => {
    setSelectedCourseModal(course);
  };

  return (
    <div className="min-h-screen bg-[#F8F9FB] text-[#111827] flex flex-row antialiased selection:bg-[#EEF2FB] selection:text-[#264092]">
      {/* Left Sidebar (Matches reference image pixel-for-pixel) */}
      <Sidebar
        currentScreen={currentScreen}
        onSelectScreen={(screen) => setCurrentScreen(screen)}
        onOpenAssistant={() => handleOpenAssistant()}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 bg-[#F8F9FB]">
        {/* Top Header */}
        <TopHeader
          onOpenAssistant={(q) => handleOpenAssistant(q)}
        />

        {/* Dynamic Screen Rendering */}
        <main className="flex-1 pb-16">
          {currentScreen === 'home' && (
            <div className="space-y-6 max-w-[1536px] mx-auto">
              {/* Hero Section */}
              <HeroSection
                onContinueJourney={() => setCurrentScreen('journey')}
              />

              {/* Middle 3-Column Row */}
              <div className="px-8 grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
                {/* 1: Constellation Card (approx 4 cols) */}
                <div className="md:col-span-4 flex flex-col">
                  <ConstellationCard
                    onViewDetails={() => setCurrentScreen('constellation')}
                  />
                </div>

                {/* 2: Top Growth Areas (approx 4 cols) */}
                <div className="md:col-span-4 flex flex-col">
                  <GrowthAreasCard
                    onExploreGrowthArea={() => setCurrentScreen('constellation')}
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
                {/* Recommended for You (approx 8.5 cols) */}
                <div className="lg:col-span-8 xl:col-span-9">
                  <RecommendedCourses
                    onViewAll={() => setCurrentScreen('learn')}
                    onSelectCourse={handleSelectCourse}
                  />
                </div>

                {/* Right Widgets: Today's Thought + Ask StatSaarthi (approx 3.5 cols) */}
                <div className="lg:col-span-4 xl:col-span-3 flex flex-col justify-between gap-3">
                  <ThoughtCard />
                  <AskCard onOpenAssistant={() => handleOpenAssistant()} />
                </div>
              </div>
            </div>
          )}

          {currentScreen === 'constellation' && (
            <ConstellationScreen
              onBack={() => setCurrentScreen('home')}
              onStartAssessment={() => setCurrentScreen('assess')}
              onExploreCourse={() => setCurrentScreen('learn')}
            />
          )}

          {currentScreen === 'journey' && (
            <LearningJourneyScreen
              onBack={() => setCurrentScreen('home')}
              onTakeAssessment={() => setCurrentScreen('assess')}
            />
          )}

          {currentScreen === 'assess' && (
            <AssessmentScreen
              onBack={() => setCurrentScreen('home')}
            />
          )}

          {currentScreen === 'pdflab' && (
            <PdfLabScreen
              onBack={() => setCurrentScreen('home')}
              onOpenAssistant={(q) => handleOpenAssistant(q)}
            />
          )}

          {currentScreen === 'learn' && (
            <IGotResourcesScreen
              onBack={() => setCurrentScreen('home')}
              onSelectCourse={handleSelectCourse}
            />
          )}

          {currentScreen === 'insights' && (
            <ProgressScreen
              onBack={() => setCurrentScreen('home')}
            />
          )}

          {currentScreen === 'workforce' && (
            <WorkforceIntelligenceScreen
              onBack={() => setCurrentScreen('home')}
            />
          )}

          {currentScreen === 'resources' && (
            <IGotResourcesScreen
              onBack={() => setCurrentScreen('home')}
              onSelectCourse={handleSelectCourse}
            />
          )}

          {currentScreen === 'community' && (
            <div className="p-8 max-w-5xl mx-auto space-y-6">
              <div className="pb-4 border-b border-[#E8E4DB]">
                <h1 className="text-3xl font-bold font-editorial text-[#181816]">
                  MoSPI Statistical Peer Community
                </h1>
                <p className="text-xs text-[#7A756C] mt-1">
                  Collaborate across NSS Regional Offices, CSO, and Central Divisions.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-white p-5 rounded-2xl border border-[#E5E7EB] shadow-xs space-y-3">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#264092] bg-[#EEF2FB] px-2.5 py-0.5 rounded-full">
                    Field Discussion Circle
                  </span>
                  <h3 className="text-base font-bold font-editorial text-[#111827]">
                    NSS 80th Round Household Listing Best Practices
                  </h3>
                  <p className="text-xs text-[#475569] leading-relaxed">
                    Senior Statistical Officers sharing field experiences on handling multi-storey residential complexes during Urban Frame Survey listing.
                  </p>
                  <div className="pt-2 text-xs text-[#64748B] flex justify-between">
                    <span>42 Contributions</span>
                    <span className="font-semibold text-[#111827]">Active 12m ago</span>
                  </div>
                </div>

                <div className="bg-white p-5 rounded-2xl border border-[#E5E7EB] shadow-xs space-y-3">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#F37023] bg-[#FFF5EE] px-2.5 py-0.5 rounded-full">
                    Microdata &amp; Code Lab
                  </span>
                  <h3 className="text-base font-bold font-editorial text-[#111827]">
                    Python Scripts for Fixed-Width Periodic Labour Force Survey Microdata
                  </h3>
                  <p className="text-xs text-[#475569] leading-relaxed">
                    Repository of open-source scripts verified by MoSPI Computer Centre for converting raw ASCII data into analytical DataFrames.
                  </p>
                  <div className="pt-2 text-xs text-[#64748B] flex justify-between">
                    <span>68 Contributions</span>
                    <span className="font-semibold text-[#111827]">Active 2h ago</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </main>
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
                {selectedCourseModal.provider} Karmayogi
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
                <span>⭐ {selectedCourseModal.rating} Rating</span>
                <span>{selectedCourseModal.enrolledCount}</span>
              </div>

              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  onClick={() => setSelectedCourseModal(null)}
                  className="px-4 py-2 rounded-xl border border-[#E5E7EB] text-xs font-semibold text-[#475569] hover:bg-[#F8F9FB] transition-colors"
                >
                  Close
                </button>
                <button
                  onClick={() => {
                    alert('Successfully enrolled via Mission Karmayogi ID!');
                    setSelectedCourseModal(null);
                  }}
                  className="px-5 py-2 rounded-xl bg-[#264092] hover:bg-[#1A2F6E] text-white text-xs font-semibold shadow-xs transition-colors"
                >
                  Enroll with Karmayogi ID
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Global Ask StatSaarthi Assistant Drawer */}
      <AskStatSaarthiDrawer
        isOpen={isAssistantOpen}
        onClose={() => setIsAssistantOpen(false)}
        initialQuery={assistantInitialQuery}
      />
    </div>
  );
}
