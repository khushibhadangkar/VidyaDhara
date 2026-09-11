import { NextRequest, NextResponse } from 'next/server';
import { AdaptiveAssessmentEngine } from '@/lib/adaptiveEngine';
import { AssessmentSessionManager } from '@/lib/sessionStore';
import { AssessmentHistoryRecord, AssessmentQuestion } from '@/types';
import { SERVER_QUESTION_BANK } from '@/lib/questionStore';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { 
      sessionId, 
      assessmentId, 
      assessmentTitle, 
      questions, 
      selectedAnswers, 
      officerId = 'MOSPI-SSS-2021-0842',
      proctoringViolations = [],
      proctoringStatus,
      tabSwitchCount = 0
    } = body;

    const evaluationQuestions: AssessmentQuestion[] = (questions && questions.length > 0)
      ? questions
      : [
          SERVER_QUESTION_BANK[1],
          SERVER_QUESTION_BANK[4],
          SERVER_QUESTION_BANK[7],
          SERVER_QUESTION_BANK[10],
          SERVER_QUESTION_BANK[13],
        ];

    const answersRecord: Record<number, number> = selectedAnswers || {};

    // Generate diagnostic report and competency ladders
    const report = AdaptiveAssessmentEngine.generateFinalDiagnosticReport(evaluationQuestions, answersRecord);

    const calculatedProctoringStatus: 'Clean' | 'Flagged' | 'Audited' = 
      proctoringStatus || (tabSwitchCount === 0 ? 'Clean' : tabSwitchCount >= 3 ? 'Flagged' : 'Audited');

    const timestamp = Date.now();
    const verificationHash = AssessmentSessionManager.generateVerificationHash(
      officerId,
      assessmentId || 'asm-rec-1',
      report.finalScore,
      timestamp
    );

    const historyRecord: AssessmentHistoryRecord = {
      id: `hist-${timestamp}`,
      assessmentId: assessmentId || 'asm-rec-1',
      title: assessmentTitle || 'Survey Sampling & Official Data Quality Evaluation',
      date: 'Today',
      score: report.finalScore,
      previousScore: 48,
      status: calculatedProctoringStatus === 'Flagged' ? 'Needs Improvement' : report.isPassed ? 'Verified' : 'Needs Improvement',
      skillPerformance: report.skillDiagnoses.map(d => ({
        skill: d.skillName,
        score: d.score,
      })),
      areasNeedingImprovement: report.skillDiagnoses
        .filter(d => d.gapSeverity !== 'None')
        .map(d => `${d.skillName}: ${d.diagnosisSummary}`),
      recommendedCourses: [
        { id: 'course-1', title: 'Sampling Techniques for Official Statistics', duration: '2.5 hrs', provider: 'iGOT Karmayogi' },
        { id: 'course-3', title: 'Data Quality Frameworks in NSS', duration: '2 hrs', provider: 'iGOT Karmayogi' },
      ],
      proctoringViolations,
      proctoringStatus: calculatedProctoringStatus,
      tabSwitchCount,
    };

    if (sessionId) {
      AssessmentSessionManager.updateSession(sessionId, { isCompleted: true });
    }

    return NextResponse.json({
      success: true,
      result: historyRecord,
      diagnoses: report.skillDiagnoses,
      verification: {
        verificationHash,
        certificateId: `KMY-2024-${verificationHash.slice(0, 8).toUpperCase()}`,
        proctorVerified: true,
        issuedAt: new Date(timestamp).toISOString(),
      },
    });
  } catch (error) {
    console.error('Error submitting assessment:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to submit assessment.' },
      { status: 500 }
    );
  }
}
