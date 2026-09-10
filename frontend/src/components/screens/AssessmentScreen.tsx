'use client';

import React, { useEffect } from 'react';
import { useAssessmentPlayer } from '@/hooks/useAssessmentPlayer';
import AssessmentHub from './assessment/AssessmentHub';
import AssessmentPlayer from './assessment/AssessmentPlayer';
import AssessmentResultsView from './assessment/AssessmentResultsView';

import { AssessmentTab } from './assessment/AssessmentHub';

interface AssessmentScreenProps {
  onBack: () => void;
  activeTab?: AssessmentTab;
  onSelectTab?: (tab: AssessmentTab) => void;
  onViewEvidence?: () => void;
  onExploreCourses?: (courseId?: string) => void;
  onOpenAssistant?: (query?: string) => void;
  onOpenDemoTour?: () => void;
}

export default function AssessmentScreen({
  onBack,
  activeTab: externalActiveTab,
  onSelectTab: externalOnSelectTab,
  onViewEvidence,
  onExploreCourses,
  onOpenAssistant,
  onOpenDemoTour,
}: AssessmentScreenProps) {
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
    lastAutoSavedAt,
    hasSavedDraft,
    isExitGuardOpen,
    handleStartAssessment,
    handleResumeDraft,
    handleDiscardDraft,
    handleStartReassessment,
    handleSelectOption,
    handleToggleFlag,
    handleRequestExit,
    handleConfirmExit,
    handleCancelExit,
    handleSubmitAssessment,
  } = useAssessmentPlayer();

  useEffect(() => {
    if (externalActiveTab) {
      setActiveTab(externalActiveTab);
      setCurrentView('hub');
    }
  }, [externalActiveTab]);

  const handleSelectTab = (tab: AssessmentTab) => {
    setActiveTab(tab);
    if (externalOnSelectTab) {
      externalOnSelectTab(tab);
    }
  };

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
      />
    );
  }

  if (currentView === 'player') {
    return (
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
    );
  }

  return (
    <AssessmentResultsView
      result={activeResult}
      questions={questions}
      selectedAnswers={selectedAnswers}
      onBackToHub={() => setCurrentView('hub')}
      onRetake={() => handleStartAssessment(activeAssessment)}
      onViewEvidence={onViewEvidence}
      onExploreCourse={onExploreCourses}
      onAskAI={onOpenAssistant}
    />
  );
}
