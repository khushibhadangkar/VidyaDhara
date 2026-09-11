import crypto from 'crypto';
import { AssessmentItem, AssessmentHistoryRecord, AssessmentQuestion } from '@/types';
import { SERVER_QUESTION_BANK } from './questionStore';

export interface ActiveSession {
  sessionId: string;
  assessment: AssessmentItem;
  questions: AssessmentQuestion[];
  selectedAnswers: Record<number, number>;
  flaggedQuestions: number[];
  startTime: number;
  lastUpdatedTime: number;
  isCompleted: boolean;
}

// In-memory server-side session registry
const SESSION_STORE = new Map<string, ActiveSession>();

export class AssessmentSessionManager {
  static createSession(assessment: AssessmentItem, initialQuestions?: AssessmentQuestion[]): ActiveSession {
    const sessionId = `sess_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
    const questions = initialQuestions || [
      SERVER_QUESTION_BANK[1], // Level 2 Sample Allocation
      SERVER_QUESTION_BANK[4], // Level 2 CPI Imputation
      SERVER_QUESTION_BANK[7], // Level 2 Data Confidentiality
      SERVER_QUESTION_BANK[10], // Level 2 Design Effects
      SERVER_QUESTION_BANK[13], // Level 2 Small Area Estimation
    ];

    const session: ActiveSession = {
      sessionId,
      assessment,
      questions,
      selectedAnswers: {},
      flaggedQuestions: [],
      startTime: Date.now(),
      lastUpdatedTime: Date.now(),
      isCompleted: false,
    };

    SESSION_STORE.set(sessionId, session);
    return session;
  }

  static getSession(sessionId: string): ActiveSession | undefined {
    return SESSION_STORE.get(sessionId);
  }

  static updateSession(sessionId: string, updates: Partial<ActiveSession>): ActiveSession | undefined {
    const session = SESSION_STORE.get(sessionId);
    if (!session) return undefined;

    const updated = {
      ...session,
      ...updates,
      lastUpdatedTime: Date.now(),
    };
    SESSION_STORE.set(sessionId, updated);
    return updated;
  }

  static generateVerificationHash(officerId: string, assessmentId: string, score: number, timestamp: number): string {
    const payload = `${officerId}:${assessmentId}:${score}:${timestamp}:mospi_verified_karmayogi`;
    return crypto.createHash('sha256').update(payload).digest('hex');
  }
}
