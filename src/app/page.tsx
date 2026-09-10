'use client';

import React, { useState } from 'react';
import Sidebar, { NavScreen } from '@/components/layout/Sidebar';
import TopHeader from '@/components/layout/TopHeader';
import HeroSection from '@/components/home/HeroSection';
import CompetencyIntelligenceStage from '@/components/home/CompetencyIntelligenceStage';
import MasteryProofSection from '@/components/home/MasteryProofSection';

// Dedicated Screens
import ConstellationScreen from '@/components/screens/ConstellationScreen';
import LearningJourneyScreen from '@/components/screens/LearningJourneyScreen';
import AssessmentScreen from '@/components/screens/AssessmentScreen';
import PdfLabScreen from '@/components/screens/PdfLabScreen';
import IGotResourcesScreen from '@/components/screens/IGotResourcesScreen';
import ProgressScreen from '@/components/screens/ProgressScreen';
import EvidenceScreen from '@/components/screens/EvidenceScreen';

// AI Drawer
import AskVidyaDharaDrawer from '@/components/assistant/AskVidyaDharaDrawer';

import { CourseItem, RECOMMENDED_COURSES } from '@/data/mockData';
import { X, Clock, BarChart, Bookmark, CheckCircle2 } from 'lucide-react';
import Image from 'next/image';

export default function VidyaDharaApp() {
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
    <div className="min-h-screen bg-[#F5F2EB] text-[#111827] flex flex-row antialiased selection:bg-[#EEF2FB] selection:text-[#264092]">
      {/* Left Sidebar (Matches reference image pixel-for-pixel) */}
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
        />

        {/* Dynamic Screen Rendering */}
        <main className="flex-1 pb-16">
          {currentScreen === 'home' && (
            <div className="space-y-4 max-w-[1536px] mx-auto">
              {/* 1. The Hero Experience: 4-Stage Sovereign Competency Lifecycle */}
              <HeroSection
                onStartAssessment={() => setCurrentScreen('assessment')}
                onViewCompetencies={() => setCurrentScreen('competencies')}
                onViewEvidence={() => setCurrentScreen('evidence')}
                onBrowseCourses={() => setCurrentScreen('courses')}
              />

              {/* 2. Competency Intelligence Centerpiece: Before/After Progression & Live Diagnostic Inspector */}
              <CompetencyIntelligenceStage
                onViewCompetencies={() => setCurrentScreen('competencies')}
                onStartAssessment={() => setCurrentScreen('assessment')}
                onExploreCourse={(courseId) => {
                  const found = RECOMMENDED_COURSES.find(
                    (c) => c.igotCourseId === courseId || c.id === courseId
                  );
                  if (found) {
                    handleSelectCourse(found);
                  } else {
                    setCurrentScreen('courses');
                  }
                }}
              />

              {/* 3. Mastery Proof & Targeted Remediation */}
              <MasteryProofSection
                onViewEvidence={() => setCurrentScreen('evidence')}
                onSelectCourse={handleSelectCourse}
                onBrowseCourses={() => setCurrentScreen('courses')}
                onOpenAssistant={handleOpenAssistant}
              />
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
              onViewEvidence={() => setCurrentScreen('evidence')}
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

          {/* Screen rendering complete */}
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
                  className="px-4 py-2 rounded-xl border border-[#E5E7EB] text-xs font-semibold text-[#475569] hover:bg-[#EDE8DD] transition-colors"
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

      {/* Global Ask VidyaDhara Assistant Drawer */}
      <AskVidyaDharaDrawer
        isOpen={isAssistantOpen}
        onClose={() => setIsAssistantOpen(false)}
        initialQuery={assistantInitialQuery}
      />
    </div>
  );
}
