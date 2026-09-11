import { 
  AssessmentItem, 
  AssessmentQuestion, 
  AssessmentHistoryRecord, 
  AdaptiveSkillDiagnosis,
  QuestionDifficulty
} from '@/types';
import { MOCK_ASSESSMENT_QUESTIONS, RECOMMENDED_ASSESSMENT } from '@/data/mockData';

export interface EvaluateResult {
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

export interface SubmitAssessmentResult {
  result: AssessmentHistoryRecord;
  diagnoses: AdaptiveSkillDiagnosis[];
  verification: {
    verificationHash: string;
    certificateId: string;
    proctorVerified: boolean;
    issuedAt: string;
  };
}

export class AssessmentApiService {
  /**
   * Start an adaptive assessment session from backend
   */
  static async startSession(assessment?: AssessmentItem): Promise<{ sessionId: string; questions: AssessmentQuestion[] }> {
    try {
      const res = await fetch('/api/assessment/start', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ assessment }),
      });

      if (!res.ok) throw new Error(`HTTP error ${res.status}`);
      const data = await res.json();
      return {
        sessionId: data.sessionId,
        questions: data.questions || MOCK_ASSESSMENT_QUESTIONS,
      };
    } catch (err) {
      console.warn('Backend startSession failed, using local engine fallback:', err);
      return {
        sessionId: `local_${Date.now()}`,
        questions: MOCK_ASSESSMENT_QUESTIONS,
      };
    }
  }

  /**
   * Evaluate a question response through the server adaptive engine
   */
  static async evaluateAnswer(params: {
    sessionId?: string;
    questionId: number;
    selectedOptionIndex: number;
    currentDifficulty?: QuestionDifficulty;
  }): Promise<EvaluateResult | null> {
    try {
      const res = await fetch('/api/assessment/evaluate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(params),
      });

      if (!res.ok) throw new Error(`HTTP error ${res.status}`);
      const data = await res.json();
      return data.evaluation;
    } catch (err) {
      console.warn('Backend evaluateAnswer failed, using local fallback:', err);
      return null;
    }
  }

  /**
   * Submit complete assessment and receive verified diagnostic report
   */
  static async submitAssessment(params: {
    sessionId?: string;
    assessmentId: string;
    assessmentTitle: string;
    questions: AssessmentQuestion[];
    selectedAnswers: Record<number, number>;
    proctoringViolations?: any[];
    proctoringStatus?: 'Clean' | 'Flagged' | 'Audited';
    tabSwitchCount?: number;
  }): Promise<SubmitAssessmentResult | null> {
    try {
      const res = await fetch('/api/assessment/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(params),
      });

      if (!res.ok) throw new Error(`HTTP error ${res.status}`);
      const data = await res.json();
      return data;
    } catch (err) {
      console.warn('Backend submitAssessment failed, using local fallback:', err);
      return null;
    }
  }

  /**
   * Start targeted booster reassessment from backend
   */
  static async startBoosterSession(): Promise<{ sessionId: string; assessment: AssessmentItem; questions: AssessmentQuestion[] }> {
    try {
      const res = await fetch('/api/assessment/reassess', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
      });

      if (!res.ok) throw new Error(`HTTP error ${res.status}`);
      const data = await res.json();
      return {
        sessionId: data.sessionId,
        assessment: data.assessment,
        questions: data.questions,
      };
    } catch (err) {
      console.warn('Backend startBoosterSession failed, using local fallback:', err);
      return {
        sessionId: `reasm_${Date.now()}`,
        assessment: {
          id: `reasm-${Date.now()}`,
          title: "Adaptive Competency Booster: NSS Sampling & Quality",
          domain: "Targeted Cadre Competency Elevation",
          questionsCount: 5,
          durationMinutes: 15,
          skills: ["Sample Allocation", "Variance Estimation", "UN-NQAF Protocol", "CPI Imputation"],
          status: "in-progress"
        },
        questions: MOCK_ASSESSMENT_QUESTIONS,
      };
    }
  }
}
