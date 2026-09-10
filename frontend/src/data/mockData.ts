export interface CompetencyAxis {
  label: string;
  key: string;
  score: number; // percentage
  cadreBenchmark: number;
  issTarget: number;
  category: string;
  description: string;
  subskills: { name: string; score: number; status: 'proficient' | 'in-progress' | 'growth' }[];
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
  enrolledCount: string;
  rating: number;
  igotCourseId?: string;
  karmaPoints?: number;
  accreditation?: string;
  mappedCompetencyLevel?: string;
}

export interface ThoughtItem {
  quote: string;
  author: string;
  role: string;
}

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

export const RECOMMENDED_COURSES: CourseItem[] = [
  {
    id: "course-1",
    igotCourseId: "iGOT-CRS-8841",
    title: "Sampling Techniques for Official Statistics",
    provider: "iGOT Karmayogi",
    duration: "2.5 hrs",
    level: "Beginner",
    image: "/assets/course_sampling.png",
    competency: "Survey Design & Sampling",
    summary: "Master unequal probability sampling, stratification schemes, and multistage clustering used in national sample surveys.",
    enrolledCount: "1,420 officers",
    rating: 4.9,
    karmaPoints: 75,
    accreditation: "MoSPI · NSSTA",
    mappedCompetencyLevel: "FRAC Level 3",
  },
  {
    id: "course-2",
    igotCourseId: "iGOT-CRS-9104",
    title: "Data Visualisation with Python",
    provider: "iGOT Karmayogi",
    duration: "3 hrs",
    level: "Intermediate",
    image: "/assets/course_python.png",
    competency: "Python & Computing",
    summary: "Create high-impact statistical figures, choropleth maps, and policy graphics using Matplotlib, Seaborn, and Plotly.",
    enrolledCount: "2,180 officers",
    rating: 4.8,
    karmaPoints: 100,
    accreditation: "DoPT · Mission Karmayogi",
    mappedCompetencyLevel: "FRAC Level 2",
  },
  {
    id: "course-3",
    igotCourseId: "iGOT-CRS-6420",
    title: "Data Quality Frameworks in NSS",
    provider: "iGOT Karmayogi",
    duration: "2 hrs",
    level: "Beginner",
    image: "/assets/course_quality.png",
    competency: "Data Quality & Validation",
    summary: "Operationalize the UN National Quality Assurance Framework (UN-NQAF) across field enumeration and computerized editing.",
    enrolledCount: "980 officers",
    rating: 4.9,
    karmaPoints: 60,
    accreditation: "UN-NQAF · MoSPI",
    mappedCompetencyLevel: "FRAC Level 3",
  },
  {
    id: "course-4",
    igotCourseId: "iGOT-CRS-7552",
    title: "SDG Indicators and Monitoring",
    provider: "iGOT Karmayogi",
    duration: "2.5 hrs",
    level: "Intermediate",
    image: "/assets/course_sdg.png",
    competency: "Official Statistics & Macro Indicators",
    summary: "Deep dive into India's National Indicator Framework (NIF) for tracking 300+ Sustainable Development Goal indicators.",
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

export interface AssessmentItem {
  id: string;
  title: string;
  reason?: string;
  domain: string;
  questionsCount: number;
  durationMinutes: number;
  skills: string[];
  status: 'recommended' | 'available' | 'in-progress' | 'completed';
  lastScore?: number;
  lastDate?: string;
}

export interface AssessmentHistoryRecord {
  id: string;
  assessmentId: string;
  title: string;
  date: string;
  score: number;
  previousScore?: number;
  status: 'Verified' | 'Proctored';
  skillPerformance: { skill: string; score: number }[];
  areasNeedingImprovement: string[];
  recommendedCourses: { id: string; title: string; duration: string; provider: string }[];
}

export interface AssessmentQuestion {
  id: number;
  domain: string;
  skill: string;
  context: string;
  question: string;
  options: string[];
  correctIndex: number;
  officialCitation: string;
  pedagogicalRationale: string;
  competencyImpact: string;
}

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
      { id: "course-1", title: "Sampling Techniques for Official Statistics", duration: "2.5 hrs", provider: "iGOT Karmayogi" },
      { id: "course-3", title: "Data Quality Frameworks in NSS", duration: "2 hrs", provider: "iGOT Karmayogi" }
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
    skillPerformance: [
      { skill: "Statistical Confidentiality (n < 3)", score: 96 },
      { skill: "Complementary Suppression", score: 92 },
      { skill: "Field Enumerator Audit Log", score: 88 }
    ],
    areasNeedingImprovement: [
      "Secondary suppression in multi-dimensional contingency tables"
    ],
    recommendedCourses: [
      { id: "course-3", title: "Data Quality Frameworks in NSS", duration: "2 hrs", provider: "iGOT Karmayogi" }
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
    skillPerformance: [
      { skill: "Imputation of Missing Quotes", score: 82 },
      { skill: "Elementary Aggregation (Dutot/Jevons)", score: 75 },
      { skill: "State vs National Weighting", score: 70 }
    ],
    areasNeedingImprovement: [
      "Hedonic quality adjustments for seasonal durables"
    ],
    recommendedCourses: [
      { id: "course-4", title: "SDG Indicators and Monitoring", duration: "2.5 hrs", provider: "iGOT Karmayogi" }
    ]
  }
];

export const MOCK_ASSESSMENT_QUESTIONS: AssessmentQuestion[] = [
  {
    id: 1,
    domain: "Survey Design & Sampling",
    skill: "Sample Allocation & FSU Selection",
    context: "In the Periodic Labour Force Survey (PLFS), an urban stratum exhibits high intra-class correlation (roh) within First Stage Units (Census Enumeration Blocks).",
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
    competencyImpact: "+6.4% in Sampling & Survey Methods"
  },
  {
    id: 2,
    domain: "Official Statistics & Macro Indicators",
    skill: "Imputation of Missing Quotes",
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
    competencyImpact: "+5.8% in Official Indicators"
  },
  {
    id: 3,
    domain: "Data Quality & Validation",
    skill: "Statistical Confidentiality (n < 3)",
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
    competencyImpact: "+4.9% in Data Quality & Governance"
  },
  {
    id: 4,
    domain: "Survey Design & Sampling",
    skill: "Design Effects (DEFF & DEFT)",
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
    competencyImpact: "+5.2% in Design Effects"
  },
  {
    id: 5,
    domain: "Survey Design & Sampling",
    skill: "Small Area Estimation (SAE)",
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
    competencyImpact: "+7.1% in Small Area Estimation"
  }
];

export interface SampleDoc {
  id: string;
  title: string;
  category: string;
  pages: number;
  published: string;
  fileSize: string;
  description: string;
  extractedConcepts: string[];
}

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

export interface ZonalWorkforceData {
  zone: string;
  headquarters: string;
  officersCount: number;
  averageProficiency: number;
  criticalShortageArea: string;
  activeAssessmentsCompleted: number;
  cadres: { sss: number; iss: number; fieldInvestigators: number };
}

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

export interface MasteryCompetency {
  id: string;
  name: string;
  category: string;
  currentLevel: number; // 1 to 5 (FRAC standard)
  targetLevel: number;  // 1 to 5
  levelTitle: string;
  description: string;
  verifiedDate: string;
  verifiedBy: string;
  demonstratedAbilities: string[];
  pendingRequirements: string[];
  linkedIgotCourseId?: string;
}

export interface ProctoredAssessmentEvidence {
  id: string;
  title: string;
  assessmentDomain: string;
  score: number;
  proctoredDate: string;
  proctorName: string;
  verificationHash: string;
  status: 'Verified' | 'Audited';
  citation: string;
  certificateId: string;
  competencyImpact: string;
}

export interface FieldEvidenceRecord {
  id: string;
  title: string;
  surveyRound: string;
  division: string;
  fieldLocation: string;
  completionDate: string;
  supervisorSignature: string;
  status: 'Approved' | 'Audited';
  metricsVerified: string;
  artifactLinkText: string;
}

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
    linkedIgotCourseId: "iGOT-CRS-8841"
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
    linkedIgotCourseId: "iGOT-CRS-9104"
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
    linkedIgotCourseId: "iGOT-CRS-6420"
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
    linkedIgotCourseId: "iGOT-CRS-7552"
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

