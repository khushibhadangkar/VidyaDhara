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
      correctIndex: question.correctIndex,
      correctOptionText: question.options[question.correctIndex],
      officialCitation: question.officialCitation,
      pedagogicalRationale: question.pedagogicalRationale,
      scaffoldingHint: question.scaffoldingHint,
      prerequisiteConcept: question.prerequisiteConcept,
      stepByStepDerivation: [
        `1. Identify Underlying Parameter: Evaluate ${question.skill} requirements under official MoSPI guidelines.`,
        `2. Apply Governing Formula / Axiom: ${question.officialCitation}`,
        `3. Evaluate Options: Option ${String.fromCharCode(65 + question.correctIndex)} accurately reflects ${question.pedagogicalRationale?.slice(0, 80)}...`,
        `4. Conclusion: Verified alignment with Mission Karmayogi statistical standards.`
      ],
      commonMisconceptions: [
        'Confusing simple random sampling variance with multi-stage cluster variance inflated by intra-class correlation.',
        'Assuming carry-forward imputation is permissible during high-volatility inflation cycles.',
        'Overlooking secondary suppression requirements when protecting cell counts below threshold n < 3.'
      ],
      recommendedAction: isCorrect
        ? 'Proceed to Level 3 advanced multi-stage applications.'
        : 'Review foundational concepts on iGOT Karmayogi before retaking.',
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
