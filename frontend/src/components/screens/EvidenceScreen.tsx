'use client';

import React, { useState, useMemo } from 'react';
import Image from 'next/image';
import { ArrowLeft, Printer, CheckCircle2, User, ExternalLink } from 'lucide-react';
import { CADRE_TEST_USERS, CadreUserTestResult } from '@/data/cadreTestResults';
import { useLanguage } from '@/context/LanguageContext';

interface EvidenceScreenProps {
  onBack: () => void;
  onExploreCourse?: (courseId: string) => void;
  onStartAssessment?: () => void;
}

export default function EvidenceScreen({ onBack }: EvidenceScreenProps) {
  const { t } = useLanguage();
  const [selectedUserId, setSelectedUserId] = useState<string>('user-001');
  const [auditFilter, setAuditFilter] = useState<'all' | 'assessment' | 'mcq_generator' | 'course'>('all');

  const currentUser: CadreUserTestResult =
    CADRE_TEST_USERS.find((u) => u.id === selectedUserId) || CADRE_TEST_USERS[0];

  const handlePrint = () => {
    window.print();
  };

  const filteredLogs = useMemo(() => {
    if (auditFilter === 'all') return currentUser.auditLogs;
    return currentUser.auditLogs.filter((log) => log.actionType === auditFilter);
  }, [currentUser, auditFilter]);

  return (
    <div className="p-4 sm:p-6 md:p-8 max-w-4xl mx-auto space-y-5 font-sans print:p-0 print:m-0 print:space-y-0 print:max-w-none">
      {/* Top Bar (Navigation & Officer Switcher) */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#E2E8F0] no-print">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#64748B] hover:text-[#1A2233] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{t.backToOverview}</span>
          </button>
          <span className="text-[#CBD5E1]">|</span>
          <span className="text-xs font-bold text-[#1A2233]">Officer Progress Report</span>
        </div>

        <button
          type="button"
          onClick={handlePrint}
          className="px-3.5 py-1.5 rounded-lg bg-[#1E293B] hover:bg-[#0F172A] text-white text-xs font-medium flex items-center gap-1.5 transition-colors cursor-pointer shadow-xs self-start sm:self-auto"
        >
          <Printer className="w-3.5 h-3.5" />
          <span>Print Progress Report</span>
        </button>
      </div>

      {/* 5-Officer Switcher Buttons */}
      <div className="flex items-center gap-1.5 flex-wrap no-print">
        <span className="text-xs font-semibold text-[#64748B] mr-1">Select Officer:</span>
        {CADRE_TEST_USERS.map((u) => {
          const isSelected = u.id === selectedUserId;
          return (
            <button
              key={u.id}
              type="button"
              onClick={() => setSelectedUserId(u.id)}
              className={`px-3 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer border ${
                isSelected
                  ? 'bg-[#1E293B] text-white border-[#1E293B]'
                  : 'bg-white text-[#475569] border-[#CBD5E1] hover:bg-[#F8FAFC]'
              }`}
            >
              {u.name} <span className="text-[11px] opacity-75 font-normal">({u.cadreShort})</span>
            </button>
          );
        })}
      </div>

      {/* ========================================================================= */}
      {/* REAL-WORLD OFFICIAL DOCUMENT SHEET (Takes up the whole single page in print)*/}
      {/* ========================================================================= */}
      <div className="bg-white border border-[#CBD5E1] rounded-lg shadow-sm p-6 sm:p-8 space-y-5 text-[#1E293B] single-page-doc print:border-none print:shadow-none print:p-0 print:m-0 print:h-[268mm] print:max-h-[268mm] print:flex print:flex-col print:justify-between">
        
        {/* Top Block: Letterhead, Officer Profile, Progression & Cadre */}
        <div className="space-y-4 print:space-y-3.5">
          {/* Document Letterhead */}
          <div className="border-b-2 border-[#1E293B] pb-3 flex items-start justify-between gap-4 print:pb-2.5 print:border-b-2">
            <div className="flex items-center gap-3.5">
              <div className="relative w-12 h-12 print:w-11 print:h-11 rounded-lg overflow-hidden border border-[#E2E8F0] shrink-0 shadow-2xs">
                <Image
                  src="/assets/logo.png"
                  alt="VidyaDhara Logo"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="space-y-0.5">
                <div className="text-[10px] uppercase font-bold tracking-wider text-[#264092] print:text-[10px]">
                  VidyaDhara · Competency &amp; Learning Platform
                </div>
                <h1 className="text-base sm:text-lg print:text-lg font-bold text-[#0F172A] tracking-tight">
                  Officer Progress Report
                </h1>
                <p className="text-xs print:text-[11px] text-[#64748B]">
                  Assessment Evaluation, Course Progression &amp; Cadre Readiness
                </p>
              </div>
            </div>

            <div className="text-right text-[11px] print:text-[11px] text-[#64748B] font-mono shrink-0 hidden sm:block">
              <div>Report Ref: VD-PRG-2026/{currentUser.employeeId.split('-').slice(-2).join('-')}</div>
              <div>Issue Date: {currentUser.newDate}</div>
            </div>
          </div>

          {/* Officer Profile Block (With PFP) */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 p-3.5 print:p-3 bg-[#F8FAFC] border border-[#E2E8F0] rounded-md print:gap-3.5">
            {/* Profile Picture (PFP) */}
            <div className="relative w-18 h-18 sm:w-20 sm:h-20 print:w-18 print:h-18 rounded-md overflow-hidden border border-[#CBD5E1] bg-[#E2E8F0] shrink-0 shadow-2xs">
              {currentUser.avatarUrl ? (
                <Image
                  src={currentUser.avatarUrl}
                  alt={currentUser.name}
                  fill
                  className="object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-[#64748B]">
                  <User className="w-8 h-8" />
                </div>
              )}
            </div>

            {/* Officer Details */}
            <div className="space-y-0.5 flex-1 text-xs print:text-xs">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-base print:text-base font-bold text-[#0F172A]">{currentUser.name}</h2>
                <span className="px-2 py-0.5 rounded text-[10px] print:text-[10px] font-semibold bg-[#E2E8F0] text-[#334155]">
                  {currentUser.cadreShort} Cadre · Batch {currentUser.batch}
                </span>
              </div>
              <div className="text-[#334155] font-medium print:text-[11px]">{currentUser.title}</div>
              <div className="text-[#64748B] print:text-[11px]">
                {currentUser.division} · {currentUser.station}
              </div>
              <div className="text-[11px] print:text-[11px] text-[#64748B] font-mono pt-0.5 flex flex-wrap gap-x-4 gap-y-0.5">
                <span>Employee ID: <strong>{currentUser.employeeId}</strong></span>
                <span>Karmayogi ID: <strong>{currentUser.karmayogiId}</strong></span>
              </div>
            </div>
          </div>

          {/* Core Progression Section (Initial Score -> Recommended Course -> Reassessment Score & Improvement) */}
          <div className="space-y-1.5 print:space-y-1.5">
            <div className="text-xs print:text-[11px] font-bold uppercase tracking-wider text-[#475569]">
              Assessment &amp; Course Progression
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 border border-[#CBD5E1] rounded-md overflow-hidden divide-y sm:divide-y-0 sm:divide-x divide-[#CBD5E1]">
              {/* 1. Initial Assessment Score */}
              <div className="p-3.5 print:p-2.5 bg-white flex flex-col justify-between">
                <div>
                  <span className="text-[11px] print:text-[10px] font-semibold text-[#64748B] block">
                    1. Initial Assessment Score
                  </span>
                  <div className="text-2xl print:text-2xl font-bold text-[#334155] mt-1">
                    {currentUser.previousScore}%
                  </div>
                  <p className="text-[11px] print:text-[10px] text-[#64748B] mt-0.5">
                    Taken on {currentUser.previousDate}
                  </p>
                </div>
                <p className="text-[10px] print:text-[9.5px] text-[#DC2626] font-medium pt-1 border-t border-[#F1F5F9] mt-2">
                  Identified training requirement
                </p>
              </div>

              {/* 2. Recommended iGOT Course */}
              <div className="p-3.5 print:p-2.5 bg-white flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[11px] print:text-[10px] font-semibold text-[#64748B] block">
                      2. Recommended iGOT Course
                    </span>
                    <a
                      href={currentUser.courseCompleted.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[9px] print:text-[8px] font-semibold uppercase tracking-wider text-[#264092] hover:text-[#1A2F6E] bg-[#EEF2FB] hover:bg-[#E0E8F9] px-1.5 py-0.5 rounded border border-[#264092]/20 inline-flex items-center gap-1 transition-colors"
                      title="Open course directly on official iGOT Karmayogi portal"
                    >
                      <span>iGOT Verified</span>
                      <ExternalLink className="w-2.5 h-2.5 no-print" />
                    </a>
                  </div>

                  <a
                    href={currentUser.courseCompleted.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block group/course"
                    title={`Open "${currentUser.courseCompleted.title}" on official iGOT Karmayogi portal`}
                  >
                    {currentUser.courseCompleted.image && (
                      <div className="relative w-full h-20 print:h-14 rounded overflow-hidden border border-[#CBD5E1] group-hover/course:border-[#264092] mb-1.5 bg-[#F8FAFC] transition-colors">
                        <Image
                          src={currentUser.courseCompleted.image}
                          alt={currentUser.courseCompleted.title}
                          fill
                          className="object-cover group-hover/course:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute top-1 right-1 no-print">
                          <span className="inline-flex items-center gap-0.5 text-[8.5px] font-bold text-[#F37023] bg-white/95 backdrop-blur-xs px-1.5 py-0.5 rounded shadow-2xs border border-[#F37023]/30">
                            <span>iGOT</span>
                            <ExternalLink className="w-2 h-2" />
                          </span>
                        </div>
                      </div>
                    )}

                    <div className="text-xs print:text-[10.5px] font-bold text-[#0F172A] group-hover/course:text-[#264092] leading-snug line-clamp-2 transition-colors">
                      {currentUser.courseCompleted.title}
                    </div>
                  </a>
                  <p className="text-[11px] print:text-[9.5px] text-[#64748B] mt-0.5">
                    {currentUser.courseCompleted.durationHours} Hours · {currentUser.courseCompleted.provider}
                  </p>
                </div>
                <div className="pt-1 border-t border-[#F1F5F9] mt-1.5 flex items-center justify-between">
                  <p className="text-[10px] print:text-[9.5px] text-[#059669] font-medium">
                    Completed on {currentUser.courseCompleted.completionDate}
                  </p>
                  <a
                    href={currentUser.courseCompleted.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[9.5px] font-bold text-[#F37023] hover:underline inline-flex items-center gap-0.5 no-print"
                  >
                    <span>View on iGOT</span>
                    <ExternalLink className="w-2.5 h-2.5" />
                  </a>
                </div>
              </div>

              {/* 3. Reassessment Score & Improvement */}
              <div className="p-3.5 print:p-2.5 bg-[#F0FDF4] flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] print:text-[10px] font-semibold text-[#065F46] block">
                      3. Reassessment Score
                    </span>
                    <span className="text-[10px] print:text-[9.5px] font-bold text-[#047857] bg-[#DCFCE7] px-1.5 py-0.5 rounded">
                      +{currentUser.improvementDelta}%
                    </span>
                  </div>
                  <div className="text-2xl print:text-2xl font-bold text-[#047857] mt-1">
                    {currentUser.newScore}%
                  </div>
                  <p className="text-[11px] print:text-[10px] text-[#065F46] mt-0.5">
                    Taken on {currentUser.newDate}
                  </p>
                </div>
                <p className="text-[10px] print:text-[9.5px] text-[#047857] font-bold pt-1 border-t border-[#BBF7D0] mt-2">
                  Passed
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Middle Block: Activity Audit Log (Ledger Style) */}
        <div className="space-y-1.5 print:space-y-2 print:my-2">
          <div className="flex items-center justify-between">
            <div className="text-xs print:text-[11px] font-bold uppercase tracking-wider text-[#475569]">
              Activity Audit Log
            </div>
            
            {/* Filter buttons */}
            <div className="flex items-center gap-1 text-[11px] no-print">
              {[
                { id: 'all', label: 'All' },
                { id: 'assessment', label: 'Assessments' },
                { id: 'mcq_generator', label: 'MCQ Generator' },
                { id: 'course', label: 'Courses' },
              ].map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setAuditFilter(f.id as any)}
                  className={`px-2 py-0.5 rounded text-[11px] transition-colors cursor-pointer ${
                    auditFilter === f.id
                      ? 'bg-[#1E293B] text-white font-semibold'
                      : 'text-[#64748B] hover:text-[#0F172A] hover:bg-[#F1F5F9]'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <div className="border border-[#CBD5E1] rounded-md overflow-hidden">
            <table className="w-full text-left text-xs print:text-[10.5px] border-collapse">
              <thead>
                <tr className="bg-[#F8FAFC] border-b border-[#CBD5E1] text-[#475569] font-semibold text-[11px] print:text-[10px]">
                  <th className="py-2 px-3 print:py-1.5 print:px-2.5 w-36">Date &amp; Time</th>
                  <th className="py-2 px-3 print:py-1.5 print:px-2.5 w-28">Activity</th>
                  <th className="py-2 px-3 print:py-1.5 print:px-2.5">Details</th>
                  <th className="py-2 px-3 print:py-1.5 print:px-2.5 w-36 text-right">Result / Summary</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0]">
                {filteredLogs.map((log) => (
                  <tr key={log.id} className="hover:bg-[#F8FAFC]">
                    <td className="py-2 px-3 print:py-2 print:px-2.5 text-[#64748B] font-mono text-[11px] print:text-[10px] align-top whitespace-nowrap">
                      {log.timestamp}
                    </td>
                    <td className="py-2 px-3 print:py-2 print:px-2.5 align-top">
                      <span
                        className={`inline-block px-1.5 py-0.5 rounded text-[10px] print:text-[9.5px] font-bold ${
                          log.actionType === 'assessment'
                            ? 'bg-blue-50 text-blue-800 border border-blue-200'
                            : log.actionType === 'mcq_generator'
                            ? 'bg-purple-50 text-purple-800 border border-purple-200'
                            : 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                        }`}
                      >
                        {log.actionType === 'assessment'
                          ? 'Assessment'
                          : log.actionType === 'mcq_generator'
                          ? 'MCQ Generator'
                          : 'Course'}
                      </span>
                    </td>
                    <td className="py-2 px-3 print:py-2 print:px-2.5 align-top">
                      <div className="font-semibold text-[#0F172A] print:text-[10.5px]">{log.actionTitle}</div>
                      <div className="text-[#64748B] text-[11px] print:text-[10px]">{log.details}</div>
                    </td>
                    <td className="py-2 px-3 print:py-2 print:px-2.5 text-right text-[#64748B] text-[11px] print:text-[10px] font-mono align-top whitespace-nowrap">
                      {log.metadata}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Bottom Block: Official Signatures Block (Anchored at page bottom) */}
        <div className="pt-6 print:pt-4 border-t-2 border-[#CBD5E1] mt-4 print:mt-auto">
          <div className="grid grid-cols-2 gap-8 text-xs print:text-[11px] text-center">
            <div className="space-y-6 print:space-y-4">
              <div className="h-8 print:h-7 border-b border-dashed border-[#94A3B8] flex items-end justify-center pb-1">
                <span className="font-serif italic text-[#475569] print:text-xs">{currentUser.name}</span>
              </div>
              <div>
                <span className="font-bold text-[#0F172A] block">Signature of Officer</span>
                <span className="text-[10px] print:text-[10px] text-[#64748B]">Employee ID: {currentUser.employeeId}</span>
              </div>
            </div>

            <div className="space-y-6 print:space-y-4">
              <div className="h-8 print:h-7 border-b border-dashed border-[#94A3B8] flex items-end justify-center pb-1">
                <span className="font-serif italic text-[#1E293B] print:text-xs">Dr. B. K. Mohapatra</span>
              </div>
              <div>
                <span className="font-bold text-[#0F172A] block">Competency Assessment Authority</span>
                <span className="text-[10px] print:text-[10px] text-[#64748B]">VidyaDhara Learning &amp; Assessment Platform</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
