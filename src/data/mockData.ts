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
    title: "Strengthen Fundamentals",
    subtitle: "Sampling Techniques",
    isCompleted: true,
    isActive: false,
    estimatedHours: "4.5 hrs",
    modulesCount: 6,
  },
  {
    number: 2,
    title: "Build Practical Skills",
    subtitle: "Data Analysis with Python",
    isCompleted: false,
    isActive: true,
    estimatedHours: "6.0 hrs",
    modulesCount: 8,
  },
  {
    number: 3,
    title: "Apply to Real Scenarios",
    subtitle: "Case Studies from NSS",
    isCompleted: false,
    isActive: false,
    estimatedHours: "5.0 hrs",
    modulesCount: 5,
  },
  {
    number: 4,
    title: "Get Certified",
    subtitle: "via iGOT Karmayogi",
    isCompleted: false,
    isActive: false,
    estimatedHours: "2.0 hrs",
    modulesCount: 1,
  },
];

export const RECOMMENDED_COURSES: CourseItem[] = [
  {
    id: "course-1",
    title: "Sampling Techniques for Official Statistics",
    provider: "iGOT",
    duration: "2.5 hrs",
    level: "Beginner",
    image: "/assets/course_sampling.png",
    competency: "Survey Design & Sampling",
    summary: "Master unequal probability sampling, stratification schemes, and multistage clustering used in national sample surveys.",
    enrolledCount: "1,420 officers",
    rating: 4.9,
  },
  {
    id: "course-2",
    title: "Data Visualisation with Python",
    provider: "iGOT",
    duration: "3 hrs",
    level: "Intermediate",
    image: "/assets/course_python.png",
    competency: "Python & Computing",
    summary: "Create high-impact statistical figures, choropleth maps, and policy graphics using Matplotlib, Seaborn, and Plotly.",
    enrolledCount: "2,180 officers",
    rating: 4.8,
  },
  {
    id: "course-3",
    title: "Data Quality Frameworks in NSS",
    provider: "iGOT",
    duration: "2 hrs",
    level: "Beginner",
    image: "/assets/course_quality.png",
    competency: "Data Quality & Validation",
    summary: "Operationalize the UN National Quality Assurance Framework (UN-NQAF) across field enumeration and computerized editing.",
    enrolledCount: "980 officers",
    rating: 4.9,
  },
  {
    id: "course-4",
    title: "SDG Indicators and Monitoring",
    provider: "iGOT",
    duration: "2.5 hrs",
    level: "Intermediate",
    image: "/assets/course_sdg.png",
    competency: "Official Statistics & Macro Indicators",
    summary: "Deep dive into India's National Indicator Framework (NIF) for tracking 300+ Sustainable Development Goal indicators.",
    enrolledCount: "1,750 officers",
    rating: 4.7,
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

export interface AssessmentQuestion {
  id: number;
  domain: string;
  context: string;
  question: string;
  options: string[];
  correctIndex: number;
  officialCitation: string;
  pedagogicalRationale: string;
  competencyImpact: string;
}

export const MOCK_ASSESSMENT_QUESTIONS: AssessmentQuestion[] = [
  {
    id: 1,
    domain: "Survey Design & Sampling",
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
