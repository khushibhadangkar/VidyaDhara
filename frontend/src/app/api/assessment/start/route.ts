import { NextRequest, NextResponse } from 'next/server';
import { AssessmentSessionManager } from '@/lib/sessionStore';
import { AssessmentItem } from '@/types';
import { RECOMMENDED_ASSESSMENT } from '@/data/mockData';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => ({}));
    const assessment: AssessmentItem = body.assessment || RECOMMENDED_ASSESSMENT;

    const session = AssessmentSessionManager.createSession(assessment);

    return NextResponse.json({
      success: true,
      sessionId: session.sessionId,
      assessment: session.assessment,
      questions: session.questions,
      totalQuestions: session.questions.length,
      adaptiveEngineEnabled: true,
      message: 'Adaptive assessment session initialized successfully.',
    });
  } catch (error) {
    console.error('Error starting assessment session:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to start assessment session.' },
      { status: 500 }
    );
  }
}
