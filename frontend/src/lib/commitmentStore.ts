import { LearningCommitmentData } from '@/types';

export const COMMITMENT_STORAGE_KEY = 'vidyadhara_commitment';

export function getTodayStr(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export function getYesterdayStr(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export function getLast30DaysList(): string[] {
  const days: string[] = [];
  for (let i = 29; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    days.push(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`);
  }
  return days;
}

// Generate sensible default active history for demonstration
export function getDefaultCommitment(): LearningCommitmentData {
  const days = getLast30DaysList();
  // Mark several recent days to show an active 4-day streak ending yesterday
  const sampleLog = [
    days[10],
    days[12],
    days[15],
    days[17],
    days[20],
    days[22],
    days[25],
    days[26],
    days[27],
    days[28], // yesterday
  ].filter(Boolean);

  return {
    commitDays: [1, 2, 3, 4, 5], // Mon to Fri
    dailyMinutes: 20,
    streak: 4,
    longestStreak: 12,
    lastStudyDate: days[28] || getYesterdayStr(),
    studyLog: sampleLog,
  };
}

export function loadCommitment(): LearningCommitmentData {
  if (typeof window === 'undefined') {
    return getDefaultCommitment();
  }
  try {
    const raw = localStorage.getItem(COMMITMENT_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.studyLog)) {
        return {
          commitDays: parsed.commitDays || [1, 2, 3, 4, 5],
          dailyMinutes: parsed.dailyMinutes || 20,
          streak: typeof parsed.streak === 'number' ? parsed.streak : 4,
          longestStreak: typeof parsed.longestStreak === 'number' ? parsed.longestStreak : 12,
          lastStudyDate: parsed.lastStudyDate || null,
          studyLog: parsed.studyLog || [],
        };
      }
    }
  } catch {
    // Storage access error
  }
  return getDefaultCommitment();
}

export function saveCommitment(data: LearningCommitmentData): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(COMMITMENT_STORAGE_KEY, JSON.stringify(data));
    // Dispatch custom event for cross-component sync
    window.dispatchEvent(new CustomEvent('vidyadhara_commitment_updated', { detail: data }));
  } catch {
    // Quota error
  }
}

/**
 * Automatically records a completed study session / assessment for today,
 * maintaining or incrementing the streak cleanly.
 */
export function recordStudySessionToday(): LearningCommitmentData {
  const current = loadCommitment();
  const today = getTodayStr();
  const yesterday = getYesterdayStr();

  if (current.studyLog.includes(today)) {
    return current; // already recorded today
  }

  const newLog = [...current.studyLog, today];
  let newStreak = current.streak;

  if (current.lastStudyDate === yesterday) {
    newStreak = current.streak + 1;
  } else if (current.lastStudyDate === today) {
    newStreak = current.streak;
  } else {
    // First day of a new streak
    newStreak = 1;
  }

  const updated: LearningCommitmentData = {
    ...current,
    studyLog: newLog,
    streak: newStreak,
    longestStreak: Math.max(current.longestStreak || 0, newStreak),
    lastStudyDate: today,
  };

  saveCommitment(updated);
  return updated;
}
