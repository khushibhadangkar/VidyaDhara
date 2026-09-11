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
    setActiveTab: setInternalActiveTab,
    currentView,
    setCurrentView,
    activeAssessment,
    questions,
    currentIndex,
    setCurrentIndex,
    selectedAnswers,
    flaggedQuestions,
    confidenceRatings,
    predictedScore,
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
    adaptiveMessage,
    lastAutoSavedAt,
    hasSavedDraft,
    isExitGuardOpen,
    tabSwitchCount,
    maxProctoringViolations,
    activeViolationWarning,
    isAutoSubmittingViolation,
    handleDismissViolationWarning,
    isLoading,
    sessionError,
    aiConfidence,
    mistakeDna,
    activeMission,
    missionResult,
    isGenerating,
    handleStartAssessment,
    handleStartAiAssessment,
    handleResumeDraft,
    handleDiscardDraft,
    handleStartReassessment,
    handleGeneratePractice,
    handleLaunchMission,
    handleSubmitMission,
    handleSelectOption,
    handleToggleFlag,
    handleRateConfidence,
    handleSetPredictedScore,
    handleRequestExit,
    handleConfirmExit,
    handleCancelExit,
    handleSubmitAssessment,
  } = player;

  useEffect(() => {
    if (externalActiveTab) {
      setInternalActiveTab(externalActiveTab);
      setCurrentView('hub');
    }
  }, [externalActiveTab, setInternalActiveTab, setCurrentView]);

  useEffect(() => {
    if (pendingAiCourse) {
      handleStartAiAssessment(pendingAiCourse.id, pendingAiCourse.title, 5, 'Intermediate');
      onClearPendingAiCourse?.();
    }
  }, [pendingAiCourse, handleStartAiAssessment, onClearPendingAiCourse]);

  const activeTab = externalActiveTab || internalActiveTab;

  const handleSelectTab = (tab: AssessmentTab) => {
    setInternalActiveTab(tab);
    if (externalOnSelectTab) {
      externalOnSelectTab(tab);
    }
  };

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
        onSelectTab={handleSelectTab}
        questionSource={questionSource}
        onSetQuestionSource={setQuestionSource}
        isAdaptiveMode={isAdaptiveMode}
        onToggleAdaptiveMode={() => setIsAdaptiveMode(!isAdaptiveMode)}
        assessmentLanguage={assessmentLanguage}
        onSetLanguage={setAssessmentLanguage}
        beforeAfterScores={beforeAfterScores}
        reassessmentCount={reassessmentCount}
        hasSavedDraft={hasSavedDraft}
        onResumeDraft={handleResumeDraft}
        onDiscardDraft={handleDiscardDraft}
        onStartAssessment={handleStartAssessment}
        onStartReassessment={handleStartReassessment}
        onViewResultHistory={(record) => {
          setActiveResult(record);
          setCurrentView('results');
        }}
        onViewEvidence={onViewEvidence}
        onExploreCourses={onExploreCourses}
        onOpenDemoTour={onOpenDemoTour}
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
          confidenceRatings={confidenceRatings}
          predictedScore={predictedScore}
          onRateConfidence={handleRateConfidence}
          onSetPredictedScore={handleSetPredictedScore}
          assessmentLanguage={assessmentLanguage}
          isAdaptiveMode={isAdaptiveMode}
          adaptiveMessage={adaptiveMessage}
          lastAutoSavedAt={lastAutoSavedAt}
          isExitGuardOpen={isExitGuardOpen}
          tabSwitchCount={tabSwitchCount}
          maxProctoringViolations={maxProctoringViolations}
          activeViolationWarning={activeViolationWarning}
          isAutoSubmittingViolation={isAutoSubmittingViolation}
          onDismissViolationWarning={handleDismissViolationWarning}
          onSetLanguage={setAssessmentLanguage}
          onSelectOption={handleSelectOption}
          onToggleFlag={handleToggleFlag}
          onNavigateIndex={setCurrentIndex}
          onSubmit={handleSubmitAssessment}
          onExit={handleRequestExit}
          onConfirmExit={handleConfirmExit}
          onCancelExit={handleCancelExit}
          onAskAI={onOpenAssistant}
          onOpenCourse={onExploreCourses}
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
      onAskAI={onOpenAssistant}
      mistakeDna={mistakeDna}
      aiConfidence={aiConfidence}
      onGeneratePractice={handleGeneratePractice}
      onLaunchMission={handleLaunchMission}
      isGenerating={isGenerating}
    />
  );
}
