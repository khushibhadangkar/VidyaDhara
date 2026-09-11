export interface CompetencySubskill {
  name: string;
  score: number;
  status: 'proficient' | 'in-progress' | 'growth';
}

export interface CompetencyAxis {
  label: string;
  key: string;
  score: number;
  cadreBenchmark: number;
  issTarget: number;
  category: string;
  description: string;
  subskills: CompetencySubskill[];
}

export interface GrowthArea {
  id: string;
  title: string;
  category: string;
  current: number;
  target: number;
  iconType: 'sampling' | 'python' | 'quality';
  color: string;
  bgLight: string;
}

export interface MasteryCompetency {
  id: string;
  name: string;
  category?: string;
  currentLevel?: number;
  targetLevel?: number;
  levelTitle?: string;
  level?: string;
  description?: string;
  cadreRequirement?: string;
  status?: 'Mastered' | 'In Progress' | 'Target Gap' | string;
  lastAssessedDate?: string;
  verifiedDate?: string;
  verifiedBy?: string;
  score?: number;
  demonstratedAbilities?: string[];
  pendingRequirements?: string[];
  linkedIgotCourseId?: string;
  linkedIgotCourseUrl?: string;
}
