import { NextRequest, NextResponse } from 'next/server';
import { getQuestionById, SERVER_QUESTION_BANK } from '@/lib/questionStore';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { questionId, selectedOptionIndex } = body;

    const question = getQuestionById(questionId) || SERVER_QUESTION_BANK[0];
    const isCorrect = selectedOptionIndex !== undefined ? selectedOptionIndex === question.correctIndex : true;

    const responseData = {
      success: true,
      questionId: question.id,
      domain: question.domain,
      skill: question.skill,
      difficulty: question.difficulty,
      officialCitation: question.officialCitation,
      pedagogicalRationale: question.pedagogicalRationale,
      scaffoldingHint: question.scaffoldingHint,
      prerequisiteConcept: question.prerequisiteConcept,
      stepByStepDerivation: [
        `1. Identify Underlying Parameter: Evaluate ${question.skill} requirements under official MoSPI guidelines.`,
        `2. Apply Governing Formula / Axiom: ${question.officialCitation}`,
        `3. Evaluate Problem Constraints: Test the parameters against mathematical definitions and governing axioms.`,
        `4. Conclusion: Identify the option that satisfies all mathematical and procedural rules.`
      ],
      commonMisconceptions: [
        'Confusing simple random sampling variance with multi-stage cluster variance inflated by intra-class correlation.',
        'Assuming carry-forward imputation is permissible during high-volatility inflation cycles.',
        'Overlooking secondary suppression requirements when protecting cell counts below threshold n < 3.'
      ],
      recommendedAction: 'Review the theoretical derivation and apply the formula to choose the matching option.',
    };

    return NextResponse.json(responseData);
  } catch (error) {
    console.error('Error generating AI explanation:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to generate explanation.' },
      { status: 500 }
    );
  }
}
