export interface OfficerProfile {
  name: string;
  title: string;
  cadre: string;
  batch: string;
  division: string;
  ministry: string;
  station: string;
  employeeId: string;
  karmayogiId: string;
  overallProficiency: number;
  peerPercentile: string;
  completedAssessments: number;
  learningHoursThisMonth: number;
  avatarUrl: string;
}

export interface ZonalWorkforceData {
  zone: string;
  headquarters?: string;
  officersCount: number;
  avgProficiency?: number;
  averageProficiency?: number;
  criticalShortageArea?: string;
  activeAssessmentsCompleted?: number;
  complianceRate?: number;
  topGap?: string;
  cadres?: { sss: number; iss: number; fieldInvestigators: number };
}
