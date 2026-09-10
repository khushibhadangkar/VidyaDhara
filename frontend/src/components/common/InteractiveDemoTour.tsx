'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { 
  Sparkles, 
  Play, 
  Pause, 
  ChevronRight, 
  ChevronLeft, 
  X, 
  CheckCircle2, 
  ArrowRight, 
  Volume2, 
  VolumeX, 
  RotateCcw,
  Compass,
  Radio,
  ExternalLink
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

  // Dynamic Camera Lens Box State calculated in real-time on every frame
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

  const steps: DemoStep[] = [
    {
      stepNumber: 1,
      screen: 'home',
      targetSelector: '#tour-hero-overview',
      title: '1. Dashboard Overview',
      subtitle: 'Officer Profile & Core Metrics',
      description: 'View your overall proficiency score, national cadre rank, and active learning modules in one central place.',
      narrationText: 'Welcome to VidyaDhara. This is your main dashboard where you can see your profile, overall score, national rank, and active courses.',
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
      narrationText: 'This radar chart shows your skill levels in statistics, survey design, data quality, and computing compared to target goals.',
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
      narrationText: 'In this section, you can take practice tests with adaptive difficulty, and switch between English, Hindi, or Marathi.',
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
      narrationText: 'Here, VidyaDhara automatically finds your weak skills and suggests the best iGOT and TPAC courses to help you improve.',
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
      narrationText: 'Track your progress before and after training, and click Reassess Now anytime to test yourself and update your score.',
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
      targetSelector: '#tour-ai-generator-card',
      title: '6. AI Question Generator',
      subtitle: 'Admin & Trainer Suite',
      description: 'Upload learning materials (PDF, Word, PPT) to auto-generate quizzes with an admin review pipeline.',
      narrationText: 'Upload your study files like PDFs or Word documents to automatically generate practice questions and quizzes.',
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
      narrationText: 'Ask the AI assistant any question to get quick, clear answers based on official MoSPI manuals.',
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

  // Subtle Focus Sound Chime
  const playFocusChime = () => {
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(360, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(720, ctx.currentTime + 0.12);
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

  // Speech Narration Web Speech API with Natural English Voice Selection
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

  // CONTINUOUS 60FPS PIXEL-PERFECT DOM ELEMENT TRACKING WITH STRICT LAYOUT BOUNDS
  useEffect(() => {
    if (!isOpen) return;

    let animId: number;

    const trackFrame = () => {
      const el = document.querySelector(currentStep.targetSelector);
      if (el) {
        const rect = el.getBoundingClientRect();
        const pad = 12;

        const isAssistantFab = currentStep.targetSelector === '#tour-assistant-trigger';

        if (isAssistantFab) {
          // Special tight bounds for floating assistant button at bottom-right
          const top = Math.max(76, rect.top - pad);
          const left = Math.max(200, rect.left - pad);
          const width = rect.width + pad * 2;
          const height = rect.height + pad * 2;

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
          // Strict main page layout bounds: stay below TopHeader (76px), right of Sidebar (268px), and above Deck Card
          const minTop = 76;
          const minLeft = 268;
          const maxBottom = Math.max(minTop + 100, window.innerHeight - 210);

          const rawTop = rect.top - pad;
          const rawLeft = rect.left - pad;
          const rawWidth = rect.width + pad * 2;
          const rawHeight = rect.height + pad * 2;

          const top = Math.max(minTop, Math.min(rawTop, window.innerHeight - 220));
          const left = Math.max(minLeft, rawLeft);
          const width = Math.min(window.innerWidth - left - 16, Math.max(100, rawWidth));
          const availableHeight = Math.max(100, maxBottom - top);
          const height = Math.min(availableHeight, Math.max(100, rawHeight));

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
        }
      } else {
        setBoxRect({
          top: 80,
          left: 270,
          width: window.innerWidth - 290,
          height: window.innerHeight - 300,
          found: false,
        });
      }
      animId = requestAnimationFrame(trackFrame);
    };

    animId = requestAnimationFrame(trackFrame);
    return () => cancelAnimationFrame(animId);
  }, [isOpen, currentStep.targetSelector]);

  // Step change trigger: switch screen & smooth scroll into view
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

  // Auto-advance timer (8.5 seconds)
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

  const progressPercentage = ((currentStepIndex + 1) / steps.length) * 100;

  return (
    <div className="fixed inset-0 z-50 pointer-events-auto select-none overflow-hidden animate-in fade-in duration-300">
      {/* SVG CUTOUT SPOTLIGHT MASK OVERLAY */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none z-10 transition-all duration-500 ease-out">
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
              className="transition-all duration-500 ease-out"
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
        className="absolute rounded-2xl border-2 border-[#F37023] shadow-[0_0_50px_rgba(243,112,35,0.5)] pointer-events-none transition-all duration-500 ease-out z-20 overflow-visible"
        style={{
          top: `${boxRect.top}px`,
          left: `${boxRect.left}px`,
          width: `${boxRect.width}px`,
          height: `${boxRect.height}px`,
        }}
      >
        {/* Viewfinder Corner Brackets */}
        <div className="absolute -top-1.5 -left-1.5 w-5 h-5 border-t-3 border-l-3 border-[#FFA730] rounded-tl" />
        <div className="absolute -top-1.5 -right-1.5 w-5 h-5 border-t-3 border-r-3 border-[#FFA730] rounded-tr" />
        <div className="absolute -bottom-1.5 -left-1.5 w-5 h-5 border-b-3 border-l-3 border-[#FFA730] rounded-bl" />
        <div className="absolute -bottom-1.5 -right-1.5 w-5 h-5 border-b-3 border-r-3 border-[#FFA730] rounded-br" />
      </div>

      {/* TOP STATUS BAR */}
      <div className="absolute top-5 left-6 right-6 pointer-events-none flex items-center justify-between z-30">
        <div className="flex items-center gap-2.5">
          <span className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1A2233] border border-white/20 text-white font-bold text-xs tracking-wider uppercase shadow-md backdrop-blur-md">
            <Sparkles className="w-4 h-4 text-[#F37023] animate-pulse" />
            VIDYADHARA GUIDED TOUR
          </span>
          <span className="hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#1A2233]/90 border border-white/15 text-amber-300 text-xs font-semibold backdrop-blur-md shadow-md">
            <Radio className="w-3 h-3 text-[#F37023] animate-pulse" />
            <span>SECTION: {currentStep.spotlightTarget}</span>
          </span>
        </div>

        <div className="flex items-center gap-3">
          <span className="px-3.5 py-1.5 rounded-full bg-[#1A2233]/90 text-amber-300 text-xs font-mono font-bold border border-white/20 backdrop-blur-md shadow-md">
            STEP {currentStepIndex + 1} OF {steps.length}
          </span>
        </div>
      </div>

      {/* FLOATING DECK CARD AT BOTTOM */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 max-w-xl w-[94%] bg-[#1A2233]/95 text-white rounded-3xl border border-white/20 p-6 shadow-2xl backdrop-blur-md space-y-4 z-30 animate-in slide-in-from-bottom-5 duration-300 overflow-hidden">
        
        {/* Animated Progress Bar */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-white/10">
          <div 
            className="h-full bg-gradient-to-r from-[#F37023] via-[#FFA730] to-[#138808] transition-all duration-500 ease-out"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>

        {/* Card Header & Controls */}
        <div className="flex items-center justify-between border-b border-white/10 pb-3 pt-1">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-xl bg-[#F37023]/20 border border-[#F37023]/40 flex items-center justify-center text-[#F37023]">
              <Compass className="w-4 h-4" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-amber-400 font-mono block">
                SECTION: {currentStep.spotlightTarget}
              </span>
              <span className="text-[10px] text-stone-400 block font-sans">
                Interactive Guided Feature Tour
              </span>
            </div>
          </div>

          {/* Quick Utility Controls */}
          <div className="flex items-center gap-1.5">
            {/* Replay Speech */}
            <button
              onClick={() => speakNarration(currentStep.narrationText)}
              className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-stone-300 hover:text-white transition-colors"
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
              className={`p-2 rounded-xl transition-colors ${
                !isMuted ? 'bg-[#F37023] text-white' : 'bg-white/10 text-stone-400 hover:text-white'
              }`}
              title={isMuted ? 'Unmute Voice' : 'Mute Voice'}
            >
              {!isMuted ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
            </button>

            {/* Play/Pause */}
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors"
              title={isPlaying ? 'Pause Auto Tour' : 'Play Auto Tour'}
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            </button>

            {/* Exit */}
            <button
              onClick={handleClose}
              className="p-2 rounded-xl bg-white/10 hover:bg-red-500 text-white transition-colors"
              title="Close Tour (ESC)"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Step Title & Simple Description with Fade Transition */}
        <div key={currentStepIndex} className="space-y-1.5 animate-in fade-in slide-in-from-right-3 duration-250">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-[#F37023] text-white text-[10px] font-bold uppercase tracking-wider shadow-xs">
              {currentStep.badge}
            </span>
            <span className="text-xs text-stone-300 font-sans font-medium">{currentStep.subtitle}</span>
          </div>

          <h3 className="text-lg font-bold font-editorial text-white tracking-tight">
            {currentStep.title}
          </h3>

          <p className="text-xs text-stone-300 leading-relaxed font-sans">
            {currentStep.description}
          </p>
        </div>

        {/* Highlights */}
        <div className="flex flex-wrap items-[#111827] gap-x-4 gap-y-1.5 pt-2 border-t border-white/10 text-xs text-stone-200">
          {currentStep.keyHighlights.map((hl, idx) => (
            <div key={idx} className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span className="text-[11px]">{hl}</span>
            </div>
          ))}
        </div>

        {/* Bottom Actions: SUPER CLEAR NAVIGATION & ACTION BUTTONS */}
        <div className="flex items-center justify-between pt-3 border-t border-white/10">
          {/* Left Navigation Buttons */}
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrev}
              className="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold flex items-center gap-1.5 transition-all border border-white/15 hover:border-white/30"
            >
              <ChevronLeft className="w-4 h-4 text-stone-300" />
              <span>Back</span>
            </button>

            {/* Step Indicator Pills */}
            <div className="flex items-center gap-1 px-1">
              {steps.map((s, idx) => (
                <button
                  key={s.stepNumber}
                  onClick={() => setCurrentStepIndex(idx)}
                  className={`h-2.5 rounded-full transition-all ${
                    currentStepIndex === idx ? 'bg-amber-400 w-6' : 'bg-white/30 w-2.5 hover:bg-white/60'
                  }`}
                  title={`Jump to Step ${s.stepNumber}`}
                />
              ))}
            </div>
          </div>

          {/* Right Action Buttons */}
          <div className="flex items-center gap-2">
            {/* Feature Action Shortcut Button */}
            <button
              onClick={handleAction}
              className="px-3.5 py-2 rounded-xl bg-[#264092] hover:bg-[#1A2F6E] text-white text-xs font-bold transition-all shadow-xs flex items-center gap-1.5"
            >
              <span>{currentStep.actionLabel}</span>
              <ExternalLink className="w-3.5 h-3.5 text-amber-300" />
            </button>

            {/* PROMINENT CLEAR "NEXT STEP" BUTTON */}
            <button
              onClick={handleNext}
              className="px-5 py-2 rounded-xl bg-[#F37023] hover:bg-[#D95F17] text-white text-xs font-extrabold shadow-lg transition-all flex items-center gap-2 hover:scale-105"
            >
              <span>Next Step</span>
              <ChevronRight className="w-4 h-4 stroke-[3]" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
