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

export interface ProgressionStage {
  id: 'baseline' | 'current' | 'sssTarget' | 'issTarget';
  label: string;
  sublabel: string;
  stageName: string;
  date: string;
  overallScore: number;
  scores: Record<string, number>;
  summary: string;
  tag: string;
  statusBadge: string;
}

export interface DiagnosticInsightItem {
  axisKey: string;
  axisLabel: string;
  currentScore: number;
  targetScore: number;
  gapDelta: number;
  severity: 'critical' | 'moderate' | 'proficient';
  issueSummary: string;
  groundedSourceCitation: string;
  groundedSourceManual: string;
  recommendedAction: string;
  sampleQuestionSnippet: {
    context: string;
    question: string;
    keyConcept: string;
  };
  resolvingIgotCourseId: string;
  resolvingCourseTitle: string;
}

export const COMPETENCY_PROGRESSION_STAGES: ProgressionStage[] = [
  {
    id: 'baseline',
    label: 'Cadre Entry Baseline',
    sublabel: 'Oct 2024 Initial Diagnostic',
    stageName: 'Cadre Baseline',
    date: '15 Oct 2024',
    overallScore: 42,
    scores: {
      methods: 48,
      visualisation: 36,
      analysis: 45,
      computing: 24,
      quality: 44,
      design: 55,
    },
    summary: 'Entry-level induction baseline across SSS 2021 batch officers prior to targeted iGOT intervention.',
    tag: 'Baseline (42%)',
    statusBadge: 'Historical Baseline'
  },
  {
    id: 'current',
    label: 'Current Verified Profile',
    sublabel: 'March 2025 · 14 Proctored Records',
    stageName: 'Current Verified',
    date: 'Today (Active)',
    overallScore: 67,
    scores: {
      methods: 72,
      visualisation: 58,
      analysis: 69,
      computing: 41,
      quality: 62,
      design: 74,
    },
    summary: '+25% progression gained over 5 months through accredited MoSPI-NSSTA proctored diagnostics.',
    tag: 'Current Verified (67%)',
    statusBadge: 'Active Verified'
  },
  {
    id: 'sssTarget',
    label: 'SSS Cadre Benchmark',
    sublabel: 'Senior Statistical Officer Standard',
    stageName: 'SSS Benchmark',
    date: 'Cadre Standard 2025',
    overallScore: 80,
    scores: {
      methods: 80,
      visualisation: 75,
      analysis: 82,
      computing: 70,
      quality: 80,
      design: 85,
    },
    summary: 'Mandatory benchmark established by the National Statistical Commission for promotion to Senior Statistical Officer.',
    tag: 'SSS Cadre Target (80%)',
    statusBadge: 'Next Milestone (-13%)'
  },
  {
    id: 'issTarget',
    label: 'ISS Leadership Horizon',
    sublabel: 'Indian Statistical Service Standard',
    stageName: 'ISS Horizon',
    date: 'Leadership Standard',
    overallScore: 88,
    scores: {
      methods: 88,
      visualisation: 85,
      analysis: 90,
      computing: 82,
      quality: 90,
      design: 92,
    },
    summary: 'Advanced national sovereign policymaking threshold required for Assistant Director / Deputy Director appointments.',
    tag: 'ISS Horizon (88%)',
    statusBadge: 'Leadership Target (-21%)'
  },
];

export const DIAGNOSTIC_INSIGHTS: Record<string, DiagnosticInsightItem> = {
  computing: {
    axisKey: 'computing',
    axisLabel: 'Python & Computing',
    currentScore: 41,
    targetScore: 70,
    gapDelta: -29,
    severity: 'critical',
    issueSummary: 'Critical deficit in parsing fixed-width PLFS microdata records and automated multiplier expansion scripts.',
    groundedSourceCitation: 'MoSPI Computer Centre Technical Protocol §4.2: Automated Schedule 10.4 Extraction & Vectorized Validation',
    groundedSourceManual: 'MoSPI Computer Centre Technical Protocol 2024',
    recommendedAction: 'Complete 3-hour iGOT accredited lab on Vectorized Pandas Parsers and submit verified test pipeline.',
    sampleQuestionSnippet: {
      context: 'In PLFS microdata fixed-width format, Schedule 10.4 contains sub-sample 1 and sub-sample 2 records with separate multiplier weights.',
      question: 'Which vectorized method correctly derives combined annual household estimates without row-by-row iteration bottlenecks?',
      keyConcept: 'Vectorized multiplication & groupby aggregation using NumPy/Polars over fixed-width text buffer.'
    },
    resolvingIgotCourseId: 'iGOT-CRS-9104',
    resolvingCourseTitle: 'Data Visualisation & Processing with Python'
  },
  quality: {
    axisKey: 'quality',
    axisLabel: 'Data Quality & Validation',
    currentScore: 62,
    targetScore: 80,
    gapDelta: -18,
    severity: 'moderate',
    issueSummary: 'Gap in statistical disclosure control (SDC) implementation, specifically primary and complementary secondary cell suppression.',
    groundedSourceCitation: 'UN-NQAF Principle 4 (Statistical Confidentiality) & MoSPI Microdata Anonymization Protocol 2024',
    groundedSourceManual: 'UN National Quality Assurance Framework (UN-NQAF)',
    recommendedAction: 'Take Proctored Assessment on Cell Suppression (n < 3) and re-interview audit metrics.',
    sampleQuestionSnippet: {
      context: 'When releasing district-level tabulations from the 80th Round, certain marginal cells contain sample counts of n=2.',
      question: 'What complementary suppression rule must be enforced to prevent algebraic deduction of confidential respondent values?',
      keyConcept: 'Secondary cell suppression on row and column marginal margins under linear programming constraints.'
    },
    resolvingIgotCourseId: 'iGOT-CRS-6420',
    resolvingCourseTitle: 'Data Quality Frameworks in NSS'
  },
  methods: {
    axisKey: 'methods',
    axisLabel: 'Statistical Methods',
    currentScore: 72,
    targetScore: 80,
    gapDelta: -8,
    severity: 'moderate',
    issueSummary: 'Variance estimation under complex multistage designs requires balanced repeated replication (BRR) calibration.',
    groundedSourceCitation: 'MoSPI Technical Advisory Committee Report: Kish Design Effect (DEFF = 1 + (b - 1)ρ)',
    groundedSourceManual: 'MoSPI Technical Advisory Committee on Sampling',
    recommendedAction: 'Verify understanding of intra-cluster correlation (roh) in urban enumeration blocks.',
    sampleQuestionSnippet: {
      context: 'Under fixed budgetary constraints, urban strata show high intra-class correlation (roh > 0.35) among sampled households.',
      question: 'How should first-stage units (FSUs) and ultimate stage units (USUs) be reallocated to minimize estimate variance?',
      keyConcept: 'Increase sampled FSUs while decreasing USUs per cluster to mitigate severe cluster design effect.'
    },
    resolvingIgotCourseId: 'iGOT-CRS-8841',
    resolvingCourseTitle: 'Sampling Techniques for Official Statistics'
  },
  visualisation: {
    axisKey: 'visualisation',
    axisLabel: 'Visualisation',
    currentScore: 58,
    targetScore: 75,
    gapDelta: -17,
    severity: 'moderate',
    issueSummary: 'Deficiency in geospatial thematic mapping (GIS shapefiles) and cabinet-ready statistical executive infographics.',
    groundedSourceCitation: 'MoSPI Dissemination Guidelines for Cabinet Submissions & NIF Indicator Mapping',
    groundedSourceManual: 'National Indicator Framework Dissemination Standard',
    recommendedAction: 'Study choropleth color scale conventions and geospatial administrative boundary projection rules.',
    sampleQuestionSnippet: {
      context: 'Cabinet briefing requires district-level poverty rate distribution visualization comparing Census 2011 to PLFS 2024.',
      question: 'Which visual mapping classification scheme preserves skewness while preventing misleading outlier representation?',
      keyConcept: 'Jenks Natural Breaks optimization vs equal interval binning for socio-economic indicators.'
    },
    resolvingIgotCourseId: 'iGOT-CRS-9104',
    resolvingCourseTitle: 'Data Visualisation & Processing with Python'
  },
  analysis: {
    axisKey: 'analysis',
    axisLabel: 'Data Analysis',
    currentScore: 69,
    targetScore: 82,
    gapDelta: -13,
    severity: 'moderate',
    issueSummary: 'Advanced seasonal adjustment and time-series decomposition for Index of Industrial Production (IIP) and CPI series.',
    groundedSourceCitation: 'National Accounts Statistics 2024: Sources & Methods (Section 3.4: X-13ARIMA-SEATS Adjustment)',
    groundedSourceManual: 'National Accounts Statistics: Sources and Methods',
    recommendedAction: 'Complete proctored module on trading-day and festival effects adjustment in Indian time-series.',
    sampleQuestionSnippet: {
      context: 'The monthly IIP manufacturing series exhibits sharp shifting peaks due to the variable calendar timing of Diwali/Dussehra.',
      question: 'Which statistical decomposition protocol separates variable festival effects from underlying core industrial momentum?',
      keyConcept: 'RegARIMA calendar intervention modeling with country-specific holiday regressors.'
    },
    resolvingIgotCourseId: 'iGOT-CRS-7552',
    resolvingCourseTitle: 'SDG Indicators and Monitoring'
  },
  design: {
    axisKey: 'design',
    axisLabel: 'Survey Design',
    currentScore: 74,
    targetScore: 85,
    gapDelta: -11,
    severity: 'proficient',
    issueSummary: 'Strong proficiency in Urban Frame Survey (UFS) and CAPI logic validation; ready for Level 4 Lead Designer certification.',
    groundedSourceCitation: 'MoSPI Field Operations Division Survey Protocol (Vol 1, Section 2.4: FSU Allocation Rules)',
    groundedSourceManual: 'NSS Field Operations Division Survey Protocol',
    recommendedAction: 'Prepare for NSSTA Lead Survey Architect proctored board defense to attain FRAC Level 4.',
    sampleQuestionSnippet: {
      context: 'Designing the sample allocation for the upcoming Household Consumption Expenditure Survey across 36 States/UTs.',
      question: 'What allocation formula guarantees equal precision for both state-level rural and urban aggregate estimates?',
      keyConcept: 'Modified Neyman optimal allocation proportional to population times standard deviation of consumption expenditure.'
    },
    resolvingIgotCourseId: 'iGOT-CRS-8841',
    resolvingCourseTitle: 'Sampling Techniques for Official Statistics'
  }
};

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
    proctorName: "AI Proctor + NSSTA Remote Auditor #04",
    verificationHash: "0x8f2a9c41b8e4e7d12a99c01f3e78bc91124d9e03",
    status: "Verified",
    citation: "MoSPI FOD Field Instructions PLFS Section 2.4",
    certificateId: "NSSTA-EV-2025-0842-A",
    competencyImpact: "+14% towards FRAC Level 4 Sampling Mastery"
  },
  {
    id: "ev-102",
    title: "NSS Multiplier Derivation & Variance Under Complex Design",
    assessmentDomain: "Core Methodology",
    score: 88,
    proctoredDate: "28 Jan 2025 · 15:45 IST",
    proctorName: "Mission Karmayogi Automated Diagnostic Engine",
    verificationHash: "0x3d1e7b89f2a00c6114eb9104bc129e47aa831b20",
    status: "Verified",
    citation: "Estimation Procedure for Household Surveys (Section 6.2)",
    certificateId: "NSSTA-EV-2025-0842-B",
    competencyImpact: "+9% towards SSS-to-ISS Benchmark Target"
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
    competencyImpact: "Certified Level 3 Quality Auditor Credential"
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

