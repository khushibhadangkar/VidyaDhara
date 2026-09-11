export interface LearningStep {
  number: number;
  title: string;
  subtitle: string;
  isCompleted: boolean;
  isActive: boolean;
  estimatedHours: string;
  modulesCount: number;
}

export interface CourseItem {
  id: string;
  title: string;
  provider: string;
  duration: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  image: string;
  isBookmarked?: boolean;
  competency: string;
  summary: string;
  description?: string;
  enrolledCount: string;
  rating: number;
  igotCourseId?: string;
  igotCourseUrl?: string;
  karmaPoints?: number;
  accreditation?: string;
  mappedCompetencyLevel?: string;
}

export interface LearningCommitmentData {
  commitDays: number[]; // 0 = Sun, 1 = Mon, ..., 6 = Sat
  dailyMinutes: number; // e.g. 15, 30, 45, 60
  streak: number;
  longestStreak: number;
  lastStudyDate: string | null;
  studyLog: string[]; // YYYY-MM-DD
}
