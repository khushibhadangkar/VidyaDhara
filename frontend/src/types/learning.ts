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
  karmaPoints?: number;
  accreditation?: string;
  mappedCompetencyLevel?: string;
}
