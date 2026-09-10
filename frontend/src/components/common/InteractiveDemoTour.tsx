'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { 
  Sparkles, 
  Play, 
  Pause, 
  SkipForward, 
  SkipBack, 
  X, 
  CheckCircle2, 
  ArrowRight, 
  Volume2, 
  VolumeX, 
  RotateCcw,
  Compass
} from 'lucide-react';
import { NavScreen } from '@/components/layout/Sidebar';
import { AssessmentTab } from '@/components/screens/assessment/AssessmentHub';

interface InteractiveDemoTourProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectScreen: (screen: NavScreen, tab?: AssessmentTab) => void;
  onOpenAssistant: (query?: string) => void;
}

export interface DemoStep {
  stepNumber: number;
  screen: NavScreen;
  tab?: AssessmentTab;
  targetSelector: string;
  title: string;
  subtitle: string;
  description: string;
  narrationText: string;
  keyHighlights: string[];
  spotlightTarget: string;
  badge: string;
  actionLabel: string;
  onAction?: () => void;
}

export default function InteractiveDemoTour({
  isOpen,
  onClose,
  onSelectScreen,
  onOpenAssistant,
}: InteractiveDemoTourProps) {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);

  // Dynamic Target Spotlight Box State calculated from real DOM elements
  const [boxRect, setBoxRect] = useState<{
    top: number;
    left: number;
    width: number;
    height: number;
  }>({
    top: 100,
    left: 200,
    width: 600,
    height: 400,
  });

  const steps: DemoStep[] = [
    {
      stepNumber: 1,
      screen: 'home',
      targetSelector: '#tour-hero-overview',
      title: '1. Dashboard Overview',
      subtitle: 'Officer Profile & Core Metrics',
      description: 'View your overall proficiency score, national cadre rank, and active learning modules in one central place.',
      narrationText: 'Here is your dashboard overview showing your overall proficiency score, cadre rank, and active learning modules.',
      keyHighlights: [
        'Overall Proficiency: 78%',
        'National Cadre Rank: Top 18%',
        'Active Learning Module Tracker'
      ],
      spotlightTarget: 'Dashboard Overview',
      badge: 'Overview',
      actionLabel: 'Explore Dashboard'
    },
    {
      stepNumber: 2,
      screen: 'home',
      targetSelector: '#tour-competencies-matrix',
      title: '2. Competency Radar Matrix',
      subtitle: 'FRAC Skill Framework',
      description: 'Interactive radar chart comparing your statistical skills against target cadre benchmarks.',
      narrationText: 'This radar matrix compares your statistical skills against official cadre benchmarks across core domains.',
      keyHighlights: [
        'Interactive 6-Axis Radar Chart',
        'Cadre & Target Benchmarks',
        'Sub-Skill Level Meters'
      ],
      spotlightTarget: 'Competency Radar Matrix',
      badge: 'Competencies',
      actionLabel: 'View Competencies'
    },
    {
      stepNumber: 3,
      screen: 'assessment',
      tab: 'take-assessment',
      targetSelector: '#tour-take-assessment',
      title: '3. Proctored Assessments',
      subtitle: 'Adaptive Engine & Languages',
      description: 'Take proctored assessments with dynamic difficulty in English, Hindi, or Marathi.',
      narrationText: 'In Proctored Assessments, you can select question sources, adaptive difficulty, and languages.',
      keyHighlights: [
        'AI or Question Bank Selector',
        'Real-time Adaptive Difficulty',
        'English, हिन्दी, Marathi Support'
      ],
      spotlightTarget: 'Proctored Assessments',
      badge: 'Assessments',
      actionLabel: 'Start Assessment'
    },
    {
      stepNumber: 4,
      screen: 'assessment',
      tab: 'my-results',
      targetSelector: '#tour-skill-gaps',
      title: '4. Skill-Gap Analysis',
      subtitle: 'Automated Training Recommendations',
      description: 'Automated gap analysis showing what needs improvement with direct links to iGOT and TPAC courses.',
      narrationText: 'Automated Skill Gap Analysis identifies weak areas and connects them directly to iGOT and TPAC courses.',
      keyHighlights: [
        'Automated Gap Detection',
        'Clear "What Needs Improvement" Guide',
        'Direct iGOT & TPAC Course Links'
      ],
      spotlightTarget: 'Skill-Gap Analysis',
      badge: 'Skill Gaps',
      actionLabel: 'View Skill Gaps'
    },
    {
      stepNumber: 5,
      screen: 'assessment',
      tab: 'my-results',
      targetSelector: '#tour-progress-timeline',
      title: '5. Progress & Reassessment',
      subtitle: 'Before → Training → After Uplift',
      description: 'Track your growth from baseline entry score to verified post-training mastery.',
      narrationText: 'Track your progress from baseline to mastery, and launch reassessments anytime.',
      keyHighlights: [
        'Before → Training → After Timeline',
        'Reassess Now Action Button',
        '+33% Measured Skill Uplift'
      ],
      spotlightTarget: 'Progress & Reassessment',
      badge: 'Progress',
      actionLabel: 'Reassess Now'
    },
    {
      stepNumber: 6,
      screen: 'pdflab',
      targetSelector: '#tour-ai-generator',
      title: '6. AI Question Generator',
      subtitle: 'Admin & Trainer Suite',
      description: 'Upload learning materials (PDF, Word, PPT) to auto-generate quizzes with an admin review pipeline.',
      narrationText: 'Upload learning material here to generate questions with a validate, edit, and approve review workflow.',
      keyHighlights: [
        'PDF, Word & PPT File Uploads',
        'Competency & Difficulty Parameters',
        'Validate ➔ Edit ➔ Approve Workflow'
      ],
      spotlightTarget: 'AI Question Generator',
      badge: 'AI Generator',
      actionLabel: 'Try Question Generator'
    },
    {
      stepNumber: 7,
      screen: 'home',
      targetSelector: '#tour-assistant-trigger',
      title: '7. VidyaDhara AI Assistant',
      subtitle: '24/7 Statistical Mentor',
      description: 'Ask questions anytime to get instant answers based on official MoSPI manuals and guidelines.',
      narrationText: 'Use VidyaDhara AI Assistant for instant statistical guidance grounded in MoSPI manuals.',
      keyHighlights: [
        'Instant Statistical Answers',
        'MoSPI Survey Manual Grounding',
        'Multilingual Query Support'
      ],
      spotlightTarget: 'VidyaDhara AI Assistant',
      badge: 'AI Assistant',
      onAction: () => onOpenAssistant('Explain NSS stratified sampling methods'),
      actionLabel: 'Ask Assistant'
    }
  ];

  const currentStep = steps[currentStepIndex];

  // Subtle Focus Chime Sound
  const playFocusChime = () => {
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(380, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(680, ctx.currentTime + 0.12);
      gain.gain.setValueAtTime(0.06, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.12);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.12);
    } catch {
      // Audio fallback
    }
  };

  // Speech Narration Web Speech API
  const speakNarration = useCallback((text: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window) || isMuted) return;

    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 1.0;
      utterance.pitch = 1.0;
      window.speechSynthesis.speak(utterance);
    } catch {
      // Speech synthesis fallback
    }
  }, [isMuted]);

  // Recalculate target DOM element position & smooth scroll
  const updateTargetPosition = useCallback(() => {
    if (typeof document === 'undefined') return;

    const el = document.querySelector(currentStep.targetSelector);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'nearest' });
      const rect = el.getBoundingClientRect();
      const pad = 12;

      setBoxRect({
        top: Math.max(8, rect.top - pad),
        left: Math.max(8, rect.left - pad),
        width: Math.min(window.innerWidth - 16, rect.width + pad * 2),
        height: Math.min(window.innerHeight - 16, rect.height + pad * 2),
      });
    } else {
      // Fallback center position
      setBoxRect({
        top: window.innerHeight * 0.22,
        left: window.innerWidth * 0.2,
        width: window.innerWidth * 0.6,
        height: window.innerHeight * 0.5,
      });
    }
  }, [currentStep.targetSelector]);

  // Handle step change
  useEffect(() => {
    if (!isOpen) return;

    playFocusChime();
    onSelectScreen(currentStep.screen, currentStep.tab);

    const t1 = setTimeout(() => {
      updateTargetPosition();
    }, 120);

    const t2 = setTimeout(() => {
      updateTargetPosition();
      speakNarration(currentStep.narrationText);
    }, 350);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [currentStepIndex, isOpen, onSelectScreen, currentStep.screen, currentStep.tab, updateTargetPosition, speakNarration, currentStep.narrationText]);

  // Listen to window resize/scroll to update spotlight box position
  useEffect(() => {
    if (!isOpen) return;

    const handleScrollOrResize = () => updateTargetPosition();
    window.addEventListener('resize', handleScrollOrResize);
    window.addEventListener('scroll', handleScrollOrResize, true);

    return () => {
      window.removeEventListener('resize', handleScrollOrResize);
      window.removeEventListener('scroll', handleScrollOrResize, true);
    };
  }, [isOpen, updateTargetPosition]);

  // Auto-advance timer (8 seconds)
  useEffect(() => {
    if (!isOpen || !isPlaying) return;

    const timer = setInterval(() => {
      setCurrentStepIndex((prev) => (prev + 1) % steps.length);
    }, 8500);

    return () => clearInterval(timer);
  }, [isOpen, isPlaying, steps.length]);

  if (!isOpen) return null;

  const handleNext = () => setCurrentStepIndex((prev) => (prev + 1) % steps.length);
  const handlePrev = () => setCurrentStepIndex((prev) => (prev - 1 + steps.length) % steps.length);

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

  return (
    <div className="fixed inset-0 z-50 pointer-events-auto select-none overflow-hidden animate-in fade-in duration-300">
      {/* SVG CUTOUT SPOTLIGHT MASK OVERLAY */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none z-10 transition-all duration-700 ease-out">
        <defs>
          <mask id="spotlight-mask">
            <rect x="0" y="0" width="100%" height="100%" fill="white" />
            <rect
              x={boxRect.left}
              y={boxRect.top}
              width={boxRect.width}
              height={boxRect.height}
              rx="20"
              ry="20"
              fill="black"
              className="transition-all duration-700 ease-out"
            />
          </mask>
        </defs>
        <rect
          x="0"
          y="0"
          width="100%"
          height="100%"
          fill="rgba(15, 23, 42, 0.65)"
          mask="url(#spotlight-mask)"
        />
      </svg>

      {/* GLOWING SPOTLIGHT BORDER FRAME */}
      <div
        className="absolute rounded-2xl border-2 border-[#F37023] shadow-[0_0_40px_rgba(243,112,35,0.45)] pointer-events-none transition-all duration-700 ease-out z-20"
        style={{
          top: `${boxRect.top}px`,
          left: `${boxRect.left}px`,
          width: `${boxRect.width}px`,
          height: `${boxRect.height}px`,
        }}
      >
        {/* Section Target Tag */}
        <div className="absolute bottom-3 left-3 bg-[#1A2233]/90 text-[#FFA730] text-[10px] font-mono font-bold uppercase tracking-wider px-3 py-1 rounded-lg border border-[#F37023]/30 backdrop-blur-xs shadow-md">
          SECTION: {currentStep.spotlightTarget}
        </div>
      </div>

      {/* TOP STATUS BAR */}
      <div className="absolute top-4 left-6 right-6 pointer-events-none flex items-center justify-between z-30">
        <div className="flex items-center gap-2">
          <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EEF2FB] border border-[#264092]/20 text-[#264092] font-bold text-[10px] tracking-wider uppercase shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-[#F37023]" />
            FEATURE TOUR
          </span>
        </div>

        <div className="flex items-center gap-3">
          <span className="px-3 py-1 rounded-full bg-white/10 text-white text-[11px] font-mono border border-white/20 backdrop-blur-xs">
            STEP {currentStepIndex + 1} / {steps.length}
          </span>
        </div>
      </div>

      {/* FLOATING CONTROL CARD AT BOTTOM */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 max-w-xl w-[92%] bg-[#1A2233]/95 text-white rounded-3xl border border-white/15 p-5 shadow-2xl backdrop-blur-md space-y-3 z-30 animate-in slide-in-from-bottom-4 duration-300">
        
        {/* Card Header & Controls */}
        <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
          <div className="flex items-center gap-2">
            <Compass className="w-4 h-4 text-[#F37023]" />
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 font-mono">
              VidyaDhara Guided Tour
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            {/* Replay Speech */}
            <button
              onClick={() => speakNarration(currentStep.narrationText)}
              className="p-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-stone-300 hover:text-white transition-colors"
              title="Replay Voice Narration"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>

            {/* Mute/Unmute */}
            <button
              onClick={() => {
                setIsMuted(!isMuted);
                if (!isMuted && typeof window !== 'undefined' && 'speechSynthesis' in window) {
                  window.speechSynthesis.cancel();
                }
              }}
              className={`p-1.5 rounded-xl transition-colors ${
                !isMuted ? 'bg-[#F37023] text-white' : 'bg-white/10 text-stone-400 hover:text-white'
              }`}
              title={isMuted ? 'Unmute Voice' : 'Mute Voice'}
            >
              {!isMuted ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
            </button>

            {/* Play/Pause */}
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="p-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors"
              title={isPlaying ? 'Pause Tour' : 'Play Tour'}
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            </button>

            {/* Exit */}
            <button
              onClick={handleClose}
              className="p-1.5 rounded-xl bg-white/10 hover:bg-red-500 text-white transition-colors"
              title="Close Tour"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Step Title & Simple Description */}
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded-full bg-[#F37023] text-white text-[9px] font-bold uppercase tracking-wider">
              {currentStep.badge}
            </span>
            <span className="text-[11px] text-stone-400 font-sans">{currentStep.subtitle}</span>
          </div>

          <h3 className="text-base font-bold font-editorial text-white">
            {currentStep.title}
          </h3>

          <p className="text-xs text-stone-300 leading-relaxed font-sans">
            {currentStep.description}
          </p>
        </div>

        {/* Highlights */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-1 border-t border-white/10 text-[11px] text-stone-200">
          {currentStep.keyHighlights.map((hl, idx) => (
            <div key={idx} className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3 h-3 text-amber-400 shrink-0" />
              <span>{hl}</span>
            </div>
          ))}
        </div>

        {/* Bottom Actions */}
        <div className="flex items-center justify-between pt-2 border-t border-white/10">
          <div className="flex items-center gap-1.5">
            <button
              onClick={handlePrev}
              className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-medium flex items-center gap-1 transition-colors"
            >
              <SkipBack className="w-3 h-3" />
              <span>Prev</span>
            </button>

            {/* Step Indicator Pills */}
            <div className="flex items-center gap-1 px-1.5">
              {steps.map((s, idx) => (
                <button
                  key={s.stepNumber}
                  onClick={() => setCurrentStepIndex(idx)}
                  className={`h-2 rounded-full transition-all ${
                    currentStepIndex === idx ? 'bg-amber-400 w-5' : 'bg-white/30 w-2 hover:bg-white/60'
                  }`}
                  title={`Step ${s.stepNumber}`}
                />
              ))}
            </div>

            <button
              onClick={handleNext}
              className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-medium flex items-center gap-1 transition-colors"
            >
              <span>Next</span>
              <SkipForward className="w-3 h-3" />
            </button>
          </div>

          <button
            onClick={handleAction}
            className="px-4 py-1.5 rounded-xl bg-[#F37023] hover:bg-[#D95F17] text-white text-xs font-bold shadow-sm transition-all flex items-center gap-1.5 hover:scale-105"
          >
            <span>{currentStep.actionLabel}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
