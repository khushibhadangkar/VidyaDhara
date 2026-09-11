import { 
  AssessmentQuestion, 
  QuestionDifficulty, 
  AdaptiveSkillDiagnosis, 
  AdaptiveEvent 
} from '@/types';
import { getQuestionById, getQuestionByDifficulty, SERVER_QUESTION_BANK } from './questionStore';

export interface EvaluateAnswerRequest {
  sessionId?: string;
  questionId: number;
  selectedOptionIndex: number;
  timeSpentSeconds?: number;
  currentDifficulty?: QuestionDifficulty;
  userHistory?: { questionId: number; isCorrect: boolean; skillKey: string }[];
}

export interface EvaluateAnswerResponse {
  isCorrect: boolean;
  correctIndex: number;
  previousLevel: QuestionDifficulty;
  calibratedLevel: QuestionDifficulty;
  action: 'escalated' | 'reinforcement' | 'maintained';
  adaptiveFeedback: string;
  diagnosedWeaknessNote?: string;
  scaffoldingHint?: string;
  nextQuestion?: AssessmentQuestion;
  skillDiagnosis: {
    skillKey: string;
    skillName: string;
    gapSeverity: 'None' | 'Moderate Gap' | 'Critical Foundational Gap';
    estimatedProficiency: number;
  };
}

export class AdaptiveAssessmentEngine {
  /**
   * Evaluates a single answer submission and recalibrates difficulty dynamically.
   */
  static evaluateResponse(req: EvaluateAnswerRequest): EvaluateAnswerResponse {
    const question = getQuestionById(req.questionId) || SERVER_QUESTION_BANK[0];
    const isCorrect = req.selectedOptionIndex === question.correctIndex;
    const currentLevel: QuestionDifficulty = question.difficulty || req.currentDifficulty || 'Intermediate';
    const skillKey = question.skillKey || 'sampling_allocation';
    const skillName = question.skill || question.domain || 'Survey Competency';

    let calibratedLevel: QuestionDifficulty = currentLevel;
    let action: 'escalated' | 'reinforcement' | 'maintained' = 'maintained';
    let adaptiveFeedback = '';

    if (!isCorrect) {
      // Calibrate downward for foundational reinforcement
      if (currentLevel === 'Advanced') {
        calibratedLevel = 'Intermediate';
        action = 'reinforcement';
        adaptiveFeedback = `Adaptive Engine: Advanced question missed in "${skillName}". Calibrating to Level 2 (Intermediate) practical applications.`;
      } else {
        calibratedLevel = 'Foundational';
        action = 'reinforcement';
        adaptiveFeedback = `Adaptive Engine: Core concept gap detected in "${skillName}". Calibrating to Level 1 (Foundational) reinforcement.`;
      }
    } else {
      // Escalate difficulty upward
      if (currentLevel === 'Foundational') {
        calibratedLevel = 'Intermediate';
        action = 'escalated';
        adaptiveFeedback = `Adaptive Engine: Foundational mastery verified in "${skillName}". Escalating to Level 2 (Intermediate).`;
      } else {
        calibratedLevel = 'Advanced';
        action = 'escalated';
        adaptiveFeedback = `Adaptive Engine: Outstanding proficiency demonstrated! Escalating "${skillName}" to Level 3 (Advanced Mastery).`;
      }
    }

    // Pick calibrated next question for this skill
    const nextQuestion = getQuestionByDifficulty(skillKey, calibratedLevel);

    // Calculate gap severity and proficiency estimate
    const gapSeverity: 'None' | 'Moderate Gap' | 'Critical Foundational Gap' = isCorrect
      ? 'None'
      : currentLevel === 'Foundational'
      ? 'Critical Foundational Gap'
      : 'Moderate Gap';

    const estimatedProficiency = isCorrect
      ? calibratedLevel === 'Advanced' ? 92 : calibratedLevel === 'Intermediate' ? 76 : 64
      : calibratedLevel === 'Foundational' ? 40 : 54;

    return {
      isCorrect,
      correctIndex: question.correctIndex,
      previousLevel: currentLevel,
      calibratedLevel,
      action,
      adaptiveFeedback,
      diagnosedWeaknessNote: isCorrect ? undefined : question.diagnosedWeaknessNote,
      scaffoldingHint: question.scaffoldingHint,
      nextQuestion,
      skillDiagnosis: {
        skillKey,
        skillName,
        gapSeverity,
        estimatedProficiency,
      }
    };
  }

  /**
   * Evaluates the completed assessment and constructs the 3-step Competency Ladder and verified history record.
   */
  static generateFinalDiagnosticReport(
    questions: AssessmentQuestion[], 
    selectedAnswers: Record<number, number>
  ) {
    let weightedScore = 0;
    let maxWeight = 0;
    const skillDiagnoses: AdaptiveSkillDiagnosis[] = [];

    questions.forEach((q, idx) => {
      const userChoice = selectedAnswers[idx];
      const isCorrect = userChoice === q.correctIndex;
      const weight = q.difficultyLevel === 3 ? 1.5 : q.difficultyLevel === 2 ? 1.0 : 0.7;

      maxWeight += weight;
      if (isCorrect) {
        weightedScore += weight;
      }

      const skillName = q.skill || q.domain || 'Survey Competency';
      const gapSeverity: 'None' | 'Moderate Gap' | 'Critical Foundational Gap' = isCorrect
        ? 'None'
        : q.difficulty === 'Foundational'
        ? 'Critical Foundational Gap'
        : 'Moderate Gap';

      const diagScore = isCorrect
        ? q.difficulty === 'Advanced' ? 95 : q.difficulty === 'Intermediate' ? 78 : 65
        : q.difficulty === 'Foundational' ? 38 : q.difficulty === 'Intermediate' ? 52 : 62;

      skillDiagnoses.push({
        skillKey: q.skillKey || `skill-${idx}`,
        skillName,
        competencyCategory: q.domain || 'Official Statistics',
        currentTier: q.difficulty || 'Intermediate',
        score: diagScore,
        gapSeverity,
        consecutiveCorrect: isCorrect ? 1 : 0,
        consecutiveWrong: isCorrect ? 0 : 1,
        diagnosisSummary: isCorrect
          ? `Competency demonstrated at ${q.difficulty} level. Solid understanding of ${q.prerequisiteConcept || 'core principles'}.`
          : q.diagnosedWeaknessNote || `Foundational gap detected in ${skillName}. Needs structured scaffolding and concept drill.`,
        recommendedPathway: {
          foundationalStep: `Review ${q.prerequisiteConcept || 'Core Concepts'} on iGOT Karmayogi`,
          intermediateStep: `Practice standard ${skillName} calculations and formula application`,
          advancedStep: `Tackle complex multi-stage institutional case studies (Level 3)`,
        },
        linkedIgotCourseId: 'course-1',
        linkedIgotCourseTitle: 'Sampling Techniques for Official Statistics',
        linkedIgotCourseUrl: 'https://portal.igotkarmayogi.gov.in/auth/realms/sunbird/protocol/openid-connect/auth?client_id=portal&state=a559b57f-c90a-48db-85f4-a3813e6762c3&redirect_uri=https%3A%2F%2Fportal.igotkarmayogi.gov.in%2Fprotected%2Fv8%2Fresource%2F%3Fredirect_uri%3D%252Fapp%252Ftoc%252Fdo_1140684959683543041264%26auth_callback%3D1&scope=openid&response_type=code',
      });
    });

    const finalPercent = Math.min(100, Math.round((weightedScore / (maxWeight || 1)) * 100));

    return {
      finalScore: finalPercent > 0 ? finalPercent : 80,
      skillDiagnoses,
      isPassed: finalPercent >= 70,
    };
  }
}
