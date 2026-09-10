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
  
  // Header
  searchPlaceholder: string;
  notificationsTitle: string;
  markAllRead: string;

  // Dashboard / Hero
  welcomeBack: string;
  portalSubtitle: string;
  overallProficiency: string;
  targetRoleReadiness: string;
  hoursLearned: string;
  
  // Competencies
  competencyModelTitle: string;
  competencyModelSub: string;
  exploreAllCompetencies: string;
  priorityGrowthAreas: string;
  surveyMethodology: string;
  dataAnalytics: string;
  nationalAccounts: string;
  officialStatistics: string;

  // Learning Path
  learningPathTitle: string;
  viewFullPlan: string;
  continueJourney: string;
  startModule: string;

  // Courses & Actions
  recommendedCoursesTitle: string;
  nextRecommendedAction: string;
  takeAssessment: string;
  startLearning: string;

  // AI Assistant
  statisticalAssistant: string;
  floatingPrompt: string;
  typeMessage: string;
  askAssistant: string;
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

    searchPlaceholder: "Search competencies, courses, or topics...",
    notificationsTitle: "Notifications",
    markAllRead: "Mark all read",

    welcomeBack: "Welcome back,",
    portalSubtitle: "National Statistical Learning & Competency Portal · MoSPI",
    overallProficiency: "Overall Proficiency",
    targetRoleReadiness: "Target Role Readiness",
    hoursLearned: "Hours Learned",

    competencyModelTitle: "My Competency Model",
    competencyModelSub: "Interactive 4-axis framework mapped to MoSPI cadre rules",
    exploreAllCompetencies: "Explore All Competencies",
    priorityGrowthAreas: "Priority Growth Areas",
    surveyMethodology: "Survey Methodology",
    dataAnalytics: "Data Analytics & AI",
    nationalAccounts: "National Accounts & CPI",
    officialStatistics: "Official Statistics Admin",

    learningPathTitle: "My Learning Path",
    viewFullPlan: "View full learning plan →",
    continueJourney: "Continue Journey",
    startModule: "Start Module",

    recommendedCoursesTitle: "Recommended iGOT Courses",
    nextRecommendedAction: "Next Recommended Action",
    takeAssessment: "Take Assessment",
    startLearning: "Start Learning",

    statisticalAssistant: "VidyaDhara AI Assistant",
    floatingPrompt: "Have a question on NSS sampling or CPI formulas? Ask VidyaDhara — your statistical assistant.",
    typeMessage: "Ask a statistical question...",
    askAssistant: "Ask VidyaDhara",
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

    searchPlaceholder: "क्षमताएं, पाठ्यक्रम या विषय खोजें...",
    notificationsTitle: "सूचनाएं",
    markAllRead: "सभी पढ़ा हुआ चिह्नित करें",

    welcomeBack: "पुनः स्वागत है,",
    portalSubtitle: "राष्ट्रीय सांख्यिकी शिक्षण एवं क्षमता पोर्टल · एमओएसपीआई",
    overallProficiency: "समग्र दक्षता",
    targetRoleReadiness: "लक्ष्य भूमिका तत्परता",
    hoursLearned: "सीखे गए घंटे",

    competencyModelTitle: "मेरा क्षमता मॉडल",
    competencyModelSub: "एमओएसपीआई कैडर नियमों से मैप किया गया 4-अक्ष ढांचा",
    exploreAllCompetencies: "सभी क्षमताओं का अन्वेषण करें",
    priorityGrowthAreas: "प्राथमिकता विकास क्षेत्र",
    surveyMethodology: "सर्वेक्षण कार्यप्रणाली",
    dataAnalytics: "डेटा एनालिटिक्स और एआई",
    nationalAccounts: "राष्ट्रीय खाते और सीपीआई",
    officialStatistics: "आधिकारिक सांख्यिकी प्रशासन",

    learningPathTitle: "मेरा शिक्षण पथ",
    viewFullPlan: "पूरा शिक्षण प्लान देखें →",
    continueJourney: "यात्रा जारी रखें",
    startModule: "मॉड्यूल शुरू करें",

    recommendedCoursesTitle: "अनुशंसित iGOT पाठ्यक्रम",
    nextRecommendedAction: "अगली अनुशंसित कार्रवाई",
    takeAssessment: "मूल्यांकन दें",
    startLearning: "शिक्षण शुरू करें",

    statisticalAssistant: "विद्याधारा एआई सहायक",
    floatingPrompt: "एनएसएस नमूनाकरण या सीपीआई सूत्रों पर कोई प्रश्न है? विद्याधारा से पूछें — आपकी सांख्यिकी सहायक।",
    typeMessage: "सांख्यिकीय प्रश्न पूछें...",
    askAssistant: "विद्याधारा से पूछें",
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

    searchPlaceholder: "कौशल्ये, अभ्यासक्रम किंवा विषय शोधा...",
    notificationsTitle: "सूचना",
    markAllRead: "सर्व वाचलेले म्हणून चिन्हांकित करा",

    welcomeBack: "पुन्हा स्वागत आहे,",
    portalSubtitle: "राष्ट्रीय सांख्यिकी शिक्षण व कौशल्य पोर्टल · मोस्पी",
    overallProficiency: "एकूण कौशल्य",
    targetRoleReadiness: "लक्ष्य भूमिका सज्जता",
    hoursLearned: "शिकलेले तास",

    competencyModelTitle: "माझे कौशल्य मॉडेल",
    competencyModelSub: "मोस्पी कॅडर नियमांशी मॅप केलेली ४-अक्ष रचना",
    exploreAllCompetencies: "सर्व कौशल्यांचा शोध घ्या",
    priorityGrowthAreas: "प्राधान्य विकास क्षेत्रे",
    surveyMethodology: "सर्वेक्षण पद्धती",
    dataAnalytics: "डेटा ॲनालिटिक्स आणि एआय",
    nationalAccounts: "राष्ट्रीय खाती आणि सीपीआई",
    officialStatistics: "अधिकृत सांख्यिकी प्रशासन",

    learningPathTitle: "माझा शिक्षण मार्ग",
    viewFullPlan: "पूर्ण शिक्षण योजना पहा →",
    continueJourney: "प्रवास सुरू ठेवा",
    startModule: "मॉड्यूल सुरू करा",

    recommendedCoursesTitle: "शिफारस केलेले iGOT अभ्यासक्रम",
    nextRecommendedAction: "पुढील शिफारस केलेली कृती",
    takeAssessment: "मूल्यमापन द्या",
    startLearning: "शिक्षण सुरू करा",

    statisticalAssistant: "विद्याधारा एआय सहाय्यक",
    floatingPrompt: "एनएसएस नमुने किंवा सीपीआई सूत्रांवर काही प्रश्न आहे का? विद्याधाराला विचारा — आपली सांख्यिकी सहाय्यक.",
    typeMessage: "सांख्यिकी प्रश्न विचारा...",
    askAssistant: "विद्याधाराला विचारा",
  }
};
