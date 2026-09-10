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
  Download, 
  BookOpen,
  Languages,
  Target,
  BarChart3,
  Presentation,
  FileCode,
  Check,
  X,
  AlertCircle,
  Sliders,
  Send,
  Eye
} from 'lucide-react';
import { SAMPLE_DOCUMENTS, SampleDoc } from '@/data/mockData';
import { useLanguage } from '@/context/LanguageContext';
import Badge from '@/components/common/Badge';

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
  language: 'English' | 'हिन्दी' | 'मराठी';
  sourceReference: string;
  status: 'Pending Validation' | 'Validated' | 'Approved' | 'Rejected';
  isEdited?: boolean;
}

export default function PdfLabScreen({ onBack, onOpenAssistant }: PdfLabScreenProps) {
  const { t } = useLanguage();

  // Material & File Upload State
  const [selectedDoc, setSelectedDoc] = useState<SampleDoc>(SAMPLE_DOCUMENTS[0]);
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);
  const [fileType, setFileType] = useState<'pdf' | 'docx' | 'pptx'>('pdf');

  // Generator Configurations (SIH26101 Specification)
  const [competency, setCompetency] = useState<string>('Statistical Methods & Sampling');
  const [difficulty, setDifficulty] = useState<'Beginner (Level 1)' | 'Intermediate (Level 2)' | 'Advanced (Level 3)' | 'Master (Level 4)'>('Intermediate (Level 2)');
  const [language, setLanguage] = useState<'English' | 'हिन्दी' | 'मराठी'>('English');
  const [questionCount, setQuestionCount] = useState<number>(5);
  const [questionType, setQuestionType] = useState<'Standard MCQs' | 'Case Study MCQs' | 'Formula & Computation MCQs'>('Standard MCQs');

  // Processing & Review States
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [processStep, setProcessStep] = useState<number>(0);
  const [generatedQuestions, setGeneratedQuestions] = useState<GeneratedAiQuestion[] | null>(null);

  // Edit Question Modal State
  const [editingQuestion, setEditingQuestion] = useState<GeneratedAiQuestion | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const processingSteps = [
    'Reading document text, tables, and formulas...',
    'Finding key statistical concepts and official definitions...',
    'Matching difficulty levels and topics...',
    'Creating practice questions with verified explanations...',
  ];

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploadedFileName(file.name);
      if (file.name.endsWith('.pptx')) setFileType('pptx');
      else if (file.name.endsWith('.docx') || file.name.endsWith('.txt')) setFileType('docx');
      else setFileType('pdf');
    }
  };

  const handleGenerate = () => {
    setIsProcessing(true);
    setProcessStep(0);
    setGeneratedQuestions(null);

    const interval = setInterval(() => {
      setProcessStep((prev) => {
        if (prev < processingSteps.length - 1) {
          return prev + 1;
        } else {
          clearInterval(interval);
          setIsProcessing(false);

          // Populate SIH26101 generated MCQs matching selected options
          const sourceDocName = uploadedFileName || selectedDoc.title;

          const mockGenerated: GeneratedAiQuestion[] = [
            {
              id: 1,
              question: language === 'हिन्दी' 
                ? `सर्वेक्षण मैनुअल (${sourceDocName}) के अनुसार, प्रथम चरण इकाइयों (FSUs) में उच्च अंतःवर्ग सहसंबंध होने पर नमूना प्रसरण को कैसे न्यूनतम किया जाता है?`
                : language === 'मराठी'
                ? `सर्वेक्षण मार्गदर्शकानुसार (${sourceDocName}), प्रथम टप्पा युनिट्स (FSUs) मध्ये उच्च अंतर्गत सहसंबंध असताना नमुना तफावत कशी कमी केली जाते?`
                : `According to ${sourceDocName}, when first-stage units (FSUs) exhibit high intra-cluster correlation, which sampling scheme minimizes the design variance of estimated totals?`,
              options: language === 'हिन्दी' ? [
                'प्रति FSU परिवारों की संख्या घटाएं और अधिक FSUs का नमूना लें।',
                'शहरी ब्लॉकों में बिना स्तरीकरण के सरल यादृच्छिक नमूनाकरण लागू करें।',
                'केवल ग्रामीण क्षेत्रों में नमूना आकार को दोगुना करें।',
                'सभी गैर-प्रतिक्रिया परिवारों को प्रतिस्थापित किए बिना बाहर कर दें।'
              ] : language === 'मराठी' ? [
                'प्रत्येक FSU मधील कुटुंबांची संख्या कमी करा आणि अधिक FSUs चे नमुने घ्या.',
                'नागरी ब्लॉक्समध्ये स्तरीकरणाशिवाय सोपे नमुने निवडा.',
                'केवळ ग्रामीण भागात नमुना आकार दुप्पट करा.',
                'सर्व प्रतिसाद न देणाऱ्या कुटुंबांना वगळा.'
              ] : [
                'Increase the number of sampled FSUs while reducing the number of ultimate households sampled per FSU.',
                'Apply simple random sampling without stratification across all urban enumeration blocks.',
                'Double the sampling fraction in rural sectors while keeping urban allocation constant.',
                'Exclude all non-response units without post-stratification adjustment.'
              ],
              correctIndex: 0,
              explanation: 'When intra-cluster correlation (roh) is positive, units within the same cluster are homogeneous. Sampling more clusters (FSUs) with fewer households per cluster maximizes the effective sample size and minimizes Kish design variance (DEFF = 1 + (b - 1)ρ).',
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
                : language === 'मराठी'
                ? `ग्राहक किंमत निर्देशांक (CPI 2012=100) संकलनात हंगामी अनुपलब्धतेसाठी मानक इम्पुटेशन पद्धत कोणती आहे?`
                : `In Consumer Price Index (CPI 2012=100) compilation, what is the official MoSPI imputation rule for a missing price quotation of a seasonal produce item in rural markets?`,
              options: language === 'हिन्दी' ? [
                'पिछले महीने की कीमत को अनिश्चित काल तक आगे बढ़ाएं।',
                'निकटवर्ती बाजार में समान उप-समूह के ज्यामितीय माध्य मूल्य परिवर्तन का उपयोग करके आरोपण करें।',
                'प्रभावित महीने के लिए वस्तु का मूल्य सूचकांक शून्य पर सेट करें।',
                'उस राज्य के लिए बास्केट भार से वस्तु को स्थायी रूप से हटा दें।'
              ] : language === 'मराठी' ? [
                'मागील महिन्याची किंमत अनिश्चित काळासाठी पुढे ठेवा.',
                'लगतच्या बाजारातील समान उप-गटाच्या भूमितीय मध्याचा वापर करून नोंद करा.',
                'बाधित अहवाल महिन्यासाठी वस्तूचा निर्देशांक शून्य वर सेट करा.',
                'त्या राज्यासाठी बास्केट वजनातून ती वस्तू कायमची वगळा.'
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
              sourceReference: `Manual on Consumer Price Index (Base 2012=100), Section 4.3: Imputation of Missing Quotes`,
              status: 'Pending Validation'
            },
            {
              id: 3,
              question: `Under UN-NQAF Principle 4 (Statistical Confidentiality), what is the threshold cell suppression requirement before releasing NSS microdata tabular aggregates?`,
              options: [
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
              sourceReference: `MoSPI Microdata Anonymization Protocols & NDSAP Sharing Charter (Section 6.1)`,
              status: 'Pending Validation'
            }
          ];

          setGeneratedQuestions(mockGenerated);
          return prev;
        }
      });
    }, 600);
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
    setGeneratedQuestions((prev) =>
      prev
        ? prev.map((q) => (q.id === updated.id ? { ...updated, isEdited: true, status: 'Validated' } : q))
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
            Upload learning materials (PDF, Word, PPT) to generate practice questions and summaries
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

            {/* Custom Drag & Drop File Upload Box */}
            <label className="p-6 border-2 border-dashed border-[#CBD5E1] rounded-2xl text-center bg-[#FAF8F5] hover:bg-[#EEF2FB]/50 hover:border-[#264092] transition-all cursor-pointer block group">
              <input
                type="file"
                accept=".pdf,.docx,.txt,.pptx"
                onChange={handleFileUpload}
                className="hidden"
              />
              <UploadCloud className="w-9 h-9 mx-auto text-[#64748B] group-hover:text-[#264092] group-hover:scale-110 transition-all" />
              <p className="text-xs font-bold text-[#1A2233] mt-2">
                {uploadedFileName ? `Uploaded: ${uploadedFileName}` : 'Drag & drop or click to upload material'}
              </p>
              <p className="text-[10px] text-[#64748B] mt-1">
                MoSPI Survey Manuals, Presentations (PPTX), or Microdata Guidelines up to 50MB
              </p>
            </label>

            {/* MoSPI Publication Presets */}
            <div className="space-y-2 pt-1">
              <span className="text-[11px] font-bold text-[#64748B] uppercase tracking-wider block">
                Or Select Official MoSPI Publication Preset:
              </span>

              <div className="space-y-2">
                {SAMPLE_DOCUMENTS.map((doc) => {
                  const isSelected = selectedDoc.id === doc.id && !uploadedFileName;
                  return (
                    <div
                      key={doc.id}
                      onClick={() => {
                        setSelectedDoc(doc);
                        setUploadedFileName(null);
                      }}
                      className={`p-3.5 rounded-2xl border transition-all duration-200 cursor-pointer flex items-start gap-3 ${
                        isSelected
                          ? 'bg-[#EEF2FB] border-[#264092] ring-1 ring-[#264092]'
                          : 'bg-white border-[#E6DFD3] hover:border-[#264092]/40'
                      }`}
                    >
                      <div className="p-2 rounded-xl bg-[#F5F2EB] border border-[#E6DFD3] shrink-0 mt-0.5">
                        <FileText className="w-4 h-4 text-[#264092]" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-bold uppercase text-[#F37023]">
                            {doc.category}
                          </span>
                          <span className="text-[10px] text-[#64748B] font-mono">{doc.pages} Pages</span>
                        </div>
                        <h4 className="text-xs font-bold text-[#111827] mt-0.5 line-clamp-1">
                          {doc.title}
                        </h4>
                        <p className="text-[10px] text-[#64748B] mt-0.5">
                          {doc.fileSize} · {doc.published}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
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
                <span>Target Competency</span>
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

            {/* Difficulty Level */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-[#1A2233] flex items-center gap-1.5">
                <BarChart3 className="w-3.5 h-3.5 text-[#264092]" />
                <span>Difficulty Level (FRAC Competency Level)</span>
              </label>
              <div className="grid grid-cols-2 gap-2">
                {(['Beginner (Level 1)', 'Intermediate (Level 2)', 'Advanced (Level 3)', 'Master (Level 4)'] as const).map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => setDifficulty(lvl)}
                    className={`p-2 rounded-xl text-[11px] font-semibold transition-all border text-center ${
                      difficulty === lvl
                        ? 'bg-[#EEF2FB] border-[#264092] text-[#264092] font-bold shadow-xs'
                        : 'bg-[#FAF8F5] border-[#E6DFD3] text-[#475569] hover:bg-white'
                    }`}
                  >
                    {lvl.split(' ')[0]} ({lvl.split('(')[1]}
                  </button>
                ))}
              </div>
            </div>

            {/* Language Selector */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-[#1A2233] flex items-center gap-1.5">
                <Languages className="w-3.5 h-3.5 text-[#138808]" />
                <span>Language</span>
              </label>
              <div className="flex items-center gap-2">
                {(['English', 'हिन्दी', 'मराठी'] as const).map((lang) => (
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

            {/* Number of Questions */}
            <div className="flex items-center justify-between pt-1">
              <label className="text-xs font-bold text-[#1A2233]">Number of Questions</label>
              <div className="flex items-center gap-1.5">
                {[5, 10, 15, 20].map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => setQuestionCount(num)}
                    className={`w-9 h-8 rounded-xl text-xs font-bold transition-all border ${
                      questionCount === num
                        ? 'bg-[#264092] text-white border-[#264092]'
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
              <span>{isProcessing ? 'Generating Questions...' : 'Generate MCQs & Quizzes'}</span>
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
                  SIH26101 AI Question Engine Active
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
            /* Generated MCQs Suite with Admin Review (Validate -> Edit -> Approve/Reject) */
            <div className="space-y-5">
              {/* Header Action Bar */}
              <div className="bg-white rounded-2xl border border-[#E6DFD3] p-5 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#264092] bg-[#EEF2FB] px-2.5 py-0.5 rounded-full">
                      Admin Review Pipeline
                    </span>
                    <span className="text-xs text-[#138808] font-bold font-mono">
                      {generatedQuestions.filter((q) => q.status === 'Approved').length} / {generatedQuestions.length} Approved
                    </span>
                  </div>
                  <h3 className="text-base font-bold font-editorial text-[#111827] mt-1">
                    {uploadedFileName || selectedDoc.title}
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
                    onClick={() => showToast('Successfully published approved questions to MoSPI Assessment Center & Cadre Question Bank!')}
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
                    {/* Question Header: Status Badge, Badges, Admin Actions */}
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

                      {/* Admin Workflow Action Buttons (Validate -> Edit -> Approve / Reject) */}
                      <div className="flex items-center gap-1.5 shrink-0">
                        {/* Validate Button */}
                        <button
                          onClick={() => handleValidateQuestion(q.id)}
                          className="px-2.5 py-1 rounded-lg bg-[#FAF8F5] border border-[#E6DFD3] hover:bg-[#EEF2FB] hover:text-[#264092] text-[11px] font-semibold text-[#475569] transition-colors flex items-center gap-1"
                          title="Validate question quality"
                        >
                          <ShieldCheck className="w-3.5 h-3.5 text-[#264092]" />
                          <span>Validate</span>
                        </button>

                        {/* Edit Button */}
                        <button
                          onClick={() => setEditingQuestion(q)}
                          className="px-2.5 py-1 rounded-lg bg-[#FAF8F5] border border-[#E6DFD3] hover:bg-[#FFF4EC] hover:text-[#F37023] text-[11px] font-semibold text-[#475569] transition-colors flex items-center gap-1"
                          title="Edit Question details"
                        >
                          <Edit3 className="w-3.5 h-3.5 text-[#F37023]" />
                          <span>Edit</span>
                        </button>

                        {/* Approve Button */}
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

                        {/* Reject Button */}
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

                    {/* Options List with Correct Answer Highlight */}
                    <div className="space-y-2">
                      {q.options.map((opt, optIdx) => {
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
                              <span>{opt}</span>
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
                SIH26101 Question & Quiz Generator
              </h3>
              <p className="text-xs text-[#64748B] max-w-md mx-auto leading-relaxed">
                Select or upload learning material on the left, configure competency parameters, and click "Generate MCQs & Quizzes" to initiate the AI generation & admin validation pipeline.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* EDIT QUESTION MODAL (Admin Workflow: Validate -> Edit -> Approve) */}
      {editingQuestion && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl border border-[#E6DFD3] max-w-2xl w-full p-7 shadow-2xl space-y-5 relative max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-[#F1F5F9] pb-4">
              <div className="flex items-center gap-2">
                <Edit3 className="w-5 h-5 text-[#F37023]" />
                <h3 className="text-lg font-editorial font-bold text-[#111827]">
                  Edit Generated Question # {editingQuestion.id}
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
              {/* Question Text */}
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
                      value={opt}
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
