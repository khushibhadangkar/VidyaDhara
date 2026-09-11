'use client';

import React, { useState, useEffect } from 'react';
import {
  Flame,
  Check,
  Calendar,
  Settings2,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { LearningCommitmentData } from '@/types';
import {
  getDefaultCommitment,
  loadCommitment,
  saveCommitment,
  recordStudySessionToday,
  getTodayStr,
  getLast30DaysList,
} from '@/lib/commitmentStore';

const DAYS_SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const DAYS_LETTERS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
const DURATION_OPTIONS = [15, 20, 30, 45];

interface LearningCommitmentCardProps {
  className?: string;
  variant?: 'compact' | 'full';
}

export default function LearningCommitmentCard({ className = '', variant }: LearningCommitmentCardProps) {
  // Always initialize with SSR-safe default to match server HTML exactly
  const [data, setData] = useState<LearningCommitmentData>(getDefaultCommitment);
  const [showSettings, setShowSettings] = useState(false);
  const [viewMode, setViewMode] = useState<'week' | 'month'>('week');

  const today = getTodayStr();
  const last30 = getLast30DaysList();
  const studyLogSet = new Set(data.studyLog);
  const todayMarked = studyLogSet.has(today);
  const now = new Date();
  const todayDow = now.getDay();

  // Cross-component sync & client hydration
  useEffect(() => {
    // Sync client localStorage after mount without triggering SSR hydration mismatch
    setData(loadCommitment());

    const handleUpdate = (e: Event) => {
      const customEvent = e as CustomEvent<LearningCommitmentData>;
      if (customEvent.detail) {
        setData(customEvent.detail);
      } else {
        setData(loadCommitment());
      }
    };
    window.addEventListener('vidyadhara_commitment_updated', handleUpdate);
    return () => window.removeEventListener('vidyadhara_commitment_updated', handleUpdate);
  }, []);

  const handleToggleDay = (dow: number) => {
    const updatedCommit = data.commitDays.includes(dow)
      ? data.commitDays.filter((d) => d !== dow)
      : [...data.commitDays, dow].sort();

    const updated = { ...data, commitDays: updatedCommit };
    setData(updated);
    saveCommitment(updated);
  };

  const handleSelectDuration = (mins: number) => {
    const updated = { ...data, dailyMinutes: mins };
    setData(updated);
    saveCommitment(updated);
  };

  const handleMarkToday = () => {
    if (todayMarked) return;
    const updated = recordStudySessionToday();
    setData(updated);

    try {
      confetti({
        particleCount: 50,
        spread: 50,
        origin: { y: 0.6 },
        colors: ['#F37023', '#FFA730', '#138808', '#264092'],
      });
    } catch {
      // Confetti fallback
    }
  };

  // Generate current week dates (Sun to Sat)
  const currentWeekDates = (() => {
    const startOfWeek = new Date(now);
    startOfWeek.setDate(now.getDate() - todayDow);
    return Array.from({ length: 7 }, (_, i) => {
      const d = new Date(startOfWeek);
      d.setDate(startOfWeek.getDate() + i);
      const str = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      return {
        dow: i,
        dateStr: str,
        dayNum: d.getDate(),
        isToday: i === todayDow,
        isStudied: studyLogSet.has(str),
        isCommitted: data.commitDays.includes(i),
      };
    });
  })();

  return (
    <div className={`bg-white rounded-2xl border border-[#E6DFD3] p-3.5 sm:p-4 shadow-editorial transition-all ${className}`}>
      {/* Top Row: Flame Icon + Streak Count + 1-Click Check In */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#F37023] to-[#FFA730] flex items-center justify-center text-white shrink-0 shadow-xs">
            <Flame className="w-4 h-4 fill-white" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="text-xs sm:text-sm font-bold text-[#111827] truncate" suppressHydrationWarning>
                {data.streak}-Day Karmayogi Habit · {data.dailyMinutes || 15}m/Day Commitment
              </span>
              {todayMarked ? (
                <span className="text-[9px] font-bold text-[#0D6B3C] bg-[#EBF7ED] px-1.5 py-0.5 rounded border border-[#138808]/20 whitespace-nowrap" suppressHydrationWarning>
                  ✓ Completed today
                </span>
              ) : (
                <span className="text-[9px] font-semibold text-[#D3540F] bg-[#FFF4EC] px-1.5 py-0.5 rounded border border-[#F37023]/20 whitespace-nowrap" suppressHydrationWarning>
                  Target: {data.dailyMinutes || 15}m
                </span>
              )}
            </div>
            <span className="text-[10px] text-[#64748B] block truncate" suppressHydrationWarning>
              {data.commitDays.length} days/wk scheduled · Cadre Record: {data.longestStreak}d
            </span>
          </div>
        </div>

        {/* Action button + Settings toggle */}
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            onClick={handleMarkToday}
            disabled={todayMarked}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1 shadow-xs ${
              todayMarked
                ? 'bg-[#EBF7ED] text-[#0D6B3C] border border-[#138808]/30 cursor-default'
                : 'bg-[#264092] hover:bg-[#1A2F6E] text-white hover:scale-105'
            }`}
          >
            <Check className="w-3.5 h-3.5" />
            <span>{todayMarked ? 'Logged' : 'Check In'}</span>
          </button>

          <button
            onClick={() => setShowSettings(!showSettings)}
            className="p-1.5 rounded-xl text-[#94A3B8] hover:text-[#111827] hover:bg-[#FAF8F5] transition-colors border border-transparent hover:border-[#E6DFD3]"
            title="Set study commitment days and duration"
          >
            <Settings2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Week vs Month View Switcher (Mini tabs) */}
      <div className="mt-2.5 pt-2 border-t border-[#F1F5F9] flex items-center justify-between text-[10px]">
        <span className="text-[#64748B] font-semibold flex items-center gap-1">
          <Calendar className="w-3 h-3 text-[#264092]" />
          {viewMode === 'week' ? 'This Week' : 'Last 30 Days'}
        </span>

        <div className="flex items-center gap-1">
          <button
            onClick={() => setViewMode('week')}
            className={`px-2 py-0.5 rounded text-[10px] font-bold transition-colors ${
              viewMode === 'week' ? 'bg-[#EEF2FB] text-[#264092]' : 'text-[#94A3B8] hover:text-[#475569]'
            }`}
          >
            Week
          </button>
          <button
            onClick={() => setViewMode('month')}
            className={`px-2 py-0.5 rounded text-[10px] font-bold transition-colors ${
              viewMode === 'month' ? 'bg-[#EEF2FB] text-[#264092]' : 'text-[#94A3B8] hover:text-[#475569]'
            }`}
          >
            30 Days
          </button>
        </div>
      </div>

      {/* 1. WEEK VIEW (Default, very small 7-day strip) */}
      {viewMode === 'week' && (
        <div className="grid grid-cols-7 gap-1 mt-1.5">
          {currentWeekDates.map((day) => (
            <div
              key={day.dow}
              title={`${DAYS_SHORT[day.dow]}: ${day.isStudied ? 'Studied' : day.isCommitted ? 'Committed' : 'Rest'}${day.isToday ? ' (Today)' : ''}`}
              className={`flex flex-col items-center py-1 rounded-lg text-center transition-all ${
                day.isToday
                  ? 'bg-[#EEF2FB] ring-1 ring-[#264092]/50'
                  : 'bg-[#FAF8F5]'
              }`}
            >
              <span className={`text-[9px] font-bold ${day.isToday ? 'text-[#264092]' : 'text-[#94A3B8]'}`}>
                {DAYS_LETTERS[day.dow]}
              </span>
              <div
                className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold mt-0.5 ${
                  day.isStudied
                    ? 'bg-[#138808] text-white shadow-xs'
                    : day.isToday
                    ? 'bg-[#264092] text-white'
                    : day.isCommitted
                    ? 'border border-[#F37023]/40 text-[#F37023] bg-white'
                    : 'text-[#94A3B8]'
                }`}
              >
                {day.isStudied ? '✓' : day.dayNum}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 2. MONTH VIEW (Very compact 30-day dots grid) */}
      {viewMode === 'month' && (
        <div className="grid grid-cols-10 gap-1 mt-1.5 p-1.5 rounded-xl bg-[#FAF8F5]">
          {last30.map((dateStr) => {
            const isStudied = studyLogSet.has(dateStr);
            const isCurrent = dateStr === today;
            const dayNum = parseInt(dateStr.split('-')[2], 10);
            return (
              <div
                key={dateStr}
                title={`${dateStr}${isStudied ? ' (Studied)' : ''}`}
                className={`aspect-square rounded flex items-center justify-center text-[8px] font-bold transition-all ${
                  isStudied
                    ? 'bg-[#138808] text-white'
                    : isCurrent
                    ? 'bg-[#EEF2FB] text-[#264092] ring-1 ring-[#264092]'
                    : 'bg-white text-[#94A3B8] border border-[#E6DFD3]/40'
                }`}
              >
                {dayNum}
              </div>
            );
          })}
        </div>
      )}

      {/* Inline Settings Dropdown (Only appears when settings icon is clicked) */}
      {showSettings && (
        <div className="mt-2.5 pt-2.5 border-t border-[#F1F5F9] space-y-2 text-xs animate-in fade-in duration-150">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-[#111827]">Karmayogi Learning Days:</span>
            <span className="text-[9px] text-[#64748B]">Tap to toggle</span>
          </div>
          <div className="grid grid-cols-7 gap-1">
            {DAYS_LETTERS.map((letter, dow) => {
              const isSelected = data.commitDays.includes(dow);
              return (
                <button
                  key={dow}
                  type="button"
                  onClick={() => handleToggleDay(dow)}
                  className={`py-1 rounded-md text-[10px] font-bold transition-all text-center ${
                    isSelected
                      ? 'bg-[#264092] text-white'
                      : 'bg-[#F1F5F9] text-[#64748B] hover:bg-[#E2E8F0]'
                  }`}
                >
                  {letter}
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between pt-1">
            <span className="text-[10px] font-bold text-[#111827]">Daily Capacity Target:</span>
            <div className="flex items-center gap-1">
              {DURATION_OPTIONS.map((mins) => (
                <button
                  key={mins}
                  type="button"
                  onClick={() => handleSelectDuration(mins)}
                  className={`px-1.5 py-0.5 rounded text-[9px] font-bold transition-all ${
                    data.dailyMinutes === mins
                      ? 'bg-[#264092] text-white'
                      : 'bg-[#F1F5F9] text-[#64748B] hover:bg-[#E2E8F0]'
                  }`}
                >
                  {mins}m
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
