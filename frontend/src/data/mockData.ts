import {
  CompetencyAxis,
  GrowthArea,
  LearningStep,
  CourseItem,
  ThoughtItem,
  AssessmentItem,
  AssessmentHistoryRecord,
  AssessmentQuestion,
  SampleDoc,
  ZonalWorkforceData,
  MasteryCompetency,
  ProctoredAssessmentEvidence,
  FieldEvidenceRecord,
  OfficerProfile,
  NsstaTpacProgramme,
  IgotCourseModule,
  BeforeAfterCompetencyProgress,
  MultilingualQuestionText,
  DetailedSkillGap
} from '@/types';

export type {
  CompetencyAxis,
  GrowthArea,
  LearningStep,
  CourseItem,
  ThoughtItem,
  AssessmentItem,
  AssessmentHistoryRecord,
  AssessmentQuestion,
  SampleDoc,
  ZonalWorkforceData,
  MasteryCompetency,
  ProctoredAssessmentEvidence,
  FieldEvidenceRecord,
  OfficerProfile,
  NsstaTpacProgramme,
  IgotCourseModule,
  BeforeAfterCompetencyProgress,
  MultilingualQuestionText,
  DetailedSkillGap
};

export const MOCK_OFFICER = {
  name: "Ananya Sharma",
  title: "Statistical Officer",
  cadre: "Subordinate Statistical Service (SSS)",
  batch: "2021",
  division: "Field Operations Division (FOD), NSSO",
  ministry: "Ministry of Statistics & Programme Implementation (MoSPI)",
  station: "Regional Office, New Delhi",
  employeeId: "MOSPI-SSS-2021-0842",
  karmayogiId: "KMY-GOV-992147",
  overallProficiency: 67,
  peerPercentile: "Top 18%",
  completedAssessments: 14,
  learningHoursThisMonth: 18.5,
  avatarUrl: "/assets/avatar.png",
};

export const COMPETENCY_AXES: CompetencyAxis[] = [
  {
    label: "Statistical Methods",
    key: "methods",
    score: 72,
    cadreBenchmark: 65,
    issTarget: 85,
    category: "Core Methodology",
    description: "Probability theory, inferential statistics, hypothesis testing, and design of experiments.",
    subskills: [
      { name: "Stratified & Multistage Sampling", score: 78, status: "proficient" },
      { name: "Variance Estimation & DEFF", score: 68, status: "in-progress" },
      { name: "Non-parametric Statistics", score: 70, status: "proficient" },
    ]
  },
  {
    label: "Visualisation",
    key: "visualisation",
    score: 58,
    cadreBenchmark: 52,
    issTarget: 75,
    category: "Dissemination",
    description: "Statistical charting, geospatial thematic mapping, and policy dashboards.",
    subskills: [
      { name: "Infographic Guidelines for Cabinet", score: 65, status: "in-progress" },
      { name: "Geospatial Thematic Mapping (GIS)", score: 52, status: "growth" },
      { name: "Interactive Visual Analytics", score: 57, status: "in-progress" },
    ]
  },
  {
    label: "Data Analysis",
    key: "analysis",
    score: 69,
    cadreBenchmark: 60,
    issTarget: 80,
    category: "Analytical Rigour",
    description: "Exploratory data analysis, econometric modeling, time-series decomposition.",
    subskills: [
      { name: "Time Series Decomposition (IIP, CPI)", score: 74, status: "proficient" },
      { name: "Multivariate Regression", score: 68, status: "in-progress" },
      { name: "Poverty Line & Gini Estimation", score: 65, status: "in-progress" },
    ]
  },
  {
    label: "Python & Computing",
    key: "computing",
    score: 41,
    cadreBenchmark: 38,
    issTarget: 70,
    category: "Digital Transformation",
    description: "Python scripting for microdata processing, automated cleaning, and CAPI automation.",
    subskills: [
      { name: "Pandas for NSS Microdata (Fixed-Width)", score: 45, status: "growth" },
      { name: "Automated Data Validation Scripts", score: 38, status: "growth" },
      { name: "SQL & Relational Databases for Surveys", score: 40, status: "growth" },
    ]
  },
  {
    label: "Data Quality",
    key: "quality",
    score: 62,
    cadreBenchmark: 58,
    issTarget: 80,
    category: "Governance & Standards",
    description: "UN-NQAF framework adherence, non-sampling error detection, imputation protocols.",
    subskills: [
      { name: "UN-NQAF Quality Assurance Protocol", score: 66, status: "in-progress" },
      { name: "Outlier Detection & Imputation Rules", score: 60, status: "in-progress" },
      { name: "Field Enumerator Audit Metrics", score: 60, status: "in-progress" },
    ]
  },
  {
    label: "Survey Design",
    key: "design",
    score: 74,
    cadreBenchmark: 64,
    issTarget: 85,
    category: "Field Operations",
    description: "FSU allocation, sample frame curation, CAPI questionnaire ergonomics, and pilot studies.",
    subskills: [
      { name: "Urban Frame Survey (UFS) Utilization", score: 80, status: "proficient" },
      { name: "Multi-round Survey Scheduling", score: 75, status: "proficient" },
      { name: "CAPI Ergonomics & Logic Checks", score: 67, status: "in-progress" },
    ]
  }
];

export const TOP_GROWTH_AREAS: GrowthArea[] = [
  {
    id: "growth-1",
    title: "Sampling & Survey Methods",
    category: "Core Methodology",
    current: 43,
    target: 70,
    iconType: "sampling",
    color: "#F37023",
    bgLight: "#FFF4EC",
  },
  {
    id: "growth-2",
    title: "Python for Official Statistics",
    category: "Digital Transformation",
    current: 41,
    target: 70,
    iconType: "python",
    color: "#264092",
    bgLight: "#EEF2FB",
  },
  {
    id: "growth-3",
    title: "Data Quality & Validation",
    category: "Governance & Standards",
    current: 62,
    target: 80,
    iconType: "quality",
    color: "#1D70B8",
    bgLight: "#EBF3FB",
  },
];

export const LEARNING_PATH_STEPS: LearningStep[] = [
  {
    number: 1,
    title: "Phase 1: Sampling Methods",
    subtitle: "Sampling Theory & Survey Design",
    isCompleted: true,
    isActive: false,
    estimatedHours: "12 hrs",
    modulesCount: 4,
  },
  {
    number: 2,
    title: "Phase 2: Python Data Processing",
    subtitle: "Survey Microdata & CAPI Validation",
    isCompleted: false,
    isActive: true,
    estimatedHours: "18 hrs",
    modulesCount: 4,
  },
  {
    number: 3,
    title: "Phase 3: Field Operations",
    subtitle: "CAPI Protocols & Field Supervision",
    isCompleted: false,
    isActive: false,
    estimatedHours: "14 hrs",
    modulesCount: 4,
  },
  {
    number: 4,
    title: "Phase 4: Official Economic Statistics",
    subtitle: "National Accounts, CPI & IIP",
    isCompleted: false,
    isActive: false,
    estimatedHours: "16 hrs",
    modulesCount: 4,
  },
];

export const OFFICIAL_IGOT_AUTH_URL = "https://portal.igotkarmayogi.gov.in/auth/realms/sunbird/protocol/openid-connect/auth?client_id=portal&state=a559b57f-c90a-48db-85f4-a3813e6762c3&redirect_uri=https%3A%2F%2Fportal.igotkarmayogi.gov.in%2Fprotected%2Fv8%2Fresource%2F%3Fredirect_uri%3D%252Fapp%252Ftoc%252Fdo_1140684959683543041264%26auth_callback%3D1&scope=openid&response_type=code";

export const IGOT_COURSE_URL_MAP: Record<string, string> = {
  "course-1": "https://portal.igotkarmayogi.gov.in/auth/realms/sunbird/protocol/openid-connect/auth?client_id=portal&state=a559b57f-c90a-48db-85f4-a3813e6762c3&redirect_uri=https%3A%2F%2Fportal.igotkarmayogi.gov.in%2Fprotected%2Fv8%2Fresource%2F%3Fredirect_uri%3D%252Fapp%252Ftoc%252Fdo_1140684959683543041264%26auth_callback%3D1&scope=openid&response_type=code",
  "course-2": "https://portal.igotkarmayogi.gov.in/auth/realms/sunbird/protocol/openid-connect/auth?client_id=portal&state=a559b57f-c90a-48db-85f4-a3813e6762c3&redirect_uri=https%3A%2F%2Fportal.igotkarmayogi.gov.in%2Fprotected%2Fv8%2Fresource%2F%3Fredirect_uri%3D%252Fapp%252Ftoc%252Fdo_1140684959683543041264%26auth_callback%3D1&scope=openid&response_type=code",
  "course-3": "https://portal.igotkarmayogi.gov.in/auth/realms/sunbird/protocol/openid-connect/auth?client_id=portal&state=a559b57f-c90a-48db-85f4-a3813e6762c3&redirect_uri=https%3A%2F%2Fportal.igotkarmayogi.gov.in%2Fprotected%2Fv8%2Fresource%2F%3Fredirect_uri%3D%252Fapp%252Ftoc%252Fdo_1140684959683543041264%26auth_callback%3D1&scope=openid&response_type=code",
  "course-4": "https://portal.igotkarmayogi.gov.in/auth/realms/sunbird/protocol/openid-connect/auth?client_id=portal&state=a559b57f-c90a-48db-85f4-a3813e6762c3&redirect_uri=https%3A%2F%2Fportal.igotkarmayogi.gov.in%2Fprotected%2Fv8%2Fresource%2F%3Fredirect_uri%3D%252Fapp%252Ftoc%252Fdo_1140684959683543041264%26auth_callback%3D1&scope=openid&response_type=code",
  "course-5": "https://portal.igotkarmayogi.gov.in/auth/realms/sunbird/protocol/openid-connect/auth?client_id=portal&state=a559b57f-c90a-48db-85f4-a3813e6762c3&redirect_uri=https%3A%2F%2Fportal.igotkarmayogi.gov.in%2Fprotected%2Fv8%2Fresource%2F%3Fredirect_uri%3D%252Fapp%252Ftoc%252Fdo_1140684959683543041264%26auth_callback%3D1&scope=openid&response_type=code",
  "course-6": "https://portal.igotkarmayogi.gov.in/auth/realms/sunbird/protocol/openid-connect/auth?client_id=portal&state=a559b57f-c90a-48db-85f4-a3813e6762c3&redirect_uri=https%3A%2F%2Fportal.igotkarmayogi.gov.in%2Fprotected%2Fv8%2Fresource%2F%3Fredirect_uri%3D%252Fapp%252Ftoc%252Fdo_1140684959683543041264%26auth_callback%3D1&scope=openid&response_type=code",
  "course-7": "https://portal.igotkarmayogi.gov.in/auth/realms/sunbird/protocol/openid-connect/auth?client_id=portal&state=a559b57f-c90a-48db-85f4-a3813e6762c3&redirect_uri=https%3A%2F%2Fportal.igotkarmayogi.gov.in%2Fprotected%2Fv8%2Fresource%2F%3Fredirect_uri%3D%252Fapp%252Ftoc%252Fdo_1140684959683543041264%26auth_callback%3D1&scope=openid&response_type=code",
  "course-8": "https://portal.igotkarmayogi.gov.in/auth/realms/sunbird/protocol/openid-connect/auth?client_id=portal&state=a559b57f-c90a-48db-85f4-a3813e6762c3&redirect_uri=https%3A%2F%2Fportal.igotkarmayogi.gov.in%2Fprotected%2Fv8%2Fresource%2F%3Fredirect_uri%3D%252Fapp%252Ftoc%252Fdo_1140684959683543041264%26auth_callback%3D1&scope=openid&response_type=code",
  "course-9": "https://portal.igotkarmayogi.gov.in/auth/realms/sunbird/protocol/openid-connect/auth?client_id=portal&state=a559b57f-c90a-48db-85f4-a3813e6762c3&redirect_uri=https%3A%2F%2Fportal.igotkarmayogi.gov.in%2Fprotected%2Fv8%2Fresource%2F%3Fredirect_uri%3D%252Fapp%252Ftoc%252Fdo_1140684959683543041264%26auth_callback%3D1&scope=openid&response_type=code",
  "course-10": "https://portal.igotkarmayogi.gov.in/auth/realms/sunbird/protocol/openid-connect/auth?client_id=portal&state=a559b57f-c90a-48db-85f4-a3813e6762c3&redirect_uri=https%3A%2F%2Fportal.igotkarmayogi.gov.in%2Fprotected%2Fv8%2Fresource%2F%3Fredirect_uri%3D%252Fapp%252Ftoc%252Fdo_1140684959683543041264%26auth_callback%3D1&scope=openid&response_type=code",
  "course-11": "https://portal.igotkarmayogi.gov.in/auth/realms/sunbird/protocol/openid-connect/auth?client_id=portal&state=a559b57f-c90a-48db-85f4-a3813e6762c3&redirect_uri=https%3A%2F%2Fportal.igotkarmayogi.gov.in%2Fprotected%2Fv8%2Fresource%2F%3Fredirect_uri%3D%252Fapp%252Ftoc%252Fdo_1140684959683543041264%26auth_callback%3D1&scope=openid&response_type=code",
  "course-12": "https://portal.igotkarmayogi.gov.in/auth/realms/sunbird/protocol/openid-connect/auth?client_id=portal&state=a559b57f-c90a-48db-85f4-a3813e6762c3&redirect_uri=https%3A%2F%2Fportal.igotkarmayogi.gov.in%2Fprotected%2Fv8%2Fresource%2F%3Fredirect_uri%3D%252Fapp%252Ftoc%252Fdo_1140684959683543041264%26auth_callback%3D1&scope=openid&response_type=code",
  "course-13": "https://portal.igotkarmayogi.gov.in/auth/realms/sunbird/protocol/openid-connect/auth?client_id=portal&state=a559b57f-c90a-48db-85f4-a3813e6762c3&redirect_uri=https%3A%2F%2Fportal.igotkarmayogi.gov.in%2Fprotected%2Fv8%2Fresource%2F%3Fredirect_uri%3D%252Fapp%252Ftoc%252Fdo_1140684959683543041264%26auth_callback%3D1&scope=openid&response_type=code",
  "course-14": "https://portal.igotkarmayogi.gov.in/auth/realms/sunbird/protocol/openid-connect/auth?client_id=portal&state=a559b57f-c90a-48db-85f4-a3813e6762c3&redirect_uri=https%3A%2F%2Fportal.igotkarmayogi.gov.in%2Fprotected%2Fv8%2Fresource%2F%3Fredirect_uri%3D%252Fapp%252Ftoc%252Fdo_1140684959683543041264%26auth_callback%3D1&scope=openid&response_type=code",
  "course-15": "https://portal.igotkarmayogi.gov.in/auth/realms/sunbird/protocol/openid-connect/auth?client_id=portal&state=a559b57f-c90a-48db-85f4-a3813e6762c3&redirect_uri=https%3A%2F%2Fportal.igotkarmayogi.gov.in%2Fprotected%2Fv8%2Fresource%2F%3Fredirect_uri%3D%252Fapp%252Ftoc%252Fdo_1140684959683543041264%26auth_callback%3D1&scope=openid&response_type=code",
  "course-16": "https://portal.igotkarmayogi.gov.in/auth/realms/sunbird/protocol/openid-connect/auth?client_id=portal&state=a559b57f-c90a-48db-85f4-a3813e6762c3&redirect_uri=https%3A%2F%2Fportal.igotkarmayogi.gov.in%2Fprotected%2Fv8%2Fresource%2F%3Fredirect_uri%3D%252Fapp%252Ftoc%252Fdo_1140684959683543041264%26auth_callback%3D1&scope=openid&response_type=code",
  "iGOT-CRS-8841": "https://portal.igotkarmayogi.gov.in/auth/realms/sunbird/protocol/openid-connect/auth?client_id=portal&state=a559b57f-c90a-48db-85f4-a3813e6762c3&redirect_uri=https%3A%2F%2Fportal.igotkarmayogi.gov.in%2Fprotected%2Fv8%2Fresource%2F%3Fredirect_uri%3D%252Fapp%252Ftoc%252Fdo_1140684959683543041264%26auth_callback%3D1&scope=openid&response_type=code",
  "iGOT-CRS-9104": "https://portal.igotkarmayogi.gov.in/auth/realms/sunbird/protocol/openid-connect/auth?client_id=portal&state=a559b57f-c90a-48db-85f4-a3813e6762c3&redirect_uri=https%3A%2F%2Fportal.igotkarmayogi.gov.in%2Fprotected%2Fv8%2Fresource%2F%3Fredirect_uri%3D%252Fapp%252Ftoc%252Fdo_1140684959683543041264%26auth_callback%3D1&scope=openid&response_type=code",
  "iGOT-CRS-6420": "https://portal.igotkarmayogi.gov.in/auth/realms/sunbird/protocol/openid-connect/auth?client_id=portal&state=a559b57f-c90a-48db-85f4-a3813e6762c3&redirect_uri=https%3A%2F%2Fportal.igotkarmayogi.gov.in%2Fprotected%2Fv8%2Fresource%2F%3Fredirect_uri%3D%252Fapp%252Ftoc%252Fdo_1140684959683543041264%26auth_callback%3D1&scope=openid&response_type=code",
  "iGOT-CRS-7552": "https://portal.igotkarmayogi.gov.in/auth/realms/sunbird/protocol/openid-connect/auth?client_id=portal&state=a559b57f-c90a-48db-85f4-a3813e6762c3&redirect_uri=https%3A%2F%2Fportal.igotkarmayogi.gov.in%2Fprotected%2Fv8%2Fresource%2F%3Fredirect_uri%3D%252Fapp%252Ftoc%252Fdo_1140684959683543041264%26auth_callback%3D1&scope=openid&response_type=code",
  "iGOT-CRS-5510": "https://portal.igotkarmayogi.gov.in/auth/realms/sunbird/protocol/openid-connect/auth?client_id=portal&state=a559b57f-c90a-48db-85f4-a3813e6762c3&redirect_uri=https%3A%2F%2Fportal.igotkarmayogi.gov.in%2Fprotected%2Fv8%2Fresource%2F%3Fredirect_uri%3D%252Fapp%252Ftoc%252Fdo_1140684959683543041264%26auth_callback%3D1&scope=openid&response_type=code",
  "iGOT-CRS-6632": "https://portal.igotkarmayogi.gov.in/auth/realms/sunbird/protocol/openid-connect/auth?client_id=portal&state=a559b57f-c90a-48db-85f4-a3813e6762c3&redirect_uri=https%3A%2F%2Fportal.igotkarmayogi.gov.in%2Fprotected%2Fv8%2Fresource%2F%3Fredirect_uri%3D%252Fapp%252Ftoc%252Fdo_1140684959683543041264%26auth_callback%3D1&scope=openid&response_type=code",
};

export function getIgotCourseUrl(_courseIdOrTitle?: string): string {
  return OFFICIAL_IGOT_AUTH_URL;
}

export const RECOMMENDED_COURSES: CourseItem[] = [
  {
    id: "course-1",
    igotCourseId: "do_1141311869341614081189",
    igotCourseUrl: "https://portal.igotkarmayogi.gov.in/auth/realms/sunbird/protocol/openid-connect/auth?client_id=portal&state=a559b57f-c90a-48db-85f4-a3813e6762c3&redirect_uri=https%3A%2F%2Fportal.igotkarmayogi.gov.in%2Fprotected%2Fv8%2Fresource%2F%3Fredirect_uri%3D%252Fapp%252Ftoc%252Fdo_1140684959683543041264%26auth_callback%3D1&scope=openid&response_type=code",
    title: "Data Storytelling & Microdata Visualisation",
    provider: "Fractal · iGOT Karmayogi",
    duration: "2.5 hrs",
    level: "Beginner",
    image: "/assets/igot/data_storytelling.jpg",
    competency: "Survey Design & Sampling",
    summary: "Master data storytelling, presentation of survey microdata, and statistical communication for official reports.",
    enrolledCount: "1,420 officers",
    rating: 4.9,
    karmaPoints: 75,
    accreditation: "MoSPI · NSSTA",
    mappedCompetencyLevel: "FRAC Level 3",
  },
  {
    id: "course-2",
    igotCourseId: "do_114085865386598400145",
    igotCourseUrl: "https://portal.igotkarmayogi.gov.in/auth/realms/sunbird/protocol/openid-connect/auth?client_id=portal&state=a559b57f-c90a-48db-85f4-a3813e6762c3&redirect_uri=https%3A%2F%2Fportal.igotkarmayogi.gov.in%2Fprotected%2Fv8%2Fresource%2F%3Fredirect_uri%3D%252Fapp%252Ftoc%252Fdo_1140684959683543041264%26auth_callback%3D1&scope=openid&response_type=code",
    title: "ChatGPT & Generative AI Tools for Government Officials",
    provider: "DoPT · Karmayogi Bharat",
    duration: "3 hrs",
    level: "Intermediate",
    image: "/assets/igot/chatgpt_and_generative_ai_tools_for_gove.jpg",
    competency: "Python & Computing",
    summary: "Apply modern computational tools, workflow automation, and automated validation for official statistical processes.",
    enrolledCount: "2,180 officers",
    rating: 4.8,
    karmaPoints: 100,
    accreditation: "DoPT · Mission Karmayogi",
    mappedCompetencyLevel: "FRAC Level 2",
  },
  {
    id: "course-3",
    igotCourseId: "do_1140994741049999361127",
    igotCourseUrl: "https://portal.igotkarmayogi.gov.in/auth/realms/sunbird/protocol/openid-connect/auth?client_id=portal&state=a559b57f-c90a-48db-85f4-a3813e6762c3&redirect_uri=https%3A%2F%2Fportal.igotkarmayogi.gov.in%2Fprotected%2Fv8%2Fresource%2F%3Fredirect_uri%3D%252Fapp%252Ftoc%252Fdo_1140684959683543041264%26auth_callback%3D1&scope=openid&response_type=code",
    title: "Responsible Data Management for Official Statistics",
    provider: "DoPT · Karmayogi Bharat",
    duration: "2 hrs",
    level: "Beginner",
    image: "/assets/igot/responsible_data_management.jpg",
    competency: "Data Quality & Validation",
    summary: "Operationalize data governance, validation pipelines, and computerized editing standards across official survey data.",
    enrolledCount: "980 officers",
    rating: 4.9,
    karmaPoints: 60,
    accreditation: "UN-NQAF · MoSPI",
    mappedCompetencyLevel: "FRAC Level 3",
  },
  {
    id: "course-4",
    igotCourseId: "do_1141534070151987201679",
    igotCourseUrl: "https://portal.igotkarmayogi.gov.in/auth/realms/sunbird/protocol/openid-connect/auth?client_id=portal&state=a559b57f-c90a-48db-85f4-a3813e6762c3&redirect_uri=https%3A%2F%2Fportal.igotkarmayogi.gov.in%2Fprotected%2Fv8%2Fresource%2F%3Fredirect_uri%3D%252Fapp%252Ftoc%252Fdo_1140684959683543041264%26auth_callback%3D1&scope=openid&response_type=code",
    title: "Viksit Bharat@2047: Strategic Roadmap & Macro Indicators",
    provider: "NITI Aayog · Karmayogi Bharat",
    duration: "2.5 hrs",
    level: "Intermediate",
    image: "/assets/igot/viksit_bharat.png",
    competency: "Official Statistics & Macro Indicators",
    summary: "Deep dive into national development goals, macro indicators, and the National Indicator Framework (NIF) for economic planning.",
    enrolledCount: "1,750 officers",
    rating: 4.7,
    karmaPoints: 80,
    accreditation: "NITI Aayog · MoSPI",
    mappedCompetencyLevel: "FRAC Level 4",
  },
];

export const TODAY_THOUGHTS: ThoughtItem[] = [
  {
    quote: "“Better Data, Brighter Bharat — In statistics, precision is integrity, and integrity is the bedrock of national progress.”",
    author: "Prof. P. C. Mahalanobis",
    role: "Architect of the Indian Statistical System · MoSPI Founder",
  },
  {
    quote: "“Good statistics are the foundation of informed choices, sovereign planning, and equitable national development.”",
    author: "Prof. C. R. Rao",
    role: "Pioneering Indian-American Mathematician & Statistician",
  },
  {
    quote: "“Trustworthy statistical data is the lighthouse guiding public policy and socio-economic transformation across every district of Bharat.”",
    author: "National Statistical Commission",
    role: "Government of India Official Charter",
  },
];



export const RECOMMENDED_ASSESSMENT: AssessmentItem = {
  id: "asmt-sampling",
  title: "Stratified & Multi-Stage Sampling",
  reason: "Recommended based on gap in Variance Estimation & NSS Field Protocols",
  domain: "Core Methodology",
  questionsCount: 5,
  durationMinutes: 15,
  skills: ["Sample Allocation", "Variance Estimation", "Design Effects", "FSU Selection"],
  status: "recommended"
};

export const AVAILABLE_ASSESSMENTS: AssessmentItem[] = [
  {
    id: "asmt-cpi",
    title: "Consumer Price Index Compilation",
    domain: "Official Statistics & Macro Indicators",
    questionsCount: 12,
    durationMinutes: 20,
    skills: ["Price Relatives", "Missing Imputation", "Elementary Indices"],
    status: "available",
  },
  {
    id: "asmt-python",
    title: "Python Survey Microdata Processing",
    domain: "Digital Transformation & Computing",
    questionsCount: 15,
    durationMinutes: 25,
    skills: ["Fixed-Width Files", "Vectorized Cleaning", "Consistency Checks"],
    status: "available",
  },
  {
    id: "asmt-quality",
    title: "UN-NQAF Statistical Quality Assurance",
    domain: "Governance & Quality",
    questionsCount: 10,
    durationMinutes: 15,
    skills: ["Cell Suppression", "Non-sampling Error", "Audit Protocols"],
    status: "completed",
    lastScore: 92,
    lastDate: "12 Jan 2025"
  },
  {
    id: "asmt-iip",
    title: "Index of Industrial Production Compilation",
    domain: "Economic Statistics",
    questionsCount: 10,
    durationMinutes: 15,
    skills: ["Weighting Diagram", "Item Substitution", "Seasonal Adjustments"],
    status: "available"
  },
  {
    id: "asmt-national-accounts",
    title: "National Accounts & Gross Value Added (GVA)",
    domain: "Macroeconomic Statistics",
    questionsCount: 14,
    durationMinutes: 25,
    skills: ["SNA 2008", "Double Deflation", "Informal Economy Estimation"],
    status: "available"
  }
];

export const ASSESSMENT_HISTORY: AssessmentHistoryRecord[] = [
  {
    id: "hist-1",
    assessmentId: "asmt-sampling",
    title: "Stratified & Multi-Stage Sampling",
    date: "14 Feb 2025",
    score: 81,
    previousScore: 48,
    status: "Verified",
    proctoringStatus: "Clean",
    tabSwitchCount: 0,
    proctoringViolations: [],
    skillPerformance: [
      { skill: "Sample Allocation & FSU Selection", score: 90 },
      { skill: "Variance Estimation (Jackknife & BRR)", score: 78 },
      { skill: "Design Effects (DEFF & DEFT)", score: 85 },
      { skill: "Small Area Estimation (SAE)", score: 58 }
    ],
    areasNeedingImprovement: [
      "Small Area Estimation empirical Bayes formulation for district estimators",
      "Variance formula derivations under unequal probability cluster selection"
    ],
    recommendedCourses: [
      { id: "course-1", title: "Sampling Techniques for Official Statistics", duration: "2.5 hrs", provider: "iGOT Karmayogi", igotCourseUrl: "https://portal.igotkarmayogi.gov.in/auth/realms/sunbird/protocol/openid-connect/auth?client_id=portal&state=a559b57f-c90a-48db-85f4-a3813e6762c3&redirect_uri=https%3A%2F%2Fportal.igotkarmayogi.gov.in%2Fprotected%2Fv8%2Fresource%2F%3Fredirect_uri%3D%252Fapp%252Ftoc%252Fdo_1140684959683543041264%26auth_callback%3D1&scope=openid&response_type=code" },
      { id: "course-3", title: "Data Quality Frameworks in NSS", duration: "2 hrs", provider: "iGOT Karmayogi", igotCourseUrl: "https://portal.igotkarmayogi.gov.in/auth/realms/sunbird/protocol/openid-connect/auth?client_id=portal&state=a559b57f-c90a-48db-85f4-a3813e6762c3&redirect_uri=https%3A%2F%2Fportal.igotkarmayogi.gov.in%2Fprotected%2Fv8%2Fresource%2F%3Fredirect_uri%3D%252Fapp%252Ftoc%252Fdo_1140684959683543041264%26auth_callback%3D1&scope=openid&response_type=code" }
    ]
  },
  {
    id: "hist-2",
    assessmentId: "asmt-quality",
    title: "UN-NQAF Statistical Quality Assurance",
    date: "12 Jan 2025",
    score: 92,
    previousScore: 74,
    status: "Verified",
    proctoringStatus: "Clean",
    tabSwitchCount: 0,
    proctoringViolations: [],
    skillPerformance: [
      { skill: "Statistical Confidentiality (n < 3)", score: 96 },
      { skill: "Complementary Suppression", score: 92 },
      { skill: "Field Enumerator Audit Log", score: 88 }
    ],
    areasNeedingImprovement: [
      "Secondary suppression in multi-dimensional contingency tables"
    ],
    recommendedCourses: [
      { id: "course-3", title: "Data Quality Frameworks in NSS", duration: "2 hrs", provider: "iGOT Karmayogi", igotCourseUrl: "https://portal.igotkarmayogi.gov.in/auth/realms/sunbird/protocol/openid-connect/auth?client_id=portal&state=a559b57f-c90a-48db-85f4-a3813e6762c3&redirect_uri=https%3A%2F%2Fportal.igotkarmayogi.gov.in%2Fprotected%2Fv8%2Fresource%2F%3Fredirect_uri%3D%252Fapp%252Ftoc%252Fdo_1140684959683543041264%26auth_callback%3D1&scope=openid&response_type=code" }
    ]
  },
  {
    id: "hist-3",
    assessmentId: "asmt-cpi",
    title: "Consumer Price Index Compilation",
    date: "05 Dec 2024",
    score: 76,
    previousScore: 60,
    status: "Proctored",
    proctoringStatus: "Audited",
    tabSwitchCount: 1,
    proctoringViolations: [
      {
        id: "viol-demo-1",
        type: "tab_switch",
        timestamp: "11:42:15 AM",
        message: "Proctoring Warning #1 of 3: You switched away from the active test window at 11:42:15 AM. This event has been recorded in your official MoSPI audit trail.",
        severity: "warning"
      }
    ],
    skillPerformance: [
      { skill: "Imputation of Missing Quotes", score: 82 },
      { skill: "Elementary Aggregation (Dutot/Jevons)", score: 75 },
      { skill: "State vs National Weighting", score: 70 }
    ],
    areasNeedingImprovement: [
      "Hedonic quality adjustments for seasonal durables"
    ],
    recommendedCourses: [
      { id: "course-4", title: "SDG Indicators and Monitoring", duration: "2.5 hrs", provider: "iGOT Karmayogi", igotCourseUrl: "https://portal.igotkarmayogi.gov.in/auth/realms/sunbird/protocol/openid-connect/auth?client_id=portal&state=a559b57f-c90a-48db-85f4-a3813e6762c3&redirect_uri=https%3A%2F%2Fportal.igotkarmayogi.gov.in%2Fprotected%2Fv8%2Fresource%2F%3Fredirect_uri%3D%252Fapp%252Ftoc%252Fdo_1140684959683543041264%26auth_callback%3D1&scope=openid&response_type=code" }
    ]
  }
];

export const ADAPTIVE_QUESTION_POOL: AssessmentQuestion[] = [
  // --- DOMAIN 1: Survey Design & Sampling (Sample Allocation) ---
  {
    id: 101,
    domain: "Survey Design & Sampling",
    skill: "Sample Allocation & Clustering Basics",
    skillKey: "sampling_allocation",
    difficulty: "Foundational",
    difficultyLevel: 1,
    context: "In nationwide sample surveys like NSS and PLFS, the sample is selected in stages using Primary Stage Units (FSUs/Villages/Blocks) and Ultimate Stage Units (Households).",
    question: "What is the primary practical objective of multi-stage cluster sampling compared to simple random sampling across an entire state?",
    options: [
      "To completely eliminate all sampling error across rural areas.",
      "To significantly reduce field travel costs and administrative complexity while maintaining statistical representation.",
      "To guarantee that every individual household has an identical selection probability of 1.0.",
      "To avoid needing any Census sampling frame or village lists."
    ],
    correctIndex: 1,
    officialCitation: "MoSPI NSS Sampling Handbook: Principles of Multi-stage Clustered Design.",
    pedagogicalRationale: "Simple random sampling across an entire continent is economically infeasible. Multi-stage clustering groups respondents geographically, drastically reducing survey travel and fieldwork costs.",
    competencyImpact: "+4.0% in Foundational Sampling",
    scaffoldingHint: "Consider the logistical travel cost of sending field investigators to randomly scattered individual houses across India versus clustered villages.",
    prerequisiteConcept: "First Stage Units (FSUs) vs Ultimate Stage Units (USUs)",
    diagnosedWeaknessNote: "Needs reinforcement on why multi-stage clustering is used before studying intra-cluster correlation."
  },
  {
    id: 1,
    domain: "Survey Design & Sampling",
    skill: "Sample Allocation & FSU Selection",
    skillKey: "sampling_allocation",
    difficulty: "Intermediate",
    difficultyLevel: 2,
    context: "In the Periodic Labour Force Survey (PLFS), an urban stratum exhibits high intra-class correlation (rho) within First Stage Units (Census Enumeration Blocks).",
    question: "When fixing the sample allocation between FSUs and Ultimate Stage Units (Households) under a fixed survey budget, which modification minimizes the variance of the estimated Worker Population Ratio (WPR)?",
    options: [
      "Increase the number of households sampled per FSU while decreasing the total number of FSUs.",
      "Increase the number of sampled FSUs while decreasing the number of households interviewed per FSU.",
      "Adopt simple random sampling without stratification across all urban enumeration blocks.",
      "Double the sampling fraction in rural sectors to offset urban cluster variance."
    ],
    correctIndex: 1,
    officialCitation: "MoSPI Technical Advisory Committee Report on Sampling Design & Kish's Design Effect Formulation (DEFF = 1 + (b - 1)ρ).",
    pedagogicalRationale: "When intra-cluster correlation ρ > 0, households within the same FSU are relatively homogeneous. Therefore, sampling more clusters (FSUs) with fewer households per cluster maximizes the effective sample size and minimizes cluster variance.",
    competencyImpact: "+6.4% in Sampling & Survey Methods",
    codeSnippet: `import numpy as np

def compute_cluster_variance(num_fsus: int, hh_per_fsu: int, rho: float, unit_var: float = 1.0) -> dict:
    """Calculates Design Effect (DEFF) and effective sample size n_eff."""
    n_total = num_fsus * hh_per_fsu
    deff = 1.0 + (hh_per_fsu - 1) * rho
    n_effective = n_total / deff
    var_estimate = (unit_var / n_total) * deff
    return {"DEFF": round(deff, 3), "n_effective": round(n_effective, 1), "variance": round(var_estimate, 5)}

# Fixed budget comparison (Total respondents = 300, rho = 0.18)
strategy_a = compute_cluster_variance(num_fsus=15, hh_per_fsu=20, rho=0.18) # Option A
strategy_b = compute_cluster_variance(num_fsus=50, hh_per_fsu=6, rho=0.18)  # Option B (Optimal)

print("Strategy A (Fewer FSUs, more HHs):", strategy_a) # DEFF: 4.42, n_eff: 67.9, var: 0.0147
print("Strategy B (More FSUs, fewer HHs):", strategy_b) # DEFF: 1.90, n_eff: 157.9, var: 0.0063
# Result: Strategy B cuts variance by over 57%!`,
    whereWentWrong: {
      0: "Option A Error: Increasing households per FSU (b) when intra-class correlation ρ > 0 inflates Kish's DEFF = 1 + (b-1)ρ, severely decreasing the effective sample size and increasing sampling variance.",
      2: "Option C Error: Abandoning stratification discards the variance-reduction benefits of grouping homogeneous urban blocks into strata, leading to higher overall variance.",
      3: "Option D Error: Shifting budget to rural sectors ignores the urban stratum sampling error entirely and violates proportional allocation principles across survey sectors."
    },
    scaffoldingHint: "When intra-class correlation ρ > 0, households within the same cluster are very similar. You gain more new information by visiting more distinct clusters.",
    prerequisiteConcept: "Intra-class correlation coefficient (rho) and cluster variance",
    diagnosedWeaknessNote: "Struggling with optimal allocation tradeoff between number of clusters and cluster size."
  },
  {
    id: 102,
    domain: "Survey Design & Sampling",
    skill: "Unequal Probability & Replicate Variance",
    skillKey: "sampling_allocation",
    difficulty: "Advanced",
    difficultyLevel: 3,
    context: "Under unequal probability two-stage sampling, First Stage Units (FSUs) are selected with Probability Proportional to Size with Replacement (PPSWR) based on Census population, and households within FSUs are selected via circular systematic sampling.",
    question: "Which estimator formulation correctly yields an unbiased total and allows unbiased variance estimation using simple squared differences between subsample replicates without requiring second-stage joint inclusion probabilities?",
    options: [
      "Hansen-Hurwitz replicate estimator (V = 1/(k(k-1)) * sum(Y_r - Y_bar)^2).",
      "Unweighted simple arithmetic sample mean without multiplier.",
      "Standard Horvitz-Thompson variance requiring all pairwise joint second-stage inclusion probabilities.",
      "Gini-Simpson dispersion index."
    ],
    correctIndex: 0,
    officialCitation: "MoSPI NSS Technical Report on Hansen-Hurwitz Multi-Stage Variance Estimation.",
    pedagogicalRationale: "When FSUs are selected with replacement (PPSWR), the Hansen-Hurwitz replicate variance formulation automatically captures both first-stage and second-stage variance without requiring complex second-stage joint inclusion probabilities.",
    competencyImpact: "+8.5% in Advanced Sampling Theory",
    scaffoldingHint: "Sampling with replacement at the first stage simplifies multi-stage variance to simple variation between independent replicate totals.",
    prerequisiteConcept: "PPSWR sampling, Horvitz-Thompson vs Hansen-Hurwitz estimators",
    diagnosedWeaknessNote: "Mastered practical allocation; ready for complex mathematical variance proofs."
  },

  // --- DOMAIN 2: Official Statistics & Macro Indicators (CPI Imputation) ---
  {
    id: 201,
    domain: "Official Statistics & Macro Indicators",
    skill: "CPI Basket & Price Quotation Concepts",
    skillKey: "cpi_imputation",
    difficulty: "Foundational",
    difficultyLevel: 1,
    context: "The Consumer Price Index (CPI) tracks retail price changes for a fixed basket of goods and services over time relative to a base year (2012=100).",
    question: "What does the Consumer Price Index (CPI) compiled by MoSPI primarily measure?",
    options: [
      "The total physical volume of industrial manufacturing output produced in India.",
      "The average percentage change over time in retail prices paid by consumers for a specified basket of goods and services.",
      "The daily currency exchange rate movement between INR and international reserve currencies.",
      "The net profit margin of wholesale commodity traders in agricultural mandis."
    ],
    correctIndex: 1,
    officialCitation: "MoSPI Manual on Consumer Price Index: Core Concepts & Scope.",
    pedagogicalRationale: "CPI is the headline measure of retail price inflation experienced by households, comparing price changes of a fixed representative basket over time.",
    competencyImpact: "+4.0% in CPI Concepts",
    scaffoldingHint: "CPI is a retail price index reflecting changes in cost of living for consumers.",
    prerequisiteConcept: "Fixed basket price index, Base Year = 100",
    diagnosedWeaknessNote: "Needs conceptual grounding on price indices before learning missing quotation imputation."
  },
  {
    id: 2,
    domain: "Official Statistics & Macro Indicators",
    skill: "Imputation of Missing Quotes",
    skillKey: "cpi_imputation",
    difficulty: "Intermediate",
    difficultyLevel: 2,
    context: "MoSPI compiles the Consumer Price Index (CPI) with base year 2012=100. During periods of rapid commodity price fluctuations, price collectors encounter seasonal non-availability of fresh produce.",
    question: "According to official MoSPI CPI compilation guidelines, what is the standard imputation methodology for a missing price quotation in a rural market?",
    options: [
      "Carry forward the price from the preceding month indefinitely until the item reappears.",
      "Impute the price using the average price change observed in the same sub-group within the adjacent geographical market.",
      "Set the price index for that commodity to 100 for the affected reporting month.",
      "Exclude the commodity entirely from the basket weight for that state."
    ],
    correctIndex: 1,
    officialCitation: "MoSPI Manual on Consumer Price Index (Section 4.3: Imputation of Missing Quotes & Sub-group Relatives).",
    pedagogicalRationale: "Carrying forward prices distorts inflation trends during inflationary surges. Imputation using the geometric mean of relatives from adjacent markets or closely related sub-group items preserves true price elasticity.",
    competencyImpact: "+5.8% in Official Indicators",
    codeSnippet: `def calculate_nss_multiplier(p1_fsu: float, p2_hh: float) -> dict:
    """Computes joint inclusion probability and design weight."""
    joint_inclusion_prob = p1_fsu * p2_hh
    multiplier_weight = 1.0 / joint_inclusion_prob
    return {"pi_ij": joint_inclusion_prob, "weight": multiplier_weight}

result = calculate_nss_multiplier(p1_fsu=0.025, p2_hh=0.10)
print(f"Joint prob: {result['pi_ij']}, Multiplier Weight W_ij: {result['weight']}")
# Output: Joint prob: 0.0025, Multiplier Weight W_ij: 400.0`,
    whereWentWrong: {
      0: "Option A Error: You only inverted the second-stage probability (1/0.10 = 40) and omitted the FSU selection probability, which ignores unequal FSU sampling chances.",
      2: "Option C Error: Probabilities in multi-stage sequential designs must be multiplied, not added together.",
      3: "Option D Error: 0.0025 is the inclusion probability itself (π_ij), not the estimation multiplier weight (which is the reciprocal 1/π_ij)."
    },
    scaffoldingHint: "Carrying forward previous prices distorts inflation trends; using price movements of related items in the same sub-group preserves trend fidelity.",
    prerequisiteConcept: "Relative price imputation vs Carry-Forward distortion",
    diagnosedWeaknessNote: "Struggling with standard MoSPI imputation protocols for seasonal price non-response."
  },
  {
    id: 202,
    domain: "Official Statistics & Macro Indicators",
    skill: "Elementary Aggregate Index Axioms",
    skillKey: "cpi_imputation",
    difficulty: "Advanced",
    difficultyLevel: 3,
    context: "When compiling state-level headline CPI, an elementary aggregate index for clothing items with varying quality models undergoes geometric Laspeyres vs Jevons formulation comparisons.",
    question: "Why does MoSPI recommend the Jevons index (geometric mean of price relatives) at the elementary aggregate level over the Dutot index (ratio of arithmetic means) when item price units differ across sample shops?",
    options: [
      "Jevons index satisfies the Commensurability (Unit of Measurement) test and allows for micro-level consumer substitution elasticity.",
      "Jevons index completely eliminates the need for any base year basket weights.",
      "Dutot index is strictly prohibited under the Collection of Statistics Act.",
      "Jevons index always produces a numerical result exactly 50% lower than Dutot."
    ],
    correctIndex: 0,
    officialCitation: "ILO/IMF Consumer Price Index Manual & MoSPI Technical Paper on Elementary Aggregation.",
    pedagogicalRationale: "The Jevons index is scale-invariant (unit of measurement independent) and satisfies the transitivity axiom while accommodating unit elasticity of substitution among homogeneous sub-items.",
    competencyImpact: "+8.2% in Axiomatic Index Theory",
    scaffoldingHint: "Jevons index is unit-independent (scale-invariant) and accounts for geometric consumer substitution.",
    prerequisiteConcept: "Jevons vs Dutot vs Carli indices, Commensurability Axiom",
    diagnosedWeaknessNote: "Mastered imputation rules; exploring axiomatic index number theory."
  },

  // --- DOMAIN 3: Data Quality & Validation (Confidentiality & UN-NQAF) ---
  {
    id: 301,
    domain: "Data Quality & Validation",
    skill: "Statistical Confidentiality Legal Principles",
    skillKey: "data_quality",
    difficulty: "Foundational",
    difficultyLevel: 1,
    context: "In government statistical operations, respondent data collected in surveys like PLFS and Household Consumption Expenditure Survey (HCES) is protected by legal guarantees.",
    question: "Under the Collection of Statistics Act, for what purpose can confidential individual survey responses be legally used?",
    options: [
      "Solely for aggregated statistical analysis and research, never as evidence in tax, commercial, or legal disputes.",
      "For public disclosure on commercial social media platforms.",
      "For direct commercial credit scoring by private financial companies.",
      "For cross-examination in municipal civil court disputes."
    ],
    correctIndex: 0,
    officialCitation: "Collection of Statistics Act, 2008 & Official Statistics Charter.",
    pedagogicalRationale: "Legal statistical confidentiality is absolute: individual microdata can only be used to compile statistical aggregates and can never be shared with enforcement or taxation authorities.",
    competencyImpact: "+4.2% in Data Ethics & Privacy",
    scaffoldingHint: "Statistical confidentiality guarantees that individual responses are strictly confidential and used only for statistical aggregation.",
    prerequisiteConcept: "Collection of Statistics Act, Respondent Trust",
    diagnosedWeaknessNote: "Needs foundational review of legal guarantees protecting respondent microdata."
  },
  {
    id: 3,
    domain: "Data Quality & Validation",
    skill: "Statistical Confidentiality (n < 3 Rule)",
    skillKey: "data_quality",
    difficulty: "Intermediate",
    difficultyLevel: 2,
    context: "Under the United Nations National Quality Assurance Framework (UN-NQAF Principle 4: Statistical Confidentiality), microdata release protocols mandate strict safeguarding against respondent re-identification.",
    question: "What is the standard statistical threshold requirement enforced before releasing NSS tabular aggregates with small sample counts?",
    options: [
      "Minimum cell count rule: cells with fewer than 3 reporting sample units must be suppressed or grouped.",
      "Publish all figures raw without transformation provided respondent names are omitted.",
      "Only suppress cells if requested in writing by the respective state statistical bureau.",
      "Multiply every cell frequency by a random integer between 1 and 10."
    ],
    correctIndex: 0,
    officialCitation: "National Data Sharing and Accessibility Policy (NDSAP) & MoSPI Microdata Anonymization Guidelines.",
    pedagogicalRationale: "Cell suppression (threshold rule n < 3) along with secondary suppression prevents identity disclosure via complementary arithmetic deduction in marginal totals.",
    competencyImpact: "+4.9% in Data Quality & Governance",
    codeSnippet: `import pandas as pd
import numpy as np

def apply_primary_suppression(table: pd.DataFrame, threshold: int = 3) -> pd.DataFrame:
    """Applies n < 3 threshold suppression to contingency tables."""
    suppressed_table = table.copy()
    mask = suppressed_table['sample_count'] < threshold
    suppressed_table.loc[mask, 'reported_value'] = np.nan
    suppressed_table.loc[mask, 'status'] = 'SUPPRESSED (n < 3)'
    return suppressed_table

# Demo cell counts
df = pd.DataFrame({'district': ['A', 'B', 'C'], 'sample_count': [14, 2, 45], 'reported_value': [120.5, 45.0, 310.2]})
print(apply_primary_suppression(df))`,
    whereWentWrong: {
      1: "Option B Error: Simply omitting names does not prevent re-identification through demographic quasi-identifiers when cell count n < 3.",
      2: "Option C Error: Confidentiality protocols are mandatory national statistical standards, not optional administrative requests.",
      3: "Option D Error: Random integer multiplication destroys the integrity of official statistics and produces mathematically invalid survey totals."
    },
    scaffoldingHint: "Cells with n < 3 allow potential deductive re-identification of respondents from marginal totals.",
    prerequisiteConcept: "Primary suppression, Cell Threshold n < 3",
    diagnosedWeaknessNote: "Struggling with tabular cell suppression threshold rules."
  },
  {
    id: 302,
    domain: "Data Quality & Validation",
    skill: "Statistical Disclosure Control (SDC)",
    skillKey: "data_quality",
    difficulty: "Advanced",
    difficultyLevel: 3,
    context: "When publishing public-use microdata files (PUMF) containing sensitive household expenditure variables with extreme positive skewness, standard cell suppression is insufficient against linkage attacks.",
    question: "Which advanced statistical disclosure control (SDC) transformation preserves the domain mean and variance while preventing re-identification of high-wealth outliers?",
    options: [
      "Top-coding extreme values combined with micro-aggregation (grouping into clusters of size k >= 3) or rank swapping.",
      "Setting all numeric variables to zero.",
      "Replacing every value with its logarithm without publishing the scale factor.",
      "Releasing only the first 10 rows of the dataset."
    ],
    correctIndex: 0,
    officialCitation: "UN-NQAF Guideline 4.3: Advanced Statistical Disclosure Control Methods for Microdata Files.",
    pedagogicalRationale: "Top-coding removes re-identifiable extreme tails, while micro-aggregation replaces individual records with cluster centroids of size k >= 3, mathematically preserving multivariate covariance structure while achieving k-anonymity.",
    competencyImpact: "+7.8% in Advanced Data Governance",
    scaffoldingHint: "Top-coding limits extreme tail identification, while micro-aggregation preserves cluster statistical moments.",
    prerequisiteConcept: "k-anonymity, Micro-aggregation, Rank Swapping",
    diagnosedWeaknessNote: "Mastered suppression; advancing to mathematical microdata perturbation algorithms."
  },

  // --- DOMAIN 4: Survey Design & Sampling (Design Effects DEFF) ---
  {
    id: 401,
    domain: "Survey Design & Sampling",
    skill: "Design Effect Interpretation",
    skillKey: "design_effects",
    difficulty: "Foundational",
    difficultyLevel: 1,
    context: "When analyzing survey precision, statisticians compare the estimated variance from complex clustered sample designs to simple random sampling (SRS).",
    question: "If a survey design has a Design Effect (DEFF = 1.0), what does this indicate about the precision of the survey?",
    options: [
      "The survey design achieves the exact same sampling variance and precision as a simple random sample of identical size.",
      "The survey has 100% non-response error.",
      "The sample size must be multiplied by 10 to be valid.",
      "Clustering has increased the variance by 100%."
    ],
    correctIndex: 0,
    officialCitation: "Kish, L. (1965). Survey Sampling. MoSPI Survey Design Handbook.",
    pedagogicalRationale: "DEFF is the ratio of complex design variance to SRS variance. When DEFF = 1.0, the cluster design is exactly as efficient as a simple random sample.",
    competencyImpact: "+4.1% in Design Effect Basics",
    scaffoldingHint: "DEFF = Var(Complex) / Var(SRS). When DEFF = 1.0, the numerator equals the denominator.",
    prerequisiteConcept: "Definition of Design Effect (DEFF)",
    diagnosedWeaknessNote: "Needs foundational review of what DEFF = 1.0 benchmark means."
  },
  {
    id: 4,
    domain: "Survey Design & Sampling",
    skill: "Design Effects (DEFF & DEFT)",
    skillKey: "design_effects",
    difficulty: "Intermediate",
    difficultyLevel: 2,
    context: "A complex multi-stage survey design produces an estimated sampling variance of 0.045, whereas an equivalent simple random sample of the same size yields a variance of 0.025.",
    question: "What is the Design Effect (DEFF) of this survey design, and what does it indicate about the clustering?",
    options: [
      "DEFF = 0.55; clustering has improved precision compared to simple random sampling.",
      "DEFF = 1.80; clustering has increased variance relative to simple random sampling.",
      "DEFF = 1.00; the design is identical in variance to simple random sampling.",
      "DEFF = 0.02; non-sampling error exceeds sampling error."
    ],
    correctIndex: 1,
    officialCitation: "MoSPI NSS Sampling Handbook Section 5: Complex Variance & Kish Design Effects.",
    pedagogicalRationale: "DEFF is the ratio of complex design variance to SRS variance (0.045 / 0.025 = 1.80). A DEFF > 1 shows that clustering has increased the variance by 80%.",
    competencyImpact: "+5.2% in Design Effects",
    codeSnippet: `def compute_deff(var_complex: float, var_srs: float) -> dict:
    deff = var_complex / var_srs
    deft = np.sqrt(deff)
    return {"DEFF": round(deff, 2), "DEFT": round(deft, 2), "variance_increase_pct": round((deff - 1) * 100, 1)}

res = compute_deff(0.045, 0.025)
print(f"DEFF = {res['DEFF']}, Variance Increase: +{res['variance_increase_pct']}%")
# Output: DEFF = 1.8, Variance Increase: +80.0%`,
    whereWentWrong: {
      0: "Option A Error: 0.55 is the inverted ratio (0.025 / 0.045). DEFF is always Var(Complex) / Var(SRS).",
      2: "Option C Error: DEFF = 1.0 occurs only when cluster variance equals simple random sample variance (i.e. rho = 0).",
      3: "Option D Error: DEFF measures sampling variance inflation due to sample design clustering, not non-sampling errors."
    },
    scaffoldingHint: "Recall the Kish Design Effect ratio: DEFF = Var(Complex) / Var(SRS). Compare the complex sample variance to the simple random sampling variance to see if clustering inflates or deflates variance.",
    prerequisiteConcept: "Kish Design Effect: DEFF = Var(complex) / Var(SRS)",
    diagnosedWeaknessNote: "Struggling with numeric calculation of DEFF and variance inflation."
  },
  {
    id: 402,
    domain: "Survey Design & Sampling",
    skill: "Optimal Cluster Sizing via Kish DEFF",
    skillKey: "design_effects",
    difficulty: "Advanced",
    difficultyLevel: 3,
    context: "In a 2-stage stratified cluster design with average cluster size b = 12 households and estimated intra-cluster correlation coefficient rho = 0.08, an investigator wants to reduce the overall design effect from DEFF = 1.88 to DEFF <= 1.40 without reducing the total sample of 1,200 households.",
    question: "How should the number of clusters (FSUs) and cluster size (b) be adjusted according to Kish's formula DEFF = 1 + (b - 1)rho?",
    options: [
      "Reduce cluster size to b <= 6 households per FSU while increasing the number of FSUs to at least 200.",
      "Increase cluster size to b = 24 households per FSU and sample only 50 FSUs.",
      "Keep cluster size at b = 12 and simply divide all final survey weights by 2.",
      "Eliminate stratification and interview all households in a single urban block."
    ],
    correctIndex: 0,
    officialCitation: "MoSPI NSS Technical Report on Cluster Size Optimization & Kish DEFF Optimization.",
    pedagogicalRationale: "Solving 1 + (b - 1)(0.08) <= 1.40 yields (b - 1) <= 5.0, meaning b <= 6 households per FSU. To maintain total n = 1200, number of FSUs = 1200 / 6 = 200.",
    competencyImpact: "+8.4% in Survey Sample Optimization",
    scaffoldingHint: "Apply Kish's cluster formula: DEFF = 1 + (b - 1)rho. Express the cluster size (b) in terms of target DEFF and intra-class correlation.",
    prerequisiteConcept: "Kish Formula: DEFF = 1 + (b - 1)rho",
    diagnosedWeaknessNote: "Mastered DEFF ratios; advancing to optimal survey cost-variance optimization."
  },

  // --- DOMAIN 5: Survey Design & Sampling (Small Area Estimation SAE) ---
  {
    id: 501,
    domain: "Survey Design & Sampling",
    skill: "Direct Estimator Limitations in Small Areas",
    skillKey: "small_area_estimation",
    difficulty: "Foundational",
    difficultyLevel: 1,
    context: "National sample surveys are designed to give reliable statistical estimates at the national and state level, but local district or block level sample sizes are often small.",
    question: "Why are direct survey sample estimators often unreliable for calculating socio-economic indicators at the sub-district or block level?",
    options: [
      "Because small sample sizes within individual local areas lead to unacceptably large standard errors and erratic estimates.",
      "Because the Collection of Statistics Act strictly bans local calculations.",
      "Because computers cannot calculate means for fewer than 10,000 observations.",
      "Because local respondents always provide fraudulent responses."
    ],
    correctIndex: 0,
    officialCitation: "National Statistical Commission Technical Paper on Small Domain Sample Variances.",
    pedagogicalRationale: "When sample sizes in small domains drop below critical thresholds, direct design-based estimators suffer from excessive sampling variance and unstable standard errors.",
    competencyImpact: "+4.2% in Small Area Fundamentals",
    scaffoldingHint: "Small sample sizes lead to high sampling variance and wide confidence intervals.",
    prerequisiteConcept: "Direct sample estimators vs small area sample size constraints",
    diagnosedWeaknessNote: "Needs fundamental clarity on why direct estimators fail in data-sparse domains."
  },
  {
    id: 5,
    domain: "Survey Design & Sampling",
    skill: "Small Area Estimation (SAE)",
    skillKey: "small_area_estimation",
    difficulty: "Intermediate",
    difficultyLevel: 2,
    context: "District-level estimates for SDG indicators often suffer from inadequate sample sizes in individual Primary Sampling Units.",
    question: "Which methodological technique is recommended under the National Indicator Framework to borrow strength across domains for reliable local estimates?",
    options: [
      "Simple arithmetic averaging across all districts in the state.",
      "Fay-Herriot area-level empirical Bayes regression model integrating satellite and administrative covariates.",
      "Discarding districts with sample size below 100 households.",
      "Extrapolating previous decennial census figures without survey adjustment."
    ],
    correctIndex: 1,
    officialCitation: "National Statistical Commission Technical Paper on Small Area Estimation in Official Statistics.",
    pedagogicalRationale: "The Fay-Herriot model combines direct survey estimators with synthetic auxiliary covariates (like satellite night lights or administrative registries) to borrow statistical strength across small domains.",
    competencyImpact: "+7.1% in Small Area Estimation",
    codeSnippet: `def fay_herriot_shrinkage(direct_estimate: float, direct_var: float, synthetic_estimate: float, model_var: float) -> float:
    """Fay-Herriot Empirical Bayes composite estimator for small domains."""
    # Shrinkage weight gamma represents direct estimate reliability
    gamma = model_var / (model_var + direct_var)
    shrunk_est = gamma * direct_estimate + (1.0 - gamma) * synthetic_estimate
    return round(shrunk_est, 3)

# District with small sample (High direct variance = 16.0, model variance = 4.0)
direct_y = 42.0 # Direct survey percentage
synth_y = 50.0  # Covariate regression estimate
composite = fay_herriot_shrinkage(direct_y, direct_var=16.0, synthetic_estimate=synth_y, model_var=4.0)
print(f"Fay-Herriot composite estimate: {composite}% (Shrunk towards synthetic model)")
# Output: 48.4%`,
    whereWentWrong: {
      0: "Option A Error: Simple arithmetic averaging wipes out true spatial inequality and district-specific economic variation.",
      2: "Option C Error: Discarding districts leaves critical administrative units completely missing from SDG monitoring.",
      3: "Option D Error: Decennial census figures without survey updates fail to reflect current socio-economic progress."
    },
    scaffoldingHint: "The Fay-Herriot model combines direct survey estimators with auxiliary covariates to borrow strength.",
    prerequisiteConcept: "Area-level models, Empirical Bayes, Auxiliary covariates",
    diagnosedWeaknessNote: "Struggling with empirical Bayes area-level modeling concepts."
  },
  {
    id: 502,
    domain: "Survey Design & Sampling",
    skill: "Fay-Herriot EBLUP Shrinkage Weights",
    skillKey: "small_area_estimation",
    difficulty: "Advanced",
    difficultyLevel: 3,
    context: "When fitting a Fay-Herriot model y_i = x_i' beta + u_i + e_i with known sampling variances D_i = Var(e_i) and random effect variance sigma_u^2, the Empirical Best Linear Unbiased Predictor (EBLUP) uses shrinkage weight gamma_i = sigma_u^2 / (sigma_u^2 + D_i).",
    question: "How does the EBLUP composite estimator behave for a data-sparse district where sampling variance D_i is very large compared to between-area variance sigma_u^2?",
    options: [
      "gamma_i approaches 0, causing the estimator to borrow strength almost entirely from the synthetic regression model x_i' beta.",
      "gamma_i approaches 1, forcing total reliance on the noisy direct sample estimator y_i.",
      "The estimator produces undefined negative values.",
      "The model automatically deletes that district from the national registry."
    ],
    correctIndex: 0,
    officialCitation: "Rao, J.N.K. & Molina, I. (2015). Small Area Estimation. MoSPI Technical Bulletin on SAE.",
    pedagogicalRationale: "When sampling variance D_i is very large, gamma_i -> 0. The EBLUP automatically shrinks toward the synthetic regression prediction, borrowing strength from auxiliary covariates to protect against small-sample noise.",
    competencyImpact: "+8.9% in Advanced Empirical Bayes SAE",
    scaffoldingHint: "When D_i is large, gamma_i = sigma_u^2 / (sigma_u^2 + D_i) approaches 0, shifting weight toward the synthetic model x_i' beta.",
    prerequisiteConcept: "EBLUP Shrinkage Weight gamma_i, Synthetic vs Direct estimator tradeoff",
    diagnosedWeaknessNote: "Mastered Fay-Herriot concepts; mastering mathematical shrinkage mechanics."
  }
];

export const MOCK_ASSESSMENT_QUESTIONS: AssessmentQuestion[] = [
  ADAPTIVE_QUESTION_POOL[1], // Q1: Intermediate Sample Allocation
  ADAPTIVE_QUESTION_POOL[4], // Q2: Intermediate CPI Imputation
  ADAPTIVE_QUESTION_POOL[7], // Q3: Intermediate Data Confidentiality
  ADAPTIVE_QUESTION_POOL[10], // Q4: Intermediate Design Effects
  ADAPTIVE_QUESTION_POOL[13], // Q5: Intermediate Small Area Estimation
];


export const CPI_ASSESSMENT_QUESTIONS: AssessmentQuestion[] = [
  {
    id: 101,
    domain: "Official Statistics & Macro Indicators",
    skill: "Missing Quote Imputation",
    context: "MoSPI compiles the Consumer Price Index (CPI) with base year 2012=100. During periods of rapid commodity price fluctuations, price collectors encounter seasonal non-availability of fresh produce.",
    question: "According to official MoSPI CPI compilation guidelines, what is the standard imputation methodology for a missing price quotation in a rural market?",
    options: [
      "Carry forward the price from the preceding month indefinitely until the item reappears.",
      "Impute the price using the average price change observed in the same sub-group within the adjacent geographical market.",
      "Set the price index for that commodity to 100 for the affected reporting month.",
      "Exclude the commodity entirely from the basket weight for that state."
    ],
    correctIndex: 1,
    officialCitation: "MoSPI Manual on Consumer Price Index (Section 4.3: Imputation of Missing Quotes & Sub-group Relatives).",
    pedagogicalRationale: "Carrying forward prices distorts inflation trends during inflationary surges. Imputation using the geometric mean of relatives from adjacent markets or closely related sub-group items preserves true price elasticity.",
    competencyImpact: "+5.8% in Official Indicators",
    codeSnippet: `from scipy.stats import gmean
import numpy as np

def impute_missing_cpi_quote(prev_price: float, available_relatives: list[float]) -> float:
    """Imputes missing quote using geometric mean of sub-group price relatives."""
    avg_subgroup_movement = gmean(available_relatives)
    imputed_price = prev_price * avg_subgroup_movement
    return round(imputed_price, 2)

# Tomato missing in rural market 4; preceding price = Rs 30.0
# Surrounding markets experienced 1.10, 1.15, 1.08 price relatives
imputed = impute_missing_cpi_quote(30.0, [1.10, 1.15, 1.08])
print(f"Imputed Price: Rs {imputed} (Reflects +10.9% sub-group inflation)")`,
    whereWentWrong: {
      0: "Option A Error: Carrying forward the old price creates artificial downward bias during inflation and is prohibited by MoSPI CPI guidelines.",
      2: "Option C Error: Resetting index to 100 introduces massive artificial volatility into annual inflation numbers.",
      3: "Option D Error: Modifying basket weights breaks the Laspeyres fixed-base weighting structure of the CPI."
    }
  },
  {
    id: 102,
    domain: "Official Statistics & Macro Indicators",
    skill: "Elementary Indices (Jevons vs Dutot)",
    context: "MoSPI compiles elementary aggregates across retail outlets where price quotes vary widely across supermarkets and corner stores.",
    question: "Which elementary aggregate index formula is officially preferred when price levels vary substantially across reporting outlets?",
    options: [
      "Dutot Index (Ratio of arithmetic mean prices across periods)",
      "Jevons Index (Geometric mean of outlet-level price relatives)",
      "Carli Index (Arithmetic mean of price relatives)",
      "Paasche Index (Current period quantity weighted index)"
    ],
    correctIndex: 1,
    officialCitation: "ILO/IMF Consumer Price Index Manual & MoSPI Technical Guidelines on Elementary Aggregates.",
    pedagogicalRationale: "The Jevons index satisfies both the time reversal and transitivity tests. Unlike the Dutot index (which is biased towards high-priced outlets), Jevons treats relative price movements equally.",
    competencyImpact: "+6.1% in Price Statistics",
    codeSnippet: `from scipy.stats import gmean

def calculate_elementary_indices(p0: list[float], pt: list[float]) -> dict:
    relatives = [t / o for o, t in zip(p0, pt)]
    jevons = gmean(relatives) * 100
    dutot = (sum(pt) / sum(p0)) * 100
    carli = (sum(relatives) / len(relatives)) * 100
    return {"Jevons": round(jevons, 2), "Dutot": round(dutot, 2), "Carli": round(carli, 2)}

# Prices in 3 outlets: [10 -> 20], [100 -> 110]
res = calculate_elementary_indices([10, 100], [20, 110])
print(res) # Jevons: 148.32, Dutot: 118.18 (Dutot dominated by high base item 100!)`,
    whereWentWrong: {
      0: "Option A Error: Dutot index is not scale-invariant and gives disproportionate influence to outlets selling expensive premium brands.",
      2: "Option C Error: Carli index has a proven upward bias and fails the time-reversal test (Carli 0->t * Carli t->0 > 1).",
      3: "Option D Error: Paasche requires continuous monthly quantity data at outlet level, which is unfeasible in retail CPI."
    }
  },
  {
    id: 103,
    domain: "Official Statistics & Macro Indicators",
    skill: "Weighting Diagram Reconciliations",
    context: "State-level CPI weights are derived from Household Consumer Expenditure Surveys (HCES).",
    question: "How are rural and urban sub-indices combined into State Combined CPI?",
    options: [
      "Simple 50-50 average of rural and urban indices.",
      "Weighted average using estimated aggregate consumer expenditure shares from HCES.",
      "Weighted solely by rural-to-urban population counts from Census projections.",
      "Dividing state total turnover by the number of retail outlets."
    ],
    correctIndex: 1,
    officialCitation: "MoSPI CPI Technical Guide on Weighting Diagrams and National Aggregation.",
    pedagogicalRationale: "Official CPI weighting diagrams use total monthly consumer expenditure (derived from HCES) to determine the relative weight of rural vs urban consumption baskets.",
    competencyImpact: "+5.4% in Macro Indices",
    codeSnippet: `def combine_state_cpi(cpi_rural: float, cpi_urban: float, exp_rural_cr: float, exp_urban_cr: float) -> float:
    w_rural = exp_rural_cr / (exp_rural_cr + exp_urban_cr)
    w_urban = exp_urban_cr / (exp_rural_cr + exp_urban_cr)
    return round(w_rural * cpi_rural + w_urban * cpi_urban, 2)

# Maharashtra: Rural expenditure = 45000 Cr, Urban = 75000 Cr
combined = combine_state_cpi(182.4, 178.6, 45000, 75000)
print(f"Combined State CPI: {combined}") # 180.02`,
    whereWentWrong: {
      0: "Option A Error: Rural and urban populations spend vastly different total amounts; equal weighting severely distorts expenditure reality.",
      2: "Option C Error: Population counts ignore per-capita spending differentials between rural and urban households.",
      3: "Option D Error: Number of physical outlets has no statistical correlation with consumer expenditure shares."
    }
  },
  {
    id: 104,
    domain: "Official Statistics & Macro Indicators",
    skill: "Item Substitution & Linking",
    context: "A specified variety of packaged cooking oil in the CPI basket is permanently taken off the market by manufacturers.",
    question: "When replacing this discontinued item with a new substitute specification, how is the price index linked to avoid spurious inflation?",
    options: [
      "Direct price comparison: divide the new item price by the old item base price.",
      "Overlap method: calculate the ratio between substitute and old item in an overlap month to determine the quality-adjusted linking factor.",
      "Reset the item index to 100 for the current month.",
      "Discard the previous historical index series for cooking oil."
    ],
    correctIndex: 1,
    officialCitation: "MoSPI CPI Quality Adjustment & Item Substitution Guidelines (Splicing Protocol).",
    pedagogicalRationale: "The overlap method observes both old and replacement items in a common month, ensuring quality differences do not register as false price inflation.",
    competencyImpact: "+5.0% in Quality Adjustment",
    codeSnippet: `def spliced_substitute_price(p_old_overlap: float, p_new_overlap: float, p_new_current: float) -> float:
    # Quality adjustment factor k
    k = p_old_overlap / p_new_overlap
    comparable_price = p_new_current * k
    return round(comparable_price, 2)

# Overlap month: Old=120, New=150 (New has 25% premium packaging)
# Next month: New price rises to 155
comp = spliced_substitute_price(120, 150, 155)
print(f"Comparable base-adjusted price: Rs {comp}") # Rs 124.0`,
    whereWentWrong: {
      0: "Option A Error: Direct comparison conflates quality improvements or packaging changes with price inflation.",
      2: "Option C Error: Resetting to 100 creates an artificial plunge in the CPI index.",
      3: "Option D Error: Discarding the series breaks historical comparability and annual inflation calculations."
    }
  },
  {
    id: 105,
    domain: "Official Statistics & Macro Indicators",
    skill: "Housing Rent Chaining",
    context: "Urban CPI tracks house rents through a 6-monthly rotating panel of sample dwellings across cities.",
    question: "How does the rotating panel design measure monthly housing rent inflation when dwellings are re-interviewed every 6 months?",
    options: [
      "By comparing Month t dwellings against completely different Month t-1 dwellings.",
      "By calculating the 6-monthly rent relative for the current panel cohort and distributing the change geometrically across the 6 intervening months.",
      "By assuming house rents never change except in March and September.",
      "By substituting commercial warehouse rentals for residential rents."
    ],
    correctIndex: 1,
    officialCitation: "MoSPI Housing Survey & Urban Rent Index Methodology.",
    pedagogicalRationale: "Rotating panel surveys compute the 6-month rent ratio for identical dwellings and apply 6th root chaining to interpolate smooth monthly rent series.",
    competencyImpact: "+4.8% in Housing Statistics",
    codeSnippet: `def monthly_rent_chain_factor(rent_t: float, rent_t_minus_6: float) -> float:
    six_month_ratio = rent_t / rent_t_minus_6
    monthly_factor = six_month_ratio ** (1.0 / 6.0)
    return round(monthly_factor, 5)

factor = monthly_rent_chain_factor(12000, 11400) # +5.26% over 6 months
print(f"Monthly chain factor: {factor} (Monthly rate: +{((factor-1)*100):.3f}%)")`,
    whereWentWrong: {
      0: "Option A Error: Comparing different dwellings month-to-month confounds rent changes with structural dwelling differences.",
      2: "Option C Error: Actual rents adjust continuously throughout the calendar year.",
      3: "Option D Error: Commercial rental markets follow completely different market drivers than residential tenancy."
    }
  }
];

export const PYTHON_ASSESSMENT_QUESTIONS: AssessmentQuestion[] = [
  {
    id: 201,
    domain: "Digital Transformation & Computing",
    skill: "Fixed-Width Ingestion",
    context: "NSS survey microdata files are historically archived as fixed-width ASCII text files without commas or tab separators.",
    question: "Which pandas syntax correctly reads a 10-column fixed-width microdata text file using predefined column width specifications?",
    options: [
      "pd.read_csv('nss78.txt', delimiter=' ')",
      "pd.read_fwf('nss78.txt', colspecs=col_specs, names=col_names)",
      "pd.read_table('nss78.txt', parse_dates=True)",
      "pd.read_json('nss78.txt', lines=True)"
    ],
    correctIndex: 1,
    officialCitation: "MoSPI Python Microdata Automation SOP & pandas.read_fwf reference.",
    pedagogicalRationale: "pd.read_fwf (fixed-width file) is built specifically for files where fields occupy fixed character character-span coordinate intervals specified by colspecs=[(0, 4), (4, 10), ...].",
    competencyImpact: "+6.5% in Survey Automation",
    codeSnippet: `import pandas as pd
import io

raw_fwf_data = """010110025000
010210042000
010310018500"""

colspecs = [(0, 4), (4, 7), (7, 12)] # FSU (4), HH_No (3), Income (5)
names = ['fsu_id', 'hh_no', 'monthly_income']

df = pd.read_fwf(io.StringIO(raw_fwf_data), colspecs=colspecs, names=names)
print(df)`,
    whereWentWrong: {
      0: "Option A Error: Fixed-width files contain spaces within fields or no spaces between numbers; read_csv with delimiter=' ' splits lines incorrectly.",
      2: "Option C Error: read_table expects standard tab delimiters and fails on raw positional columns.",
      3: "Option D Error: ASCII fixed-width survey tables are not formatted as JSON strings."
    }
  },
  {
    id: 202,
    domain: "Digital Transformation & Computing",
    skill: "Vectorized Cleaning",
    context: "An analyst must validate that respondents aged under 15 are not coded as having 'Post-Graduate' educational attainment across 500,000 survey rows.",
    question: "Which vectorized approach is most computationally efficient in pandas?",
    options: [
      "A Python 'for index, row in df.iterrows():' loop with if-conditions.",
      "df.apply(lambda row: check_logic(row), axis=1)",
      "Boolean mask filtering: df[(df['age'] < 15) & (df['education'] == 'Post-Graduate')]",
      "Exporting to Excel and manually filtering column headers."
    ],
    correctIndex: 2,
    officialCitation: "Python Data Science Handbook & MoSPI Big-Data Optimization Standards.",
    pedagogicalRationale: "Boolean masking operates at C-level speed via numpy SIMD vectorization without allocating intermediate Python row objects, executing 200x faster than iterrows().",
    competencyImpact: "+7.0% in Vectorized Data Operations",
    codeSnippet: `import pandas as pd
import numpy as np

df = pd.DataFrame({
    'age': [12, 34, 14, 28],
    'education': ['Post-Graduate', 'Graduate', 'Primary', 'Post-Graduate']
})

# Vectorized boolean mask
inconsistent_mask = (df['age'] < 15) & (df['education'] == 'Post-Graduate')
invalid_rows = df[inconsistent_mask]
print(f"Found {len(invalid_rows)} inconsistent record(s):\\n", invalid_rows)`,
    whereWentWrong: {
      0: "Option A Error: iterrows() converts every row into a pandas Series, creating immense memory overhead and taking minutes on large microdata.",
      1: "Option B Error: apply(axis=1) still iterates through Python functions row-by-row and is orders of magnitude slower than native boolean indexing.",
      3: "Option D Error: Excel crashes on large NSS datasets (> 1 million rows) and lacks reproducibility."
    }
  },
  {
    id: 203,
    domain: "Digital Transformation & Computing",
    skill: "Weighted Survey Estimation",
    context: "To compute the official Average Monthly Household Expenditure from NSS data, each sample household must be multiplied by its sampling weight (multiplier).",
    question: "Which python calculation produces the statistically unbiased population weighted mean?",
    options: [
      "df['expenditure'].mean()",
      "(df['expenditure'] * df['weight']).sum() / df['weight'].sum()",
      "(df['expenditure'] * df['weight']).mean()",
      "df['expenditure'].median() * len(df)"
    ],
    correctIndex: 1,
    officialCitation: "Horvitz-Thompson Estimation & NSS Multiplier Weighting Protocols.",
    pedagogicalRationale: "The weighted sample mean requires dividing the total weighted sum of expenditures by the sum of sample weights (which estimates the total population size).",
    competencyImpact: "+6.8% in Weighted Survey Analysis",
    codeSnippet: `import numpy as np
import pandas as pd

df = pd.DataFrame({
    'expenditure': [12000, 35000, 18000],
    'weight': [400, 150, 600] # Number of households represented
})

unweighted_mean = df['expenditure'].mean()
weighted_mean = np.average(df['expenditure'], weights=df['weight'])

print(f"Unweighted Mean: Rs {unweighted_mean:.1f}")
print(f"Weighted Mean:   Rs {weighted_mean:.1f} (Correct Population Statistic)")`,
    whereWentWrong: {
      0: "Option A Error: Unweighted mean treats every respondent equally regardless of whether they represent 50 or 500 households, biasing results towards over-sampled strata.",
      2: "Option C Error: Dividing by sample count N rather than sum of weights creates an unnormalized quantity with incorrect units.",
      3: "Option D Error: Multiplying median by sample size produces an arbitrary number with no statistical interpretation."
    }
  },
  {
    id: 204,
    domain: "Digital Transformation & Computing",
    skill: "Consistency Checking & Missing Codes",
    context: "Government survey data frequently encodes missing or non-applicable values using sentinel numeric codes like 999 or -99.",
    question: "What happens if an analyst computes statistical summaries without sanitizing these sentinel codes in pandas?",
    options: [
      "Pandas automatically detects 999 as missing and drops it.",
      "The summary statistics (mean, variance, regressions) are completely corrupted by treating 999 as real magnitude values.",
      "The program raises an immediate TypeError exception.",
      "The data values are converted to string format automatically."
    ],
    correctIndex: 1,
    officialCitation: "UN Statistical Commission Data Cleaning Guidelines & MoSPI Data Sanitization Manual.",
    pedagogicalRationale: "Numeric sentinels like 999 are parsed as valid integers; including them in arithmetic calculations catastrophically inflates averages and variance.",
    competencyImpact: "+5.1% in Data Quality",
    codeSnippet: `import pandas as pd
import numpy as np

s = pd.Series([20, 25, 30, 999]) # 999 was entered for missing response
print("Corrupted Mean:", s.mean()) # 268.5!

# Correct sanitation
clean_s = s.replace(999, np.nan)
print("Sanitized Mean:", clean_s.mean()) # 25.0 (True Average)`,
    whereWentWrong: {
      0: "Option A Error: Computers do not infer domain meaning; pandas treats 999 as integer 999 unless explicitly instructed.",
      2: "Option C Error: 999 is a valid integer, so no TypeError occurs, leading to silent calculation errors.",
      3: "Option D Error: Integers remain numeric types and will not auto-cast to string."
    }
  },
  {
    id: 205,
    domain: "Digital Transformation & Computing",
    skill: "Microdata Relational Merging",
    context: "An analyst needs to link person-level employment records (Block 4) with household-level expenditure records (Block 3).",
    question: "What is the composite key required to prevent accidental Cartesian product joins across sample rounds?",
    options: [
      "Respondent First Name",
      "Composite of ['FSU_ID', 'Hamlet_Group', 'Sample_HH_No']",
      "Sequential row index integer",
      "Surveyor Staff ID"
    ],
    correctIndex: 1,
    officialCitation: "MoSPI NSS Record Layout Specifications & Microdata Harmonization Handbook.",
    pedagogicalRationale: "In NSS multi-stage designs, Sample Household Number is only unique within its specific FSU and Hamlet group. Linking requires the composite tuple of FSU, Hamlet, and Household No.",
    competencyImpact: "+6.0% in Relational Survey Operations",
    codeSnippet: `import pandas as pd

# Person records
person_df = pd.DataFrame({'fsu': [101, 101, 102], 'hh': [1, 1, 1], 'person_id': [1, 2, 1], 'age': [40, 38, 22]})
# Household records
hh_df = pd.DataFrame({'fsu': [101, 102], 'hh': [1, 1], 'hh_expenditure': [45000, 28000]})

# Proper composite merge
merged = pd.merge(person_df, hh_df, on=['fsu', 'hh'], how='inner')
print(merged)`,
    whereWentWrong: {
      0: "Option A Error: Survey anonymization strips names; furthermore, names are not unique within villages.",
      2: "Option C Error: Sequential indices change during filtering and have no relational correspondence between blocks.",
      3: "Option D Error: A surveyor visits hundreds of households, so surveyor ID cannot identify unique respondents."
    }
  }
];

export const QUALITY_ASSESSMENT_QUESTIONS: AssessmentQuestion[] = [
  {
    id: 301,
    domain: "Governance & Quality",
    skill: "Cell Suppression Standards",
    context: "Under the UN National Quality Assurance Framework (UN-NQAF) Principle 4, statistical outputs must guarantee confidentiality.",
    question: "When publishing cross-tabulations of sensitive health or income survey data, what is the primary threshold rule enforced?",
    options: [
      "Suppress all figures from southern states.",
      "Suppress cells with fewer than 3 reporting sample units (n < 3) to prevent direct identification.",
      "Publish full individual records with phone numbers.",
      "Multiply numbers by zero whenever privacy is queried."
    ],
    correctIndex: 1,
    officialCitation: "UN-NQAF Principle 4: Statistical Confidentiality and Security.",
    pedagogicalRationale: "Cells with n < 3 allow external observers with minimal background knowledge to isolate and identify individual respondents.",
    competencyImpact: "+5.2% in Statistical Governance",
    codeSnippet: `def check_cell_privacy(count: int) -> str:
    return "PUBLISH" if count >= 3 else "SUPPRESS (n < 3 rule)"

print("Count 5:", check_cell_privacy(5))
print("Count 2:", check_cell_privacy(2))`,
    whereWentWrong: {
      0: "Option A Error: Geography-based discrimination has no legal or statistical basis.",
      2: "Option C Error: Releasing identifiers directly violates confidentiality laws and the Official Statistics Act.",
      3: "Option D Error: Multiplying by zero destroys legitimate statistical information unnecessarily."
    }
  },
  {
    id: 302,
    domain: "Governance & Quality",
    skill: "Secondary Complementary Suppression",
    context: "In a 2x2 contingency table with row totals and column totals published, primary suppression was applied to one cell with n=1.",
    question: "Why is primary suppression alone insufficient to protect the respondent's privacy?",
    options: [
      "The software crashes if only one cell is missing.",
      "An observer can simply subtract the remaining cells from the row or column total to reveal the hidden value.",
      "The state government requires at least four missing cells in every table.",
      "Total counts are never checked for consistency."
    ],
    correctIndex: 1,
    officialCitation: "MoSPI Anonymization Guidelines & European Statistical System SDC Manual.",
    pedagogicalRationale: "In any additive matrix where row and column totals are known, a single suppressed cell can be solved with exact arithmetic deduction (Total - Cell2 = Cell1). Secondary suppression of a complementary cell is required.",
    competencyImpact: "+6.2% in Disclosure Risk Control",
    codeSnippet: `def verify_matrix_leak(row_total: int, unsuppressed_cell: int) -> int:
    # If only 1 cell in a 2-cell row is suppressed, it is easily solved:
    deduced_value = row_total - unsuppressed_cell
    return deduced_value

print("Deduced secret cell value:", verify_matrix_leak(row_total=50, unsuppressed_cell=48)) # Output: 2!`,
    whereWentWrong: {
      0: "Option A Error: Software handles nulls easily; the issue is cryptographic disclosure risk.",
      2: "Option C Error: Four cells is an arbitrary rule; suppression depends on linear independent matrix equations.",
      3: "Option D Error: Published statistical tables always provide consistent row and column marginal sums."
    }
  },
  {
    id: 303,
    domain: "Governance & Quality",
    skill: "Digit Preference Analysis",
    context: "Field enumerator audit logs indicate potential fabricated data or respondent age heaping on preferred round numbers (ending in 0 or 5).",
    question: "Which demographic quality index is used by official statistical agencies to quantify age heaping and enumerator bias?",
    options: [
      "Myers' Blended Index or Whipple's Index",
      "Gini Coefficient of Income Inequality",
      "Shannon Entropy Index of Biodiversity",
      "Herfindahl-Hirschman Market Concentration Index"
    ],
    correctIndex: 0,
    officialCitation: "UN Demographic Yearbook Quality Metrics & MoSPI Population Audit Handbook.",
    pedagogicalRationale: "Whipple's and Myers' indices assess preference for terminal digits 0 and 5 by comparing observed counts against expected uniform terminal distributions.",
    competencyImpact: "+5.9% in Audit & Quality Metrics",
    codeSnippet: `def whipples_index(ages: list[int]) -> float:
    # Sum of ages ending in 0 or 5 between 23 and 62
    valid_ages = [a for a in ages if 23 <= a <= 62]
    num_heaped = sum(1 for a in valid_ages if a % 5 == 0)
    w_index = (num_heaped * 5 / len(valid_ages)) * 100
    return round(w_index, 1)

# Synthetic data with severe heaping (Whipple > 125 indicates poor quality)
print("Whipple's Index:", whipples_index([25, 30, 30, 35, 40, 42, 45, 50, 50, 55]))`,
    whereWentWrong: {
      1: "Option B Error: Gini coefficient measures economic wealth distribution, not age-reporting digit preference.",
      2: "Option C Error: Shannon entropy is an ecological diversity and information theory measure.",
      3: "Option D Error: HHI measures industry monopoly concentration in competition law."
    }
  },
  {
    id: 304,
    domain: "Governance & Quality",
    skill: "Non-Sampling Error Control",
    context: "A national sample survey experiences a 15% unit non-response rate concentrated in affluent metropolitan neighborhoods.",
    question: "What is the recommended statistical remediation to mitigate non-response bias in resulting parameter estimates?",
    options: [
      "Ignore non-response and average only responding households.",
      "Post-stratification reweighting adjusting design weights by the inverse of the response rate within homogeneous socio-economic groups.",
      "Duplicate the answers of the first respondent 100 times.",
      "Cancel the entire national survey round."
    ],
    correctIndex: 1,
    officialCitation: "MoSPI Quality Guidelines for Household Surveys (Unit Non-Response Adjustment).",
    pedagogicalRationale: "Non-response weighting adjustments scale up weights of responding units in demographic subgroups with low response rates, restoring representation.",
    competencyImpact: "+6.0% in Non-Sampling Errors",
    codeSnippet: `def reweight_for_nonresponse(base_weight: float, total_sampled: int, responded: int) -> float:
    response_rate = responded / total_sampled
    adjusted_weight = base_weight * (1.0 / response_rate)
    return round(adjusted_weight, 2)

adj = reweight_for_nonresponse(base_weight=250.0, total_sampled=100, responded=80)
print(f"Adjusted Weight: {adj} (Compensates for 20% non-response)")`,
    whereWentWrong: {
      0: "Option A Error: Ignoring non-response creates severe bias because affluent households have different expenditure and labor patterns.",
      2: "Option C Error: Arbitrary duplication inflates artificial variance and destroys sampling validity.",
      3: "Option D Error: Cancelling surveys waste immense public funds; non-response weighting is standard international practice."
    }
  },
  {
    id: 305,
    domain: "Governance & Quality",
    skill: "Metadata Harmonization",
    context: "MoSPI is integrating regional state survey microdata into the National Data Warehouse.",
    question: "Which international standard metadata schema is recommended for microdata cataloguing and machine-readable data dictionaries?",
    options: [
      "HTML5 Unordered Lists",
      "Data Documentation Initiative (DDI) XML / SDMX Metadata Standard",
      "Plain Text Readme files without tags",
      "Handwritten field survey diaries"
    ],
    correctIndex: 1,
    officialCitation: "World Bank / UN-NQAF Microdata Management Toolkit & DDI Alliance Standards.",
    pedagogicalRationale: "DDI and SDMX provide structured XML/JSON schemas capturing variable definitions, sampling frames, question text, and valid code classifications.",
    competencyImpact: "+5.0% in Metadata Management",
    codeSnippet: `ddi_variable_schema = {
    "var_id": "WS_STATUS",
    "label": "Current Weekly Activity Status",
    "concept": "Employment",
    "codes": {
        "11": "Worked in HH enterprise as self-employed",
        "31": "Worked as regular salaried employee",
        "81": "Unemployed (sought work)"
    }
}
print("DDI Machine Readable Metadata:", ddi_variable_schema["var_id"])`,
    whereWentWrong: {
      0: "Option A Error: Unordered HTML lists lack structured semantic fields required for automated querying.",
      2: "Option C Error: Unstructured text files cannot be parsed by automated analytical pipelines.",
      3: "Option D Error: Handwritten field notes cannot be integrated into digital open-data platforms."
    }
  }
];

export const IIP_ASSESSMENT_QUESTIONS: AssessmentQuestion[] = [
  {
    id: 401,
    domain: "Economic Statistics",
    skill: "Laspeyres Volume Formulation",
    context: "The Index of Industrial Production (IIP) measures short-term volume changes in industrial production relative to base year 2011-12=100.",
    question: "Which index formula is officially used to calculate the monthly Index of Industrial Production?",
    options: [
      "Laspeyres volume index using fixed base-period production weights.",
      "Paasche volume index using real-time monthly variable weights.",
      "Fisher's Ideal index requiring monthly industrial census data.",
      "Simple unweighted sum of tons produced across all factories."
    ],
    correctIndex: 0,
    officialCitation: "MoSPI CSO Working Group Report on Revision of Base Year for IIP (2011-12 Series).",
    pedagogicalRationale: "IIP uses a Laspeyres-type formula: IIP_t = [Σ (W_i * (Q_it / Q_i0))] / Σ W_i * 100, where weights W_i are fixed from the base year Annual Survey of Industries.",
    competencyImpact: "+5.7% in Economic Indicators",
    codeSnippet: `import numpy as np

def calculate_iip(quantities_base: list[float], quantities_current: list[float], weights: list[float]) -> float:
    production_relatives = np.array(quantities_current) / np.array(quantities_base)
    iip = np.sum(production_relatives * np.array(weights)) / np.sum(weights) * 100
    return round(iip, 2)

# 3 key commodities: Steel, Electricity, Cement
base_q = [1000, 5000, 800]
curr_q = [1120, 5300, 840] # Growth across items
weights = [150.0, 200.0, 100.0]

print("Monthly IIP:", calculate_iip(base_q, curr_q, weights)) # Output: 107.67 (+7.67% Growth)`,
    whereWentWrong: {
      1: "Option B Error: Paasche requires continuous monthly value-added surveys across all factories, which cannot be gathered within the 6-week IIP release lag.",
      2: "Option C Error: Fisher requires both current and base weights simultaneously, making it operationally impossible for monthly quick estimates.",
      3: "Option D Error: Adding tons of steel to kilowatt-hours of electricity without economic weights violates dimensional consistency."
    }
  },
  {
    id: 402,
    domain: "Economic Statistics",
    skill: "ASI Weighting Diagram",
    context: "The weighting diagram for the IIP manufacturing sector allocates 77.6% of national weights across hundreds of item groups.",
    question: "What metric from the Annual Survey of Industries (ASI) is used to assign base-period weights to each item group in the IIP?",
    options: [
      "Gross Value of Output (GVO) and Gross Value Added (GVA) at 2-digit, 3-digit, and 4-digit NIC levels.",
      "Total number of registered factory trade union members.",
      "Physical area occupied by factory buildings in square meters.",
      "Market capitalization of companies listed on the stock exchange."
    ],
    correctIndex: 0,
    officialCitation: "MoSPI Methodology of Index of Industrial Production (Base Year 2011-12).",
    pedagogicalRationale: "IIP weights reflect the economic contribution of each industrial group, measured by Gross Value Added (GVA) from the Annual Survey of Industries.",
    competencyImpact: "+6.1% in Industrial Statistics",
    codeSnippet: `def compute_iip_weight(item_gva: float, total_manufacturing_gva: float, sector_weight: float = 776.3) -> float:
    share = item_gva / total_manufacturing_gva
    return round(share * sector_weight, 3)

# Automobile manufacturing weight calculation
w = compute_iip_weight(item_gva=12000, total_manufacturing_gva=150000)
print(f"Item IIP Weight: {w} out of 1000") # Output: 62.1`,
    whereWentWrong: {
      1: "Option B Error: Union membership does not measure economic output or industrial value creation.",
      2: "Option C Error: Land area does not reflect the capital or technological productivity of manufacturing output.",
      3: "Option D Error: Stock market listings exclude the enormous unlisted factory sector surveyed by ASI."
    }
  },
  {
    id: 403,
    domain: "Economic Statistics",
    skill: "Seasonal Adjustment",
    context: "Industrial production drops sharply every October/November due to Diwali holiday factory shutdowns, and spikes in March for financial year-end targets.",
    question: "How do statistical agencies distinguish genuine economic expansion from predictable festival and calendar shifts?",
    options: [
      "Ignore all data collected in October and March.",
      "Apply seasonal adjustment algorithms like X-12-ARIMA / Tramo-Seats to decompose trend, seasonal, and irregular components.",
      "Multiply October production by 2.0 automatically.",
      "Compare October figures with June figures without calendar adjustment."
    ],
    correctIndex: 1,
    officialCitation: "IMF / MoSPI Seasonal Adjustment Guidelines for Monthly Economic Series.",
    pedagogicalRationale: "X-12-ARIMA estimates seasonal factors, working-day effects, and floating holiday shifts (like Diwali and Eid) to reveal the underlying trend-cycle.",
    competencyImpact: "+5.4% in Time Series Econometrics",
    codeSnippet: `def adjust_seasonal_index(raw_iip: float, seasonal_factor: float) -> float:
    """Multiplicative seasonal adjustment."""
    sa_iip = (raw_iip / seasonal_factor) * 100.0
    return round(sa_iip, 2)

# October production dropped to 102 due to holiday shutdowns (Seasonal factor = 92.0)
adjusted = adjust_seasonal_index(raw_iip=102.0, seasonal_factor=92.0)
print(f"Seasonally Adjusted IIP: {adjusted} (Shows underlying strength!)") # 110.87`,
    whereWentWrong: {
      0: "Option A Error: Dropping months destroys quarterly time series and historical national accounting records.",
      2: "Option C Error: Fixed arbitrary multipliers distort real changes in working capital and inventory cycles.",
      3: "Option D Error: Month-over-month unadjusted comparisons mistake normal seasonal cycles for economic recessions."
    }
  },
  {
    id: 404,
    domain: "Economic Statistics",
    skill: "Use-Based Classification",
    context: "In addition to sectoral breakdown (Mining, Manufacturing, Electricity), MoSPI releases IIP classified by Use-Based Categories.",
    question: "Which category includes items like commercial trucks, diesel generating sets, and industrial machinery?",
    options: [
      "Consumer Non-durables",
      "Capital Goods",
      "Primary Goods",
      "Infrastructure / Construction Goods"
    ],
    correctIndex: 1,
    officialCitation: "MoSPI Use-Based Classification Framework of IIP.",
    pedagogicalRationale: "Capital Goods are durable physical assets used by enterprises in the production of other goods and services, reflecting fixed capital investment.",
    competencyImpact: "+4.9% in Macro Analysis",
    codeSnippet: `use_based_categories = {
    "Mining & Quarrying": "Primary Goods",
    "Industrial Machinery": "Capital Goods",
    "Commercial Vehicles": "Capital Goods",
    "Cement & Steel Rebars": "Infrastructure Goods",
    "Edible Oils & Medicines": "Consumer Non-durables"
}
print("Machinery belongs to:", use_based_categories["Industrial Machinery"])`,
    whereWentWrong: {
      0: "Option A Error: Consumer non-durables are products immediately consumed by households (toothpaste, food, soap).",
      2: "Option C Error: Primary goods are basic raw materials like crude petroleum and coal extracted directly from nature.",
      3: "Option D Error: Infrastructure goods consist of structural building materials like cement, paints, and tiles."
    }
  },
  {
    id: 405,
    domain: "Economic Statistics",
    skill: "Item Splicing & Factory Substitution",
    context: "During a series period, a reporting factory producing 40% of the sample for 'Cathode Ray Tube Televisions' permanently ceases production.",
    question: "What is the recommended protocol to prevent an artificial collapse in the item sub-index?",
    options: [
      "Record production as 0 forever and make no adjustment.",
      "Identify a replacement enterprise producing the closest modern substitute (e.g. LED panels) and splice the series using a linking factor.",
      "Invent imaginary production numbers for the closed factory.",
      "Delete the entire manufacturing category from the national accounts."
    ],
    correctIndex: 1,
    officialCitation: "UN International Recommendations for the Index of Industrial Production (Item Replacement).",
    pedagogicalRationale: "Splicing recalculates the base production relative using an overlap period so that enterprise entry and exit reflects true industrial renewal.",
    competencyImpact: "+5.1% in Factory Index Compilation",
    codeSnippet: `def splice_index_series(old_val_overlap: float, new_val_overlap: float, new_val_current: float) -> float:
    splice_factor = old_val_overlap / new_val_overlap
    comparable_output = new_val_current * splice_factor
    return round(comparable_output, 2)

print("Spliced Output Equivalent:", splice_index_series(100, 250, 280))`,
    whereWentWrong: {
      0: "Option A Error: Recording zero for obsolete products distorts the whole index when consumers simply moved to newer technology.",
      2: "Option C Error: Falsifying administrative records is illegal under the Collection of Statistics Act.",
      3: "Option D Error: Deleting categories ruins long-term time-series consistency across decades."
    }
  }
];

export const NATIONAL_ACCOUNTS_QUESTIONS: AssessmentQuestion[] = [
  {
    id: 501,
    domain: "Macroeconomic Statistics",
    skill: "Double Deflation in Manufacturing",
    context: "Under the System of National Accounts (SNA 2008), measuring real Gross Value Added (GVA) in manufacturing requires separating output price changes from input cost changes.",
    question: "What is the Double Deflation methodology, and why is it superior to single deflation?",
    options: [
      "Deflating nominal GDP twice by the CPI index.",
      "Deflating Gross Output with an output price index (WPI/PPI) and Intermediate Consumption with an input price index separately.",
      "Dividing export earnings by import expenditures.",
      "Subtracting corporate income taxes twice from reported profit."
    ],
    correctIndex: 1,
    officialCitation: "System of National Accounts 2008 (UN/World Bank/IMF) & MoSPI Advisory Committee on National Accounts.",
    pedagogicalRationale: "Single deflation assumes input and output prices move identically. Double deflation isolates real value added: GVA_real = (Gross_Output / P_out) - (Intermediate_Consumption / P_in), preventing severe distortion when commodity input prices surge.",
    competencyImpact: "+6.8% in National Accounts Compilation",
    codeSnippet: `def double_deflation(nominal_output: float, p_out_idx: float, nominal_inputs: float, p_in_idx: float) -> dict:
    real_output = nominal_output / (p_out_idx / 100.0)
    real_inputs = nominal_inputs / (p_in_idx / 100.0)
    real_gva = real_output - real_inputs
    nominal_gva = nominal_output - nominal_inputs
    return {"Real_GVA": round(real_gva, 2), "Nominal_GVA": round(nominal_gva, 2)}

# Scenario: Input costs surged +20% (p_in=120), Output prices rose only +5% (p_out=105)
res = double_deflation(nominal_output=1050, p_out_idx=105, nominal_inputs=600, p_in_idx=120)
print(res) # Real GVA: 1000 - 500 = 500.0 (Accurately captures profit margin squeeze!)`,
    whereWentWrong: {
      0: "Option A Error: Deflating GDP twice by CPI simply divides by the square of the index and has no economic meaning.",
      2: "Option C Error: Export/import ratio measures the terms of trade, not domestic production value added.",
      3: "Option D Error: Double deflation is an inflation price adjustment methodology, not a tax accounting deduction."
    }
  },
  {
    id: 502,
    domain: "Macroeconomic Statistics",
    skill: "FISIM Allocation",
    context: "Financial Intermediation Services Indirectly Measured (FISIM) represents the implicit service fees earned by commercial banks through interest rate margins.",
    question: "Under SNA 2008, how is FISIM allocated across economic sectors in the National Accounts?",
    options: [
      "Treated entirely as final consumption of the Ministry of Finance.",
      "Allocated between Intermediate Consumption of borrowing enterprises and Final Consumption of households using reference lending/deposit interest rates.",
      "Ignored and recorded as zero in national income.",
      "Classified exclusively as an export of digital banking software."
    ],
    correctIndex: 1,
    officialCitation: "SNA 2008 Chapter 6: The Production Account (Section C: FISIM).",
    pedagogicalRationale: "Banks do not charge direct explicit fees for most loans and deposits; they charge a margin over a risk-free reference rate. FISIM consumed by businesses is intermediate consumption; FISIM consumed by households is final consumption.",
    competencyImpact: "+6.2% in Banking & Financial Accounts",
    codeSnippet: `def calculate_fisim(loans: float, r_loan: float, deposits: float, r_dep: float, r_ref: float) -> dict:
    fisim_borrowers = loans * (r_loan - r_ref)
    fisim_depositors = deposits * (r_ref - r_dep)
    total_fisim = fisim_borrowers + fisim_depositors
    return {"Borrower_FISIM": round(fisim_borrowers, 2), "Depositor_FISIM": round(fisim_depositors, 2), "Total": round(total_fisim, 2)}

# Loans=10000 Cr @ 9%, Deposits=12000 Cr @ 4%, Reference Rate=6.5%
print(calculate_fisim(10000, 0.09, 12000, 0.04, 0.065))
# Output: Borrower: 250.0 Cr, Depositor: 300.0 Cr, Total FISIM: 550.0 Cr`,
    whereWentWrong: {
      0: "Option A Error: Financial services are consumed by millions of businesses and households, not just the finance ministry.",
      2: "Option C Error: Ignoring FISIM causes financial sector output to appear negative or artificially negligible.",
      3: "Option D Error: Domestic retail banking margins are domestic transactions, not software export sales."
    }
  },
  {
    id: 503,
    domain: "Macroeconomic Statistics",
    skill: "GVA at Basic Prices to GDP",
    context: "The headline GDP figure for the nation differs from Gross Value Added (GVA) at Basic Prices.",
    question: "What is the exact accounting identity linking GVA at Basic Prices to GDP at Market Prices in official statistics?",
    options: [
      "GDP at Market Prices = GVA at Basic Prices + (Product Taxes - Product Subsidies)",
      "GDP at Market Prices = GVA at Basic Prices - Income Taxes",
      "GDP at Market Prices = GVA at Basic Prices * Currency Exchange Rate",
      "GDP at Market Prices = Total Bank Deposits + Reserve Bank Cash"
    ],
    correctIndex: 0,
    officialCitation: "MoSPI Sources and Methods on National Accounts Statistics (Base Year 2011-12).",
    pedagogicalRationale: "GVA at Basic Prices measures producer value before net product taxes. GDP at Market Prices adds indirect product taxes (GST, import duties) and subtracts product subsidies (food, fertilizer subsidies).",
    competencyImpact: "+5.9% in National Accounting Identities",
    codeSnippet: `def gva_to_gdp(gva_basic: float, product_taxes: float, product_subsidies: float) -> float:
    net_product_taxes = product_taxes - product_subsidies
    gdp_market_prices = gva_basic + net_product_taxes
    return round(gdp_market_prices, 2)

gdp = gva_to_gdp(gva_basic=2850000, product_taxes=340000, product_subsidies=110000)
print(f"GDP at Market Prices: Rs {gdp} Cr (Net product taxes = +Rs 230,000 Cr)")`,
    whereWentWrong: {
      1: "Option B Error: Direct income taxes are paid out of generated value added, not added to convert basic price to market price.",
      2: "Option C Error: National accounts are compiled in domestic currency (INR); exchange rates are only for international dollar comparisons.",
      3: "Option D Error: Bank deposits are financial balance sheet assets (stock variables), not annual flow metrics of production."
    }
  },
  {
    id: 504,
    domain: "Macroeconomic Statistics",
    skill: "Informal Economy Estimation",
    context: "In India, unorganized / informal enterprises account for a major share of employment and economic value addition.",
    question: "How does the National Accounts Division estimate GVA for the unorganized sector in non-benchmark inter-survey years?",
    options: [
      "By sending paper forms to all 70 million street vendors every month.",
      "The Benchmark-Indicator method: extrapolating base-year survey labor productivity using high-frequency indicators and updated employment metrics.",
      "Assuming the informal sector ceased to exist after digitalization.",
      "Recording unorganized GVA as equal to foreign direct investment."
    ],
    correctIndex: 1,
    officialCitation: "MoSPI Advisory Committee on National Accounts: Methodology for the Unincorporated Enterprise Sector.",
    pedagogicalRationale: "Because informal enterprises cannot be censused monthly, MoSPI uses periodic benchmark surveys (ASUSE / NSS Unincorporated Enterprises) and moves them with high-frequency indicators like GST e-way bills and credit volume.",
    competencyImpact: "+6.5% in Informal Sector Economics",
    codeSnippet: `def extrapolate_informal_gva(benchmark_gva: float, volume_indicator_growth: float, labor_growth: float) -> float:
    # Combined volume-labor growth multiplier
    growth_multiplier = 1.0 + (0.7 * volume_indicator_growth + 0.3 * labor_growth)
    estimated_gva = benchmark_gva * growth_multiplier
    return round(estimated_gva, 2)

current_informal_gva = extrapolate_informal_gva(benchmark_gva=120000, volume_indicator_growth=0.08, labor_growth=0.02)
print(f"Extrapolated Informal Sector GVA: Rs {current_informal_gva} Cr")`,
    whereWentWrong: {
      0: "Option A Error: Monthly census of tens of millions of mobile vendors is administratively impossible.",
      2: "Option C Error: The unorganized sector represents over 40% of Indian GVA and cannot be ignored.",
      3: "Option D Error: Foreign direct investment goes primarily into large organized corporate entities."
    }
  },
  {
    id: 505,
    domain: "Macroeconomic Statistics",
    skill: "Consumption of Fixed Capital (PIM)",
    context: "Net Domestic Product (NDP) is obtained by deducting the Consumption of Fixed Capital (CFC) from Gross Domestic Product (GDP).",
    question: "Why does official national accounting use the Perpetual Inventory Method (PIM) rather than company accounting depreciation?",
    options: [
      "Because company accountants refuse to share balance sheets with the government.",
      "PIM values depreciation at current replacement cost based on economic asset lifetimes, whereas company depreciation uses historical book costs under tax deduction rules.",
      "Company depreciation is always zero in corporate filings.",
      "PIM is only used for agricultural crops."
    ],
    correctIndex: 1,
    officialCitation: "OECD Measuring Capital Manual & MoSPI Sources and Methods on Fixed Capital Stock.",
    pedagogicalRationale: "Company accounts record depreciation based on historic acquisition price and tax allowances. National accounts require replacement cost depreciation (PIM) to represent the actual current physical wear and tear of productive capital.",
    competencyImpact: "+5.5% in Capital Stock Estimation",
    codeSnippet: `def pim_replacement_depreciation(capital_stock_current_replacement_cost: float, asset_life_years: int) -> float:
    # Straight line economic consumption of fixed capital
    annual_cfc = capital_stock_current_replacement_cost / asset_life_years
    return round(annual_cfc, 2)

# Machine cost Rs 100 Lakhs 10 years ago, but replacement cost today is Rs 220 Lakhs
cfc_pim = pim_replacement_depreciation(220.0, asset_life_years=20)
print(f"True Economic CFC: Rs {cfc_pim} Lakhs/yr (vs Historical Book Depreciation Rs 5 Lakhs)")`,
    whereWentWrong: {
      0: "Option A Error: MoSPI has complete access to MCA-21 digitized corporate filings.",
      2: "Option C Error: Companies always record substantial depreciation to reduce corporate tax liability.",
      3: "Option D Error: PIM is applied to buildings, transport equipment, industrial machinery, and intellectual property."
    }
  }
];

export const ASSESSMENT_QUESTIONS_BY_ID: Record<string, AssessmentQuestion[]> = {
  'asmt-sampling': MOCK_ASSESSMENT_QUESTIONS,
  'asmt-cpi': CPI_ASSESSMENT_QUESTIONS,
  'asmt-python': PYTHON_ASSESSMENT_QUESTIONS,
  'asmt-quality': QUALITY_ASSESSMENT_QUESTIONS,
  'asmt-iip': IIP_ASSESSMENT_QUESTIONS,
  'asmt-national-accounts': NATIONAL_ACCOUNTS_QUESTIONS,
};

export const SAMPLE_DOCUMENTS: SampleDoc[] = [
  {
    id: "plfs-2025",
    title: "Periodic Labour Force Survey (PLFS) 2024-25 Methodological Report",
    category: "Survey Methodology",
    pages: 142,
    published: "July 2025",
    fileSize: "4.8 MB",
    description: "Comprehensive documentation of rotational panel sampling design, CAPI data validation rules, and activity status classification.",
    extractedConcepts: ["Rotational Panel Sampling", "Usual Status vs CWS", "Multiplier Weighting", "Non-response Imputation"]
  },
  {
    id: "nas-2024",
    title: "National Accounts Statistics 2024: Sources & Methods",
    category: "Macroeconomic Statistics",
    pages: 288,
    published: "March 2024",
    fileSize: "8.2 MB",
    description: "Methodological handbook detailing Gross Value Added (GVA) estimation, Supply and Use Tables (SUT), and MCA-21 database integration.",
    extractedConcepts: ["GVA at Basic Prices", "Double Deflation in Manufacturing", "FISIM Allocation", "Informal Economy Estimation"]
  },
  {
    id: "cpi-manual",
    title: "Manual on Consumer Price Index (Base 2012=100) Guidelines",
    category: "Price Statistics",
    pages: 96,
    published: "November 2023",
    fileSize: "3.1 MB",
    description: "Operational instructions for weekly price collection, web portal validation checks, and elementary aggregate index compilation.",
    extractedConcepts: ["Laspeyres Formulation", "Dutot vs Jevons Index", "Quality Adjustment (Hedonics)", "Geometric Mean of Price Relatives"]
  }
];

export const ZONAL_WORKFORCE: ZonalWorkforceData[] = [
  {
    zone: "Northern Zone",
    headquarters: "New Delhi & Faridabad",
    officersCount: 2480,
    averageProficiency: 71,
    criticalShortageArea: "Python for Microdata",
    activeAssessmentsCompleted: 1840,
    cadres: { sss: 920, iss: 310, fieldInvestigators: 1250 }
  },
  {
    zone: "Western Zone",
    headquarters: "Mumbai & Ahmedabad",
    officersCount: 1940,
    averageProficiency: 69,
    criticalShortageArea: "UN-NQAF Audit Protocols",
    activeAssessmentsCompleted: 1390,
    cadres: { sss: 740, iss: 220, fieldInvestigators: 980 }
  },
  {
    zone: "Southern Zone",
    headquarters: "Bengaluru & Chennai",
    officersCount: 2260,
    averageProficiency: 74,
    criticalShortageArea: "Multistage Complex Variance",
    activeAssessmentsCompleted: 1980,
    cadres: { sss: 860, iss: 280, fieldInvestigators: 1120 }
  },
  {
    zone: "Eastern Zone",
    headquarters: "Kolkata & Patna",
    officersCount: 2110,
    averageProficiency: 68,
    criticalShortageArea: "CAPI Ergonomics & Logic Checks",
    activeAssessmentsCompleted: 1510,
    cadres: { sss: 810, iss: 230, fieldInvestigators: 1070 }
  },
  {
    zone: "Central Zone",
    headquarters: "Bhopal & Raipur",
    officersCount: 1420,
    averageProficiency: 65,
    criticalShortageArea: "Python Data Pipelines",
    activeAssessmentsCompleted: 980,
    cadres: { sss: 530, iss: 140, fieldInvestigators: 750 }
  },
  {
    zone: "North-Eastern Zone",
    headquarters: "Guwahati & Shillong",
    officersCount: 980,
    averageProficiency: 66,
    criticalShortageArea: "Geospatial Frame Mapping",
    activeAssessmentsCompleted: 690,
    cadres: { sss: 380, iss: 90, fieldInvestigators: 510 }
  }
];

export const MOCK_MASTERY_ITEMS: MasteryCompetency[] = [
  {
    id: "m-1",
    name: "Stratified & Multistage Sampling",
    category: "Core Methodology",
    currentLevel: 3,
    targetLevel: 4,
    levelTitle: "Level 3 · Autonomous Practitioner",
    description: "Ability to calculate multi-stage sample sizes, compute design effects (DEFF), and allocate first-stage units (FSUs) with probability proportional to size (PPS).",
    verifiedDate: "14 Feb 2025",
    verifiedBy: "NSSTA Proctored Diagnostic Board",
    demonstratedAbilities: [
      "Independently derived inclusion probabilities W_ij for NSS 79th Round microdata.",
      "Calculated intra-class correlation (roh) across urban enumeration blocks in Delhi FOD.",
      "Calibrated variance estimation using Jackknife and Balanced Repeated Replication (BRR)."
    ],
    pendingRequirements: [
      "Small Area Estimation (SAE) empirical Bayes modeling for district-level SDG indicators (Level 4)."
    ],
    linkedIgotCourseId: "iGOT-CRS-8841",
    linkedIgotCourseUrl: "https://portal.igotkarmayogi.gov.in/auth/realms/sunbird/protocol/openid-connect/auth?client_id=portal&state=a559b57f-c90a-48db-85f4-a3813e6762c3&redirect_uri=https%3A%2F%2Fportal.igotkarmayogi.gov.in%2Fprotected%2Fv8%2Fresource%2F%3Fredirect_uri%3D%252Fapp%252Ftoc%252Fdo_1140684959683543041264%26auth_callback%3D1&scope=openid&response_type=code"
  },
  {
    id: "m-2",
    name: "Python Microdata Ingestion & Automation",
    category: "Digital Transformation",
    currentLevel: 2,
    targetLevel: 3,
    levelTitle: "Level 2 · Working Knowledge",
    description: "Parses fixed-width raw files from PLFS and ASI; conducts vectorized cleaning and computes sub-sample aggregates.",
    verifiedDate: "28 Jan 2025",
    verifiedBy: "MoSPI Digital Automation Cell",
    demonstratedAbilities: [
      "Vectorized Pandas and Polars parsers for NSS Schedule 10.4 fixed-width microdata.",
      "Automated multiplier division and sub-sample discrepancy checks using Python scripts."
    ],
    pendingRequirements: [
      "CAPI automated validation rules engine integration using FastAPI/Streamlit microservices (Level 3)."
    ],
    linkedIgotCourseId: "iGOT-CRS-9104",
    linkedIgotCourseUrl: "https://portal.igotkarmayogi.gov.in/auth/realms/sunbird/protocol/openid-connect/auth?client_id=portal&state=a559b57f-c90a-48db-85f4-a3813e6762c3&redirect_uri=https%3A%2F%2Fportal.igotkarmayogi.gov.in%2Fprotected%2Fv8%2Fresource%2F%3Fredirect_uri%3D%252Fapp%252Ftoc%252Fdo_1140684959683543041264%26auth_callback%3D1&scope=openid&response_type=code"
  },
  {
    id: "m-3",
    name: "UN-NQAF Statistical Quality Assurance",
    category: "Governance & Quality",
    currentLevel: 3,
    targetLevel: 4,
    levelTitle: "Level 3 · Certified Auditor",
    description: "Conducts statistical confidentiality cell suppression (n < 3) and applies non-sampling error audits to field schedules.",
    verifiedDate: "12 Jan 2025",
    verifiedBy: "UN-NQAF National Working Group / NSC",
    demonstratedAbilities: [
      "Applied primary and secondary complementary suppression on district-level poverty counts.",
      "Conducted field enumerator re-interview audit with zero critical deviation in NSS 80th Round listing."
    ],
    pendingRequirements: [
      "National Data Quality Audit Certification for Annual Survey of Industries (ASI) (Level 4)."
    ],
    linkedIgotCourseId: "iGOT-CRS-6420",
    linkedIgotCourseUrl: "https://portal.igotkarmayogi.gov.in/auth/realms/sunbird/protocol/openid-connect/auth?client_id=portal&state=a559b57f-c90a-48db-85f4-a3813e6762c3&redirect_uri=https%3A%2F%2Fportal.igotkarmayogi.gov.in%2Fprotected%2Fv8%2Fresource%2F%3Fredirect_uri%3D%252Fapp%252Ftoc%252Fdo_1140684959683543041264%26auth_callback%3D1&scope=openid&response_type=code"
  },
  {
    id: "m-4",
    name: "Macroeconomic Price Deflation (CPI & IIP)",
    category: "Official Indicators",
    currentLevel: 2,
    targetLevel: 3,
    levelTitle: "Level 2 · Working Knowledge",
    description: "Understands elementary index aggregation, Dutot/Jevons formulas, and quality adjustment procedures.",
    verifiedDate: "05 Dec 2024",
    verifiedBy: "CSO Price Statistics Division",
    demonstratedAbilities: [
      "Computed elementary aggregates for CPI Rural/Urban/Combined across 28 states.",
      "Verified web portal submissions from 1,114 price collection centers."
    ],
    pendingRequirements: [
      "Double deflation formulation for GVA estimation under revised Base Year series (Level 3)."
    ],
    linkedIgotCourseId: "iGOT-CRS-7552",
    linkedIgotCourseUrl: "https://portal.igotkarmayogi.gov.in/auth/realms/sunbird/protocol/openid-connect/auth?client_id=portal&state=a559b57f-c90a-48db-85f4-a3813e6762c3&redirect_uri=https%3A%2F%2Fportal.igotkarmayogi.gov.in%2Fprotected%2Fv8%2Fresource%2F%3Fredirect_uri%3D%252Fapp%252Ftoc%252Fdo_1140684959683543041264%26auth_callback%3D1&scope=openid&response_type=code"
  }
];

export const MOCK_PROCTORED_EVIDENCE: ProctoredAssessmentEvidence[] = [
  {
    id: "ev-101",
    title: "PLFS Urban Rotational Panel & WPR Estimation Diagnostic",
    assessmentDomain: "Survey Design & Sampling",
    score: 92,
    proctoredDate: "14 Feb 2025 · 11:30 IST",
    proctorName: "NSSTA Remote Auditor #04",
    verificationHash: "0x8f2a9c41b8e4e7d12a99c01f3e78bc91124d9e03",
    status: "Verified",
    citation: "MoSPI FOD Field Instructions PLFS Section 2.4",
    certificateId: "NSSTA-EV-2025-0842-A",
    competencyImpact: "+14% towards Level 4 Sampling"
  },
  {
    id: "ev-102",
    title: "NSS Multiplier Derivation & Variance Under Complex Design",
    assessmentDomain: "Core Methodology",
    score: 88,
    proctoredDate: "28 Jan 2025 · 15:45 IST",
    proctorName: "iGOT Proctored System",
    verificationHash: "0x3d1e7b89f2a00c6114eb9104bc129e47aa831b20",
    status: "Verified",
    citation: "Estimation Procedure for Household Surveys (Section 6.2)",
    certificateId: "NSSTA-EV-2025-0842-B",
    competencyImpact: "+9% towards Benchmark"
  },
  {
    id: "ev-103",
    title: "UN-NQAF Principle 4: Statistical Confidentiality & Cell Suppression",
    assessmentDomain: "Governance & Quality",
    score: 95,
    proctoredDate: "12 Jan 2025 · 10:15 IST",
    proctorName: "National Statistical Commission Assessment Panel",
    verificationHash: "0x6e0144a2b914de8110ce291fbc554e7192aa04c8",
    status: "Verified",
    citation: "UN-NQAF & MoSPI Data Dissemination Policy 2024",
    certificateId: "NSSTA-EV-2025-0842-C",
    competencyImpact: "Level 3 Quality Certification"
  }
];

export const MOCK_FIELD_EVIDENCE: FieldEvidenceRecord[] = [
  {
    id: "fe-201",
    title: "NSS 80th Round Urban Frame Listing Verification",
    surveyRound: "NSS 80th Round (FOD Delhi Region)",
    division: "Field Operations Division (NSSO)",
    fieldLocation: "South-West Delhi District (8 FSU Blocks)",
    completionDate: "18 Feb 2025",
    supervisorSignature: "Signed by Joint Director (FOD Delhi RO)",
    status: "Approved",
    metricsVerified: "100% boundary match with satellite GIS maps; 640 households listed.",
    artifactLinkText: "Download Field Listing Audit Log (PDF)"
  },
  {
    id: "fe-202",
    title: "CAPI Tablet Data Validation & Microdata Integrity Audit",
    surveyRound: "PLFS Annual Enumeration 2024-25",
    division: "Data Quality & Assurance Division",
    fieldLocation: "Regional Office Computer Centre",
    completionDate: "04 Jan 2025",
    supervisorSignature: "Signed by Senior Statistical Officer (DQAD)",
    status: "Audited",
    metricsVerified: "Zero extreme wage rate anomalies detected; 100% time-stamp validity.",
    artifactLinkText: "View CAPI Integrity Report (PDF)"
  }
];

export const NSSTA_TPAC_PROGRAMMES: NsstaTpacProgramme[] = [
  {
    id: "tpac-2026-01",
    title: "NSSTA TPAC 2026: Official Statistics & Data Analytics Masterclass",
    code: "TPAC-MOSPI-2026-ADV",
    category: "Residency",
    duration: "5 Days (Residential)",
    venue: "NSSTA Campus, Greater Noida, UP",
    targetCadre: "Subordinate Statistical Service (SSS) & ISS Officers",
    prerequisiteCompetency: "FRAC Level 2 in Sampling & Survey Design",
    seatsRemaining: 8,
    nextCohortDate: "14 April 2026",
    summary: "Intensive 5-day residential training approved by the Training Program Advisory Committee (TPAC) covering multi-stage survey design, variance estimation, and Python microdata pipelines.",
    keyTopics: [
      "Kish Design Effect (DEFF) calculation for complex sample designs",
      "Fay-Herriot empirical Bayes Small Area Estimation (SAE)",
      "UN-NQAF Principle 4 cell suppression & microdata anonymization",
      "Automated CAPI survey validation using Python & FastAPI"
    ]
  },
  {
    id: "tpac-2026-02",
    title: "NSSTA TPAC Workshop: Macroeconomic Indicators & CPI Compilation",
    code: "TPAC-MOSPI-2026-CPI",
    category: "Blended Masterclass",
    duration: "3 Days (Hybrid)",
    venue: "NSSTA Regional Centre, Kolkata / Online",
    targetCadre: "Statistical Officers (Price Statistics Division)",
    prerequisiteCompetency: "FRAC Level 2 in Official Indicators",
    seatsRemaining: 15,
    nextCohortDate: "28 May 2026",
    summary: "Hands-on formulation of elementary price aggregates (Dutot/Jevons), geometric mean imputation for missing quotes, and quality adjustment algorithms.",
    keyTopics: [
      "Consumer Price Index (Base 2012=100) compilation rules",
      "Dutot vs Jevons elementary aggregate index formulas",
      "Imputation of seasonal non-availability in rural markets",
      "Hedonic regression quality adjustments for high-tech durables"
    ]
  },
  {
    id: "tpac-2026-03",
    title: "NSSTA TPAC Executive Seminar: AI & Geospatial Frame Analytics",
    code: "TPAC-MOSPI-2026-GIS",
    category: "Executive Workshop",
    duration: "2 Days (Online)",
    venue: "iGOT Karmayogi Digital Campus",
    targetCadre: "Senior Statistical Officers & Deputy Directors",
    prerequisiteCompetency: "FRAC Level 3 in Survey Methodology",
    seatsRemaining: 30,
    nextCohortDate: "10 June 2026",
    summary: "Focuses on incorporating remote sensing satellite imagery, Urban Frame Survey (UFS) GIS layers, and AI pre-enumeration cluster boundaries.",
    keyTopics: [
      "GIS shapefile integration with NSS Urban Frame Survey",
      "Satellite night-light data as auxiliary covariates in SAE",
      "Machine learning quality audit for field enumerator trajectories"
    ]
  }
];

export const IGOT_COURSE_MODULES: IgotCourseModule[] = [
  {
    id: "mod-101",
    courseId: "course-1",
    courseTitle: "Sampling Techniques for Official Statistics",
    moduleNumber: 1,
    title: "Stratified Random Sampling & Allocation Schemes",
    durationMinutes: 35,
    learningTarget: "Neyman vs Proportional allocation under fixed variance constraints",
    status: "Completed",
    karmaPoints: 20,
    igotCourseUrl: "https://portal.igotkarmayogi.gov.in/auth/realms/sunbird/protocol/openid-connect/auth?client_id=portal&state=a559b57f-c90a-48db-85f4-a3813e6762c3&redirect_uri=https%3A%2F%2Fportal.igotkarmayogi.gov.in%2Fprotected%2Fv8%2Fresource%2F%3Fredirect_uri%3D%252Fapp%252Ftoc%252Fdo_1140684959683543041264%26auth_callback%3D1&scope=openid&response_type=code"
  },
  {
    id: "mod-102",
    courseId: "course-1",
    courseTitle: "Sampling Techniques for Official Statistics",
    moduleNumber: 2,
    title: "Multi-Stage Cluster Sampling & FSU Selection",
    durationMinutes: 45,
    learningTarget: "Probability Proportional to Size (PPS) with replacement and systematic selection",
    status: "Completed",
    karmaPoints: 25,
    igotCourseUrl: "https://portal.igotkarmayogi.gov.in/auth/realms/sunbird/protocol/openid-connect/auth?client_id=portal&state=a559b57f-c90a-48db-85f4-a3813e6762c3&redirect_uri=https%3A%2F%2Fportal.igotkarmayogi.gov.in%2Fprotected%2Fv8%2Fresource%2F%3Fredirect_uri%3D%252Fapp%252Ftoc%252Fdo_1140684959683543041264%26auth_callback%3D1&scope=openid&response_type=code"
  },
  {
    id: "mod-103",
    courseId: "course-1",
    courseTitle: "Sampling Techniques for Official Statistics",
    moduleNumber: 3,
    title: "Variance Estimation & Kish Design Effect (DEFF)",
    durationMinutes: 40,
    learningTarget: "Linearization (Taylor series), Jackknife, and BRR methods",
    status: "In Progress",
    karmaPoints: 30,
    igotCourseUrl: "https://portal.igotkarmayogi.gov.in/auth/realms/sunbird/protocol/openid-connect/auth?client_id=portal&state=a559b57f-c90a-48db-85f4-a3813e6762c3&redirect_uri=https%3A%2F%2Fportal.igotkarmayogi.gov.in%2Fprotected%2Fv8%2Fresource%2F%3Fredirect_uri%3D%252Fapp%252Ftoc%252Fdo_1140684959683543041264%26auth_callback%3D1&scope=openid&response_type=code"
  },
  {
    id: "mod-201",
    courseId: "course-3",
    courseTitle: "Data Quality Frameworks in NSS",
    moduleNumber: 1,
    title: "UN-NQAF Core Pillars & Institutional Quality",
    durationMinutes: 30,
    learningTarget: "Prerequisites of quality, transparency, and statistical confidentiality",
    status: "Completed",
    karmaPoints: 15,
    igotCourseUrl: "https://portal.igotkarmayogi.gov.in/auth/realms/sunbird/protocol/openid-connect/auth?client_id=portal&state=a559b57f-c90a-48db-85f4-a3813e6762c3&redirect_uri=https%3A%2F%2Fportal.igotkarmayogi.gov.in%2Fprotected%2Fv8%2Fresource%2F%3Fredirect_uri%3D%252Fapp%252Ftoc%252Fdo_1140684959683543041264%26auth_callback%3D1&scope=openid&response_type=code"
  },
  {
    id: "mod-202",
    courseId: "course-3",
    courseTitle: "Data Quality Frameworks in NSS",
    moduleNumber: 2,
    title: "Microdata Anonymization & Threshold Cell Suppression (n < 3)",
    durationMinutes: 45,
    learningTarget: "Primary and secondary complementary suppression in multi-dimensional tables",
    status: "Completed",
    karmaPoints: 25,
    igotCourseUrl: "https://portal.igotkarmayogi.gov.in/auth/realms/sunbird/protocol/openid-connect/auth?client_id=portal&state=a559b57f-c90a-48db-85f4-a3813e6762c3&redirect_uri=https%3A%2F%2Fportal.igotkarmayogi.gov.in%2Fprotected%2Fv8%2Fresource%2F%3Fredirect_uri%3D%252Fapp%252Ftoc%252Fdo_1140684959683543041264%26auth_callback%3D1&scope=openid&response_type=code"
  },
  {
    id: "mod-301",
    courseId: "course-2",
    courseTitle: "Data Visualisation with Python",
    moduleNumber: 1,
    title: "Fixed-Width Microdata Ingestion with Pandas",
    durationMinutes: 50,
    learningTarget: "Parsing NSS Schedule layout spec files and chunked processing",
    status: "Not Started",
    karmaPoints: 35,
    igotCourseUrl: "https://portal.igotkarmayogi.gov.in/auth/realms/sunbird/protocol/openid-connect/auth?client_id=portal&state=a559b57f-c90a-48db-85f4-a3813e6762c3&redirect_uri=https%3A%2F%2Fportal.igotkarmayogi.gov.in%2Fprotected%2Fv8%2Fresource%2F%3Fredirect_uri%3D%252Fapp%252Ftoc%252Fdo_1140684959683543041264%26auth_callback%3D1&scope=openid&response_type=code"
  }
];

export const BEFORE_AFTER_PROGRESS_DATA: BeforeAfterCompetencyProgress[] = [
  {
    competencyKey: "methods",
    competencyName: "Statistical Methods & Sampling",
    beforeScore: 48,
    afterScore: 78,
    cadreBenchmark: 65,
    targetBenchmark: 85,
    delta: +30
  },
  {
    competencyKey: "quality",
    competencyName: "Data Quality & UN-NQAF",
    beforeScore: 60,
    afterScore: 92,
    cadreBenchmark: 58,
    targetBenchmark: 80,
    delta: +32
  },
  {
    competencyKey: "analysis",
    competencyName: "Data Analysis & CPI",
    beforeScore: 52,
    afterScore: 76,
    cadreBenchmark: 60,
    targetBenchmark: 80,
    delta: +24
  },
  {
    competencyKey: "computing",
    competencyName: "Python Microdata & Computing",
    beforeScore: 28,
    afterScore: 58,
    cadreBenchmark: 38,
    targetBenchmark: 70,
    delta: +30
  },
  {
    competencyKey: "design",
    competencyName: "Survey Design & Field Ops",
    beforeScore: 62,
    afterScore: 84,
    cadreBenchmark: 64,
    targetBenchmark: 85,
    delta: +22
  },
  {
    competencyKey: "visualisation",
    competencyName: "Statistical Visualisation",
    beforeScore: 42,
    afterScore: 65,
    cadreBenchmark: 52,
    targetBenchmark: 75,
    delta: +23
  }
];

export const MULTILINGUAL_QUESTIONS: Record<number, MultilingualQuestionText> = {
  1: {
    context: {
      en: "In the Periodic Labour Force Survey (PLFS), an urban stratum exhibits high intra-class correlation (roh) within First Stage Units (Census Enumeration Blocks).",
      hi: "आवधिक श्रम बल सर्वेक्षण (PLFS) में, शहरी स्तर प्रथम चरण इकाइयों (जनगणना गणना ब्लॉक) के भीतर उच्च अंतःवर्ग सहसंबंध (roh) प्रदर्शित करता है।",
      mr: "नियतकालिक कामगार बल पाहणी (PLFS) मध्ये, नागरी स्तर प्रथम टप्पा युनिट्स (जनगणना गणना ब्लॉक) मध्ये उच्च अंतर्गत-वर्ग सहसंबंध (roh) दर्शवतो."
    },
    question: {
      en: "When fixing the sample allocation between FSUs and Ultimate Stage Units (Households) under a fixed survey budget, which modification minimizes the variance of the estimated Worker Population Ratio (WPR)?",
      hi: "एक निश्चित सर्वेक्षण बजट के तहत FSUs और अंतिम चरण इकाइयों (परिवारों) के बीच नमूना आवंटन तय करते समय, कौन सा संशोधन अनुमानित कार्यकर्ता जनसंख्या अनुपात (WPR) के प्रसरण को न्यूनतम करता है?",
      mr: "निश्चित सर्वेक्षण बजेट अंतर्गत FSUs आणि अंतिम टप्प्यातील युनिट्स (कुटुंबे) मधील नमुना वाटप निश्चित करताना, कोणता बदल अंदाज वर्तवलेल्या कामगार लोकसंख्या गुणोत्तराची (WPR) तफावत कमी करतो?"
    },
    options: {
      en: [
        "Increase the number of households sampled per FSU while decreasing the total number of FSUs.",
        "Increase the number of sampled FSUs while decreasing the number of households interviewed per FSU.",
        "Adopt simple random sampling without stratification across all urban enumeration blocks.",
        "Double the sampling fraction in rural sectors to offset urban cluster variance."
      ],
      hi: [
        "प्रति FSU नमूनाबद्ध परिवारों की संख्या बढ़ाएं और कुल FSUs की संख्या घटाएं।",
        "नमूनाबद्ध FSUs की संख्या बढ़ाएं और प्रति FSU साक्षात्कार किए गए परिवारों की संख्या घटाएं।",
        "सभी शहरी गणना ब्लॉकों में बिना स्तरीकरण के सरल यादृच्छिक नमूनाकरण अपनाएं।",
        "शहरी क्लस्टर प्रसरण की भरपाई के लिए ग्रामीण क्षेत्रों में नमूना अंश को दोगुना करें।"
      ],
      mr: [
        "प्रत्येक FSU मधील नमुना कुटुंबांची संख्या वाढवा आणि एकूण FSUs ची संख्या कमी करा.",
        "नमुना FSUs ची संख्या वाढवा आणि प्रत्येक FSU मधील मुलाखत घेतलेल्या कुटुंबांची संख्या कमी करा.",
        "सर्व नागरी गणना ब्लॉक्समध्ये स्तरीकरणाशिवाय सोपे यादृच्छिक नमुने निवडा.",
        "नागरी क्लस्टर तफावत भरून काढण्यासाठी ग्रामीण भागातील नमुना प्रमाण दुप्पट करा."
      ]
    },
    explanation: {
      en: "Sampling more clusters (FSUs) with fewer households per cluster minimizes variance when intra-cluster correlation is high.",
      hi: "जब क्लस्टर के भीतर सहसंबंध उच्च होता है, तो प्रति क्लस्टर कम परिवारों के साथ अधिक क्लस्टरों (FSUs) का नमूना लेने से प्रसरण न्यूनतम होता है।",
      mr: "जेव्हा क्लस्टर अंतर्गत सहसंबंध जास्त असतो, तेव्हा प्रति क्लस्टर कमी कुटुंबांसह अधिक क्लस्टर्स (FSUs) चे नमुने घेतल्यास तफावत कमी होते."
    },
    pedagogicalRationale: {
      en: "When intra-cluster correlation ρ > 0, households within the same FSU are relatively homogeneous. Therefore, sampling more clusters (FSUs) with fewer households per cluster maximizes the effective sample size and minimizes cluster variance.",
      hi: "जब अंतः-क्लस्टर सहसंबंध ρ > 0 होता है, तो एक ही FSU के भीतर के परिवार अपेक्षाकृत समरूप होते हैं। इसलिए, प्रति क्लस्टर कम परिवारों के साथ अधिक क्लस्टरों (FSUs) का नमूना लेने से प्रभावी नमूना आकार अधिकतम होता है और क्लस्टर प्रसरण न्यूनतम होता है।",
      mr: "जेव्हा अंतः-क्लस्टर सहसंबंध ρ > 0 असतो, तेव्हा एकाच FSU मधील कुटुंबे समान असतात. म्हणून, प्रति क्लस्टर कमी कुटुंबांसह अधिक क्लस्टर्स (FSUs) चे नमुने घेतल्याने नमुना आकार जास्तीत जास्त होतो आणि क्लस्टर तफावत कमी होते."
    }
  },
  2: {
    context: {
      en: "MoSPI compiles the Consumer Price Index (CPI) with base year 2012=100. During periods of rapid commodity price fluctuations, price collectors encounter seasonal non-availability of fresh produce.",
      hi: "MoSPI आधार वर्ष 2012=100 के साथ उपभोक्ता मूल्य सूचकांक (CPI) संकलित करता है। वस्तु की कीमतों में तेजी से उतार-चढ़ाव की अवधि के दौरान, मूल्य संग्राहकों को ताजी उपज की मौसमी अप्राप्यता का सामना करना पड़ता है।",
      mr: "MoSPI २०१२=१०० या पायाभूत वर्षासह ग्राहक किंमत निर्देशांक (CPI) संकलित करते. वस्तूंच्या किमतीत वेगाने चढ-उतार होत असताना, किंमत संकलकांना ताज्या उत्पादनांची हंगामी अनुपलब्धता आढळते."
    },
    question: {
      en: "According to official MoSPI CPI compilation guidelines, what is the standard imputation methodology for a missing price quotation in a rural market?",
      hi: "आधिकारिक MoSPI CPI संकलन दिशानिर्देशों के अनुसार, ग्रामीण बाजार में लापता मूल्य उद्धरण के लिए मानक आरोपण कार्यप्रणाली क्या है?",
      mr: "अधिकृत MoSPI CPI संकलन मार्गदर्शक तत्त्वांनुसार, ग्रामीण बाजारपेठेत गहाळ झालेली किंमत नोंदवण्यासाठी मानक इम्पुटेशन पद्धत कोणती आहे?"
    },
    options: {
      en: [
        "Carry forward the price from the preceding month indefinitely until the item reappears.",
        "Impute the price using the average price change observed in the same sub-group within the adjacent geographical market.",
        "Set the price index for that commodity to 100 for the affected reporting month.",
        "Exclude the commodity entirely from the basket weight for that state."
      ],
      hi: [
        "वस्तु के पुनः प्रकट होने तक पिछले महीने की कीमत को अनिश्चित काल के लिए आगे बढ़ाएं।",
        "निकटवर्ती भौगोलिक बाजार के भीतर समान उप-समूह में देखी गई औसत मूल्य परिवर्तन का उपयोग करके कीमत का आरोपण करें।",
        "प्रभावित रिपोर्टिंग माह के लिए उस वस्तु का मूल्य सूचकांक 100 पर सेट करें।",
        "उस राज्य के लिए टोकरी वजन से वस्तु को पूरी तरह से बाहर निकालें।"
      ],
      mr: [
        "वस्तू पुन्हा उपलब्ध होईपर्यंत मागील महिन्याची किंमत अनिश्चित काळासाठी पुढे ठेवा.",
        "लगतच्या भौगोलिक बाजारातील समान उप-गटात पाहिलेल्या सरासरी किंमत बदलाचा वापर करून किमतीची नोंद करा.",
        "बाधित अहवाल महिन्यासाठी त्या वस्तूचा किंमत निर्देशांक १०० वर सेट करा.",
        "त्या राज्यासाठी बास्केट वजनातून ती वस्तू पूर्णपणे वगळा."
      ]
    },
    explanation: {
      en: "Imputation using the geometric mean of relatives from adjacent markets or closely related sub-group items preserves true price elasticity.",
      hi: "निकटवर्ती बाजारों या निकट से संबंधित उप-समूह वस्तुओं के संबंधियों के ज्यामितीय माध्य का उपयोग करके आरोपण वास्तविक मूल्य लोच को बनाए रखता है।",
      mr: "लगतच्या बाजारांमधील किंवा संबंधित उप-गटातील किमतींच्या भूमितीय मध्याचा वापर करून नोंद केल्यास वास्तविक किंमत लवचिकता टिकून राहते."
    },
    pedagogicalRationale: {
      en: "Carrying forward prices distorts inflation trends during inflationary surges. Imputation using the geometric mean of relatives from adjacent markets or closely related sub-group items preserves true price elasticity.",
      hi: "कीमतों को आगे बढ़ाना मुद्रास्फीति में वृद्धि के दौरान मुद्रास्फीति के रुझान को बिगाड़ता है। निकटवर्ती बाजारों या निकट से संबंधित उप-समूह मदों के संबंधियों के ज्यामितीय माध्य का उपयोग करके आरोपण वास्तविक मूल्य लोच को संरक्षित करता है।",
      mr: "मागील किमती पुढे ठेवल्याने महागाईच्या काळात महागाईचे प्रमाण बिघडते. लगतच्या बाजारांमधील किंवा संबंधित उप-गटातील किमतींच्या भूमितीय मध्याचा वापर केल्यास खरी महागाई दिसून येते."
    }
  }
};

export const MOCK_DETAILED_SKILL_GAPS: DetailedSkillGap[] = [
  {
    id: "gap-1",
    skillName: "Small Area Estimation (SAE)",
    competencyCategory: "Statistical Methods & Sampling",
    currentScore: 58,
    targetBenchmark: 85,
    currentLevelTitle: "Level 2 · Working Knowledge",
    targetLevelTitle: "Level 4 · Expert Practitioner",
    explanationWhatNeedsImprovement: "Fay-Herriot empirical Bayes regression modeling requires integration of auxiliary administrative and satellite data to produce reliable district-level SDG estimates.",
    linkedIgotModule: {
      id: "mod-103",
      courseId: "course-1",
      moduleTitle: "Module 3: Variance Estimation & Kish Design Effect (DEFF)",
      courseTitle: "Sampling Techniques for Official Statistics",
      durationMinutes: 40,
      igotCourseUrl: "https://portal.igotkarmayogi.gov.in/auth/realms/sunbird/protocol/openid-connect/auth?client_id=portal&state=a559b57f-c90a-48db-85f4-a3813e6762c3&redirect_uri=https%3A%2F%2Fportal.igotkarmayogi.gov.in%2Fprotected%2Fv8%2Fresource%2F%3Fredirect_uri%3D%252Fapp%252Ftoc%252Fdo_1140684959683543041264%26auth_callback%3D1&scope=openid&response_type=code"
    },
    linkedTpacProgramme: {
      id: "tpac-2026-01",
      code: "TPAC-MOSPI-2026-ADV",
      title: "NSSTA TPAC 2026: Official Statistics & Data Analytics Masterclass",
      category: "Residency",
      venue: "NSSTA Campus, Greater Noida"
    }
  },
  {
    id: "gap-2",
    skillName: "Python Microdata Ingestion & Automation",
    competencyCategory: "Digital Transformation & Computing",
    currentScore: 45,
    targetBenchmark: 70,
    currentLevelTitle: "Level 1 · Fundamental Awareness",
    targetLevelTitle: "Level 3 · Autonomous Practitioner",
    explanationWhatNeedsImprovement: "Parsing raw fixed-width record layout files from NSS Schedule 10.4; needs automated chunked Pandas ingestion and vectorised multiplier scaling.",
    linkedIgotModule: {
      id: "mod-301",
      courseId: "course-2",
      moduleTitle: "Module 1: Fixed-Width Microdata Ingestion with Pandas",
      courseTitle: "Data Visualisation with Python",
      durationMinutes: 50,
      igotCourseUrl: "https://portal.igotkarmayogi.gov.in/auth/realms/sunbird/protocol/openid-connect/auth?client_id=portal&state=a559b57f-c90a-48db-85f4-a3813e6762c3&redirect_uri=https%3A%2F%2Fportal.igotkarmayogi.gov.in%2Fprotected%2Fv8%2Fresource%2F%3Fredirect_uri%3D%252Fapp%252Ftoc%252Fdo_1140684959683543041264%26auth_callback%3D1&scope=openid&response_type=code"
    }
  },
  {
    id: "gap-3",
    skillName: "Imputation of Missing Quotes in CPI",
    competencyCategory: "Official Indicators & Macro Statistics",
    currentScore: 62,
    targetBenchmark: 80,
    currentLevelTitle: "Level 2 · Working Knowledge",
    targetLevelTitle: "Level 3 · Certified Specialist",
    explanationWhatNeedsImprovement: "Geometric mean relatives for seasonal produce non-availability in rural markets; replacing simple carry-forward with sub-group price index relatives.",
    linkedIgotModule: {
      id: "mod-202",
      courseId: "course-3",
      moduleTitle: "Module 2: Microdata Anonymization & CPI Relatives",
      courseTitle: "Data Quality Frameworks in NSS",
      durationMinutes: 45,
      igotCourseUrl: "https://portal.igotkarmayogi.gov.in/auth/realms/sunbird/protocol/openid-connect/auth?client_id=portal&state=a559b57f-c90a-48db-85f4-a3813e6762c3&redirect_uri=https%3A%2F%2Fportal.igotkarmayogi.gov.in%2Fprotected%2Fv8%2Fresource%2F%3Fredirect_uri%3D%252Fapp%252Ftoc%252Fdo_1140684959683543041264%26auth_callback%3D1&scope=openid&response_type=code"
    },
    linkedTpacProgramme: {
      id: "tpac-2026-02",
      code: "TPAC-MOSPI-2026-CPI",
      title: "NSSTA TPAC Workshop: Macroeconomic Indicators & CPI Compilation",
      category: "Blended Masterclass",
      venue: "NSSTA Regional Centre, Kolkata / Online"
    }
  }
];


