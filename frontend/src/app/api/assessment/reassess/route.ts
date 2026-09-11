import { NextRequest, NextResponse } from 'next/server';
import { AssessmentSessionManager } from '@/lib/sessionStore';
import { SERVER_QUESTION_BANK } from '@/lib/questionStore';
import { AssessmentItem } from '@/types';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => ({}));
    const targetSkills = body.targetSkills || ['sampling_allocation', 'cpi_imputation', 'data_quality'];

    // Select targeted questions for the booster session
    const boosterQuestions = [
      SERVER_QUESTION_BANK[0], // Level 1 Foundational Sampling
      SERVER_QUESTION_BANK[1], // Level 2 Intermediate Sampling
      SERVER_QUESTION_BANK[3], // Level 1 Foundational CPI
      SERVER_QUESTION_BANK[4], // Level 2 Intermediate CPI
      SERVER_QUESTION_BANK[7], // Level 2 Data Confidentiality
    ];

    const reassessmentItem: AssessmentItem = {
      id: `reasm-${Date.now()}`,
      title: "Adaptive Competency Booster: Targeted Skill Elevation",
      domain: "Targeted Cadre Competency Elevation",
      questionsCount: boosterQuestions.length,
      durationMinutes: 15,
      skills: ["Sample Allocation", "Variance Estimation", "UN-NQAF Protocol", "CPI Imputation"],
      status: "in-progress"
    };

    const session = AssessmentSessionManager.createSession(reassessmentItem, boosterQuestions);

    return NextResponse.json({
      success: true,
      sessionId: session.sessionId,
      assessment: reassessmentItem,
      questions: boosterQuestions,
      totalQuestions: boosterQuestions.length,
      message: 'Adaptive Competency Booster session initialized successfully.',
    });
  } catch (error) {
    console.error('Error starting reassessment booster:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to start booster session.' },
      { status: 500 }
    );
  }
}
