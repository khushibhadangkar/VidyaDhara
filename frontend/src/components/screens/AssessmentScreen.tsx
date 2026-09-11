'use client';

import React, { useEffect } from 'react';
import { useAssessmentPlayer } from '@/hooks/useAssessmentPlayer';
import AssessmentHub from './assessment/AssessmentHub';
import AssessmentPlayer from './assessment/AssessmentPlayer';
import AssessmentResultsView from './assessment/AssessmentResultsView';
import MissionPanel from './assessment/MissionPanel';
import { AssessmentTab } from './assessment/AssessmentHub';

interface AssessmentScreenProps {
  onBack: () => void;
  activeTab?: AssessmentTab;
  onSelectTab?: (tab: AssessmentTab) => void;
  onViewEvidence?: () => void;
  onExploreCourses?: (courseId?: string) => void;
  onOpenAssistant?: (query?: string) => void;
  onOpenDemoTour?: () => void;
  pendingAiCourse?: { id: string; title: string } | null;
  onClearPendingAiCourse?: () => void;
}

export default function AssessmentScreen({
  onBack,
  activeTab: externalActiveTab,
  onSelectTab: externalOnSelectTab,
  onViewEvidence,
  onExploreCourses,
  onOpenAssistant,
  onOpenDemoTour,
  pendingAiCourse,
  onClearPendingAiCourse,
}: AssessmentScreenProps) {
  const player = useAssessmentPlayer();
  const {
    activeTab: internalActiveTab,
    setActiveTab,
    currentView,
    setCurrentView,
    activeAssessment,
    questions,
    currentIndex,
    setCurrentIndex,
    selectedAnswers,
    flaggedQuestions,
    activeResult,
    setActiveResult,
    questionSource,
    setQuestionSource,
    isAdaptiveMode,
    setIsAdaptiveMode,
    assessmentLanguage,
    setAssessmentLanguage,
    reassessmentCount,
    beforeAfterScores,
    isLoading,
    sessionError,
    aiConfidence,
    mistakeDna,
    activeMission,
    missionResult,
    isGenerating,
    handleStartAssessment,
    handleStartAiAssessment,
    handleStartReassessment,
    handleGeneratePractice,
    handleLaunchMission,
    handleSubmitMission,
    handleSelectOption,
    handleToggleFlag,
    handleSubmitAssessment,
  } = player;

  useEffect(() => {
    if (externalActiveTab) {
      setActiveTab(externalActiveTab);
      setCurrentView('hub');
    }
  }, [externalActiveTab]);

  useEffect(() => {
    if (pendingAiCourse) {
      handleStartAiAssessment(pendingAiCourse.id, pendingAiCourse.title, 5, 'Intermediate');
      onClearPendingAiCourse?.();
    }
  }, [pendingAiCourse, handleStartAiAssessment, onClearPendingAiCourse]);

  const activeTab = externalActiveTab || internalActiveTab;

  if (currentView === 'mission' && activeMission) {
    return (
      <MissionPanel
        mission={activeMission}
        result={missionResult}
        isLoading={isLoading}
        onSubmit={handleSubmitMission}
        onBack={() => setCurrentView('results')}
      />
    );
  }

  if (currentView === 'hub') {
    return (
      <AssessmentHub
        onBack={onBack}
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        questionSource={questionSource}
        onSetQuestionSource={setQuestionSource}
        isAdaptiveMode={isAdaptiveMode}
        onToggleAdaptiveMode={() => setIsAdaptiveMode(!isAdaptiveMode)}
        assessmentLanguage={assessmentLanguage}
        onSetLanguage={setAssessmentLanguage}
        beforeAfterScores={beforeAfterScores}
        reassessmentCount={reassessmentCount}
        hasSavedDraft={false}
        onResumeDraft={() => {}}
        onDiscardDraft={() => {}}
        onStartAssessment={handleStartAssessment}
        onStartReassessment={handleStartReassessment}
        onViewResultHistory={(record) => {
          setActiveResult(record);
          setCurrentView('results');
        }}
        onViewEvidence={onViewEvidence}
        onExploreCourses={onExploreCourses}
        isGenerating={isGenerating}
        sessionError={sessionError}
      />
    );
  }

  if (currentView === 'player') {
    return (
      <>
        {isGenerating && (
          <div className="fixed inset-0 z-40 bg-black/20 flex items-center justify-center">
            <div className="bg-white rounded-2xl px-6 py-4 text-sm font-semibold text-[#264092] shadow-xl">
              Generating AI questions via Gemini API...
            </div>
          </div>
        )}
        <AssessmentPlayer
          activeAssessment={activeAssessment}
          questions={questions}
          currentIndex={currentIndex}
          selectedAnswers={selectedAnswers}
          flaggedQuestions={flaggedQuestions}
          assessmentLanguage={assessmentLanguage}
          isAdaptiveMode={isAdaptiveMode}
          onSetLanguage={setAssessmentLanguage}
          onSelectOption={handleSelectOption}
          onToggleFlag={handleToggleFlag}
          onNavigateIndex={setCurrentIndex}
          onSubmit={handleSubmitAssessment}
          onExit={() => setCurrentView('hub')}
        />
        {sessionError && (
          <div className="fixed bottom-4 left-1/2 -translate-x-1/2 bg-red-50 border border-red-200 text-red-700 text-xs px-4 py-2 rounded-xl">
            {sessionError}
          </div>
        )}
      </>
    );
  }

  return (
    <AssessmentResultsView
      result={activeResult}
      questions={questions}
      selectedAnswers={selectedAnswers}
      onBackToHub={() => setCurrentView('hub')}
      onRetake={() => handleStartReassessment()}
      onViewEvidence={onViewEvidence}
      onExploreCourse={onExploreCourses}
      mistakeDna={mistakeDna}
      aiConfidence={aiConfidence}
      onGeneratePractice={handleGeneratePractice}
      onLaunchMission={handleLaunchMission}
      isGenerating={isGenerating}
    />
  );
}
