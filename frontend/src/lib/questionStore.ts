import { AssessmentQuestion, QuestionDifficulty } from '@/types';

export const SERVER_QUESTION_BANK: AssessmentQuestion[] = [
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

export function getQuestionById(id: number): AssessmentQuestion | undefined {
  return SERVER_QUESTION_BANK.find(q => q.id === id);
}

export function getQuestionsBySkill(skillKey: string): AssessmentQuestion[] {
  return SERVER_QUESTION_BANK.filter(q => q.skillKey === skillKey);
}

export function getQuestionByDifficulty(skillKey: string, difficulty: QuestionDifficulty): AssessmentQuestion {
  const matches = SERVER_QUESTION_BANK.filter(q => q.skillKey === skillKey && q.difficulty === difficulty);
  if (matches.length > 0) return matches[0];
  const fallback = SERVER_QUESTION_BANK.filter(q => q.skillKey === skillKey);
  return fallback[0] || SERVER_QUESTION_BANK[0];
}
