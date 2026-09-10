'use client';

import React, { useState } from 'react';
import { 
  ArrowLeft, 
  UploadCloud, 
  FileText, 
  Sparkles, 
  CheckCircle2, 
  Layers, 
  Download, 
  Share2, 
  Play,
  RotateCcw,
  BookOpen
} from 'lucide-react';
import { SAMPLE_DOCUMENTS, SampleDoc } from '@/data/mockData';

interface PdfLabScreenProps {
  onBack: () => void;
  onOpenAssistant: (query: string) => void;
}

interface GeneratedMCQ {
  id: number;
  taxonomy: 'Recall' | 'Application' | 'Evaluation';
  question: string;
  options: string[];
  correctIndex: number;
  sourceReference: string;
  rationale: string;
}

export default function PdfLabScreen({ onBack, onOpenAssistant }: PdfLabScreenProps) {
  const [selectedDoc, setSelectedDoc] = useState<SampleDoc>(SAMPLE_DOCUMENTS[0]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [processStep, setProcessStep] = useState(0);
  const [generatedQuestions, setGeneratedQuestions] = useState<GeneratedMCQ[] | null>(null);
  const [userAnswers, setUserAnswers] = useState<{ [qId: number]: number }>({});
  const [showResults, setShowResults] = useState(false);

  const processingSteps = [
    'Parsing document layout & statistical tables...',
    'Extracting methodologies, formulas & sampling schemes...',
    'Applying Bloom’s Taxonomy for public service assessment...',
    'Synthesizing MCQs with explanatory answer keys...',
  ];

  const handleGenerate = () => {
    setIsProcessing(true);
    setProcessStep(0);
    setGeneratedQuestions(null);
    setShowResults(false);
    setUserAnswers({});

    const interval = setInterval(() => {
      setProcessStep((prev) => {
        if (prev < processingSteps.length - 1) {
          return prev + 1;
        } else {
          clearInterval(interval);
          setIsProcessing(false);
          // Set generated MCQs based on selectedDoc
          setGeneratedQuestions([
            {
              id: 1,
              taxonomy: 'Application',
              question: `According to the ${selectedDoc.title}, how does the rotational panel scheme in urban areas maintain longitudinal consistency across successive survey quarters?`,
              options: [
                'Each selected urban household is interviewed exactly 4 times in 4 consecutive quarters before being rotated out.',
                'The entire urban sample is replaced afresh every 30 days without overlap.',
                'Only rural households are revisited while urban households are interviewed once.',
                'Households that relocate during the quarter are replaced by their immediate neighbours without re-listing.'
              ],
              correctIndex: 0,
              sourceReference: `${selectedDoc.title}, Page 18, Section 2.4: 25% Rotational Panel Design`,
              rationale: 'In PLFS urban rotational scheme, an FSU is visited 4 times (first visit + 3 revisit quarters). 25% of the sample is replaced each quarter to enable precise measurement of quarter-on-quarter changes in labour force participation.'
            },
            {
              id: 2,
              taxonomy: 'Evaluation',
              question: 'Which activity status criterion takes precedence when classifying an individual as employed under Usual Principal Activity Status (ps)?',
              options: [
                'Major time spent criterion: status of activity on which the person spent relatively long time during the 365 days preceding the date of survey.',
                'The activity pursued for at least 1 hour on any single day of the reference week.',
                'Whether the person registered on the national e-Shram portal within the last calendar year.',
                'Any unpaid domestic chores carried out for less than 15 days in the reference year.'
              ],
              correctIndex: 0,
              sourceReference: `${selectedDoc.title}, Page 34, Concepts & Definitions (Usual Principal Status)`,
              rationale: 'Usual Principal Activity Status (ps) determines the activity status on which a person spent relatively long time (major time criterion) during the 365 days preceding the survey.'
            },
            {
              id: 3,
              taxonomy: 'Recall',
              question: 'What is the standard multiplier weight calculation applied to aggregate sample estimates to the national universe?',
              options: [
                'Multiplier is the inverse of the joint probability of selection of FSUs and households within strata.',
                'Multiplier is the ratio of urban population to total registered civil servants.',
                'Multiplier is always a fixed constant integer of 1,000 for every district.',
                'Multiplier is derived by dividing GDP at market prices by sample size.'
              ],
              correctIndex: 0,
              sourceReference: `${selectedDoc.title}, Appendix B: Estimation Procedure and Multipliers`,
              rationale: 'In MoSPI multi-stage sampling, the design weight or multiplier represents the reciprocal of the probability of inclusion, ensuring design-unbiased Horvitz-Thompson estimation.'
            }
          ]);
          return prev;
        }
      });
    }, 700);
  };

  const handleSelectAnswer = (qId: number, optionIdx: number) => {
    if (showResults) return;
    setUserAnswers((prev) => ({ ...prev, [qId]: optionIdx }));
  };

  return (
    <div className="p-8 space-y-8 max-w-6xl mx-auto">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E5E7EB]">
        <div>
          <button
            onClick={onBack}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#64748B] hover:text-[#264092] mb-2 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Overview</span>
          </button>
          <h1 className="text-3xl sm:text-4xl font-editorial font-bold text-[#111827] tracking-tight">
            PDF → AI MCQ Laboratory
          </h1>
          <p className="text-xs sm:text-sm text-[#64748B] mt-1 font-sans">
            Transform official MoSPI publications, survey manuals, and policy documents into rigorous assessments.
          </p>
        </div>

        <button
          onClick={() => onOpenAssistant('Help me create an assessment blueprint for PLFS')}
          className="px-4 py-2 rounded-xl border border-[#E5E7EB] hover:bg-white text-xs font-semibold flex items-center gap-2 transition-colors text-[#111827] shadow-xs self-start sm:self-auto"
        >
          <BookOpen className="w-3.5 h-3.5 text-[#264092]" />
          <span>Ask Assistant on Methodology</span>
        </button>
      </div>

      {/* Document Selector & Upload Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Pre-loaded Documents + Upload Dropzone (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white rounded-2xl border border-[#E5E7EB] p-5 shadow-xs space-y-4">
            <h3 className="text-sm font-bold text-[#111827] font-editorial uppercase tracking-wider">
              Select Official Publication
            </h3>

            <div className="space-y-2.5">
              {SAMPLE_DOCUMENTS.map((doc) => {
                const isSelected = selectedDoc.id === doc.id;
                return (
                  <div
                    key={doc.id}
                    onClick={() => setSelectedDoc(doc)}
                    className={`p-3.5 rounded-xl border transition-all duration-200 cursor-pointer flex items-start gap-3 ${
                      isSelected
                        ? 'bg-[#EEF2FB] border-[#264092] ring-1 ring-[#264092]'
                        : 'bg-white border-[#E5E7EB] hover:border-[#264092]/40'
                    }`}
                  >
                    <div className="p-2 rounded-lg bg-[#F5F2EB] border border-[#E6DFD3] shrink-0">
                      <FileText className="w-5 h-5 text-[#264092]" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] uppercase font-bold text-[#64748B]">
                          {doc.category}
                        </span>
                        <span className="text-[10px] text-[#94A3B8]">· {doc.pages} Pages</span>
                      </div>
                      <h4 className="text-xs font-bold text-[#111827] mt-0.5 leading-snug line-clamp-2">
                        {doc.title}
                      </h4>
                      <p className="text-[10px] text-[#64748B] mt-1 line-clamp-1">
                        {doc.fileSize} · Published {doc.published}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Drag and Drop Zone */}
            <div className="p-5 border-2 border-dashed border-[#CBD5E1] rounded-xl text-center bg-[#F5F2EB]/50 hover:bg-[#F5F2EB] transition-colors cursor-pointer group">
              <UploadCloud className="w-8 h-8 mx-auto text-[#64748B] group-hover:text-[#264092] transition-colors" />
              <p className="text-xs font-semibold text-[#111827] mt-2">
                Drop custom PDF report here
              </p>
              <p className="text-[10px] text-[#64748B] mt-0.5">
                Supports PDF, DOCX, XLSX up to 50MB (MoSPI Internal)
              </p>
            </div>

            {/* Generate Action Button */}
            <button
              disabled={isProcessing}
              onClick={handleGenerate}
              className="w-full py-3 rounded-xl bg-[#264092] hover:bg-[#1A2F6E] disabled:opacity-50 text-white text-xs font-semibold flex items-center justify-center gap-2 shadow-xs transition-colors"
            >
              <Sparkles className="w-4 h-4 text-[#FFA730]" />
              <span>{isProcessing ? 'Generating Questions...' : 'Generate AI MCQs from Selected PDF'}</span>
            </button>
          </div>
        </div>

        {/* Right: Processing Status or Generated Questions (7 cols) */}
        <div className="lg:col-span-7">
          {isProcessing ? (
            <div className="bg-white rounded-2xl border border-[#E5E7EB] p-8 text-center shadow-xs space-y-6">
              <div className="w-12 h-12 rounded-full bg-[#EEF2FB] text-[#264092] flex items-center justify-center mx-auto animate-pulse">
                <Sparkles className="w-6 h-6" />
              </div>

              <div className="space-y-2">
                <h3 className="text-lg font-bold font-editorial text-[#111827]">
                  Processing MoSPI Publication
                </h3>
                <p className="text-xs text-[#64748B]">
                  {processingSteps[processStep]}
                </p>
              </div>

              <div className="w-full max-w-sm mx-auto h-2 bg-[#EEF2FB] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#264092] rounded-full transition-all duration-500"
                  style={{ width: `${((processStep + 1) / processingSteps.length) * 100}%` }}
                />
              </div>

              <div className="space-y-2 text-left max-w-sm mx-auto pt-4">
                {processingSteps.map((step, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs">
                    {idx < processStep ? (
                      <CheckCircle2 className="w-4 h-4 text-[#264092] shrink-0" />
                    ) : idx === processStep ? (
                      <span className="w-4 h-4 rounded-full border-2 border-[#264092] border-t-transparent animate-spin shrink-0" />
                    ) : (
                      <span className="w-4 h-4 rounded-full border border-[#CBD5E1] shrink-0" />
                    )}
                    <span className={idx <= processStep ? 'text-[#111827] font-medium' : 'text-[#94A3B8]'}>
                      {step}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ) : generatedQuestions ? (
            /* Generated MCQs Suite */
            <div className="space-y-4">
              <div className="bg-white rounded-2xl border border-[#E5E7EB] p-5 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="text-[10px] uppercase tracking-wider font-bold text-[#264092] bg-[#EEF2FB] px-2.5 py-0.5 rounded-full">
                    Generated Laboratory Suite
                  </span>
                  <h3 className="text-base font-bold font-editorial text-[#111827] mt-1">
                    {selectedDoc.title}
                  </h3>
                  <p className="text-xs text-[#64748B]">
                    3 MCQs synthesized with Bloom&apos;s Taxonomy &amp; official citations.
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setShowResults(!showResults)}
                    className="px-3 py-1.5 rounded-lg border border-[#E6DFD3] hover:bg-[#EDE8DD] text-xs font-semibold text-[#111827] transition-colors"
                  >
                    {showResults ? 'Hide Explanations' : 'Check Answers & Score'}
                  </button>
                  <button
                    onClick={() => alert('Exported to SCORM / iGOT Karmayogi format!')}
                    className="p-2 rounded-lg bg-[#F5F2EB] hover:bg-[#EEF2FB] text-[#264092] transition-colors"
                    title="Export to iGOT Karmayogi package"
                  >
                    <Download className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Questions List */}
              <div className="space-y-4">
                {generatedQuestions.map((q, qIndex) => {
                  const selected = userAnswers[q.id];
                  const isCorrect = selected === q.correctIndex;

                  return (
                    <div
                      key={q.id}
                      className="bg-white rounded-2xl border border-[#E6DFD3] p-5 shadow-xs space-y-4"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="w-6 h-6 rounded-full bg-[#264092] text-white flex items-center justify-center text-xs font-semibold">
                            {qIndex + 1}
                          </span>
                          <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-[#F5F2EB] border border-[#E6DFD3] text-[#475569]">
                            Taxonomy: {q.taxonomy}
                          </span>
                        </div>

                        {showResults && (
                          <span
                            className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${
                              isCorrect
                                ? 'bg-[#EEF2FB] text-[#264092]'
                                : 'bg-[#FDEEEC] text-[#E25A53]'
                            }`}
                          >
                            {isCorrect ? 'Correct (+5 Pts)' : 'Needs Review'}
                          </span>
                        )}
                      </div>

                      <p className="text-xs sm:text-sm font-semibold text-[#111827] leading-snug">
                        {q.question}
                      </p>

                      {/* Options */}
                      <div className="space-y-2">
                        {q.options.map((opt, optIdx) => {
                          const isOptionSelected = selected === optIdx;
                          const isOptionCorrect = optIdx === q.correctIndex;

                          let style = 'bg-white border-[#E5E7EB] hover:border-[#264092]/40 text-[#111827]';
                          if (isOptionSelected && !showResults) {
                            style = 'bg-[#EEF2FB] border-[#264092] ring-1 ring-[#264092] font-semibold text-[#264092]';
                          }
                          if (showResults) {
                            if (isOptionCorrect) {
                              style = 'bg-[#EEF2FB] border-[#264092] text-[#264092] font-semibold';
                            } else if (isOptionSelected && !isOptionCorrect) {
                              style = 'bg-[#FDEEEC] border-[#E25A53] text-[#9E2A2B]';
                            } else {
                              style = 'bg-[#F5F2EB] border-[#E6DFD3] opacity-60';
                            }
                          }

                          return (
                            <button
                              key={optIdx}
                              onClick={() => handleSelectAnswer(q.id, optIdx)}
                              className={`w-full p-3 rounded-xl border text-left text-xs transition-all flex items-start gap-2.5 ${style}`}
                            >
                              <span className="w-5 h-5 rounded-full border border-current flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">
                                {String.fromCharCode(65 + optIdx)}
                              </span>
                              <span className="flex-1">{opt}</span>
                            </button>
                          );
                        })}
                      </div>

                      {/* Explanation if results shown */}
                      {showResults && (
                        <div className="p-3.5 rounded-xl bg-[#F5F2EB] border border-[#E6DFD3] text-xs space-y-1.5">
                          <p className="font-semibold text-[#111827]">Pedagogical Justification:</p>
                          <p className="text-[#475569] leading-relaxed">{q.rationale}</p>
                          <p className="text-[10px] text-[#264092] font-medium pt-1 border-t border-[#E6DFD3]">
                            Source: {q.sourceReference}
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            /* Idle Placeholder */
            <div className="bg-white rounded-2xl border border-[#E6DFD3] p-8 text-center shadow-xs space-y-4">
              <div className="w-12 h-12 rounded-full bg-[#F5F2EB] text-[#64748B] flex items-center justify-center mx-auto border border-[#E6DFD3]">
                <Layers className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold font-editorial text-[#111827]">
                Ready to Generate National Assessments
              </h3>
              <p className="text-xs text-[#64748B] max-w-sm mx-auto">
                Select one of the official MoSPI manuals on the left or drop an internal circular to generate high-yield MCQs aligned with the Karmayogi competency framework.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
