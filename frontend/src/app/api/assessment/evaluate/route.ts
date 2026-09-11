import { NextRequest, NextResponse } from 'next/server';
import { AdaptiveAssessmentEngine, EvaluateAnswerRequest } from '@/lib/adaptiveEngine';
import { AssessmentSessionManager } from '@/lib/sessionStore';

export async function POST(request: NextRequest) {
  try {
    const body: EvaluateAnswerRequest = await request.json();

    if (typeof body.questionId !== 'number' || typeof body.selectedOptionIndex !== 'number') {
      return NextResponse.json(
        { success: false, error: 'Missing required parameters (questionId, selectedOptionIndex).' },
        { status: 400 }
      );
    }

    // Evaluate response using adaptive IRT engine
    const evaluation = AdaptiveAssessmentEngine.evaluateResponse(body);

    // If session ID is provided, update active server session state
    if (body.sessionId) {
      const session = AssessmentSessionManager.getSession(body.sessionId);
      if (session) {
        const updatedAnswers = {
          ...session.selectedAnswers,
          [body.questionId]: body.selectedOptionIndex,
        };
        AssessmentSessionManager.updateSession(body.sessionId, {
          selectedAnswers: updatedAnswers,
        });
      }
    }

    return NextResponse.json({
      success: true,
      evaluation,
    });
  } catch (error) {
    console.error('Error evaluating adaptive response:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to evaluate response.' },
      { status: 500 }
    );
  }
}
