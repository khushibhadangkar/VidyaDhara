export type Language = 
  | 'en' 
  | 'hi' 
  | 'mr' 
  | 'bn' 
  | 'ta' 
  | 'te' 
  | 'gu' 
  | 'kn' 
  | 'ml' 
  | 'pa' 
  | 'or' 
  | 'ur' 
  | string;

export interface LanguageOption {
  code: string;
  name: string;
  native: string;
  short: string;
}

export const SUPPORTED_LANGUAGES: LanguageOption[] = [
  { code: 'en', name: 'English', native: 'English', short: 'EN' },
  { code: 'hi', name: 'Hindi', native: 'हिन्दी', short: 'हि' },
  { code: 'mr', name: 'Marathi', native: 'मराठी', short: 'म' },
  { code: 'bn', name: 'Bengali', native: 'বাংলা', short: 'বা' },
  { code: 'ta', name: 'Tamil', native: 'தமிழ்', short: 'த' },
  { code: 'te', name: 'Telugu', native: 'తెలుగు', short: 'తె' },
  { code: 'gu', name: 'Gujarati', native: 'ગુજરાતી', short: 'ગુ' },
  { code: 'kn', name: 'Kannada', native: 'ಕನ್ನಡ', short: 'ಕ' },
  { code: 'ml', name: 'Malayalam', native: 'മലയാളം', short: 'മ' },
  { code: 'pa', name: 'Punjabi', native: 'ਪੰਜਾਬੀ', short: 'ਪं' },
  { code: 'or', name: 'Odia', native: 'ଓଡ଼ିଆ', short: 'ଓ' },
  { code: 'ur', name: 'Urdu', native: 'اردو', short: 'ار' },
];

export interface Translations {
  [key: string]: string;
  // Navigation & Branding
  overview: string;
  myCompetencies: string;
  assessments: string;
  myLearning: string;
  igotCourses: string;
  assessmentResults: string;
  progress: string;
  competencyLifecycle: string;
  competencyLifecycleSub: string;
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
    myCompetencies: "My Skills",
    assessments: "Assessments",
    myLearning: "Personalized Courses",
    igotCourses: "iGOT Courses",
    assessmentResults: "Test Results",
    progress: "My Progress",
    competencyLifecycle: "Competency Lifecycle",
    competencyLifecycleSub: "7-Stage Continuous Learning-to-Performance Pipeline",
    questionGenerator: "Document Lab",
    askVidyaDhara: "Ask AI Assistant",
    aiTools: "AI Tools",
    nationalMission: "Mission Karmayogi",
    slogan: "Better Data, Brighter Bharat",
    govIndia: "Government of India · MoSPI",
    backToOverview: "Back to Dashboard",

    searchPlaceholder: "Search skills, courses, or topics...",
    notificationsTitle: "Notifications",
    markAllRead: "Mark all as read",
    verifiedOfficer: "Verified Officer",
    cadre: "Subordinate Statistical Service (SSS)",
    karmayogiId: "KMY-GOV-992147",
    employeeId: "MOSPI-SSS-2021-0842",
    division: "Field Operations Division (FOD), NSSO",
    ministry: "Ministry of Statistics & Programme Implementation",
    station: "Regional Office, New Delhi",

    welcomeBack: "Welcome back,",
    portalSubtitle: "Statistical Learning & Skill Development Portal · MoSPI",
    overallProficiency: "Overall Skill Score",
    targetRoleReadiness: "Job Role Readiness",
    hoursLearned: "Learning Hours",
    nationalRank: "National Rank",
    proctoredVerified: "Verified Test",
    activeModule: "Current Course: Sampling & Survey Design",

    competencyModelTitle: "My Skill Profile",
    competencyModelSub: "Your skill levels compared to official job targets",
    exploreAllCompetencies: "View All Skills",
    priorityGrowthAreas: "Areas to Improve",
    surveyMethodology: "Survey Methods",
    dataAnalytics: "Data Analysis & AI",
    nationalAccounts: "National Accounts & CPI",
    officialStatistics: "Official Statistics",
    cadreBenchmark: "Target Score",
    targetBenchmark: "Target Score",
    subskills: "Topics & Sub-skills",
    currentLevel: "Current Level",

    learningPathTitle: "Learning Plan",
    learningPathSub: "4 learning stages tailored for your career growth",
    viewFullPlan: "View full plan →",
    continueJourney: "Continue Learning",
    startModule: "Start Course",
    phase: "Stage",
    modules: "Courses",
    hours: "Hours",

    recommendedCoursesTitle: "Recommended Courses",
    recommendedCoursesSub: "Courses picked to help you improve your skills",
    nextRecommendedAction: "Recommended Next Step",
    actionRequired: "Action Required",
    todaysPriority: "Today's Focus",
    takeAssessment: "Take Test",
    startLearning: "Start Learning",
    viewAll: "View All",
    enrollNow: "Enroll Now",
    enrolled: "Enrolled",
    karmaPoints: "Karma Points",
    levelBeginner: "Beginner",
    levelIntermediate: "Intermediate",
    levelAdvanced: "Advanced",

    statisticalAssistant: "VidyaDhara AI Assistant",
    floatingPrompt: "Have a question about survey sampling, formulas, or data tools? Ask VidyaDhara anytime.",
    typeMessage: "Ask any statistical question...",
    askAssistant: "Ask VidyaDhara",

    assessmentCenter: "Assessment Center",
    assessmentCenterSub: "Take tests, see your results, and find courses to close skill gaps",
    takeAssessmentTab: "Take Assessment",
    myResultsTab: "My Results",
    recommendedTrainingTab: "Recommended Courses",
    progressTab: "Progress",
    aiQuestionSource: "Question Source (AI or Question Bank)",
    adaptiveAssessment: "Adaptive Test",
    instantEvaluation: "Instant Scoring",
    explanationsFeedback: "Answer Explanations",
    overallCompetencyScore: "Overall Test Score",
    competencyWiseScores: "Topic-wise Scores",
    skillGaps: "Skill Gaps",
    strengths: "Top Strengths",
    igotCourseModules: "iGOT Courses",
    nsstaTpacProgrammes: "NSSTA Workshops",
    beforeVsAfter: "Before vs After",
    reassessmentCTA: "Retake Test",
    question: "Question",
    of: "of",
    timeRemaining: "Time Remaining",
    submitAnswer: "Submit Answer",
    nextQuestion: "Next Question",
    previousQuestion: "Previous Question",
    scoreSummary: "Score Summary",
    passed: "Passed",
    needsImprovement: "Needs Practice",
    retakeAssessment: "Retake Test",

    assessmentResultsTitle: "Test Results & Certificates",
    assessmentResultsSub: "Your official test history, scores, and certificates",
    downloadCertificate: "Download Certificate (PDF)",
    verifiedAuditTrail: "Verified Official Record",
    score: "Score",
    dateCompleted: "Date Completed",

    progressAnalyticsTitle: "My Learning Progress",
    progressAnalyticsSub: "See how your skills improve over time as you complete courses",
    monthlyLearningHours: "Monthly Learning Hours",
    competencyGrowthTrend: "Skill Growth Over Time",
    milestonesAchieved: "Milestones Completed",

    pdfLabTitle: "Statistical Document Lab",
    pdfLabSub: "Upload documents to generate practice questions and study summaries",
    uploadDocument: "Upload Document (PDF, Word, PPT)",
    generateQuestions: "Generate Questions",
    questionType: "Question Type",
    mcqCount: "Number of Questions",
    generatedQuiz: "Generated Practice Quiz",

    completed: "Completed",
    inProgress: "In Progress",
    growthNeeded: "Needs Practice",
    filterBy: "Filter by",
    sortBy: "Sort by",
    all: "All",
  },
  hi: {
    overview: "डैशबोर्ड",
    myCompetencies: "मेरे कौशल",
    assessments: "मूल्यांकन व टेस्ट",
    myLearning: "व्यक्तिगत पाठ्यक्रम",
    igotCourses: "iGOT पाठ्यक्रम",
    assessmentResults: "टेस्ट परिणाम",
    progress: "मेरी प्रगति",
    competencyLifecycle: "दक्षता जीवनचक्र",
    competencyLifecycleSub: "7-चरणीय सतत शिक्षण से प्रदर्शन चक्र",
    questionGenerator: "दस्तावेज़ लैब",
    askVidyaDhara: "एआई सहायक",
    aiTools: "एआई टूल्स",
    nationalMission: "मिशन कर्मयोगी",
    slogan: "बेहतर डेटा, उज्ज्वल भारत",
    govIndia: "भारत सरकार · MoSPI",
    backToOverview: "डैशबोर्ड पर वापस जाएं",

    searchPlaceholder: "कौशल, पाठ्यक्रम या विषय खोजें...",
    notificationsTitle: "सूचनाएं",
    markAllRead: "सभी पढ़ा हुआ चिह्नित करें",
    verifiedOfficer: "सत्यापित अधिकारी",
    cadre: "अधीनस्थ सांख्यिकी सेवा (SSS)",
    karmayogiId: "KMY-GOV-992147",
    employeeId: "MOSPI-SSS-2021-0842",
    division: "क्षेत्रीय परिचालन प्रभाग (FOD), NSSO",
    ministry: "सांख्यिकी और कार्यक्रम कार्यान्वयन मंत्रालय",
    station: "क्षेत्रीय कार्यालय, नई दिल्ली",

    welcomeBack: "नमस्ते,",
    portalSubtitle: "सांख्यिकी शिक्षण एवं कौशल विकास पोर्टल · MoSPI",
    overallProficiency: "कुल कौशल स्कोर",
    targetRoleReadiness: "कार्य तत्परता",
    hoursLearned: "सीखे गए घंटे",
    nationalRank: "राष्ट्रीय रैंक",
    proctoredVerified: "सत्यापित टेस्ट",
    activeModule: "वर्तमान कोर्स: सैंपलिंग और सर्वेक्षण डिज़ाइन",

    competencyModelTitle: "मेरा कौशल प्रोफ़ाइल",
    competencyModelSub: "विभागीय लक्ष्यों के अनुसार आपके कौशल स्तर",
    exploreAllCompetencies: "सभी कौशल देखें",
    priorityGrowthAreas: "सुधार के क्षेत्र",
    surveyMethodology: "सर्वेक्षण विधियां",
    dataAnalytics: "डेटा विश्लेषण और AI",
    nationalAccounts: "राष्ट्रीय खाते और CPI",
    officialStatistics: "आधिकारिक सांख्यिकी",
    cadreBenchmark: "लक्ष्य स्कोर",
    targetBenchmark: "लक्ष्य स्कोर",
    subskills: "विषय और उप-कौशल",
    currentLevel: "वर्तमान स्तर",

    learningPathTitle: "शिक्षण योजना",
    learningPathSub: "आपकी पदोन्नति के लिए 4 चरणबद्ध शिक्षण मार्ग",
    viewFullPlan: "पूरी योजना देखें →",
    continueJourney: "सीखना जारी रखें",
    startModule: "कोर्स शुरू करें",
    phase: "चरण",
    modules: "कोर्स",
    hours: "घंटे",

    recommendedCoursesTitle: "अनुशंसित iGOT पाठ्यक्रम",
    recommendedCoursesSub: "आपके कौशल सुधार के लिए चुने गए कोर्स",
    nextRecommendedAction: "अगला अनुशंसित कदम",
    actionRequired: "कार्रवाई आवश्यक",
    todaysPriority: "आज का मुख्य लक्ष्य",
    takeAssessment: "टेस्ट दें",
    startLearning: "सीखना शुरू करें",
    viewAll: "सभी देखें",
    enrollNow: "नामांकन करें",
    enrolled: "नामांकित",
    karmaPoints: "कर्म अंक",
    levelBeginner: "शुरुआती",
    levelIntermediate: "मध्यम",
    levelAdvanced: "उन्नत",

    statisticalAssistant: "विद्याधारा एआई सहायक",
    floatingPrompt: "सर्वेक्षण, सूत्रों या सांख्यिकी पर कोई प्रश्न पूछना चाहते हैं? विद्याधारा से कभी भी पूछें।",
    typeMessage: "सांख्यिकी का कोई भी प्रश्न पूछें...",
    askAssistant: "विद्याधारा से पूछें",

    assessmentCenter: "मूल्यांकन केंद्र",
    assessmentCenterSub: "टेस्ट दें, परिणाम देखें और अपने कौशल में सुधार करें",
    takeAssessmentTab: "टेस्ट दें",
    myResultsTab: "मेरे परिणाम",
    recommendedTrainingTab: "अनुशंसित कोर्स",
    progressTab: "मेरी प्रगति",
    aiQuestionSource: "प्रश्न स्रोत (AI या प्रश्न बैंक)",
    adaptiveAssessment: "अनुकूली टेस्ट",
    instantEvaluation: "त्वरित परिणाम",
    explanationsFeedback: "उत्तर और स्पष्टीकरण",
    overallCompetencyScore: "कुल टेस्ट स्कोर",
    competencyWiseScores: "विषय-वार स्कोर",
    skillGaps: "सुधार योग्य क्षेत्र",
    strengths: "मुख्य ताकत",
    igotCourseModules: "iGOT कोर्स",
    nsstaTpacProgrammes: "NSSTA वर्कशॉप",
    beforeVsAfter: "पहले बनाम बाद में",
    reassessmentCTA: "पुनः टेस्ट दें",
    question: "प्रश्न",
    of: "का",
    timeRemaining: "बचा हुआ समय",
    submitAnswer: "उत्तर सबमिट करें",
    nextQuestion: "अगला प्रश्न",
    previousQuestion: "पिछला प्रश्न",
    scoreSummary: "स्कोर सारांश",
    passed: "उत्तीर्ण",
    needsImprovement: "अभ्यास की आवश्यकता",
    retakeAssessment: "पुनः टेस्ट दें",

    assessmentResultsTitle: "टेस्ट परिणाम और प्रमाणपत्र",
    assessmentResultsSub: "आपके टेस्ट रिकॉर्ड, अंक और आधिकारिक प्रमाणपत्र",
    downloadCertificate: "प्रमाणपत्र डाउनलोड करें (PDF)",
    verifiedAuditTrail: "सत्यापित आधिकारिक रिकॉर्ड",
    score: "अंक",
    dateCompleted: "पूर्ण होने की तिथि",

    progressAnalyticsTitle: "मेरी सीखने की प्रगति",
    progressAnalyticsSub: "देखें कि कोर्स पूरे करने के साथ आपके कौशल में कैसे सुधार हो रहा है",
    monthlyLearningHours: "मासिक शिक्षण घंटे",
    competencyGrowthTrend: "कौशल वृद्धि का रुझान",
    milestonesAchieved: "प्राप्त उपलब्धियां",

    pdfLabTitle: "दस्तावेज़ और प्रश्न लैब",
    pdfLabSub: "दस्तावेज़ अपलोड करें और अभ्यास प्रश्न तथा सारांश तैयार करें",
    uploadDocument: "दस्तावेज़ अपलोड करें (PDF, Word, PPT)",
    generateQuestions: "प्रश्न तैयार करें",
    questionType: "प्रश्न का प्रकार",
    mcqCount: "प्रश्नों की संख्या",
    generatedQuiz: "तैयार की गई अभ्यास प्रश्नोत्तरी",

    completed: "पूर्ण",
    inProgress: "जारी",
    growthNeeded: "अभ्यास आवश्यक",
    filterBy: "फ़िल्टर करें",
    sortBy: "क्रमबद्ध करें",
    all: "सभी",
  },
  mr: {
    overview: "डॅशबोर्ड",
    myCompetencies: "माझी कौशल्ये",
    assessments: "मूल्यमापन व चाचणी",
    myLearning: "वैयक्तिकृत अभ्यासक्रम",
    igotCourses: "iGOT अभ्यासक्रम",
    assessmentResults: "चाचणी निकाल",
    progress: "माझी प्रगती",
    competencyLifecycle: "क्षमता जीवनचक्र",
    competencyLifecycleSub: "७-टप्प्यांची सतत शिकण्याची कार्यप्रणाली",
    questionGenerator: "दस्तऐवज लॅब",
    askVidyaDhara: "एआय सहाय्यक",
    aiTools: "एआय साधने",
    nationalMission: "मिशन कर्मयोगी",
    slogan: "उत्कृष्ट डेटा, उज्ज्वल भारत",
    govIndia: "भारत सरकार · MoSPI",
    backToOverview: "डॅशबोर्डवर परत जा",

    searchPlaceholder: "कौशल्ये, अभ्यासक्रम किंवा विषय शोधा...",
    notificationsTitle: "सूचना",
    markAllRead: "सर्व वाचलेले म्हणून चिन्हांकित करा",
    verifiedOfficer: "सत्यापित अधिकारी",
    cadre: "दुय्यम सांख्यिकी सेवा (SSS)",
    karmayogiId: "KMY-GOV-992147",
    employeeId: "MOSPI-SSS-2021-0842",
    division: "क्षेत्रीय कामकाज विभाग (FOD), NSSO",
    ministry: "सांख्यिकी आणि कार्यक्रम अंमलबजावणी मंत्रालय",
    station: "प्रादेशिक कार्यालय, नवी दिल्ली",

    welcomeBack: "नमस्कार,",
    portalSubtitle: "सांख्यिकी शिक्षण व कौशल्य विकास पोर्टल · MoSPI",
    overallProficiency: "एकूण कौशल्य गुण",
    targetRoleReadiness: "कामाची सज्जता",
    hoursLearned: "शिकलेले तास",
    nationalRank: "राष्ट्रीय क्रमांक",
    proctoredVerified: "सत्यापित चाचणी",
    activeModule: "सध्याचा कोर्स: सॅम्पलिंग आणि सर्वेक्षण रचना",

    competencyModelTitle: "माझे कौशल्य प्रोफाइल",
    competencyModelSub: "विभागीय उद्दिष्टांनुसार तुमची कौशल्य पातळी",
    exploreAllCompetencies: "सर्व कौशल्ये पहा",
    priorityGrowthAreas: "सुधारणेची क्षेत्रे",
    surveyMethodology: "सर्वेक्षण पद्धती",
    dataAnalytics: "डेटा ॲनालिटिक्स आणि AI",
    nationalAccounts: "राष्ट्रीय खाती आणि CPI",
    officialStatistics: "अधिकृत सांख्यिकी",
    cadreBenchmark: "लक्ष्य गुण",
    targetBenchmark: "लक्ष्य गुण",
    subskills: "विषय आणि उप-कौशल्ये",
    currentLevel: "सध्याची पातळी",

    learningPathTitle: "शिक्षण योजना",
    learningPathSub: "तुमच्या पदोन्नतीसाठी ४ टप्प्यांचा शिक्षण मार्ग",
    viewFullPlan: "पूर्ण योजना पहा →",
    continueJourney: "शिकणे चालू ठेवा",
    startModule: "कोर्स सुरू करा",
    phase: "टप्पा",
    modules: "कोर्स",
    hours: "तास",

    recommendedCoursesTitle: "शिफारस केलेले अभ्यासक्रम",
    recommendedCoursesSub: "तुमच्या कौशल्य वाढीसाठी निवडलेले कोर्स",
    nextRecommendedAction: "पुढील पायरी",
    actionRequired: "कृती आवश्यक",
    todaysPriority: "आजचे मुख्य उद्दिष्ट",
    takeAssessment: "चाचणी द्या",
    startLearning: "शिकणे सुरू करा",
    viewAll: "सर्व पहा",
    enrollNow: "प्रवेश घ्या",
    enrolled: "प्रवेशित",
    karmaPoints: "कर्म गुण",
    levelBeginner: "नवशिक्या",
    levelIntermediate: "मध्यम",
    levelAdvanced: "प्रगत",

    statisticalAssistant: "विद्याधारा एआय सहाय्यक",
    floatingPrompt: "सर्वेक्षण, सूत्रे किंवा सांख्यिकीवर काही विचारायचे आहे? विद्याधाराला केव्हाही विचारा.",
    typeMessage: "सांख्यिकीचा कोणताही प्रश्न विचारा...",
    askAssistant: "विद्याधाराला विचारा",

    assessmentCenter: "मूल्यमापन केंद्र",
    assessmentCenterSub: "चाचणी द्या, निकाल पहा आणि कौशल्ये वाढवा",
    takeAssessmentTab: "चाचणी द्या",
    myResultsTab: "माझे निकाल",
    recommendedTrainingTab: "शिफारस केलेले कोर्स",
    progressTab: "माझी प्रगती",
    aiQuestionSource: "प्रश्न स्रोत (AI किंवा प्रश्न बँक)",
    adaptiveAssessment: "अनुकूल चाचणी",
    instantEvaluation: "त्वरित निकाल",
    explanationsFeedback: "उत्तरे आणि स्पष्टीकरण",
    overallCompetencyScore: "एकूण चाचणी गुण",
    competencyWiseScores: "विषयनिहाय गुण",
    skillGaps: "सुधारणेची क्षेत्रे",
    strengths: "मुख्य सामर्थ्य",
    igotCourseModules: "iGOT कोर्स",
    nsstaTpacProgrammes: "NSSTA कार्यशाळा",
    beforeVsAfter: "पूर्वी विरुद्ध नंतर",
    reassessmentCTA: "पुन्हा चाचणी द्या",
    question: "प्रश्न",
    of: "पैकी",
    timeRemaining: "शिल्लक वेळ",
    submitAnswer: "उत्तर सादर करा",
    nextQuestion: "पुढील प्रश्न",
    previousQuestion: "मागील प्रश्न",
    scoreSummary: "गुण सारांश",
    passed: "उत्तीर्ण",
    needsImprovement: "सरावाची गरज",
    retakeAssessment: "पुन्हा चाचणी द्या",

    assessmentResultsTitle: "चाचणी निकाल आणि प्रमाणपत्रे",
    assessmentResultsSub: "तुमचा चाचणी इतिहास, गुण आणि अधिकृत प्रमाणपत्रे",
    downloadCertificate: "प्रमाणपत्र डाउनलोड करा (PDF)",
    verifiedAuditTrail: "सत्यापित अधिकृत नोंद",
    score: "गुण",
    dateCompleted: "पूर्ण झाल्याची तारीख",

    progressAnalyticsTitle: "माझी शिक्षण प्रगती",
    progressAnalyticsSub: "कोर्स पूर्ण केल्यानंतर तुमची कौशल्ये कशी वाढतात ते पहा",
    monthlyLearningHours: "मासिक शिक्षण तास",
    competencyGrowthTrend: "कौशल्य वाढ कल",
    milestonesAchieved: "पूर्ण केलेले टप्पे",

    pdfLabTitle: "दस्तऐवज आणि प्रश्न लॅब",
    pdfLabSub: "दस्तऐवज अपलोड करा आणि सराव प्रश्न व सारांश तयार करा",
    uploadDocument: "दस्तऐवज अपलोड करा (PDF, Word, PPT)",
    generateQuestions: "प्रश्न तयार करा",
    questionType: "प्रश्नाचा प्रकार",
    mcqCount: "प्रश्नांची संख्या",
    generatedQuiz: "तयार केलेली सराव चाचणी",

    completed: "पूर्ण",
    inProgress: "सुरू आहे",
    growthNeeded: "सराव आवश्यक",
    filterBy: "फिल्टर करा",
    sortBy: "क्रम लावा",
    all: "सर्व",
  }
};

