'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { 
  Sparkles, 
  Pause, 
  Play,
  ChevronRight, 
  ChevronLeft, 
  X, 
  Volume2, 
  VolumeX, 
  RotateCcw,
  ExternalLink,
  Check
} from 'lucide-react';
import { NavScreen } from '@/components/layout/Sidebar';
import { AssessmentTab } from '@/components/screens/assessment/AssessmentHub';

interface InteractiveDemoTourProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectScreen: (screen: NavScreen, tab?: AssessmentTab) => void;
  onOpenAssistant: (query?: string) => void;
  tourMode?: 'general' | 'assessment';
}

export interface DemoStep {
  stepNumber: number;
  screen: NavScreen;
  tab?: AssessmentTab;
  targetSelector: string;
  title: string;
  description: string;
  narrationText: string;
  spotlightTarget: string;
  actionLabel: string;
  onAction?: () => void;
}

const GENERAL_TOUR_STEPS: DemoStep[] = [
  {
    stepNumber: 1,
    screen: 'home',
    targetSelector: '#tour-hero-overview',
    title: 'Dashboard Overview',
    description: 'View your overall proficiency score, national cadre rank, and active learning modules in one central place.',
    narrationText: 'Welcome to VidyaDhara. This is your main dashboard where you can see your profile, overall score, national rank, and active courses.',
    spotlightTarget: 'Dashboard Overview',
    actionLabel: 'Explore Dashboard'
  },
  {
    stepNumber: 2,
    screen: 'home',
    targetSelector: '#tour-competencies-matrix',
    title: 'Competency Radar Matrix',
    description: 'Interactive radar chart comparing your statistical skills against official target cadre benchmarks.',
    narrationText: 'This radar chart shows your skill levels in statistics, survey design, data quality, and computing compared to target goals.',
    spotlightTarget: 'Competency Matrix',
    actionLabel: 'View Matrix'
  },
  {
    stepNumber: 3,
    screen: 'pdflab',
    targetSelector: '#tour-ai-generator-card',
    title: 'Statistical Document Lab',
    description: 'Upload learning materials (PDF, Word, PPT) to auto-generate verified quizzes and training summaries.',
    narrationText: 'Upload official statistical manuals or PDFs to automatically extract knowledge and generate practice questions.',
    spotlightTarget: 'Document Lab',
    actionLabel: 'Explore Lab'
  },
  {
    stepNumber: 4,
    screen: 'home',
    targetSelector: '#tour-assistant-trigger',
    title: 'VidyaDhara AI Assistant',
    description: 'Ask questions anytime to get instant statistical guidance based on official MoSPI manuals.',
    narrationText: 'Ask the AI assistant any question to get quick, clear answers based on official MoSPI manuals.',
    spotlightTarget: 'AI Assistant',
    onAction: () => {},
    actionLabel: 'Ask AI Assistant'
  }
];

const ASSESSMENT_TOUR_STEPS: DemoStep[] = [
  {
    stepNumber: 1,
    screen: 'assessment',
    tab: 'take-assessment',
    targetSelector: '#tour-take-assessment',
    title: '1. Take Adaptive Assessment',
    description: 'Take adaptive tests with live auto-saving, zero-data-loss protection, and dynamic difficulty adjustment.',
    narrationText: 'In the Assessment Center, officers take adaptive tests that dynamically adjust difficulty with live auto-saving and zero data loss.',
    spotlightTarget: 'Adaptive Assessment',
    actionLabel: 'Start Test'
  },
  {
    stepNumber: 2,
    screen: 'assessment',
    tab: 'my-results',
    targetSelector: '#tour-score-card',
    title: '2. Scoring & Instant "Teach Me Why"',
    description: 'Instant automated scoring paired with "Teach Me Why" deep-dives featuring formulas, misconceptions, and memory aids.',
    narrationText: 'When tests are submitted, officers receive automated scores and can click Teach Me Why to see exact mathematical formulas and official citations.',
    spotlightTarget: 'Scoring & Teach Me Why',
    actionLabel: 'Explore Teach Me Why'
  },
  {
    stepNumber: 3,
    screen: 'assessment',
    tab: 'my-results',
    targetSelector: '#tour-skill-gaps',
    title: '3. Precision Skill-Gap Diagnosis',
    description: 'Automated gap analysis pinpoints exact sub-skill weaknesses against official target benchmarks.',
    narrationText: 'VidyaDhara automatically analyzes your performance to diagnose exact skill gaps like variance estimation and small area estimation.',
    spotlightTarget: 'Skill-Gap Diagnosis',
    actionLabel: 'View Skill Gaps'
  },
  {
    stepNumber: 4,
    screen: 'assessment',
    tab: 'my-results',
    targetSelector: '#tour-recommended-courses-gap',
    title: '4. AI-Recommended iGOT Courses',
    description: 'Direct 1-click pathways to assigned iGOT Karmayogi modules mapped specifically to close identified gaps.',
    narrationText: 'Targeted iGOT Karmayogi courses and TPAC training are recommended to directly address your specific weaknesses.',
    spotlightTarget: 'iGOT Courses',
    actionLabel: 'View Courses'
  },
  {
    stepNumber: 5,
    screen: 'assessment',
    tab: 'progress',
    targetSelector: '#tour-progress-timeline',
    title: '5. Reassessment Closes the Gap',
    description: 'Measure before vs after skill growth (+36% gain) through post-learning reassessments that close the competency loop.',
    narrationText: 'After completing training, post-learning reassessments measure your score improvements and verify that the competency gap is closed.',
    spotlightTarget: 'Closed-Loop Growth',
    actionLabel: 'See Reassessment'
  }
];

export default function InteractiveDemoTour({
  isOpen,
  onClose,
  onSelectScreen,
  onOpenAssistant,
  tourMode = 'general',
}: InteractiveDemoTourProps) {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [boxRect, setBoxRect] = useState<{
    top: number;
    left: number;
    width: number;
    height: number;
    found: boolean;
  }>({
    top: 100,
    left: 280,
    width: 600,
    height: 400,
    found: false,
  });

  const steps = tourMode === 'assessment' ? ASSESSMENT_TOUR_STEPS : GENERAL_TOUR_STEPS;

  // Reset step index whenever tour opens or mode changes
  useEffect(() => {
    if (isOpen) {
      setCurrentStepIndex(0);
      setIsPlaying(true);
    }
  }, [isOpen, tourMode]);

  const currentStep = steps[currentStepIndex];

  // Subtle Chime Sound
  const playFocusChime = () => {
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(360, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(720, ctx.currentTime + 0.1);
      gain.gain.setValueAtTime(0.04, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.1);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.1);
    } catch {
      // Audio fallback
    }
  };

  // Web Speech API Narration
  const speakNarration = useCallback((text: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window) || isMuted) return;

    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.95;
      utterance.pitch = 1.0;
      utterance.lang = 'en-US';

      const voices = window.speechSynthesis.getVoices();
      const preferredVoice = voices.find(
        v => v.lang.startsWith('en') && (
          v.name.includes('Google') || 
          v.name.includes('Natural') || 
          v.name.includes('Samantha') || 
          v.name.includes('Alex') || 
          v.name.includes('Karen') || 
          v.name.includes('Daniel')
        )
      ) || voices.find(v => v.lang.startsWith('en'));

      if (preferredVoice) {
        utterance.voice = preferredVoice;
      }

      window.speechSynthesis.speak(utterance);
    } catch {
      // Speech synthesis fallback
    }
  }, [isMuted]);

  // Continuous Frame Tracking Loop
  useEffect(() => {
    if (!isOpen) return;

    let animId: number;

    const trackFrame = () => {
      const el = document.querySelector(currentStep.targetSelector);
      if (el) {
        const rect = el.getBoundingClientRect();
        const pad = currentStep.targetSelector === '#tour-assistant-trigger' ? 8 : 10;

        const top = Math.max(8, rect.top - pad);
        const left = Math.max(8, rect.left - pad);
        const width = Math.min(window.innerWidth - left - 8, rect.width + pad * 2);
        const height = Math.min(window.innerHeight - top - 8, rect.height + pad * 2);

        setBoxRect((prev) => {
          if (
            Math.abs(prev.top - top) < 0.5 &&
            Math.abs(prev.left - left) < 0.5 &&
            Math.abs(prev.width - width) < 0.5 &&
            Math.abs(prev.height - height) < 0.5 &&
            prev.found === true
          ) {
            return prev;
          }
          return { top, left, width, height, found: true };
        });
      } else {
        setBoxRect({
          top: 80,
          left: 270,
          width: window.innerWidth - 290,
          height: window.innerHeight - 250,
          found: false,
        });
      }
      animId = requestAnimationFrame(trackFrame);
    };

    animId = requestAnimationFrame(trackFrame);
    return () => cancelAnimationFrame(animId);
  }, [isOpen, currentStep.targetSelector]);

  // Step change trigger
  useEffect(() => {
    if (!isOpen) return;

    playFocusChime();
    onSelectScreen(currentStep.screen, currentStep.tab);

    const scrollTimer = setTimeout(() => {
      const el = document.querySelector(currentStep.targetSelector);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'nearest' });
      }
    }, 120);

    const speechTimer = setTimeout(() => {
      speakNarration(currentStep.narrationText);
    }, 400);

    return () => {
      clearTimeout(scrollTimer);
      clearTimeout(speechTimer);
    };
  }, [currentStepIndex, isOpen, onSelectScreen, currentStep.screen, currentStep.tab, currentStep.targetSelector, speakNarration, currentStep.narrationText]);

  // Auto-advance timer (8 seconds) - Stops at the last step, does NOT loop
  useEffect(() => {
    if (!isOpen || !isPlaying) return;

    if (currentStepIndex >= steps.length - 1) {
      setIsPlaying(false);
      return;
    }

    const timer = setInterval(() => {
      setCurrentStepIndex((prev) => {
        if (prev < steps.length - 1) {
          return prev + 1;
        } else {
          setIsPlaying(false);
          return prev;
        }
      });
    }, 8000);

    return () => clearInterval(timer);
  }, [isOpen, isPlaying, steps.length, currentStepIndex]);

  if (!isOpen) return null;

  const isLastStep = currentStepIndex === steps.length - 1;
  const isFirstStep = currentStepIndex === 0;

  const handleNext = () => {
    if (isLastStep) {
      handleClose();
    } else {
      setCurrentStepIndex((prev) => Math.min(steps.length - 1, prev + 1));
    }
  };

  const handlePrev = () => {
    setCurrentStepIndex((prev) => Math.max(0, prev - 1));
  };

  const handleAction = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    if (currentStep.onAction) currentStep.onAction();
    onClose();
  };

  const handleClose = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    onClose();
  };

  const progressPercentage = ((currentStepIndex + 1) / steps.length) * 100;

  return (
    <div className="fixed inset-0 z-50 pointer-events-auto select-none overflow-hidden animate-in fade-in duration-200">
      {/* SVG CUTOUT SPOTLIGHT MASK */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none z-10 transition-all duration-500 ease-out">
        <defs>
          <mask id="spotlight-mask">
            <rect x="0" y="0" width="100%" height="100%" fill="white" />
            <rect
              x={boxRect.left}
              y={boxRect.top}
              width={boxRect.width}
              height={boxRect.height}
              rx="18"
              ry="18"
              fill="black"
              className="transition-all duration-500 ease-out"
            />
          </mask>
        </defs>
        <rect
          x="0"
          y="0"
          width="100%"
          height="100%"
          fill="rgba(15, 23, 42, 0.55)"
          mask="url(#spotlight-mask)"
        />
      </svg>

      {/* MINIMAL SPOTLIGHT FOCUS BORDER */}
      <div
        className="absolute rounded-2xl border-2 border-[#F37023] shadow-[0_0_30px_rgba(243,112,35,0.4)] pointer-events-none transition-all duration-500 ease-out z-20"
        style={{
          top: `${boxRect.top}px`,
          left: `${boxRect.left}px`,
          width: `${boxRect.width}px`,
          height: `${boxRect.height}px`,
        }}
      />

      {/* ULTRA-MINIMAL FLOATING DECK CARD AT BOTTOM */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 max-w-lg w-[92%] bg-white/95 text-[#1A2233] rounded-2xl border border-[#E6DFD3] p-4 shadow-2xl backdrop-blur-xl space-y-3 z-30 animate-in slide-in-from-bottom-4 duration-300 overflow-hidden">
        
        {/* Subtle Top Progress Bar */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-[#F1F5F9]">
          <div 
            className="h-full bg-[#F37023] transition-all duration-500 ease-out"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>

        {/* Top Header Row */}
        <div className="flex items-center justify-between pt-0.5 border-b border-[#F1F5F9] pb-2">
          <div className="flex items-center gap-2">
            <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wider uppercase border ${
              tourMode === 'assessment'
                ? 'bg-[#FFF4EC] text-[#F37023] border-[#F37023]/25'
                : 'bg-[#EEF2FB] text-[#264092] border-[#264092]/15'
            }`}>
              {tourMode === 'assessment' ? 'Assessment Tour' : 'Platform Tour'} · {currentStepIndex + 1}/{steps.length}
            </span>
            <span className="text-xs font-bold text-[#1A2233] font-editorial">
              {currentStep.spotlightTarget}
            </span>
          </div>

          {/* Minimal Controls */}
          <div className="flex items-center gap-1">
            <button
              onClick={() => speakNarration(currentStep.narrationText)}
              className="p-1 rounded-lg text-[#64748B] hover:text-[#264092] hover:bg-[#EEF2FB] transition-colors"
              title="Replay Voice"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>

            <button
              onClick={() => {
                setIsMuted(!isMuted);
                if (!isMuted && typeof window !== 'undefined' && 'speechSynthesis' in window) {
                  window.speechSynthesis.cancel();
                }
              }}
              className="p-1 rounded-lg text-[#64748B] hover:text-[#264092] hover:bg-[#EEF2FB] transition-colors"
              title={isMuted ? 'Unmute' : 'Mute'}
            >
              {!isMuted ? <Volume2 className="w-3.5 h-3.5 text-[#F37023]" /> : <VolumeX className="w-3.5 h-3.5" />}
            </button>

            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="p-1 rounded-lg text-[#64748B] hover:text-[#264092] hover:bg-[#EEF2FB] transition-colors"
              title={isPlaying ? 'Pause' : 'Play'}
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            </button>

            <button
              onClick={handleClose}
              className="p-1 rounded-lg text-[#64748B] hover:text-red-600 hover:bg-red-50 transition-colors ml-1"
              title="Close Tour"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Step Title & 1-Line Description */}
        <div key={currentStepIndex} className="space-y-0.5 animate-in fade-in duration-200">
          <h3 className="text-sm font-bold font-editorial text-[#1A2233]">
            {currentStep.title}
          </h3>
          <p className="text-xs text-[#475569] leading-normal font-sans">
            {currentStep.description}
          </p>
        </div>

        {/* Bottom Actions Row */}
        <div className="flex items-center justify-between pt-1 border-t border-[#F1F5F9]">
          <div className="flex items-center gap-2">
            <button
              disabled={isFirstStep}
              onClick={handlePrev}
              className="px-2.5 py-1.5 rounded-lg border border-[#E6DFD3] hover:bg-[#FAF8F5] text-[#475569] text-xs font-semibold flex items-center gap-1 transition-colors disabled:opacity-40 disabled:pointer-events-none"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              <span>Back</span>
            </button>

            {/* Step Pills */}
            <div className="flex items-center gap-1 px-1">
              {steps.map((s, idx) => (
                <button
                  key={s.stepNumber}
                  onClick={() => setCurrentStepIndex(idx)}
                  className={`h-1.5 rounded-full transition-all ${
                    currentStepIndex === idx ? 'bg-[#264092] w-4' : 'bg-[#E2E8F0] w-1.5 hover:bg-[#94A3B8]'
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleAction}
              className="px-3 py-1.5 rounded-lg border border-[#264092]/30 hover:bg-[#EEF2FB] text-[#264092] text-xs font-semibold transition-colors flex items-center gap-1"
            >
              <span>{currentStep.actionLabel}</span>
              <ExternalLink className="w-3 h-3" />
            </button>

            <button
              onClick={handleNext}
              className={`px-4 py-1.5 rounded-lg text-white text-xs font-bold shadow-xs transition-all flex items-center gap-1.5 ${
                isLastStep
                  ? 'bg-[#138808] hover:bg-[#0D6B3C]'
                  : 'bg-[#264092] hover:bg-[#1A2F6E]'
              }`}
            >
              <span>{isLastStep ? 'Finish' : 'Next'}</span>
              {isLastStep ? <Check className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
