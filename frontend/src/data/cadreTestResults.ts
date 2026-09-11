export interface CadreCompetencyDelta {
  name: string;
  category: string;
  beforeScore: number;
  afterScore: number;
  delta: number;
  cadreBenchmark: number;
  status: 'Exceeded' | 'Target Met' | 'Substantial Growth';
}

export interface AuditLogEntry {
  id: string;
  timestamp: string;
  actionType: 'assessment' | 'mcq_generator' | 'course';
  actionTitle: string;
  details: string;
  metadata: string;
}

export interface CadreUserTestResult {
  id: string;
  name: string;
  title: string;
  cadre: 'Subordinate Statistical Service (SSS)' | 'Indian Statistical Service (ISS)';
  cadreShort: 'SSS' | 'ISS';
  batch: string;
  division: string;
  ministry: string;
  station: string;
  employeeId: string;
  karmayogiId: string;
  avatarInitials: string;
  avatarUrl?: string;

  // Course Details
  courseCompleted: {
    title: string;
    courseId: string;
    provider: string;
    durationHours: number;
    karmaPoints: number;
    completionDate: string;
    focusArea: string;
    image: string;
    url: string;
  };

  // Scores
  previousScore: number;
  previousDate: string;
  previousFracLevel: string;

  newScore: number;
  newDate: string;
  newFracLevel: string;

  improvementDelta: number;
  relativeImprovementPct: number;

  // Cadre Requirements
  cadreBenchmark: number;
  cadrePromotionTarget: number;
  cadreComplianceStatus: string;
  promotionEligibilityStatus: string;
  masteryClassification: string;
  fracLevelAchieved: string;
  statutoryRecommendation: string;
  auditPassportHash: string;

  competencyDeltas: CadreCompetencyDelta[];
  auditLogs: AuditLogEntry[];
}

export const CADRE_TEST_USERS: CadreUserTestResult[] = [
  {
    id: 'user-001',
    name: 'Ananya Sharma',
    title: 'Senior Statistical Officer',
    cadre: 'Subordinate Statistical Service (SSS)',
    cadreShort: 'SSS',
    batch: '2021',
    division: 'Field Operations Division',
    ministry: 'Ministry of Statistics & Programme Implementation',
    station: 'New Delhi',
    employeeId: 'MOSPI-SSS-2021-0842',
    karmayogiId: 'KMY-992147',
    avatarInitials: 'AS',
    avatarUrl: '/assets/pfp_ananya.jpg',
    courseCompleted: {
      title: 'Responsible Data Management for Official Statistics',
      courseId: 'do_1140994741049999361127',
      provider: 'DataDotOrg · Karmayogi Bharat',
      durationHours: 24,
      karmaPoints: 95,
      completionDate: '12 Aug 2026',
      focusArea: 'Data governance, survey parsing, and validation protocols',
      image: '/assets/igot/responsible_data_management.jpg',
      url: 'https://portal.igotkarmayogi.gov.in/auth/realms/sunbird/protocol/openid-connect/auth?client_id=portal&state=a559b57f-c90a-48db-85f4-a3813e6762c3&redirect_uri=https%3A%2F%2Fportal.igotkarmayogi.gov.in%2Fprotected%2Fv8%2Fresource%2F%3Fredirect_uri%3D%252Fapp%252Ftoc%252Fdo_1140684959683543041264%26auth_callback%3D1&scope=openid&response_type=code',
    },
    previousScore: 48,
    previousDate: '15 Jul 2026',
    previousFracLevel: 'Level 2',
    newScore: 88,
    newDate: '18 Aug 2026',
    newFracLevel: 'Level 3',
    improvementDelta: 40,
    relativeImprovementPct: 83.3,
    cadreBenchmark: 65,
    cadrePromotionTarget: 85,
    cadreComplianceStatus: 'Passed (65% required)',
    promotionEligibilityStatus: 'Eligible for promotion to ISS (scored 88% vs 85% required)',
    masteryClassification: 'Passed — Ready for Promotion',
    fracLevelAchieved: 'Level 3',
    statutoryRecommendation: 'Recommended for promotion to Junior Time Scale (ISS).',
    auditPassportHash: 'MOSPI-2026-0842',
    competencyDeltas: [
      { name: 'Survey Data Parsing', category: 'Data Analysis', beforeScore: 38, afterScore: 92, delta: 54, cadreBenchmark: 65, status: 'Exceeded' },
      { name: 'Field Data Validation', category: 'Fieldwork', beforeScore: 52, afterScore: 86, delta: 34, cadreBenchmark: 65, status: 'Exceeded' },
      { name: 'Sampling & Estimation', category: 'Statistics', beforeScore: 45, afterScore: 84, delta: 39, cadreBenchmark: 65, status: 'Target Met' },
      { name: 'Data Privacy & Protection', category: 'Governance', beforeScore: 50, afterScore: 88, delta: 38, cadreBenchmark: 65, status: 'Exceeded' },
      { name: 'Quality Standards', category: 'Standards', beforeScore: 55, afterScore: 90, delta: 35, cadreBenchmark: 65, status: 'Exceeded' },
    ],
    auditLogs: [
      {
        id: 'log-001-1',
        timestamp: '18 Aug 2026, 11:20 AM',
        actionType: 'assessment',
        actionTitle: 'Took Post-Course Assessment',
        details: 'Completed final assessment after course. Scored 88% (+40% improvement from previous score).',
        metadata: 'Score: 88% · 5 of 5 questions correct',
      },
      {
        id: 'log-001-2',
        timestamp: '12 Aug 2026, 05:00 PM',
        actionType: 'course',
        actionTitle: 'Completed Course',
        details: 'Finished "Responsible Data Management for Official Statistics" (24 learning hours on iGOT Karmayogi).',
        metadata: '24 hours completed',
      },
      {
        id: 'log-001-3',
        timestamp: '30 Jul 2026, 11:45 AM',
        actionType: 'mcq_generator',
        actionTitle: 'Used MCQ Generator',
        details: 'Generated 5 practice questions on survey data filtering and validation rules.',
        metadata: '5 practice questions generated',
      },
      {
        id: 'log-001-4',
        timestamp: '22 Jul 2026, 03:15 PM',
        actionType: 'mcq_generator',
        actionTitle: 'Used MCQ Generator',
        details: 'Generated 5 practice questions on fixed-width file parsing in Python.',
        metadata: '5 practice questions generated',
      },
      {
        id: 'log-001-5',
        timestamp: '15 Jul 2026, 10:30 AM',
        actionType: 'assessment',
        actionTitle: 'Took Initial Assessment',
        details: 'Took first diagnostic assessment. Scored 48% (Identified need for course training).',
        metadata: 'Score: 48%',
      },
    ],
  },
  {
    id: 'user-002',
    name: 'Rahul Mehendale',
    title: 'Deputy Director',
    cadre: 'Indian Statistical Service (ISS)',
    cadreShort: 'ISS',
    batch: '2018',
    division: 'Price Statistics Division',
    ministry: 'Ministry of Statistics & Programme Implementation',
    station: 'New Delhi',
    employeeId: 'MOSPI-ISS-2018-0334',
    karmayogiId: 'KMY-881234',
    avatarInitials: 'RM',
    avatarUrl: '/assets/pfp_rahul.jpg',
    courseCompleted: {
      title: 'Finance for Non-Finance Professionals (FNFP)',
      courseId: 'do_11390113879938662411',
      provider: 'NSE Academy · iGOT Karmayogi',
      durationHours: 30,
      karmaPoints: 120,
      completionDate: '28 Jul 2026',
      focusArea: 'Financial indicators, index calculations, and fiscal statistics',
      image: '/assets/igot/finance_for_non_finance_professionals_fn.png',
      url: 'https://portal.igotkarmayogi.gov.in/auth/realms/sunbird/protocol/openid-connect/auth?client_id=portal&state=a559b57f-c90a-48db-85f4-a3813e6762c3&redirect_uri=https%3A%2F%2Fportal.igotkarmayogi.gov.in%2Fprotected%2Fv8%2Fresource%2F%3Fredirect_uri%3D%252Fapp%252Ftoc%252Fdo_1140684959683543041264%26auth_callback%3D1&scope=openid&response_type=code',
    },
    previousScore: 62,
    previousDate: '20 Jun 2026',
    previousFracLevel: 'Level 3',
    newScore: 94,
    newDate: '02 Aug 2026',
    newFracLevel: 'Level 4',
    improvementDelta: 32,
    relativeImprovementPct: 51.6,
    cadreBenchmark: 75,
    cadrePromotionTarget: 90,
    cadreComplianceStatus: 'Passed (75% required)',
    promotionEligibilityStatus: 'Meets leadership target (scored 94% vs 90% required)',
    masteryClassification: 'Passed — Leadership Ready',
    fracLevelAchieved: 'Level 4',
    statutoryRecommendation: 'Approved for independent sign-off on national price index releases.',
    auditPassportHash: 'MOSPI-2018-0334',
    competencyDeltas: [
      { name: 'Index Formulation', category: 'Price Statistics', beforeScore: 60, afterScore: 96, delta: 36, cadreBenchmark: 75, status: 'Exceeded' },
      { name: 'Outlier Detection', category: 'Data Analysis', beforeScore: 58, afterScore: 92, delta: 34, cadreBenchmark: 75, status: 'Exceeded' },
      { name: 'Re-basing Methods', category: 'Methodology', beforeScore: 65, afterScore: 95, delta: 30, cadreBenchmark: 75, status: 'Exceeded' },
      { name: 'Seasonal Adjustment', category: 'Econometrics', beforeScore: 62, afterScore: 91, delta: 29, cadreBenchmark: 75, status: 'Exceeded' },
      { name: 'Dissemination Standards', category: 'Standards', beforeScore: 65, afterScore: 96, delta: 31, cadreBenchmark: 75, status: 'Exceeded' },
    ],
    auditLogs: [
      {
        id: 'log-002-1',
        timestamp: '02 Aug 2026, 10:15 AM',
        actionType: 'assessment',
        actionTitle: 'Took Post-Course Assessment',
        details: 'Completed final assessment. Scored 94% (+32% improvement from previous score).',
        metadata: 'Score: 94%',
      },
      {
        id: 'log-002-2',
        timestamp: '28 Jul 2026, 06:00 PM',
        actionType: 'course',
        actionTitle: 'Completed Course',
        details: 'Finished "Finance for Non-Finance Professionals (FNFP)" (30 learning hours on iGOT Karmayogi).',
        metadata: '30 hours completed',
      },
      {
        id: 'log-002-3',
        timestamp: '18 Jul 2026, 04:10 PM',
        actionType: 'mcq_generator',
        actionTitle: 'Used MCQ Generator',
        details: 'Generated 5 practice questions on price outlier trimming and validation.',
        metadata: '5 practice questions generated',
      },
      {
        id: 'log-002-4',
        timestamp: '05 Jul 2026, 02:30 PM',
        actionType: 'mcq_generator',
        actionTitle: 'Used MCQ Generator',
        details: 'Generated 5 practice questions on geometric and elementary index formulas.',
        metadata: '5 practice questions generated',
      },
      {
        id: 'log-002-5',
        timestamp: '20 Jun 2026, 09:45 AM',
        actionType: 'assessment',
        actionTitle: 'Took Initial Assessment',
        details: 'Took first diagnostic assessment. Scored 62% (Identified gaps in index formulation).',
        metadata: 'Score: 62%',
      },
    ],
  },
  {
    id: 'user-003',
    name: 'Priyanka Sengupta',
    title: 'Senior Statistical Officer',
    cadre: 'Subordinate Statistical Service (SSS)',
    cadreShort: 'SSS',
    batch: '2020',
    division: 'Survey Design & Research Division',
    ministry: 'Ministry of Statistics & Programme Implementation',
    station: 'Kolkata',
    employeeId: 'MOSPI-SSS-2020-0109',
    karmayogiId: 'KMY-663198',
    avatarInitials: 'PS',
    avatarUrl: '/assets/pfp_priyanka.jpg',
    courseCompleted: {
      title: 'Data Storytelling & Microdata Visualisation',
      courseId: 'do_1141311869341614081189',
      provider: 'Fractal · iGOT Karmayogi',
      durationHours: 20,
      karmaPoints: 85,
      completionDate: '05 Aug 2026',
      focusArea: 'Survey microdata storytelling, infographics, and standard error visualization',
      image: '/assets/igot/data_storytelling.jpg',
      url: 'https://portal.igotkarmayogi.gov.in/auth/realms/sunbird/protocol/openid-connect/auth?client_id=portal&state=a559b57f-c90a-48db-85f4-a3813e6762c3&redirect_uri=https%3A%2F%2Fportal.igotkarmayogi.gov.in%2Fprotected%2Fv8%2Fresource%2F%3Fredirect_uri%3D%252Fapp%252Ftoc%252Fdo_1140684959683543041264%26auth_callback%3D1&scope=openid&response_type=code',
    },
    previousScore: 42,
    previousDate: '01 Jul 2026',
    previousFracLevel: 'Level 2',
    newScore: 84,
    newDate: '10 Aug 2026',
    newFracLevel: 'Level 3',
    improvementDelta: 42,
    relativeImprovementPct: 100.0,
    cadreBenchmark: 65,
    cadrePromotionTarget: 80,
    cadreComplianceStatus: 'Passed (65% required)',
    promotionEligibilityStatus: 'Meets senior scale benchmark (scored 84% vs 80% required)',
    masteryClassification: 'Passed — Qualified for Senior Scale',
    fracLevelAchieved: 'Level 3',
    statutoryRecommendation: 'Qualified for independent survey sample design formulation.',
    auditPassportHash: 'MOSPI-2020-0109',
    competencyDeltas: [
      { name: 'Multistage Sampling', category: 'Sampling', beforeScore: 40, afterScore: 86, delta: 46, cadreBenchmark: 65, status: 'Exceeded' },
      { name: 'Standard Error Estimation', category: 'Statistics', beforeScore: 35, afterScore: 82, delta: 47, cadreBenchmark: 65, status: 'Exceeded' },
      { name: 'Sample Frame Weighting', category: 'Survey Design', beforeScore: 42, afterScore: 83, delta: 41, cadreBenchmark: 65, status: 'Exceeded' },
      { name: 'Non-Sampling Bias Control', category: 'Quality', beforeScore: 48, afterScore: 85, delta: 37, cadreBenchmark: 65, status: 'Exceeded' },
      { name: 'Field Validation Protocols', category: 'Fieldwork', beforeScore: 45, afterScore: 84, delta: 39, cadreBenchmark: 65, status: 'Exceeded' },
    ],
    auditLogs: [
      {
        id: 'log-003-1',
        timestamp: '10 Aug 2026, 02:15 PM',
        actionType: 'assessment',
        actionTitle: 'Took Post-Course Assessment',
        details: 'Completed final assessment. Scored 84% (+42% improvement, doubled baseline score).',
        metadata: 'Score: 84%',
      },
      {
        id: 'log-003-2',
        timestamp: '05 Aug 2026, 04:30 PM',
        actionType: 'course',
        actionTitle: 'Completed Course',
        details: 'Finished "Data Storytelling & Microdata Visualisation" (20 learning hours on iGOT Karmayogi).',
        metadata: '20 hours completed',
      },
      {
        id: 'log-003-3',
        timestamp: '24 Jul 2026, 03:20 PM',
        actionType: 'mcq_generator',
        actionTitle: 'Used MCQ Generator',
        details: 'Generated 5 practice questions on cluster sampling and variance formulas.',
        metadata: '5 practice questions generated',
      },
      {
        id: 'log-003-4',
        timestamp: '10 Jul 2026, 01:45 PM',
        actionType: 'mcq_generator',
        actionTitle: 'Used MCQ Generator',
        details: 'Generated 5 practice questions on stratified sampling and sample allocation.',
        metadata: '5 practice questions generated',
      },
      {
        id: 'log-003-5',
        timestamp: '01 Jul 2026, 11:00 AM',
        actionType: 'assessment',
        actionTitle: 'Took Initial Assessment',
        details: 'Took first diagnostic assessment. Scored 42% (Identified gaps in sample variance).',
        metadata: 'Score: 42%',
      },
    ],
  },
  {
    id: 'user-004',
    name: 'Dr. Vikramaditya Rathore',
    title: 'Director',
    cadre: 'Indian Statistical Service (ISS)',
    cadreShort: 'ISS',
    batch: '2011',
    division: 'National Accounts Division',
    ministry: 'Ministry of Statistics & Programme Implementation',
    station: 'New Delhi',
    employeeId: 'MOSPI-ISS-2011-0017',
    karmayogiId: 'KMY-318044',
    avatarInitials: 'VR',
    avatarUrl: '/assets/pfp_vikram.jpg',
    courseCompleted: {
      title: 'Viksit Bharat@2047: Strategic Roadmap & Macro Indicators',
      courseId: 'do_1141534070151987201679',
      provider: 'NITI Aayog · Karmayogi Bharat',
      durationHours: 28,
      karmaPoints: 115,
      completionDate: '19 Jul 2026',
      focusArea: 'Macro indicators, GVA growth models, and national strategic planning',
      image: '/assets/igot/viksit_bharat.png',
      url: 'https://portal.igotkarmayogi.gov.in/auth/realms/sunbird/protocol/openid-connect/auth?client_id=portal&state=a559b57f-c90a-48db-85f4-a3813e6762c3&redirect_uri=https%3A%2F%2Fportal.igotkarmayogi.gov.in%2Fprotected%2Fv8%2Fresource%2F%3Fredirect_uri%3D%252Fapp%252Ftoc%252Fdo_1140684959683543041264%26auth_callback%3D1&scope=openid&response_type=code',
    },
    previousScore: 58,
    previousDate: '12 Jun 2026',
    previousFracLevel: 'Level 3',
    newScore: 92,
    newDate: '25 Jul 2026',
    newFracLevel: 'Level 4',
    improvementDelta: 34,
    relativeImprovementPct: 58.6,
    cadreBenchmark: 75,
    cadrePromotionTarget: 90,
    cadreComplianceStatus: 'Passed (75% required)',
    promotionEligibilityStatus: 'Meets selection grade (scored 92% vs 90% required)',
    masteryClassification: 'Passed — Selection Grade',
    fracLevelAchieved: 'Level 4',
    statutoryRecommendation: 'Approved as lead methodology auditor for annual GDP estimates.',
    auditPassportHash: 'MOSPI-2011-0017',
    competencyDeltas: [
      { name: 'Quarterly GVA Estimation', category: 'National Accounts', beforeScore: 54, afterScore: 94, delta: 40, cadreBenchmark: 75, status: 'Exceeded' },
      { name: 'Supply-Use Table Balancing', category: 'Economics', beforeScore: 52, afterScore: 90, delta: 38, cadreBenchmark: 75, status: 'Exceeded' },
      { name: 'Financial Sector Deflators', category: 'Methodology', beforeScore: 60, afterScore: 93, delta: 33, cadreBenchmark: 75, status: 'Exceeded' },
      { name: 'Informal Sector Proxies', category: 'Surveys', beforeScore: 58, afterScore: 91, delta: 33, cadreBenchmark: 75, status: 'Exceeded' },
      { name: 'Capital Stock Modeling', category: 'Modeling', beforeScore: 66, afterScore: 92, delta: 26, cadreBenchmark: 75, status: 'Exceeded' },
    ],
    auditLogs: [
      {
        id: 'log-004-1',
        timestamp: '25 Jul 2026, 09:45 AM',
        actionType: 'assessment',
        actionTitle: 'Took Post-Course Assessment',
        details: 'Completed final assessment. Scored 92% (+34% improvement from previous score).',
        metadata: 'Score: 92%',
      },
      {
        id: 'log-004-2',
        timestamp: '19 Jul 2026, 05:30 PM',
        actionType: 'course',
        actionTitle: 'Completed Course',
        details: 'Finished "Viksit Bharat@2047: Strategic Roadmap & Macro Indicators" (28 learning hours on iGOT Karmayogi).',
        metadata: '28 hours completed',
      },
      {
        id: 'log-004-3',
        timestamp: '08 Jul 2026, 02:00 PM',
        actionType: 'mcq_generator',
        actionTitle: 'Used MCQ Generator',
        details: 'Generated 5 practice questions on capital stock calculations and depreciation.',
        metadata: '5 practice questions generated',
      },
      {
        id: 'log-004-4',
        timestamp: '25 Jun 2026, 11:30 AM',
        actionType: 'mcq_generator',
        actionTitle: 'Used MCQ Generator',
        details: 'Generated 5 practice questions on Supply-Use Table balancing.',
        metadata: '5 practice questions generated',
      },
      {
        id: 'log-004-5',
        timestamp: '12 Jun 2026, 10:15 AM',
        actionType: 'assessment',
        actionTitle: 'Took Initial Assessment',
        details: 'Took first diagnostic assessment. Scored 58% (Identified gaps in price deflation methods).',
        metadata: 'Score: 58%',
      },
    ],
  },
  {
    id: 'user-005',
    name: 'Sneha Balasubramanian',
    title: 'Senior Statistical Officer',
    cadre: 'Subordinate Statistical Service (SSS)',
    cadreShort: 'SSS',
    batch: '2019',
    division: 'Data Storage and Dissemination Division',
    ministry: 'Ministry of Statistics & Programme Implementation',
    station: 'Kolkata',
    employeeId: 'MOSPI-SSS-2019-0063',
    karmayogiId: 'KMY-552803',
    avatarInitials: 'SB',
    avatarUrl: '/assets/pfp_sneha.jpg',
    courseCompleted: {
      title: 'Digital Personal Data Protection Act, 2023: An Overview',
      courseId: 'do_11401522104510054415',
      provider: 'Karmayogi Bharat',
      durationHours: 22,
      karmaPoints: 90,
      completionDate: '22 Aug 2026',
      focusArea: 'Data anonymization, statutory DPDP compliance, and privacy rules',
      image: '/assets/igot/digital_personal_data_protection_act_202.jpg',
      url: 'https://portal.igotkarmayogi.gov.in/auth/realms/sunbird/protocol/openid-connect/auth?client_id=portal&state=a559b57f-c90a-48db-85f4-a3813e6762c3&redirect_uri=https%3A%2F%2Fportal.igotkarmayogi.gov.in%2Fprotected%2Fv8%2Fresource%2F%3Fredirect_uri%3D%252Fapp%252Ftoc%252Fdo_1140684959683543041264%26auth_callback%3D1&scope=openid&response_type=code',
    },
    previousScore: 51,
    previousDate: '10 Jul 2026',
    previousFracLevel: 'Level 2',
    newScore: 89,
    newDate: '27 Aug 2026',
    newFracLevel: 'Level 3',
    improvementDelta: 38,
    relativeImprovementPct: 74.5,
    cadreBenchmark: 65,
    cadrePromotionTarget: 85,
    cadreComplianceStatus: 'Passed (65% required)',
    promotionEligibilityStatus: 'Eligible for promotion to ISS (scored 89% vs 85% required)',
    masteryClassification: 'Passed — Ready for Promotion',
    fracLevelAchieved: 'Level 3',
    statutoryRecommendation: 'Approved as data privacy auditor for public survey data releases.',
    auditPassportHash: 'MOSPI-2019-0063',
    competencyDeltas: [
      { name: 'Cell Suppression', category: 'Data Privacy', beforeScore: 44, afterScore: 91, delta: 47, cadreBenchmark: 65, status: 'Exceeded' },
      { name: 'Anonymization Auditing', category: 'Privacy', beforeScore: 52, afterScore: 88, delta: 36, cadreBenchmark: 65, status: 'Exceeded' },
      { name: 'Linkage Risk Modeling', category: 'Risk', beforeScore: 50, afterScore: 87, delta: 37, cadreBenchmark: 65, status: 'Exceeded' },
      { name: 'Public File Packaging', category: 'Dissemination', beforeScore: 53, afterScore: 90, delta: 37, cadreBenchmark: 65, status: 'Exceeded' },
      { name: 'Privacy Generators', category: 'Security', beforeScore: 55, afterScore: 89, delta: 34, cadreBenchmark: 65, status: 'Exceeded' },
    ],
    auditLogs: [
      {
        id: 'log-005-1',
        timestamp: '27 Aug 2026, 11:00 AM',
        actionType: 'assessment',
        actionTitle: 'Took Post-Course Assessment',
        details: 'Completed final assessment. Scored 89% (+38% improvement from previous score).',
        metadata: 'Score: 89%',
      },
      {
        id: 'log-005-2',
        timestamp: '22 Aug 2026, 06:15 PM',
        actionType: 'course',
        actionTitle: 'Completed Course',
        details: 'Finished "Digital Personal Data Protection Act, 2023: An Overview" (22 learning hours on iGOT Karmayogi).',
        metadata: '22 hours completed',
      },
      {
        id: 'log-005-3',
        timestamp: '02 Aug 2026, 04:15 PM',
        actionType: 'mcq_generator',
        actionTitle: 'Used MCQ Generator',
        details: 'Generated 5 practice questions on table cell suppression techniques.',
        metadata: '5 practice questions generated',
      },
      {
        id: 'log-005-4',
        timestamp: '19 Jul 2026, 03:00 PM',
        actionType: 'mcq_generator',
        actionTitle: 'Used MCQ Generator',
        details: 'Generated 5 practice questions on respondent privacy and re-identification risks.',
        metadata: '5 practice questions generated',
      },
      {
        id: 'log-005-5',
        timestamp: '10 Jul 2026, 11:30 AM',
        actionType: 'assessment',
        actionTitle: 'Took Initial Assessment',
        details: 'Took first diagnostic assessment. Scored 51% (Identified gaps in data suppression).',
        metadata: 'Score: 51%',
      },
    ],
  },
];
