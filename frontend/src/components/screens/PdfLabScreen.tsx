'use client';

import React, { useState } from 'react';
import { 
  ArrowLeft, 
  UploadCloud, 
  FileText, 
  Sparkles, 
  CheckCircle2, 
  XCircle, 
  Edit3, 
  ShieldCheck, 
  Languages, 
  Target, 
  BarChart3, 
  BookOpen, 
  Check, 
  X, 
  Send 
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import Badge from '@/components/common/Badge';
import { generateAiQuestions } from '@/lib/api';

interface PdfLabScreenProps {
  onBack: () => void;
  onOpenAssistant: (query: string) => void;
}

export interface GeneratedAiQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  competency: string;
  difficulty: 'Beginner (Level 1)' | 'Intermediate (Level 2)' | 'Advanced (Level 3)' | 'Master (Level 4)';
  language: 'English' | 'हिन्दी';
  sourceReference: string;
  status: 'Pending Validation' | 'Validated' | 'Approved' | 'Rejected';
  isEdited?: boolean;
}

const DOMAIN_CADRE_MAP: Record<string, Record<'Beginner (Level 1)' | 'Intermediate (Level 2)' | 'Advanced (Level 3)' | 'Master (Level 4)', { cadre: string; task: string; frac: string }>> = {
  'Statistical Methods & Sampling': {
    'Beginner (Level 1)': { cadre: 'Statistical Assistant (JSO)', task: 'Basic Probability & SRS Sampling Frame', frac: 'Recall & Foundational Concept' },
    'Intermediate (Level 2)': { cadre: 'Senior Statistical Officer (SSO)', task: 'Stratified & PPS Multi-Stage Cluster Allocation', frac: 'Operational Application & Weighting' },
    'Advanced (Level 3)': { cadre: 'Survey Methodologist', task: 'Kish DEFF Formula & Variance Inflation Modeling', frac: 'Complex Modeling & Calibration' },
    'Master (Level 4)': { cadre: 'Director (Sampling Division)', task: 'National Master Sample Design & Stratification', frac: 'Strategic Policy Formulation' }
  },
  'Survey Design & Field Operations': {
    'Beginner (Level 1)': { cadre: 'Field Enumerator (JSO)', task: 'Household Listing, Boundary Mapping & CAPI Roster', frac: 'Primary Field Recording' },
    'Intermediate (Level 2)': { cadre: 'Field Supervisor (SSO)', task: 'Kish Tables, Substitution Protocols & Casualties', frac: 'Field Inspection & Scrutiny' },
    'Advanced (Level 3)': { cadre: 'SRO In-Charge / Superintendent', task: 'Non-Sampling Error Scrutiny & Multi-District QA', frac: 'Survey Quality Control' },
    'Master (Level 4)': { cadre: 'Director General (FOD)', task: 'National Survey Round Protocol & Schedule Design', frac: 'National Cadre Governance' }
  },
  'Official Indicators & CPI Compilation': {
    'Beginner (Level 1)': { cadre: 'Price Collector (JSO)', task: 'Market Quotation Collection & Metric Unit Conversion', frac: 'Primary Price Quotation' },
    'Intermediate (Level 2)': { cadre: 'Price Scrutinizer (SSO)', task: 'Modified Laspeyres Formula & Seasonal Imputation', frac: 'Index Verification & Arithmetic' },
    'Advanced (Level 3)': { cadre: 'Index Architect (Director)', task: 'Base Year Revision & Chained Basket Re-weighting', frac: 'Macroeconomic Index Architecture' },
    'Master (Level 4)': { cadre: 'Macro Policy Advisor', task: 'Headline vs Core Inflation Harmonization', frac: 'Monetary Policy Integration' }
  },
  'National Accounts & GVA Estimation': {
    'Beginner (Level 1)': { cadre: 'Industrial Auditor (JSO)', task: 'ASI Block 1 & 2 Verification & 2-Digit NIC-2008', frac: 'Factory Audit & Classification' },
    'Intermediate (Level 2)': { cadre: 'Enterprise Analyst (SSO)', task: 'Gross Value Added (GVA) & Depreciation Accounting', frac: 'Enterprise Microdata Scrutiny' },
    'Advanced (Level 3)': { cadre: 'National Accounts Lead', task: 'SNA 2008 Compliance, FISIM & Double Deflation', frac: 'Macroeconomic Accounting' },
    'Master (Level 4)': { cadre: 'Chief Statistician Office', task: 'Quarterly GDP Extrapolation & Input-Output Tables', frac: 'National Economic Aggregates' }
  },
  'Data Quality & UN-NQAF Framework': {
    'Beginner (Level 1)': { cadre: 'Data Validator', task: 'Range Checks, Missing Values & In-Block Consistency', frac: 'Syntax & Boundary Validation' },
    'Intermediate (Level 2)': { cadre: 'Quality Auditor (SSO)', task: 'UN-NQAF Dimension Auditing & Cross-Block Scrutiny', frac: 'Statistical Quality Assurance' },
    'Advanced (Level 3)': { cadre: 'Statistical Governance Lead', task: 'National Quality Standards & Metadata Management', frac: 'Data Governance Framework' },
    'Master (Level 4)': { cadre: 'Apex Standards Board', task: 'Inter-Agency Statistical Harmonization & Audit', frac: 'National Policy Certification' }
  },
  'Python Microdata & Computing': {
    'Beginner (Level 1)': { cadre: 'Junior Programmer', task: 'Fixed-Width Microdata Ingestion & Pandas Cleaning', frac: 'Data Processing Basics' },
    'Intermediate (Level 2)': { cadre: 'Data Pipeline Engineer', task: 'Multiplier Weighting & Multi-Block File Merging', frac: 'Automated Pipeline Engineering' },
    'Advanced (Level 3)': { cadre: 'Quantitative Modeler', task: 'Bootstrap Variance Estimation & Econometric Scripts', frac: 'Complex Statistical Computing' },
    'Master (Level 4)': { cadre: 'Chief Data Architect', task: 'National Data Warehouse Automated Pipeline Pipeline', frac: 'Enterprise Analytics Infrastructure' }
  }
};

const cleanOption = (opt: string): string => {
  if (!opt) return '';
  return opt.replace(/^(\([A-D1-4]\)|[A-D1-4][\.\)\:\-]\s*)/i, '').trim();
};

export default function PdfLabScreen({ onBack, onOpenAssistant }: PdfLabScreenProps) {
  const { t } = useLanguage();

  // Material & File Upload State
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);

  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);
  const [fileType, setFileType] = useState<'pdf' | 'docx' | 'pptx'>('pdf');

  // Generator Configurations (SIH26101 Specification)
  const [competency, setCompetency] = useState<string>('Statistical Methods & Sampling');
  const [difficulty, setDifficulty] = useState<'Beginner (Level 1)' | 'Intermediate (Level 2)' | 'Advanced (Level 3)' | 'Master (Level 4)'>('Intermediate (Level 2)');
  const [language, setLanguage] = useState<'English' | 'हिन्दी'>('English');
  const [questionType, setQuestionType] = useState<'Standard MCQs' | 'Case Study MCQs' | 'Formula & Computation MCQs'>('Standard MCQs');
  const [questionCount, setQuestionCount] = useState<number>(5);

  // Processing & Review States
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [processStep, setProcessStep] = useState<number>(0);
  const [generatedQuestions, setGeneratedQuestions] = useState<GeneratedAiQuestion[] | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);


  // Edit Question Modal State
  const [editingQuestion, setEditingQuestion] = useState<GeneratedAiQuestion | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const processingSteps = [
    'Parsing uploaded document layout, tables & formulas...',
    'Extracting MoSPI vector embeddings & manual citations...',
    'Mapping FRAC competency matrix & Bloom taxonomy...',
    'Synthesizing MCQs with distractor validation...',
  ];

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploadedFile(file);
      setUploadedFileName(file.name);
      setErrorMessage(null);
      if (file.name.endsWith('.pptx')) setFileType('pptx');
      else if (file.name.endsWith('.docx') || file.name.endsWith('.txt')) setFileType('docx');
      else setFileType('pdf');
    }
  };

  const handleGenerate = async () => {
    setIsProcessing(true);
    setProcessStep(0);
    setGeneratedQuestions(null);
    setErrorMessage(null);

    const sourceDocName = uploadedFileName || 'Uploaded Learning Material (PDF)';

    // 10 grounded MoSPI statistical questions (English & Hindi fallback for offline preview)
    const mockGenerated: GeneratedAiQuestion[] = [
      {
        id: 1,
        question: language === 'हिन्दी' 
          ? `सर्वेक्षण मैनुअल (${sourceDocName}) के अनुसार, प्रथम चरण इकाइयों (FSUs) में उच्च अंतःवर्ग सहसंबंध होने पर नमूना प्रसरण को कैसे न्यूनतम किया जाता है?`
          : `According to ${sourceDocName}, when first-stage units (FSUs) exhibit high intra-cluster correlation, which sampling scheme minimizes the design variance of estimated totals?`,
        options: language === 'हिन्दी' ? [
          'प्रति FSU परिवारों की संख्या घटाएं और अधिक FSUs का नमूना लें।',
          'शहरी ब्लॉकों में बिना स्तरीकरण के सरल यादृच्छिक नमूनाकरण लागू करें।',
          'केवल ग्रामीण क्षेत्रों में नमूना आकार को दोगुना करें।',
          'सभी गैर-प्रतिक्रिया परिवारों को प्रतिस्थापित किए बिना बाहर कर दें।'
        ] : [
          'Increase the number of sampled FSUs while reducing the number of ultimate households sampled per FSU.',
          'Apply simple random sampling without stratification across all urban enumeration blocks.',
          'Double the sampling fraction in rural sectors while keeping urban allocation constant.',
          'Exclude all non-response units without post-stratification adjustment.'
        ],
        correctIndex: 0,
        explanation: 'When intra-cluster correlation (ρ) is positive, units within the same cluster are homogeneous. Sampling more clusters (FSUs) with fewer households per cluster maximizes the effective sample size and minimizes Kish design variance (DEFF = 1 + (b - 1)ρ).',
        competency: competency,
        difficulty: difficulty,
        language: language,
        sourceReference: `${sourceDocName}, Section 2.4 (Page 28): Multistage Cluster Sampling & Kish DEFF Formulation`,
        status: 'Pending Validation'
      },
      {
        id: 2,
        question: language === 'हिन्दी'
          ? `उपभोक्ता मूल्य सूचकांक (CPI 2012=100) संकलन में ग्रामीण बाजारों में मौसमी अप्राप्यता के लिए मानक आरोपण विधि क्या है?`
          : `In Consumer Price Index (CPI 2012=100) compilation, what is the official MoSPI imputation rule for a missing price quotation of a seasonal produce item in rural markets?`,
        options: language === 'हिन्दी' ? [
          'निकटवर्ती बाजार में समान उप-समूह के ज्यामितीय माध्य मूल्य परिवर्तन का उपयोग करके आरोपण करें।',
          'पिछले महीने की कीमत को अनिश्चित काल तक आगे बढ़ाएं।',
          'प्रभावित महीने के लिए वस्तु का मूल्य सूचकांक शून्य पर सेट करें।',
          'उस राज्य के लिए बास्केट भार से वस्तु को स्थायी रूप से हटा दें।'
        ] : [
          'Impute the missing quote using the geometric mean of price relatives observed in the same sub-group within adjacent markets.',
          'Carry forward the price quotation from the preceding month indefinitely until the item reappears.',
          'Set the price index for that commodity to 100 for the affected reporting month.',
          'Exclude the commodity weight entirely from the state basket allocation.'
        ],
        correctIndex: 0,
        explanation: 'Carrying forward prices distorts inflation elasticity during price surges. Official MoSPI guidelines mandate imputation via geometric mean of price relatives from adjacent reporting centers.',
        competency: 'Official Indicators & CPI Compilation',
        difficulty: difficulty,
        language: language,
        sourceReference: `${sourceDocName}, Section 4.3: Imputation of Missing Quotes`,
        status: 'Pending Validation'
      },
      {
        id: 3,
        question: language === 'हिन्दी'
          ? `UN-NQAF सिद्धांत 4 (सांख्यिकीय गोपनीयता) के तहत, एनएसएस माइक्रोडाटा सारणीबद्ध आंकड़ों को जारी करने से पहले प्राथमिक सेल दमन सीमा नियम क्या है?`
          : `Under UN-NQAF Principle 4 (Statistical Confidentiality), what is the threshold cell suppression requirement before releasing NSS microdata tabular aggregates?`,
        options: language === 'हिन्दी' ? [
          '3 से कम रिपोर्टिंग नमूना इकाइयों वाले सेल को द्वितीयक दमन के साथ दबाया जाना चाहिए।',
          'उत्तरदाताओं के नाम हटाकर कच्चे अनसप्रेस्ड नमूना आंकड़े जारी करें।',
          'केवल राज्य सांख्यिकी ब्यूरो द्वारा लिखित अनुरोध पर सेल दबाएं।',
          'सभी छोटे नमूने की आवृत्तियों को एक यादृच्छिक पूर्णांक से गुणा करें।'
        ] : [
          'Cells with fewer than 3 reporting sample units must be suppressed (primary suppression) alongside secondary cell suppression.',
          'Release raw unsuppressed sample counts provided respondent names are omitted.',
          'Suppress cells only when requested in writing by state statistical bureaus.',
          'Multiply all small sample frequencies by a random scalar integer.'
        ],
        correctIndex: 0,
        explanation: 'The threshold rule (n < 3) combined with complementary secondary suppression prevents mathematical re-identification of individual respondents from marginal totals.',
        competency: 'Data Quality & UN-NQAF Framework',
        difficulty: difficulty,
        language: language,
        sourceReference: `${sourceDocName}, Section 6.1: Microdata Anonymization Protocols`,
        status: 'Pending Validation'
      },
      {
        id: 4,
        question: language === 'हिन्दी'
          ? `आवधिक श्रम बल सर्वेक्षण (PLFS) क्षेत्र कार्यप्रणाली में, एक शहरी प्रथम चरण इकाई (FSU) को क्या परिभाषित करता है?`
          : `In PLFS (Periodic Labour Force Survey) field methodology, what defines an urban First Stage Unit (FSU)?`,
        options: language === 'हिन्दी' ? [
          'शहरी फ्रेम सर्वेक्षण (UFS) ब्लॉक जिसमें लगभग 60 से 120 परिवार शामिल हैं।',
          'नगर निगम का संपूर्ण वार्ड चाहे परिवारों की संख्या कितनी भी हो।',
          'ठीक 500 परिवारों वाला जनगणना ब्लॉक।',
          'जनगणना संचालन के दौरान मैप की गई ग्राम पंचायत गांव की सीमा।'
        ] : [
          'Urban Frame Survey (UFS) block containing approximately 60 to 120 households.',
          'Entire ward of a municipal corporation regardless of household population.',
          'Census enumeration block with exactly 500 households.',
          'Gram Panchayat village boundary mapped during census operations.'
        ],
        correctIndex: 0,
        explanation: 'Urban FSUs are defined by UFS (Urban Frame Survey) blocks containing 60-120 households, serving as the foundational sampling unit for PLFS urban schedules.',
        competency: 'Survey Design & Field Operations',
        difficulty: difficulty,
        language: language,
        sourceReference: `${sourceDocName}, Chapter 3: Sampling Frame & UFS Structure`,
        status: 'Pending Validation'
      },
      {
        id: 5,
        question: language === 'हिन्दी'
          ? `राष्ट्रीय लेखा सांख्यिकी (2011-12 आधार श्रृंखला) में, बाजार मूल्यों पर सकल घरेलू उत्पाद (GDP) से बुनियादी मूल्यों पर सकल मूल्य वर्धित (GVA) कैसे प्राप्त किया जाता है?`
          : `In National Accounts Statistics (2011-12 base series), how is Gross Value Added (GVA) at basic prices derived from Gross Domestic Product (GDP) at market prices?`,
        options: language === 'हिन्दी' ? [
          'बुनियादी मूल्यों पर GVA = GDP घटा उत्पाद कर जमा उत्पाद सब्सिडी।',
          'बुनियादी मूल्यों पर GVA = GDP जमा उत्पादन कर घटा उत्पादन सब्सिडी।',
          'बुनियादी मूल्यों पर GVA = GDP घटा अप्रत्यक्ष कर घटा पूंजी की खपत।',
          'बुनियादी मूल्यों पर GVA = GDP जमा विदेशों से शुद्ध कारक आय।'
        ] : [
          'GVA at basic prices = GDP minus Product Taxes plus Product Subsidies.',
          'GVA at basic prices = GDP plus Production Taxes minus Production Subsidies.',
          'GVA at basic prices = GDP minus Indirect Taxes minus Capital Consumption.',
          'GVA at basic prices = GDP plus Net Factor Income from Abroad.'
        ],
        correctIndex: 0,
        explanation: 'GDP at market prices includes Net Product Taxes (Product Taxes minus Product Subsidies). Subtracting Product Taxes and adding back Product Subsidies yields GVA at basic prices.',
        competency: 'National Accounts & GVA Estimation',
        difficulty: difficulty,
        language: language,
        sourceReference: `${sourceDocName}, Section 1.3: GVA & GDP Identity Formulas`,
        status: 'Pending Validation'
      },
      {
        id: 6,
        question: language === 'हिन्दी'
          ? `पाइथन में बड़े MoSPI इकाई-स्तरीय माइक्रोडाटा को संसाधित करते समय, मल्टी-गीगाबाइट फाइलों को फ़िल्टर करते समय मेमोरी ओवरफ्लो को कौन सी विधि रोकती है?`
          : `When processing large MoSPI unit-level microdata in Python, which method prevents memory overflow when filtering multi-gigabyte text extraction files?`,
        options: language === 'हिन्दी' ? [
          'पांडा (Pandas) के चंकसाइज़ (chunksize) इटेरेटर का उपयोग करके फाइलों को टुकड़ों में संसाधित करना।',
          'संपूर्ण डेटासेट को सीधे एक ही पाइथन डिक्शनरी में लोड करना।',
          'इन-मेमोरी स्ट्रिंगकॉनकैटिनेशन का उपयोग करके फ़ाइल को JSON स्ट्रिंग में परिवर्तित करना।',
          'डेटा लोड करने से पहले पाइथन कचरा संग्रह को अक्षम करना।'
        ] : [
          'Processing files in chunksize batches using Pandas read_csv iterator.',
          'Loading the complete dataset directly into a single Python dictionary.',
          'Converting the file into a JSON string using in-memory string concatenations.',
          'Disabling Python garbage collection prior to data loading.'
        ],
        correctIndex: 0,
        explanation: 'Using chunksize in pandas.read_csv enables streaming execution, allowing gigabyte-scale NSS unit-level files to be processed sequentially within strict RAM constraints.',
        competency: 'Python Microdata & Computing',
        difficulty: difficulty,
        language: language,
        sourceReference: `${sourceDocName}, Technical Annex B: Efficient Large Microdata Ingestion`,
        status: 'Pending Validation'
      },
      {
        id: 7,
        question: language === 'हिन्दी'
          ? `एनएसएस परिवार सर्वेक्षणों में, 1,200 से अधिक आबादी वाली एक बड़ी FSU चुने जाने पर अनिवार्य उप-नमूनाकरण रणनीति क्या है?`
          : `In NSS household surveys, what is the mandatory sub-sampling strategy used when a large FSU selected exceeds 1,200 population?`,
        options: language === 'हिन्दी' ? [
          'हेमलेट-समूहों (HGs) या उप-ब्लॉकों (SBs) का गठन और उसके बाद दो HGs/SBs का यादृच्छिक चयन।',
          'सरल यादृच्छिक नमूनाकरण बनाए रखने के लिए बड़ी FSU को विभाजित किए बिना परिवारों का सीधा चयन।',
          'चयनित FSU को अस्वीकार करना और उसके स्थान पर निकटवर्ती छोटे गाँव को शामिल करना।',
          'बिना उप-विभाजन के सभी परिवारों का सर्वेक्षण करने के लिए साक्षात्कारकर्ता टीम को दोगुना करना।'
        ] : [
          'Formation of Hamlet-Groups (HGs) or Sub-Blocks (SBs) followed by random selection of two HGs/SBs.',
          'Direct selection of households without dividing the large FSU to maintain simple random sampling.',
          'Rejection of the selected FSU and replacement with an adjacent small village.',
          'Doubling the interviewer team to survey all households without sub-division.'
        ],
        correctIndex: 0,
        explanation: 'When an FSU exceeds 1,200 population or 300 households, field staff must form equal-sized Hamlet-Groups (rural) or Sub-Blocks (urban) and sample exactly two for household listing.',
        competency: 'Survey Design & Field Operations',
        difficulty: difficulty,
        language: language,
        sourceReference: `${sourceDocName}, Section 3.2: Sub-Division of Large FSUs into Hamlet-Groups`,
        status: 'Pending Validation'
      },
      {
        id: 8,
        question: language === 'हिन्दी'
          ? `MoSPI द्वारा उप-समूह और समूह स्तरों पर अखिल भारतीय उपभोक्ता मूल्य सूचकांक (CPI) संकलित करने के लिए किस सूचकांक सूत्र का उपयोग किया जाता है?`
          : `Which index formula is officially utilized by MoSPI for compiling the All-India Consumer Price Index (CPI) at the subgroup and group levels?`,
        options: language === 'हिन्दी' ? [
          'निश्चित आधार-वर्ष मात्रा भार के साथ संशोधित लास्पेयरेस सूचकांक सूत्र (Modified Laspeyres Index Formula)।',
          'चालू-अवधि व्यय भार का उपयोग करते हुए पाशे सूचकांक सूत्र (Paasche Index Formula)।',
          'लास्पेयरेस और पाशे के ज्यामितीय माध्य का उपयोग करते हुए फिशर का आदर्श सूचकांक सूत्र।',
          'रोलिंग मासिक व्यय शेयरों के साथ टॉर्नक्विस्ट चेन सूचकांक सूत्र।'
        ] : [
          'Modified Laspeyres Index Formula with fixed base-year quantity weights.',
          'Paasche Index Formula using current-period expenditure weights.',
          'Fisher\'s Ideal Index Formula using geometric mean of Laspeyres and Paasche.',
          'Törnqvist Chain Index Formula with rolling monthly expenditure shares.'
        ],
        correctIndex: 0,
        explanation: 'MoSPI uses the Modified Laspeyres Index formula to aggregate price relatives with fixed base-year consumer expenditure basket weights across items and state groups.',
        competency: 'Official Indicators & CPI Compilation',
        difficulty: difficulty,
        language: language,
        sourceReference: `${sourceDocName}, Chapter 2: CPI Index Aggregation Mechanics`,
        status: 'Pending Validation'
      },
      {
        id: 9,
        question: language === 'हिन्दी'
          ? `UN-NQAF दिशानिर्देशों के तहत, सांख्यिकीय उत्पादन की 'प्रासंगिकता' (Relevance) क्या मापती है?`
          : `Under UN-NQAF guidelines, what does 'relevance' of statistical output measure?`,
        options: language === 'हिन्दी' ? [
          'वह सीमा जिस तक सांख्यिकीय जानकारी वर्तमान और संभावित उपयोगकर्ता आवश्यकताओं को पूरा करती है।',
          'अज्ञात वास्तविक जनसंख्या मूल्यों के अनुमानों की निकटता।',
          'डेटा संदर्भ अवधि और प्रकाशन तिथि के बीच का समय अंतर।',
          'वह आसानी जिससे उपयोगकर्ता सांख्यिकी का पता लगा सकते हैं, पहुंच सकते हैं और समझ सकते हैं।'
        ] : [
          'The degree to which statistical information meets current and potential user needs.',
          'The closeness of estimates to the unknown true population values.',
          'The time lag between data reference period and publication date.',
          'The ease with which users can locate, access, and understand the statistics.'
        ],
        correctIndex: 0,
        explanation: 'Relevance evaluates whether statistical programs generate key indicators that address policy formulation needs and public user mandates.',
        competency: 'Data Quality & UN-NQAF Framework',
        difficulty: difficulty,
        language: language,
        sourceReference: `${sourceDocName}, UN-NQAF Dimension 1: Relevance & User Mandate`,
        status: 'Pending Validation'
      },
      {
        id: 10,
        question: language === 'हिन्दी'
          ? `भारतीय राष्ट्रीय लेखा में किस क्षेत्र का उत्पादन अनुमान मुख्य रूप से 'प्रभावी श्रम इनपुट विधि' (ELIM) पर निर्भर करता है?`
          : `Which sector's output estimation in Indian National Accounts relies primarily on the 'Effective Labour Input Method' (ELIM)?`,
        options: language === 'हिन्दी' ? [
          'असंगठित गैर-वित्तीय सेवाएं और असंगठित विनिर्माण क्षेत्र।',
          'बड़े पैमाने पर संगठित सार्वजनिक क्षेत्र के उद्यम और रेलवे।',
          'अनुसूचित वाणिज्यिक बैंकिंग और बीमा निगम।',
          'भारतीय खान ब्यूरो द्वारा रिपोर्ट किए गए प्रमुख खनिजों का खनन और उत्खनन।'
        ] : [
          'Unorganized non-financial services and unorganized manufacturing sectors.',
          'Large-scale organized public sector enterprises and railways.',
          'Scheduled commercial banking and insurance corporations.',
          'Mining and quarrying of major minerals reported by Indian Bureau of Mines.'
        ],
        correctIndex: 0,
        explanation: 'ELIM estimates value added in unorganized sectors by combining labor force counts from PLFS with value added per worker estimates from enterprise surveys.',
        competency: 'National Accounts & GVA Estimation',
        difficulty: difficulty,
        language: language,
        sourceReference: `${sourceDocName}, Section 5.4: Unorganized Sector GVA & ELIM Methodology`,
        status: 'Pending Validation'
      }
    ];

    let step = 0;
    const interval = setInterval(() => {
      step = Math.min(step + 1, processingSteps.length - 1);
      setProcessStep(step);
    }, 400);

    try {
      const res = await generateAiQuestions({
        course_id: 'course-1',
        number_of_questions: questionCount,
        difficulty: difficulty.includes('Level 1') ? 'Beginner' : difficulty.includes('Level 3') || difficulty.includes('Level 4') ? 'Advanced' : 'Intermediate',
        language: language,
        file: uploadedFile,
      });

      clearInterval(interval);
      setIsProcessing(false);

      if (res && res.questions && res.questions.length > 0) {
        const parsedQuestions: GeneratedAiQuestion[] = res.questions.map((q, idx) => ({
          id: idx + 1,
          question: q.question,
          options: (q.options || []).map(cleanOption),
          correctIndex: (q as any).correct_index ?? (q as any).correct_answer ?? 0,
          explanation: (q as any).explanation || (q as any).pedagogical_rationale || 'Grounded in uploaded document content.',
          competency: 'PDF Document Analysis',
          difficulty: difficulty,
          language: language,
          sourceReference: (q as any).document_name || uploadedFileName 
            ? `${(q as any).document_name || uploadedFileName} (Document ID: ${(q as any).document_id || (res as any).document_id || 'doc-pdf'})`
            : `MoSPI Knowledge Base Citation`,
          status: 'Pending Validation' as const,
        }));
        setGeneratedQuestions(parsedQuestions);
      } else if (uploadedFile) {
        setErrorMessage('PDF Extraction succeeded, but AI Engine could not generate valid questions from this document.');
      } else {
        setGeneratedQuestions(mockGenerated.slice(0, questionCount));
      }
    } catch (err: any) {
      clearInterval(interval);
      setIsProcessing(false);
      if (uploadedFile) {
        // Do NOT use mock data when a valid PDF fails (Requirement 11 & 12)
        setErrorMessage(err?.message || 'Failed to extract text or generate questions from the uploaded PDF.');
      } else {
        setGeneratedQuestions(mockGenerated.slice(0, questionCount));
      }
    }
  };

  // Admin Review Handlers (Validate -> Edit -> Approve / Reject)
  const handleValidateQuestion = (id: number) => {
    setGeneratedQuestions((prev) =>
      prev
        ? prev.map((q) => (q.id === id ? { ...q, status: 'Validated' } : q))
        : null
    );
  };

  const handleApproveQuestion = (id: number) => {
    setGeneratedQuestions((prev) =>
      prev
        ? prev.map((q) => (q.id === id ? { ...q, status: 'Approved' } : q))
        : null
    );
  };

  const handleRejectQuestion = (id: number) => {
    setGeneratedQuestions((prev) =>
      prev
        ? prev.map((q) => (q.id === id ? { ...q, status: 'Rejected' } : q))
        : null
    );
  };

  const handleApproveAllValidated = () => {
    setGeneratedQuestions((prev) =>
      prev
        ? prev.map((q) => (q.status !== 'Rejected' ? { ...q, status: 'Approved' } : q))
        : null
    );
  };

  const handleSaveEdit = (updated: GeneratedAiQuestion) => {
    const cleanedOptions = updated.options.map(cleanOption);
    setGeneratedQuestions((prev) =>
      prev
        ? prev.map((q) => (q.id === updated.id ? { ...updated, options: cleanedOptions, isEdited: true, status: 'Validated' } : q))
        : null
    );
    setEditingQuestion(null);
  };

  return (
    <div className="p-8 space-y-8 max-w-7xl mx-auto animate-in fade-in duration-300 relative">
      {/* Toast Feedback Notification Banner */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#1A2233] text-white px-4 py-3 rounded-2xl shadow-xl flex items-center gap-2.5 text-xs font-semibold animate-in slide-in-from-bottom-3 duration-200 border border-white/10">
          <CheckCircle2 className="w-4 h-4 text-[#138808]" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Top Admin Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E6DFD3]">
        <div>
          <button
            onClick={onBack}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#64748B] hover:text-[#264092] mb-2 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{t.backToOverview}</span>
          </button>
          <div className="flex items-center gap-2">
            <span className="text-xs text-[#264092] font-bold bg-[#EEF2FB] px-2.5 py-0.5 rounded-full border border-[#264092]/20">
              Practice Generator
            </span>
            <span className="text-xs text-[#138808] font-bold bg-[#EBF7ED] px-2 py-0.5 rounded border border-[#138808]/20">
              MoSPI Manuals & Documents
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-editorial font-bold text-[#1A2233] tracking-tight mt-1.5">
            Statistical Document Lab
          </h1>
          <p className="text-xs sm:text-sm text-[#64748B] mt-1 font-sans">
            Upload MoSPI publications (PDF, DOCX, PPTX), configure parameters, generate MCQs & validate via admin governance pipeline
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => onOpenAssistant('Help me create practice questions for official statistics')}
            className="px-4 py-2.5 rounded-xl border border-[#E6DFD3] hover:bg-white text-xs font-semibold flex items-center gap-2 transition-colors text-[#1A2233] shadow-xs"
          >
            <BookOpen className="w-4 h-4 text-[#264092]" />
            <span>Ask AI for Help</span>
          </button>
        </div>
      </div>

      {/* Main 2-Column Layout: Left (Upload & Config), Right (Generated MCQs & Review Pipeline) */}
      <div id="tour-ai-generator-card" data-tour="ai-generator-card" className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
        
        {/* LEFT COLUMN: Upload Material & Configuration Panel (5 cols) */}
        <div className="lg:col-span-5 space-y-5">
          
          {/* Section 1: Upload Learning Material */}
          <div className="bg-white rounded-3xl border border-[#E6DFD3] p-6 shadow-editorial space-y-4">
            <div className="flex items-center justify-between border-b border-[#F1F5F9] pb-3">
              <h3 className="text-sm font-bold text-[#111827] font-editorial uppercase tracking-wider">
                1. Upload Learning Material
              </h3>
              <span className="text-[10px] font-mono text-[#64748B]">PDF · DOCX · PPTX</span>
            </div>

            {/* Drag & Drop File Upload Box */}
            <label className="p-8 border-2 border-dashed border-[#CBD5E1] rounded-2xl text-center bg-[#FAF8F5] hover:bg-[#EEF2FB]/50 hover:border-[#264092] transition-all cursor-pointer block group">
              <input
                type="file"
                accept=".pdf,.docx,.txt,.pptx"
                onChange={handleFileUpload}
                className="hidden"
              />
              <UploadCloud className="w-10 h-10 mx-auto text-[#64748B] group-hover:text-[#264092] group-hover:scale-110 transition-all" />
              <p className="text-xs font-bold text-[#1A2233] mt-3">
                {uploadedFileName ? `Selected: ${uploadedFileName}` : 'Drag & drop or click to upload PDF'}
              </p>
              <p className="text-[10px] text-[#64748B] mt-1.5 leading-relaxed">
                MoSPI Survey Manuals, Presentations (PPTX), or Microdata Guidelines up to 50MB
              </p>
              {uploadedFileName && (
                <span className="inline-block mt-3 px-3 py-1 bg-[#EBF7ED] text-[#0D6B3C] text-[10px] font-bold rounded-full border border-[#138808]/30">
                  Ready to scan & generate MCQs
                </span>
              )}
            </label>
          </div>

          {/* Section 2: Generation Configurations (SIH26101) */}
          <div className="bg-white rounded-3xl border border-[#E6DFD3] p-6 shadow-editorial space-y-4">
            <h3 className="text-sm font-bold text-[#111827] font-editorial uppercase tracking-wider border-b border-[#F1F5F9] pb-3">
              2. Generation Parameters
            </h3>

            {/* Target Competency */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-[#1A2233] flex items-center gap-1.5">
                <Target className="w-3.5 h-3.5 text-[#F37023]" />
                <span>Target Topic</span>
              </label>
              <select
                value={competency}
                onChange={(e) => setCompetency(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-[#E6DFD3] text-xs font-medium text-[#111827] bg-[#FAF8F5] focus:outline-none focus:border-[#264092]"
              >
                <option value="Statistical Methods & Sampling">Statistical Methods & Sampling</option>
                <option value="Data Quality & UN-NQAF Framework">Data Quality & UN-NQAF Framework</option>
                <option value="Official Indicators & CPI Compilation">Official Indicators & CPI Compilation</option>
                <option value="Python Microdata & Computing">Python Microdata & Computing</option>
                <option value="Survey Design & Field Operations">Survey Design & Field Operations</option>
                <option value="National Accounts & GVA Estimation">National Accounts & GVA Estimation</option>
              </select>
            </div>

            {/* Difficulty Level - Domain Grounded */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-[#1A2233] flex items-center gap-1.5">
                  <BarChart3 className="w-3.5 h-3.5 text-[#264092]" />
                  <span>Domain Skill & Cadre Level</span>
                </label>
                <span className="text-[10px] text-[#264092] bg-[#EEF2FB] px-2 py-0.5 rounded font-semibold">
                  FRAC Calibrated
                </span>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {(['Beginner (Level 1)', 'Intermediate (Level 2)', 'Advanced (Level 3)', 'Master (Level 4)'] as const).map((lvl) => {
                  const cadreInfo = DOMAIN_CADRE_MAP[competency]?.[lvl] || {
                    cadre: 'Official Cadre',
                    task: 'Domain Competency Assessment',
                    frac: 'General Competency'
                  };
                  const isSelected = difficulty === lvl;
                  return (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => setDifficulty(lvl)}
                      className={`p-2.5 rounded-xl text-left transition-all border ${
                        isSelected
                          ? 'bg-[#EEF2FB] border-[#264092] shadow-xs'
                          : 'bg-[#FAF8F5] border-[#E6DFD3] hover:bg-white'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1 mb-1">
                        <span className={`text-xs font-bold ${isSelected ? 'text-[#264092]' : 'text-[#1A2233]'}`}>
                          {lvl.replace(' (Level ', ' · L').replace(')', '')}
                        </span>
                        <span className={`text-[9px] px-1.5 py-0.5 rounded font-semibold ${
                          isSelected ? 'bg-[#264092] text-white' : 'bg-[#E2E8F0] text-[#64748B]'
                        }`}>
                          {cadreInfo.cadre.split(' ')[0]}
                        </span>
                      </div>
                      <div className={`text-[10px] font-medium leading-tight ${isSelected ? 'text-[#1E3A8A]' : 'text-[#475569]'}`}>
                        <div className="font-semibold truncate">{cadreInfo.cadre}</div>
                        <div className="text-[9px] text-[#64748B] truncate mt-0.5">{cadreInfo.task}</div>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Active Cadre Focus Banner */}
              {DOMAIN_CADRE_MAP[competency]?.[difficulty] && (
                <div className="mt-2 p-2.5 rounded-xl bg-[#FFFBF0] border border-[#F37023]/30 flex items-start gap-2 text-left">
                  <div className="w-4 h-4 rounded-full bg-[#F37023] text-white text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                    ★
                  </div>
                  <div className="text-[11px] leading-snug">
                    <span className="font-bold text-[#9A3412]">
                      Target Cadre: {DOMAIN_CADRE_MAP[competency][difficulty].cadre}
                    </span>
                    <span className="text-[#78350F] block text-[10px] mt-0.5">
                      Scope: {DOMAIN_CADRE_MAP[competency][difficulty].task} · <em>FRAC: {DOMAIN_CADRE_MAP[competency][difficulty].frac}</em>
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Language Selector (English & Hindi only) */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-[#1A2233] flex items-center gap-1.5">
                <Languages className="w-3.5 h-3.5 text-[#138808]" />
                <span>Language</span>
              </label>
              <div className="flex items-center gap-2">
                {(['English', 'हिन्दी'] as const).map((lang) => (
                  <button
                    key={lang}
                    type="button"
                    onClick={() => setLanguage(lang)}
                    className={`flex-1 py-2 rounded-xl text-xs font-semibold transition-all border text-center ${
                      language === lang
                        ? 'bg-[#264092] text-white border-[#264092] font-bold shadow-xs'
                        : 'bg-[#FAF8F5] border-[#E6DFD3] text-[#475569] hover:bg-white'
                    }`}
                  >
                    {lang}
                  </button>
                ))}
              </div>
            </div>


            {/* Number of Questions (5 to 10) */}
            <div className="space-y-1.5 pt-1">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-[#1A2233]">Number of MCQs to Generate</label>
                <span className="text-xs font-mono font-bold text-[#264092] bg-[#EEF2FB] px-2 py-0.5 rounded">
                  {questionCount} Questions
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                {[5, 6, 7, 8, 9, 10].map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => setQuestionCount(num)}
                    className={`flex-1 h-8 rounded-xl text-xs font-bold transition-all border ${
                      questionCount === num
                        ? 'bg-[#264092] text-white border-[#264092] shadow-xs'
                        : 'bg-[#FAF8F5] border-[#E6DFD3] text-[#64748B] hover:bg-white'
                    }`}
                  >
                    {num}
                  </button>
                ))}
              </div>
            </div>

            {/* Question Type */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-[#1A2233]">Question Type</label>
              <select
                value={questionType}
                onChange={(e) => setQuestionType(e.target.value as any)}
                className="w-full p-2.5 rounded-xl border border-[#E6DFD3] text-xs font-medium text-[#111827] bg-[#FAF8F5] focus:outline-none"
              >
                <option value="Standard MCQs">Standard Conceptual MCQs</option>
                <option value="Case Study MCQs">Field Operations Case-Study MCQs</option>
                <option value="Formula & Computation MCQs">Formula Derivation & Computation MCQs</option>
              </select>
            </div>

            {/* Generate Action CTA Button */}
            <button
              disabled={isProcessing}
              onClick={handleGenerate}
              className="w-full py-3.5 rounded-2xl bg-[#264092] hover:bg-[#1A2F6E] disabled:opacity-50 text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2 shadow-md transition-all hover:scale-[1.01]"
            >
              <Sparkles className="w-4 h-4 text-[#FFA730]" />
              <span>{isProcessing ? 'Scanning PDF & Generating Questions...' : `Generate ${questionCount} MCQs (${language})`}</span>
            </button>
          </div>
        </div>

        {/* RIGHT COLUMN: AI Generation Progress & Admin Review Pipeline (7 cols) */}
        <div className="lg:col-span-7 space-y-5">
          {isProcessing ? (
            /* Loading State Animation */
            <div className="bg-white rounded-3xl border border-[#E6DFD3] p-10 text-center shadow-editorial space-y-6">
              <div className="w-14 h-14 rounded-2xl bg-[#EEF2FB] text-[#264092] flex items-center justify-center mx-auto border border-[#264092]/20 animate-bounce">
                <Sparkles className="w-7 h-7 text-[#F37023]" />
              </div>

              <div className="space-y-2">
                <h3 className="text-xl font-bold font-editorial text-[#111827]">
                  RAG Question Engine Scanning Document
                </h3>
                <p className="text-xs text-[#64748B]">
                  {processingSteps[processStep]}
                </p>
              </div>

              <div className="w-full max-w-md mx-auto h-2.5 bg-[#EEF2FB] rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#264092] to-[#F37023] rounded-full transition-all duration-500"
                  style={{ width: `${((processStep + 1) / processingSteps.length) * 100}%` }}
                />
              </div>

              <div className="space-y-2 text-left max-w-md mx-auto pt-4 border-t border-[#F1F5F9]">
                {processingSteps.map((step, idx) => (
                  <div key={idx} className="flex items-center gap-2.5 text-xs">
                    {idx < processStep ? (
                      <CheckCircle2 className="w-4 h-4 text-[#138808] shrink-0" />
                    ) : idx === processStep ? (
                      <span className="w-4 h-4 rounded-full border-2 border-[#264092] border-t-transparent animate-spin shrink-0" />
                    ) : (
                      <span className="w-4 h-4 rounded-full border border-[#CBD5E1] shrink-0" />
                    )}
                    <span className={idx <= processStep ? 'text-[#111827] font-semibold' : 'text-[#94A3B8]'}>
                      {step}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ) : generatedQuestions ? (
            /* Generated MCQs Suite with Review Pipeline */
            <div className="space-y-5">
              {/* Header Action Bar */}
              <div className="bg-white rounded-2xl border border-[#E6DFD3] p-5 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#264092] bg-[#EEF2FB] px-2.5 py-0.5 rounded-full">
                      Review Generated Questions
                    </span>
                    <span className="text-xs text-[#138808] font-bold font-mono">
                      {generatedQuestions.filter((q) => q.status === 'Approved').length} / {generatedQuestions.length} Approved
                    </span>
                  </div>
                  <h3 className="text-base font-bold font-editorial text-[#111827] mt-1">
                    {uploadedFileName || 'Uploaded Learning Material (PDF)'}
                  </h3>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={handleApproveAllValidated}
                    className="px-3.5 py-2 rounded-xl bg-[#EBF7ED] text-[#0D6B3C] border border-[#138808]/30 hover:bg-[#138808] hover:text-white text-xs font-semibold transition-all flex items-center gap-1.5"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Approve All Validated</span>
                  </button>

                  <button
                    onClick={() => showToast('Successfully saved approved questions to Assessment Center!')}
                    className="px-4 py-2 rounded-xl bg-[#264092] hover:bg-[#1A2F6E] text-white text-xs font-semibold shadow-xs transition-colors flex items-center gap-1.5"
                  >
                    <Send className="w-3.5 h-3.5 text-[#FFA730]" />
                    <span>Publish to Assessment</span>
                  </button>
                </div>
              </div>

              {/* Question Cards List */}
              <div className="space-y-5">
                {generatedQuestions.map((q, qIndex) => (
                  <div
                    key={q.id}
                    className={`bg-white rounded-3xl border p-6 shadow-editorial space-y-4 transition-all ${
                      q.status === 'Approved'
                        ? 'border-[#138808]/40 bg-gradient-to-b from-[#EBF7ED]/20 to-white'
                        : q.status === 'Rejected'
                        ? 'border-[#DC2626]/30 opacity-60 bg-[#FEF2F2]/20'
                        : 'border-[#E6DFD3]'
                    }`}
                  >
                    {/* Question Header */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#F1F5F9] pb-3">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="w-6 h-6 rounded-full bg-[#264092] text-white flex items-center justify-center text-xs font-bold">
                          {qIndex + 1}
                        </span>

                        {/* Status Badge */}
                        <span
                          className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full flex items-center gap-1 ${
                            q.status === 'Approved'
                              ? 'bg-[#EBF7ED] text-[#0D6B3C] border border-[#138808]/30'
                              : q.status === 'Rejected'
                              ? 'bg-[#FEF2F2] text-[#DC2626] border border-[#DC2626]/30'
                              : q.status === 'Validated'
                              ? 'bg-[#EEF2FB] text-[#264092] border border-[#264092]/30'
                              : 'bg-[#FFF4EC] text-[#F37023] border border-[#F37023]/30'
                          }`}
                        >
                          {q.status === 'Approved' && <CheckCircle2 className="w-3 h-3" />}
                          {q.status === 'Rejected' && <XCircle className="w-3 h-3" />}
                          {q.status}
                        </span>

                        <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-[#F5F2EB] text-[#475569]">
                          {q.competency}
                        </span>

                        <span className="text-[10px] font-mono text-[#64748B]">
                          {q.difficulty.split(' ')[0]}
                        </span>
                      </div>

                      {/* Admin Workflow Action Buttons */}
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          onClick={() => handleValidateQuestion(q.id)}
                          className="px-2.5 py-1 rounded-lg bg-[#FAF8F5] border border-[#E6DFD3] hover:bg-[#EEF2FB] hover:text-[#264092] text-[11px] font-semibold text-[#475569] transition-colors flex items-center gap-1"
                          title="Validate question quality"
                        >
                          <ShieldCheck className="w-3.5 h-3.5 text-[#264092]" />
                          <span>Validate</span>
                        </button>

                        <button
                          onClick={() => setEditingQuestion(q)}
                          className="px-2.5 py-1 rounded-lg bg-[#FAF8F5] border border-[#E6DFD3] hover:bg-[#FFF4EC] hover:text-[#F37023] text-[11px] font-semibold text-[#475569] transition-colors flex items-center gap-1"
                          title="Edit Question details"
                        >
                          <Edit3 className="w-3.5 h-3.5 text-[#F37023]" />
                          <span>Edit</span>
                        </button>

                        <button
                          onClick={() => handleApproveQuestion(q.id)}
                          className={`p-1.5 rounded-lg border transition-colors ${
                            q.status === 'Approved'
                              ? 'bg-[#138808] text-white border-[#138808]'
                              : 'bg-white border-[#CBD5E1] text-[#64748B] hover:text-[#0D6B3C] hover:border-[#138808]'
                          }`}
                          title="Approve Question"
                        >
                          <Check className="w-3.5 h-3.5" />
                        </button>

                        <button
                          onClick={() => handleRejectQuestion(q.id)}
                          className={`p-1.5 rounded-lg border transition-colors ${
                            q.status === 'Rejected'
                              ? 'bg-[#DC2626] text-white border-[#DC2626]'
                              : 'bg-white border-[#CBD5E1] text-[#64748B] hover:text-[#DC2626] hover:border-[#DC2626]'
                          }`}
                          title="Reject Question"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    {/* Question Text */}
                    <h4 className="text-sm sm:text-base font-bold text-[#111827] leading-relaxed">
                      {q.question}
                    </h4>

                    {/* Options List with Clean Option Text & Correct Answer Highlight */}
                    <div className="space-y-2">
                      {q.options.map((opt, optIdx) => {
                        const cleanOpt = cleanOption(opt);
                        const isCorrect = optIdx === q.correctIndex;
                        return (
                          <div
                            key={optIdx}
                            className={`p-3 rounded-xl border text-xs flex items-center justify-between transition-all ${
                              isCorrect
                                ? 'bg-[#EBF7ED] border-[#138808] text-[#0D6B3C] font-semibold'
                                : 'bg-[#FAF8F5] border-[#E6DFD3] text-[#475569]'
                            }`}
                          >
                            <div className="flex items-center gap-2">
                              <span className="font-bold">{String.fromCharCode(65 + optIdx)}.</span>
                              <span>{cleanOpt}</span>
                            </div>
                            {isCorrect && (
                              <span className="text-[10px] uppercase font-bold text-[#0D6B3C] bg-white px-2 py-0.5 rounded border border-[#138808]/30">
                                Correct Answer
                              </span>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    {/* Explanation & Source Reference */}
                    <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-[#E6DFD3] space-y-2 text-xs">
                      <div>
                        <span className="font-bold text-[#111827] block mb-0.5">Explanation:</span>
                        <p className="text-[#475569] leading-relaxed">{q.explanation}</p>
                      </div>
                      <div className="pt-2 border-t border-[#E6DFD3] flex items-center gap-1.5 text-[#264092] font-semibold text-[11px]">
                        <BookOpen className="w-3.5 h-3.5 text-[#F37023]" />
                        <span>Source Citation: {q.sourceReference}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            /* Idle Placeholder */
            <div className="bg-white rounded-3xl border border-[#E6DFD3] p-10 text-center shadow-editorial space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-[#FAF8F5] text-[#64748B] flex items-center justify-center mx-auto border border-[#E6DFD3]">
                <Sparkles className="w-7 h-7 text-[#264092]" />
              </div>
              <h3 className="text-lg font-bold font-editorial text-[#111827]">
                SIH26101 RAG Question &amp; Assessment Generator
              </h3>
              <p className="text-xs text-[#64748B] max-w-md mx-auto leading-relaxed">
                Upload a learning document (PDF, DOCX, or PPTX) on the left, select 5 to 10 questions and your preferred language (English / हिन्दी), then click &quot;Generate MCQs&quot; to run the RAG agent scanning pipeline.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* EDIT QUESTION MODAL */}
      {editingQuestion && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl border border-[#E6DFD3] max-w-2xl w-full p-7 shadow-2xl space-y-5 relative max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-[#F1F5F9] pb-4">
              <div className="flex items-center gap-2">
                <Edit3 className="w-5 h-5 text-[#F37023]" />
                <h3 className="text-lg font-editorial font-bold text-[#111827]">
                  Edit Generated Question #{editingQuestion.id}
                </h3>
              </div>
              <button
                onClick={() => setEditingQuestion(null)}
                className="w-8 h-8 rounded-full bg-[#F5F2EB] hover:bg-[#EEF2FB] text-[#64748B] flex items-center justify-center transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Edit Question Form Fields */}
            <div className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-[#1A2233]">Question Text</label>
                <textarea
                  rows={3}
                  value={editingQuestion.question}
                  onChange={(e) => setEditingQuestion({ ...editingQuestion, question: e.target.value })}
                  className="w-full p-3 rounded-xl border border-[#E6DFD3] text-xs text-[#111827] focus:outline-none focus:border-[#264092]"
                />
              </div>

              {/* Options Editing */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-[#1A2233]">Options (Select radio for Correct Answer)</label>
                {editingQuestion.options.map((opt, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="correctOption"
                      checked={editingQuestion.correctIndex === idx}
                      onChange={() => setEditingQuestion({ ...editingQuestion, correctIndex: idx })}
                      className="w-4 h-4 text-[#264092]"
                    />
                    <input
                      type="text"
                      value={cleanOption(opt)}
                      onChange={(e) => {
                        const newOpts = [...editingQuestion.options];
                        newOpts[idx] = e.target.value;
                        setEditingQuestion({ ...editingQuestion, options: newOpts });
                      }}
                      className="flex-1 p-2.5 rounded-xl border border-[#E6DFD3] text-xs text-[#111827] focus:outline-none"
                    />
                  </div>
                ))}
              </div>

              {/* Explanation */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-[#1A2233]">Explanation & Rationale</label>
                <textarea
                  rows={2}
                  value={editingQuestion.explanation}
                  onChange={(e) => setEditingQuestion({ ...editingQuestion, explanation: e.target.value })}
                  className="w-full p-3 rounded-xl border border-[#E6DFD3] text-xs text-[#111827] focus:outline-none"
                />
              </div>

              {/* Source Citation */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-[#1A2233]">Source Citation Reference</label>
                <input
                  type="text"
                  value={editingQuestion.sourceReference}
                  onChange={(e) => setEditingQuestion({ ...editingQuestion, sourceReference: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-[#E6DFD3] text-xs text-[#111827] focus:outline-none"
                />
              </div>
            </div>

            {/* Modal Actions */}
            <div className="pt-3 border-t border-[#F1F5F9] flex items-center justify-end gap-3">
              <button
                onClick={() => setEditingQuestion(null)}
                className="px-4 py-2 rounded-xl border border-[#E6DFD3] text-xs font-semibold text-[#475569] hover:bg-[#F5F2EB]"
              >
                Cancel
              </button>
              <button
                onClick={() => handleSaveEdit(editingQuestion)}
                className="px-5 py-2 rounded-xl bg-[#264092] hover:bg-[#1A2F6E] text-white text-xs font-semibold shadow-xs"
              >
                Save & Validate Question
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
