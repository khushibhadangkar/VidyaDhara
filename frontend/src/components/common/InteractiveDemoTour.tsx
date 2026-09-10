'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { 
  Camera, 
  Play, 
  Pause, 
  SkipForward, 
  SkipBack, 
  X, 
  CheckCircle2, 
  ArrowRight, 
  Volume2, 
  VolumeX, 
  RotateCcw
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

  // Dynamic Camera Spotlight Box State calculated from real DOM elements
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
      subtitle: 'Officer Profile & Key Metrics',
      description: 'View your overall proficiency score, national cadre rank, and active learning modules in one central place.',
      narrationText: 'Here is your main overview dashboard showing your overall score and cadre rank.',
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
      narrationText: 'This radar chart displays your skills across statistical methods, data quality, and computing.',
      keyHighlights: [
        'Interactive 6-Axis Radar Chart',
        'Cadre & Target Benchmarks',
        'Sub-Skill Level Meters'
      ],
      spotlightTarget: 'Competency Radar',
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
      description: 'Take adaptive assessments with dynamic difficulty in English, Hindi, or Marathi.',
      narrationText: 'Here you can take assessments with adaptive difficulty and language options.',
      keyHighlights: [
        'AI or Question Bank Selector',
        'Real-time Adaptive Difficulty',
        'English, हिन्दी, Marathi Support'
      ],
      spotlightTarget: 'Take Assessment',
      badge: 'Assessment',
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
      narrationText: 'This section identifies your skill gaps and links directly to recommended iGOT and TPAC courses.',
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
      narrationText: 'Track your progress from before to after training, and click Reassess Now to update your score.',
      keyHighlights: [
        'Before → Training → After Timeline',
        'Reassess Now Action Button',
        '+33% Measured Skill Uplift'
      ],
      spotlightTarget: 'Progress Timeline',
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
      narrationText: 'Upload documents here to generate questions with a validate, edit, and approve review workflow.',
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
      narrationText: 'Use the AI assistant to ask any statistical question and get quick answers.',
      keyHighlights: [
        'Instant Statistical Answers',
        'MoSPI Survey Manual Grounding',
        'Multilingual Query Support'
      ],
      spotlightTarget: 'AI Assistant',
      badge: 'AI Assistant',
      onAction: () => onOpenAssistant('Explain NSS stratified sampling methods'),
      actionLabel: 'Ask Assistant'
    }
  ];

  const currentStep = steps[currentStepIndex];

  // Subtle Audio Focus Chime
  const playCameraChime = () => {
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(350, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(650, ctx.currentTime + 0.12);
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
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

    playCameraChime();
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
    }, 8000);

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
    <div className="fixed inset-0 z-50 pointer-events-auto select-none overflow-hidden animate-in fade-in duration-200">
      {/* Semi-Transparent Dim Backdrop */}
      <div className="absolute inset-0 bg-black/55 backdrop-blur-[1px] transition-all duration-500" />

      {/* MOVING CAMERA SPOTLIGHT LENS */}
      <div
        className="absolute rounded-2xl border-2 border-[#F37023] shadow-[0_0_50px_rgba(243,112,35,0.4)] pointer-events-none transition-all duration-500 ease-in-out z-10 overflow-hidden"
        style={{
          top: `${boxRect.top}px`,
          left: `${boxRect.left}px`,
          width: `${boxRect.width}px`,
          height: `${boxRect.height}px`,
        }}
      >
        {/* Subtle Scanner Line */}
        <div className="w-full h-0.5 bg-gradient-to-r from-transparent via-[#F37023] to-transparent absolute top-0 animate-pulse" />

        {/* Clean Target Tag */}
        <div className="absolute bottom-2.5 left-2.5 bg-[#1A2233]/90 text-[#FFA730] text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-0.5 rounded border border-[#F37023]/30 backdrop-blur-xs">
          FOCUS: {currentStep.spotlightTarget}
        </div>
      </div>

      {/* TOP VIEWFINDER HUD STATUS BAR */}
      <div className="absolute top-4 left-6 right-6 pointer-events-none flex items-center justify-between z-20">
        <div className="flex items-center gap-2">
          <span className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-red-600/90 text-white font-bold text-[10px] tracking-wider uppercase shadow-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping" />
            REC 🔴 CAMERA TOUR
          </span>
        </div>

        <div className="flex items-center gap-3">
          <span className="px-2.5 py-1 rounded bg-white/10 text-white text-[11px] font-mono border border-white/20">
            STEP {currentStepIndex + 1} / {steps.length}
          </span>
        </div>
      </div>

      {/* FLOATING CONTROL CARD AT BOTTOM */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 max-w-xl w-[92%] bg-[#1A2233]/95 text-white rounded-2xl border border-white/15 p-5 shadow-2xl backdrop-blur-md space-y-3 z-30 animate-in slide-in-from-bottom-4 duration-300">
        
        {/* Card Header & Controls */}
        <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
          <div className="flex items-center gap-2">
            <Camera className="w-4 h-4 text-[#F37023]" />
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 font-mono">
              VidyaDhara Tour
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            {/* Replay Speech */}
            <button
              onClick={() => speakNarration(currentStep.narrationText)}
              className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-stone-300 hover:text-white transition-colors"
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
              className={`p-1.5 rounded-lg transition-colors ${
                !isMuted ? 'bg-[#F37023] text-white' : 'bg-white/10 text-stone-400 hover:text-white'
              }`}
              title={isMuted ? 'Unmute Voice' : 'Mute Voice'}
            >
              {!isMuted ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
            </button>

            {/* Play/Pause */}
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors"
              title={isPlaying ? 'Pause Tour' : 'Play Tour'}
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            </button>

            {/* Exit */}
            <button
              onClick={handleClose}
              className="p-1.5 rounded-lg bg-white/10 hover:bg-red-500 text-white transition-colors"
              title="Close Tour"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Step Title & Simple Description */}
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.2 rounded bg-[#F37023] text-white text-[9px] font-bold uppercase tracking-wider">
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
              className="px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-medium flex items-center gap-1 transition-colors"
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
              className="px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-medium flex items-center gap-1 transition-colors"
            >
              <span>Next</span>
              <SkipForward className="w-3 h-3" />
            </button>
          </div>

          <button
            onClick={handleAction}
            className="px-4 py-1.5 rounded-lg bg-[#F37023] hover:bg-[#D95F17] text-white text-xs font-bold shadow-sm transition-all flex items-center gap-1.5 hover:scale-105"
          >
            <span>{currentStep.actionLabel}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
