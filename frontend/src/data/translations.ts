export type Language = 'en' | 'hi' | 'mr';

export interface Translations {
  // Navigation & Branding
  overview: string;
  myCompetencies: string;
  assessments: string;
  myLearning: string;
  igotCourses: string;
  assessmentResults: string;
  progress: string;
  questionGenerator: string;
  askVidyaDhara: string;
  aiTools: string;
  nationalMission: string;
  slogan: string;
  govIndia: string;
  backToOverview: string;
  
  // Header
  searchPlaceholder: string;
  notificationsTitle: string;
  markAllRead: string;
  verifiedOfficer: string;
  cadre: string;
  karmayogiId: string;
  employeeId: string;
  division: string;
  ministry: string;
  station: string;

  // Dashboard / Hero
  welcomeBack: string;
  portalSubtitle: string;
  overallProficiency: string;
  targetRoleReadiness: string;
  hoursLearned: string;
  nationalRank: string;
  proctoredVerified: string;
  activeModule: string;

  // Competencies
  competencyModelTitle: string;
  competencyModelSub: string;
  exploreAllCompetencies: string;
  priorityGrowthAreas: string;
  surveyMethodology: string;
  dataAnalytics: string;
  nationalAccounts: string;
  officialStatistics: string;
  cadreBenchmark: string;
  targetBenchmark: string;
  subskills: string;
  currentLevel: string;

  // Learning Path
  learningPathTitle: string;
  learningPathSub: string;
  viewFullPlan: string;
  continueJourney: string;
  startModule: string;
  phase: string;
  modules: string;
  hours: string;

  // Courses & Actions
  recommendedCoursesTitle: string;
  recommendedCoursesSub: string;
  nextRecommendedAction: string;
  actionRequired: string;
  todaysPriority: string;
  takeAssessment: string;
  startLearning: string;
  viewAll: string;
  enrollNow: string;
  enrolled: string;
  karmaPoints: string;
  levelBeginner: string;
  levelIntermediate: string;
  levelAdvanced: string;

  // AI Assistant
  statisticalAssistant: string;
  floatingPrompt: string;
  typeMessage: string;
  askAssistant: string;

  // Assessments Screen Architecture
  assessmentCenter: string;
  assessmentCenterSub: string;
  takeAssessmentTab: string;
  myResultsTab: string;
  recommendedTrainingTab: string;
  progressTab: string;
  aiQuestionSource: string;
  adaptiveAssessment: string;
  instantEvaluation: string;
  explanationsFeedback: string;
  overallCompetencyScore: string;
  competencyWiseScores: string;
  skillGaps: string;
  strengths: string;
  igotCourseModules: string;
  nsstaTpacProgrammes: string;
  beforeVsAfter: string;
  reassessmentCTA: string;
  question: string;
  of: string;
  timeRemaining: string;
  submitAnswer: string;
  nextQuestion: string;
  previousQuestion: string;
  scoreSummary: string;
  passed: string;
  needsImprovement: string;
  retakeAssessment: string;

  // Evidence / Results Screen
  assessmentResultsTitle: string;
  assessmentResultsSub: string;
  downloadCertificate: string;
  verifiedAuditTrail: string;
  score: string;
  dateCompleted: string;

  // Progress Screen
  progressAnalyticsTitle: string;
  progressAnalyticsSub: string;
  monthlyLearningHours: string;
  competencyGrowthTrend: string;
  milestonesAchieved: string;

  // Question Generator / PDF Lab
  pdfLabTitle: string;
  pdfLabSub: string;
  uploadDocument: string;
  generateQuestions: string;
  questionType: string;
  mcqCount: string;
  generatedQuiz: string;

  // Common UI
  completed: string;
  inProgress: string;
  growthNeeded: string;
  filterBy: string;
  sortBy: string;
  all: string;
}

export const TRANSLATIONS: Record<Language, Translations> = {
  en: {
    overview: "Overview",
    myCompetencies: "My Competencies",
    assessments: "Assessments",
    myLearning: "My Learning",
    igotCourses: "iGOT Courses",
    assessmentResults: "Assessment Results",
    progress: "Progress",
    questionGenerator: "Question Generator",
    askVidyaDhara: "Ask VidyaDhara",
    aiTools: "AI Tools",
    nationalMission: "National Mission",
    slogan: "Better Data, Brighter Bharat",
    govIndia: "Government of India · MoSPI",
    backToOverview: "Back to Overview",

    searchPlaceholder: "Search competencies, courses, or topics...",
    notificationsTitle: "Notifications",
    markAllRead: "Mark all read",
    verifiedOfficer: "Verified Officer",
    cadre: "Subordinate Statistical Service (SSS)",
    karmayogiId: "KMY-GOV-992147",
    employeeId: "MOSPI-SSS-2021-0842",
    division: "Field Operations Division (FOD), NSSO",
    ministry: "Ministry of Statistics & Programme Implementation",
    station: "Regional Office, New Delhi",

    welcomeBack: "Welcome back,",
    portalSubtitle: "National Statistical Learning & Competency Portal · MoSPI",
    overallProficiency: "Overall Proficiency",
    targetRoleReadiness: "Target Role Readiness",
    hoursLearned: "Hours Learned",
    nationalRank: "National Rank",
    proctoredVerified: "Proctored Verified",
    activeModule: "Active Module: NSS Multi-stage Sampling & Survey Design",

    competencyModelTitle: "My Competency Model",
    competencyModelSub: "Interactive 4-axis framework mapped to MoSPI cadre rules",
    exploreAllCompetencies: "Explore All Competencies",
    priorityGrowthAreas: "Priority Growth Areas",
    surveyMethodology: "Survey Methodology",
    dataAnalytics: "Data Analytics & AI",
    nationalAccounts: "National Accounts & CPI",
    officialStatistics: "Official Statistics Admin",
    cadreBenchmark: "Cadre Benchmark",
    targetBenchmark: "Target Benchmark",
    subskills: "Sub-skills & Competencies",
    currentLevel: "Current Level",

    learningPathTitle: "My Learning Path",
    learningPathSub: "4 training phases tailored for your cadre progression",
    viewFullPlan: "View full learning plan →",
    continueJourney: "Continue Journey",
    startModule: "Start Module",
    phase: "Phase",
    modules: "Modules",
    hours: "Hours",

    recommendedCoursesTitle: "Recommended iGOT Courses",
    recommendedCoursesSub: "Courses aligned with cadre training requirements",
    nextRecommendedAction: "Next Recommended Action",
    actionRequired: "Action Required",
    todaysPriority: "Today's Priority",
    takeAssessment: "Take Assessment",
    startLearning: "Start Learning",
    viewAll: "View All",
    enrollNow: "Enroll Now",
    enrolled: "Enrolled",
    karmaPoints: "Karma Points",
    levelBeginner: "Beginner",
    levelIntermediate: "Intermediate",
    levelAdvanced: "Advanced",

    statisticalAssistant: "VidyaDhara AI Assistant",
    floatingPrompt: "Have a question on NSS sampling, CPI formulas, or Python microdata? Ask VidyaDhara — your statistical assistant.",
    typeMessage: "Ask a statistical question...",
    askAssistant: "Ask VidyaDhara",

    assessmentCenter: "Assessments & Skill Verification",
    assessmentCenterSub: "Proctored statistical evaluations for cadre advancement",
    takeAssessmentTab: "Take Assessment",
    myResultsTab: "My Results",
    recommendedTrainingTab: "Recommended Training",
    progressTab: "Progress",
    aiQuestionSource: "AI-generated / Existing Questions",
    adaptiveAssessment: "Adaptive Assessment",
    instantEvaluation: "Instant Evaluation",
    explanationsFeedback: "Explanations + Feedback",
    overallCompetencyScore: "Overall Competency Score",
    competencyWiseScores: "Competency-wise Scores",
    skillGaps: "Skill Gaps",
    strengths: "Strengths",
    igotCourseModules: "iGOT Course Modules",
    nsstaTpacProgrammes: "NSSTA TPAC Programmes",
    beforeVsAfter: "Before vs After",
    reassessmentCTA: "Take Reassessment",
    question: "Question",
    of: "of",
    timeRemaining: "Time Remaining",
    submitAnswer: "Submit Answer",
    nextQuestion: "Next Question",
    previousQuestion: "Previous Question",
    scoreSummary: "Score Summary",
    passed: "Passed",
    needsImprovement: "Needs Improvement",
    retakeAssessment: "Retake Assessment",

    assessmentResultsTitle: "Assessment Results & Verifiable Credentials",
    assessmentResultsSub: "Official transcript and proctored evaluation audit log",
    downloadCertificate: "Download Certificate (PDF)",
    verifiedAuditTrail: "Verified Cryptographic Audit Trail",
    score: "Score",
    dateCompleted: "Date Completed",

    progressAnalyticsTitle: "Progress & Growth Analytics",
    progressAnalyticsSub: "Longitudinal competency elevation and milestone tracking",
    monthlyLearningHours: "Monthly Learning Hours",
    competencyGrowthTrend: "Competency Growth Trend",
    milestonesAchieved: "Milestones Achieved",

    pdfLabTitle: "AI Question & Assessment Generator",
    pdfLabSub: "Generate proctored MCQs instantly from MoSPI survey manuals and PDFs",
    uploadDocument: "Upload Survey Manual (PDF)",
    generateQuestions: "Generate Questions",
    questionType: "Question Type",
    mcqCount: "Number of Questions",
    generatedQuiz: "Generated Assessment Quiz",

    completed: "Completed",
    inProgress: "In Progress",
    growthNeeded: "Growth Needed",
    filterBy: "Filter by",
    sortBy: "Sort by",
    all: "All",
  },
  hi: {
    overview: "अवलोकन",
    myCompetencies: "मेरी क्षमताएं",
    assessments: "मूल्यांकन",
    myLearning: "मेरा शिक्षण",
    igotCourses: "iGOT पाठ्यक्रम",
    assessmentResults: "मूल्यांकन परिणाम",
    progress: "प्रगति",
    questionGenerator: "प्रश्न जनरेटर",
    askVidyaDhara: "विद्याधारा से पूछें",
    aiTools: "एआई उपकरण",
    nationalMission: "राष्ट्रीय मिशन",
    slogan: "बेहतर डेटा, उज्जवल भारत",
    govIndia: "भारत सरकार · एमओएसपीआई",
    backToOverview: "अवलोकन पर वापस जाएं",

    searchPlaceholder: "क्षमताएं, पाठ्यक्रम या विषय खोजें...",
    notificationsTitle: "सूचनाएं",
    markAllRead: "सभी पढ़ा हुआ चिह्नित करें",
    verifiedOfficer: "सत्यापित अधिकारी",
    cadre: "अधीनस्थ सांख्यिकी सेवा (एसएसएस)",
    karmayogiId: "KMY-GOV-992147",
    employeeId: "MOSPI-SSS-2021-0842",
    division: "क्षेत्र परिचालन प्रभाग (एफओडी), एनएसएसओ",
    ministry: "सांख्यिकी और कार्यक्रम कार्यान्वयन मंत्रालय",
    station: "क्षेत्रीय कार्यालय, नई दिल्ली",

    welcomeBack: "पुनः स्वागत है,",
    portalSubtitle: "राष्ट्रीय सांख्यिकी शिक्षण एवं क्षमता पोर्टल · एमओएसपीआई",
    overallProficiency: "समग्र दक्षता",
    targetRoleReadiness: "लक्ष्य भूमिका तत्परता",
    hoursLearned: "सीखे गए घंटे",
    nationalRank: "राष्ट्रीय रैंक",
    proctoredVerified: "प्रोक्टर्ड सत्यापित",
    activeModule: "सक्रिय मॉड्यूल: एनएसएस बहु-स्तरीय नमूनाकरण और सर्वेक्षण डिजाइन",

    competencyModelTitle: "मेरा क्षमता मॉडल",
    competencyModelSub: "एमओएसपीआई कैडर नियमों से मैप किया गया 4-अक्ष ढांचा",
    exploreAllCompetencies: "सभी क्षमताओं का अन्वेषण करें",
    priorityGrowthAreas: "प्राथमिकता विकास क्षेत्र",
    surveyMethodology: "सर्वेक्षण कार्यप्रणाली",
    dataAnalytics: "डेटा एनालिटिक्स और एआई",
    nationalAccounts: "राष्ट्रीय खाते और सीपीआई",
    officialStatistics: "आधिकारिक सांख्यिकी प्रशासन",
    cadreBenchmark: "कैडर बेंचमार्क",
    targetBenchmark: "लक्ष्य बेंचमार्क",
    subskills: "उप-कौशल और क्षमताएं",
    currentLevel: "वर्तमान स्तर",

    learningPathTitle: "मेरा शिक्षण पथ",
    learningPathSub: "आपकी कैडर प्रगति के लिए तैयार 4 शिक्षण चरण",
    viewFullPlan: "पूरा शिक्षण प्लान देखें →",
    continueJourney: "यात्रा जारी रखें",
    startModule: "मॉड्यूल शुरू करें",
    phase: "चरण",
    modules: "मॉड्यूल",
    hours: "घंटे",

    recommendedCoursesTitle: "अनुशंसित iGOT पाठ्यक्रम",
    recommendedCoursesSub: "कैडर प्रशिक्षण आवश्यकताओं के अनुरूप पाठ्यक्रम",
    nextRecommendedAction: "अगली अनुशंसित कार्रवाई",
    actionRequired: "कार्रवाई आवश्यक",
    todaysPriority: "आज की प्राथमिकता",
    takeAssessment: "मूल्यांकन दें",
    startLearning: "शिक्षण शुरू करें",
    viewAll: "सभी देखें",
    enrollNow: "अभी नामांकित करें",
    enrolled: "नामांकित",
    karmaPoints: "कर्म अंक",
    levelBeginner: "शुरुआती",
    levelIntermediate: "मध्यम",
    levelAdvanced: "उन्नत",

    statisticalAssistant: "विद्याधारा एआई सहायक",
    floatingPrompt: "एनएसएस नमूनाकरण या सीपीआई सूत्रों पर कोई प्रश्न है? विद्याधारा से पूछें — आपकी सांख्यिकी सहायक।",
    typeMessage: "सांख्यिकीय प्रश्न पूछें...",
    askAssistant: "विद्याधारा से पूछें",

    assessmentCenter: "मूल्यांकन और कौशल सत्यापन",
    assessmentCenterSub: "कैडर उन्नति के लिए प्रोक्टर्ड सांख्यिकीय मूल्यांकन",
    takeAssessmentTab: "मूल्यांकन दें",
    myResultsTab: "मेरे परिणाम",
    recommendedTrainingTab: "अनुशंसित प्रशिक्षण",
    progressTab: "प्रगति",
    aiQuestionSource: "एआई-जनरेटेड / मौजूदा प्रश्न",
    adaptiveAssessment: "अनुकूली मूल्यांकन",
    instantEvaluation: "तत्काल मूल्यांकन",
    explanationsFeedback: "स्पष्टीकरण + प्रतिक्रिया",
    overallCompetencyScore: "समग्र दक्षता अंक",
    competencyWiseScores: "क्षमता-वार अंक",
    skillGaps: "कौशल अंतराल",
    strengths: "सामर्थ्य और शक्तियां",
    igotCourseModules: "iGOT पाठ्यकम मॉड्यूल",
    nsstaTpacProgrammes: "NSSTA TPAC कार्यक्रम",
    beforeVsAfter: "पहले बनाम बाद में",
    reassessmentCTA: "पुनः मूल्यांकन दें",
    question: "प्रश्न",
    of: "का",
    timeRemaining: "शेष समय",
    submitAnswer: "उत्तर जमा करें",
    nextQuestion: "अगला प्रश्न",
    previousQuestion: "पिछला प्रश्न",
    scoreSummary: "अंक सारांश",
    passed: "उत्तीर्ण",
    needsImprovement: "सुधार की आवश्यकता है",
    retakeAssessment: "पुनः मूल्यांकन दें",

    assessmentResultsTitle: "मूल्यांकन परिणाम और सत्यापित प्रमाण पत्र",
    assessmentResultsSub: "आधिकारिक टेप और प्रोक्टर्ड मूल्यांकन ऑडिट लॉग",
    downloadCertificate: "प्रमाणपत्र डाउनलोड करें (पीडीएफ)",
    verifiedAuditTrail: "सत्यापित क्रिप्टोग्राफिक ऑडिट ट्रेल",
    score: "अंक",
    dateCompleted: "पूरा होने की तिथि",

    progressAnalyticsTitle: "प्रगति और विकास विश्लेषण",
    progressAnalyticsSub: "दीर्घकालिक क्षमता उन्नति और मील के पत्थर का विवरण",
    monthlyLearningHours: "मासिक शिक्षण घंटे",
    competencyGrowthTrend: "क्षमता वृद्धि प्रवृत्ति",
    milestonesAchieved: "प्राप्त मील के पत्थर",

    pdfLabTitle: "एआई प्रश्न और मूल्यांकन जनरेटर",
    pdfLabSub: "एमओएसपीआई सर्वेक्षण नियमावली और पीडीएफ से तुरंत एमसीक्यू उत्पन्न करें",
    uploadDocument: "सर्वेक्षण नियमावली अपलोड करें (पीडीएफ)",
    generateQuestions: "प्रश्न उत्पन्न करें",
    questionType: "प्रश्न का प्रकार",
    mcqCount: "प्रश्नों की संख्या",
    generatedQuiz: "उत्पन्न मूल्यांकन प्रश्नोत्तरी",

    completed: "पूरा हुआ",
    inProgress: "प्रगति में",
    growthNeeded: "विकास की आवश्यकता",
    filterBy: "फ़िल्टर करें",
    sortBy: "क्रमानुसार",
    all: "सभी",
  },
  mr: {
    overview: "विहंगावलोकन",
    myCompetencies: "माझी कौशल्ये",
    assessments: "मूल्यमापन",
    myLearning: "माझे शिक्षण",
    igotCourses: "iGOT अभ्यासक्रम",
    assessmentResults: "मूल्यमापन निकाल",
    progress: "प्रगती",
    questionGenerator: "प्रश्न निर्मिती",
    askVidyaDhara: "विद्याधाराला विचारा",
    aiTools: "एआय साधने",
    nationalMission: "राष्ट्रीय अभियान",
    slogan: "उत्कृष्ट डेटा, उज्ज्वल भारत",
    govIndia: "भारत सरकार · मोस्पी",
    backToOverview: "विहंगावलोकन वर परत जा",

    searchPlaceholder: "कौशल्ये, अभ्यासक्रम किंवा विषय शोधा...",
    notificationsTitle: "सूचना",
    markAllRead: "सर्व वाचलेले म्हणून चिन्हांकित करा",
    verifiedOfficer: "सत्यापित अधिकारी",
    cadre: "दुय्यम सांख्यिकी सेवा (एसएसएस)",
    karmayogiId: "KMY-GOV-992147",
    employeeId: "MOSPI-SSS-2021-0842",
    division: "क्षेत्रीय कामकाज विभाग (एफओडी), एनएसएसओ",
    ministry: "सांख्यिकी आणि कार्यक्रम अंमलबजावणी मंत्रालय",
    station: "प्रादेशिक कार्यालय, नवी दिल्ली",

    welcomeBack: "पुन्हा स्वागत आहे,",
    portalSubtitle: "राष्ट्रीय सांख्यिकी शिक्षण व कौशल्य पोर्टल · मोस्पी",
    overallProficiency: "एकूण कौशल्य",
    targetRoleReadiness: "लक्ष्य भूमिका सज्जता",
    hoursLearned: "शिकलेले तास",
    nationalRank: "राष्ट्रीय रँक",
    proctoredVerified: "प्रोक्टर्ड सत्यापित",
    activeModule: "सक्रिय मॉड्यूल: एनएसएस बहु-स्तरीय नमुने आणि सर्वेक्षण रचना",

    competencyModelTitle: "माझे कौशल्य मॉडेल",
    competencyModelSub: "मोस्पी कॅडर नियमांशी मॅप केलेली ४-अक्ष रचना",
    exploreAllCompetencies: "सर्व कौशल्यांचा शोध घ्या",
    priorityGrowthAreas: "प्राधान्य विकास क्षेत्रे",
    surveyMethodology: "सर्वेक्षण पद्धती",
    dataAnalytics: "डेटा ॲनालिटिक्स आणि एआय",
    nationalAccounts: "राष्ट्रीय खाती आणि सीपीआई",
    officialStatistics: "अधिकृत सांख्यिकी प्रशासन",
    cadreBenchmark: "कॅडर बेंचमार्क",
    targetBenchmark: "लक्ष्य बेंचमार्क",
    subskills: "उप-कौशल्ये आणि क्षमता",
    currentLevel: "सध्याची पातळी",

    learningPathTitle: "माझा शिक्षण मार्ग",
    learningPathSub: "तुमच्या कॅडर प्रगतीसाठी बनवलेले ४ शिक्षण टप्पे",
    viewFullPlan: "पूर्ण शिक्षण योजना पहा →",
    continueJourney: "प्रवास सुरू ठेवा",
    startModule: "मॉड्यूल सुरू करा",
    phase: "टप्पा",
    modules: "मॉड्यूल",
    hours: "तास",

    recommendedCoursesTitle: "शिफारस केलेले iGOT अभ्यासक्रम",
    recommendedCoursesSub: "कॅडर प्रशिक्षण गरजांनुसार अभ्यासक्रम",
    nextRecommendedAction: "पुढील शिफारस केलेली कृती",
    actionRequired: "कृती आवश्यक",
    todaysPriority: "आजचे प्राधान्य",
    takeAssessment: "मूल्यमापन द्या",
    startLearning: "शिक्षण सुरू करा",
    viewAll: "सर्व पहा",
    enrollNow: "आता प्रवेश घ्या",
    enrolled: "प्रवेश घेतला",
    karmaPoints: "कर्म गुण",
    levelBeginner: "नवशिक्या",
    levelIntermediate: "मध्यम",
    levelAdvanced: "प्रगत",

    statisticalAssistant: "विद्याधारा एआय सहाय्यक",
    floatingPrompt: "एनएसएस नमुने किंवा सीपीआई सूत्रांवर काही प्रश्न आहे का? विद्याधाराला विचारा — आपली सांख्यिकी सहाय्यक.",
    typeMessage: "सांख्यिकी प्रश्न विचारा...",
    askAssistant: "विद्याधाराला विचारा",

    assessmentCenter: "मूल्यमापन आणि कौशल्य पडताळणी",
    assessmentCenterSub: "कॅडर पदोन्नतीसाठी प्रोक्टर्ड सांख्यिकी मूल्यमापन",
    takeAssessmentTab: "मूल्यमापन द्या",
    myResultsTab: "माझे निकाल",
    recommendedTrainingTab: "शिफारस केलेले प्रशिक्षण",
    progressTab: "प्रगती",
    aiQuestionSource: "एआय-निर्मित / हयात असलेले प्रश्न",
    adaptiveAssessment: "अनुकूल मूल्यमापन",
    instantEvaluation: "त्वरित मूल्यांकन",
    explanationsFeedback: "स्पष्टीकरण + अभिप्राय",
    overallCompetencyScore: "एकूण कौशल्य गुण",
    competencyWiseScores: "कौशल्यनिहाय निकाल",
    skillGaps: "कौशल्य तफावत",
    strengths: "कौशल्य सामर्थ्य",
    igotCourseModules: "iGOT अभ्यासक्रम मॉड्यूल",
    nsstaTpacProgrammes: "NSSTA TPAC कार्यक्रम",
    beforeVsAfter: "पूर्वी विरुद्ध नंतर",
    reassessmentCTA: "पुन्हा मूल्यमापन द्या",
    question: "प्रश्न",
    of: "पैकी",
    timeRemaining: "उरलेला वेळ",
    submitAnswer: "उत्तर सादर करा",
    nextQuestion: "पुढील प्रश्न",
    previousQuestion: "मागील प्रश्न",
    scoreSummary: "गुण सारांश",
    passed: "उत्तीर्ण",
    needsImprovement: "सुधारणेची गरज आहे",
    retakeAssessment: "पुन्हा मूल्यमापन द्या",

    assessmentResultsTitle: "मूल्यमापन निकाल आणि सत्यापित प्रमाणपत्रे",
    assessmentResultsSub: "अधिकृत ट्रान्सक्रिप्ट आणि प्रोक्टर्ड मूल्यांकन ऑडिट लॉग",
    downloadCertificate: "प्रमाणपत्र डाउनलोड करा (पीडीएफ)",
    verifiedAuditTrail: "सत्यापित क्रिप्टोग्राफिक ऑडिट ट्रेल",
    score: "गुण",
    dateCompleted: "पूर्ण झाल्याची तारीख",

    progressAnalyticsTitle: "प्रगती आणि विकास विश्लेषण",
    progressAnalyticsSub: "दीर्घकालीन कौशल्य वाढ आणि टप्प्यांचे विवरण",
    monthlyLearningHours: "मासिक शिक्षण तास",
    competencyGrowthTrend: "कौशल्य वाढ कल",
    milestonesAchieved: "प्राप्त केलेले टप्पे",

    pdfLabTitle: "एआय प्रश्न आणि मूल्यमापन निर्मिती",
    pdfLabSub: "मोस्पी सर्वेक्षण मार्गदर्शक आणि पीडीएफ वरून त्वरित एमसीक्यू तयार करा",
    uploadDocument: "सर्वेक्षण मार्गदर्शक अपलोड करा (पीडीएफ)",
    generateQuestions: "प्रश्न तयार करा",
    questionType: "प्रश्नाचा प्रकार",
    mcqCount: "प्रश्नांची संख्या",
    generatedQuiz: "तयार केलेली मूल्यमापन चाचणी",

    completed: "पूर्ण झाले",
    inProgress: "प्रगतीपथावर",
    growthNeeded: "वाढीची गरज",
    filterBy: "फिल्टर करा",
    sortBy: "क्रमानुसार",
    all: "सर्व",
  }
};
