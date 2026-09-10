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
<<<<<<< HEAD
  onOpenAssistant?: (query?: string) => void;
  onOpenDemoTour?: () => void;
=======
  pendingAiCourse?: { id: string; title: string } | null;
  onClearPendingAiCourse?: () => void;
>>>>>>> 02140cd (yash changes backend and ai with gemini)
}

export default function AssessmentScreen({
  onBack,
  activeTab: externalActiveTab,
  onSelectTab: externalOnSelectTab,
  onViewEvidence,
  onExploreCourses,
<<<<<<< HEAD
  onOpenAssistant,
  onOpenDemoTour,
=======
  pendingAiCourse,
  onClearPendingAiCourse,
>>>>>>> 02140cd (yash changes backend and ai with gemini)
}: AssessmentScreenProps) {
  const player = useAssessmentPlayer();
  const {
    activeTab,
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
<<<<<<< HEAD
    lastAutoSavedAt,
    hasSavedDraft,
    isExitGuardOpen,
    handleStartAssessment,
    handleResumeDraft,
    handleDiscardDraft,
=======
    isLoading,
    sessionError,
    aiConfidence,
    mistakeDna,
    activeMission,
    missionResult,
    isGenerating,
    handleStartAssessment,
    handleStartAiAssessment,
>>>>>>> 02140cd (yash changes backend and ai with gemini)
    handleStartReassessment,
    handleGeneratePractice,
    handleLaunchMission,
    handleSubmitMission,
    handleSelectOption,
    handleToggleFlag,
    handleRequestExit,
    handleConfirmExit,
    handleCancelExit,
    handleSubmitAssessment,
  } = player;

  useEffect(() => {
    if (externalActiveTab) {
      setActiveTab(externalActiveTab);
      setCurrentView('hub');
    }
  }, [externalActiveTab]);

<<<<<<< HEAD
  const handleSelectTab = (tab: AssessmentTab) => {
    setActiveTab(tab);
    if (externalOnSelectTab) {
      externalOnSelectTab(tab);
    }
  };
=======
  useEffect(() => {
    if (pendingAiCourse) {
      handleStartAiAssessment(pendingAiCourse.id, pendingAiCourse.title, 5, 'Intermediate');
      onClearPendingAiCourse?.();
    }
  }, [pendingAiCourse, handleStartAiAssessment, onClearPendingAiCourse]);

  const activeTab = externalActiveTab || internalActiveTab;
>>>>>>> 02140cd (yash changes backend and ai with gemini)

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
<<<<<<< HEAD
        onOpenDemoTour={onOpenDemoTour}
=======
        isGenerating={isGenerating}
        sessionError={sessionError}
>>>>>>> 02140cd (yash changes backend and ai with gemini)
      />
    );
  }

  if (currentView === 'player') {
    return (
<<<<<<< HEAD
      <AssessmentPlayer
        activeAssessment={activeAssessment}
        questions={questions}
        currentIndex={currentIndex}
        selectedAnswers={selectedAnswers}
        flaggedQuestions={flaggedQuestions}
        assessmentLanguage={assessmentLanguage}
        isAdaptiveMode={isAdaptiveMode}
        lastAutoSavedAt={lastAutoSavedAt}
        isExitGuardOpen={isExitGuardOpen}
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
=======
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
>>>>>>> 02140cd (yash changes backend and ai with gemini)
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
<<<<<<< HEAD
      onAskAI={onOpenAssistant}
=======
      mistakeDna={mistakeDna}
      aiConfidence={aiConfidence}
      onGeneratePractice={handleGeneratePractice}
      onLaunchMission={handleLaunchMission}
      isGenerating={isGenerating}
>>>>>>> 02140cd (yash changes backend and ai with gemini)
    />
  );
}
