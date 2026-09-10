'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { 
  Camera, 
  Play, 
  Pause, 
  SkipForward, 
  SkipBack, 
  X, 
  Sparkles, 
  CheckCircle2, 
  ArrowRight, 
  Compass, 
  Layers, 
  CheckSquare, 
  BookOpen, 
  TrendingUp, 
  Bot, 
  Target, 
  Building2, 
  ShieldCheck,
  Eye,
  Volume2,
  VolumeX,
  Radio,
  Zap,
  Maximize2,
  Minimize2,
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
  const [isPanning, setIsPanning] = useState(false);
  const [speechSpeechRate, setSpeechRate] = useState(1.0);

  // Dynamic Camera Box State calculated from real DOM elements
  const [boxRect, setBoxRect] = useState<{
    top: number;
    left: number;
    width: number;
    height: number;
    panX: string;
    panY: string;
    found: boolean;
  }>({
    top: 100,
    left: 200,
    width: 600,
    height: 400,
    panX: '0px',
    panY: '0px',
    found: false,
  });

  const steps: DemoStep[] = [
    {
      stepNumber: 1,
      screen: 'home',
      targetSelector: '#tour-hero-overview',
      title: '1. Overview & Officer Competency Dashboard',
      subtitle: 'National Statistical Learning & Competency Portal · MoSPI',
      description: 'Central command dashboard displaying officer profile, overall proficiency (78%), target role readiness, national cadre rank (Top 18%), and active NSS module tracker.',
      narrationText: 'Welcome Officer. Camera lens focusing on your main overview dashboard, overall proficiency score of seventy-eight percent, and national cadre rank.',
      keyHighlights: [
        'Overall Proficiency: 78% (FRAC Level 3 Practitioner)',
        'National Cadre Percentile: Top 18% among SSS Officers',
        'MoSPI & iGOT Mission Karmayogi Integration',
        'Active Module Tracker: NSS Multi-stage Sampling'
      ],
      spotlightTarget: 'Hero Overview & Officer Profile',
      badge: 'Dashboard',
      actionLabel: 'Explore Dashboard'
    },
    {
      stepNumber: 2,
      screen: 'home',
      targetSelector: '#tour-competencies-matrix',
      title: '2. Interactive 4-Axis & 6-Axis Competency Model',
      subtitle: 'FRAC Competency Framework Mapped to Cadre Rules',
      description: 'Interactive radar and metric breakdown covering Statistical Methods, Survey Design, UN-NQAF Data Quality, Visualisation, Python Computing & National Accounts.',
      narrationText: 'Gliding camera to the Competency Constellation matrix. Here you can explore your six-axis FRAC competency radar mapped against cadre target benchmarks.',
      keyHighlights: [
        'Interactive 4-Axis & 6-Axis Radar Matrix',
        'Cadre Target Benchmarks vs ISS Officer Benchmarks',
        'Sub-skill proficiency meters with level titles',
        'Priority Growth Area indicators'
      ],
      spotlightTarget: 'Competency Constellation Matrix',
      badge: 'Competencies',
      actionLabel: 'View Competencies'
    },
    {
      stepNumber: 3,
      screen: 'assessment',
      tab: 'take-assessment',
      targetSelector: '#tour-take-assessment',
      title: '3. Proctored Assessments & Adaptive Engine',
      subtitle: 'Take Assessment · Dynamic Level 1 to Level 4 Engine',
      description: 'Proctored evaluation portal featuring AI vs Existing question bank toggle, Adaptive Assessment engine (dynamically adjusts difficulty), and multilingual support (English / हिन्दी / मराठी).',
      narrationText: 'Moving camera lens to Take Assessment. Notice the real-time adaptive engine toggle and multilingual question switcher supporting English, Hindi, and Marathi.',
      keyHighlights: [
        'AI-generated vs Existing Question Bank selector',
        'Real-time Adaptive Difficulty Engine (Level 1 to Level 4)',
        'Multilingual Switcher: English, हिन्दी, मराठी',
        'Instant Evaluation with official MoSPI citations & rationale'
      ],
      spotlightTarget: 'Take Assessment Hub',
      badge: 'Take Assessment',
      actionLabel: 'Start Assessment'
    },
    {
      stepNumber: 4,
      screen: 'assessment',
      tab: 'my-results',
      targetSelector: '#tour-skill-gaps',
      title: '4. Automated Skill-Gap Analysis & Training Pathways',
      subtitle: 'My Results · Direct Linkage to iGOT & NSSTA TPAC',
      description: 'Automated skill-gap analysis centerpiece that diagnoses weak skills, explains what needs improvement, and links directly to iGOT Course Modules or NSSTA TPAC Masterclasses.',
      narrationText: 'Focusing lens on Automated Skill Gap Analysis. Every identified gap explains what needs improvement and connects directly to iGOT modules or TPAC masterclasses.',
      keyHighlights: [
        'Automated Skill-Gap Identification',
        'Plain-language explanation of "What Needs Improvement"',
        'Direct connection to iGOT Course Modules with 1-click start',
        'Direct connection to NSSTA TPAC Programmes with cohort apply'
      ],
      spotlightTarget: 'My Results & Skill Gaps',
      badge: 'Skill-Gap Analysis',
      actionLabel: 'View Skill Gaps'
    },
    {
      stepNumber: 5,
      screen: 'assessment',
      tab: 'my-results',
      targetSelector: '#tour-progress-timeline',
      title: '5. Before → Training → After Growth & Reassess Action',
      subtitle: 'Progress · Longitudinal Skill Elevation & Reassessment',
      description: 'Visual 3-stage progression timeline contrasting baseline pre-learning entry score (48%) vs post-training score (81%). Features a prominent "Reassess Now" action button to trigger instant adaptive re-tests.',
      narrationText: 'Scanning the Before, Training, After progression timeline. You can click Reassess Now anytime to trigger an instant adaptive re-test and update your scores.',
      keyHighlights: [
        'Before → Training → After progression timeline',
        'Longitudinal +33% skill uplift tracker',
        'Reassess Now action button to measure continuous growth',
        'Completed proctored evaluation audit logs'
      ],
      spotlightTarget: 'Progress & Reassessment',
      badge: 'Progress',
      actionLabel: 'Reassess Now'
    },
    {
      stepNumber: 6,
      screen: 'pdflab',
      targetSelector: '#tour-ai-generator',
      title: '6. SIH26101 AI Question & Quiz Generator',
      subtitle: 'Admin & Trainer Governance Suite',
      description: 'Upload learning materials (PDFs, DOCX, PPTX), configure target competency, difficulty (Level 1–4), language & question count, then run the Validate ➔ Edit ➔ Approve/Reject review pipeline.',
      narrationText: 'Zooming camera to the SIH 26 101 AI Question Generator. Upload learning materials and run the admin Validate, Edit, Approve review pipeline.',
      keyHighlights: [
        'Multi-format file upload (.pdf, .docx, .pptx) & MoSPI presets',
        'SIH26101 parameter options (Competency, Level 1-4, Language)',
        'Validate ➔ Edit ➔ Approve / Reject governance workflow',
        'Interactive Edit Question Modal & Bulk Assessment Publish'
      ],
      spotlightTarget: 'AI Question Generator',
      badge: 'SIH26101 Admin',
      actionLabel: 'Try Question Generator'
    },
    {
      stepNumber: 7,
      screen: 'home',
      targetSelector: '#tour-assistant-trigger',
      title: '7. VidyaDhara Statistical AI Assistant',
      subtitle: '24/7 Context-Aware Statistical Mentor',
      description: 'Interactive AI statistical assistant powered by MoSPI survey manuals. Answers questions on NSS sampling techniques, CPI Dutot/Jevons formulas, UN-NQAF cell suppression, or Python microdata processing.',
      narrationText: 'Finally, focusing lens on VidyaDhara AI Assistant for instant twenty four seven statistical answers grounded in official MoSPI manuals.',
      keyHighlights: [
        '3D Floating Assistant lens & quick prompts',
        'Instant answers grounded in official MoSPI manuals',
        'Multilingual statistical query support',
        'Code generation for Pandas NSS microdata parsers'
      ],
      spotlightTarget: 'VidyaDhara AI Assistant',
      badge: 'AI Assistant',
      onAction: () => onOpenAssistant('Explain NSS stratified sampling and Kish design effect formulation'),
      actionLabel: 'Ask Assistant'
    }
  ];

  const currentStep = steps[currentStepIndex];

  // Synthetic Camera Audio Focus Chime using Web Audio API
  const playCameraChime = () => {
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(320, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(740, ctx.currentTime + 0.14);
      gain.gain.setValueAtTime(0.12, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.15);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.15);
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
      utterance.rate = speechSpeechRate;
      utterance.pitch = 1.0;
      window.speechSynthesis.speak(utterance);
    } catch {
      // Speech synthesis fallback
    }
  }, [isMuted, speechSpeechRate]);

  // Recalculate target DOM element position & smooth scroll
  const updateTargetPosition = useCallback(() => {
    if (typeof document === 'undefined') return;

    const el = document.querySelector(currentStep.targetSelector);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'nearest' });
      const rect = el.getBoundingClientRect();
      const pad = 16;
      
      const top = Math.max(12, rect.top - pad);
      const left = Math.max(12, rect.left - pad);
      const width = Math.min(window.innerWidth - 24, rect.width + pad * 2);
      const height = Math.min(window.innerHeight - 24, rect.height + pad * 2);

      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const panX = `${(centerX - window.innerWidth / 2).toFixed(0)}px`;
      const panY = `${(centerY - window.innerHeight / 2).toFixed(0)}px`;

      setBoxRect({
        top,
        left,
        width,
        height,
        panX,
        panY,
        found: true,
      });
    } else {
      // Fallback center box
      setBoxRect({
        top: window.innerHeight * 0.2,
        left: window.innerWidth * 0.2,
        width: window.innerWidth * 0.6,
        height: window.innerHeight * 0.55,
        panX: '0px',
        panY: '0px',
        found: false,
      });
    }
  }, [currentStep.targetSelector]);

  // Execute screen switch, camera movement, audio chime & speech narration
  useEffect(() => {
    if (!isOpen) return;

    setIsPanning(true);
    playCameraChime();

    // 1. Select screen & tab in page state
    onSelectScreen(currentStep.screen, currentStep.tab);

    // 2. Allow DOM to settle and scroll target into view
    const timer1 = setTimeout(() => {
      updateTargetPosition();
      setIsPanning(false);
    }, 150);

    const timer2 = setTimeout(() => {
      updateTargetPosition();
      speakNarration(currentStep.narrationText);
    }, 400);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, [currentStepIndex, isOpen, onSelectScreen, currentStep.screen, currentStep.tab, updateTargetPosition, speakNarration, currentStep.narrationText]);

  // Recalculate box position on window resize or scroll
  useEffect(() => {
    if (!isOpen) return;

    const handleScrollOrResize = () => {
      updateTargetPosition();
    };

    window.addEventListener('resize', handleScrollOrResize);
    window.addEventListener('scroll', handleScrollOrResize, true);

    return () => {
      window.removeEventListener('resize', handleScrollOrResize);
      window.removeEventListener('scroll', handleScrollOrResize, true);
    };
  }, [isOpen, updateTargetPosition]);

  // Auto-play timer logic (advance step every 9 seconds when playing)
  useEffect(() => {
    if (!isOpen || !isPlaying) return;

    const timer = setInterval(() => {
      setCurrentStepIndex((prev) => (prev + 1) % steps.length);
    }, 9000);

    return () => clearInterval(timer);
  }, [isOpen, isPlaying, steps.length]);

  if (!isOpen) return null;

  const handleNext = () => {
    setCurrentStepIndex((prev) => (prev + 1) % steps.length);
  };

  const handlePrev = () => {
    setCurrentStepIndex((prev) => (prev - 1 + steps.length) % steps.length);
  };

  const handleAction = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    if (currentStep.onAction) {
      currentStep.onAction();
    }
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
      {/* Dark Backdrop */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-[1px] transition-all duration-700" />

      {/* DYNAMIC MOVING CAMERA SPOTLIGHT LENS THAT TRACKS REAL DOM ELEMENTS */}
      <div
        className="absolute rounded-3xl border-2 border-amber-400/90 shadow-[0_0_60px_rgba(243,112,35,0.45)] pointer-events-none transition-all duration-700 ease-out z-10 overflow-hidden"
        style={{
          top: `${boxRect.top}px`,
          left: `${boxRect.left}px`,
          width: `${boxRect.width}px`,
          height: `${boxRect.height}px`,
        }}
      >
        {/* Inner Lens Cutout */}
        <div className="w-full h-full bg-transparent shadow-[inset_0_0_35px_rgba(0,0,0,0.55)] relative">
          {/* Laser Scanning Line Moving Vertically */}
          <div className="w-full h-1 bg-gradient-to-r from-transparent via-amber-400 to-transparent absolute top-0 animate-pulse shadow-[0_0_18px_#F37023]" />
          
          {/* Center Target Reticle */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center opacity-40">
            <div className="w-14 h-14 border border-amber-400 rounded-full flex items-center justify-center animate-ping">
              <div className="w-2.5 h-2.5 bg-amber-400 rounded-full" />
            </div>
          </div>

          {/* Section Target Label Tag */}
          <div className="absolute bottom-3 left-3 bg-[#1A2233]/90 text-amber-400 text-[10px] font-mono font-bold uppercase tracking-widest px-3 py-1 rounded-md border border-amber-400/40 flex items-center gap-2 backdrop-blur-xs shadow-md">
            <Radio className="w-3 h-3 animate-spin text-red-400" />
            <span>FOCUSED: {currentStep.spotlightTarget}</span>
          </div>
        </div>
      </div>

      {/* CAMERA HUD VIEWFINDER OVERLAY & METRICS */}
      <div className="absolute inset-4 sm:inset-8 border border-white/15 rounded-3xl pointer-events-none flex flex-col justify-between p-6 z-20">
        {/* Top Viewfinder Status Bar */}
        <div className="flex items-center justify-between text-white/90 font-mono text-xs">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1.5 px-3 py-1 rounded bg-red-600/90 text-white font-bold tracking-wider text-[10px] shadow-sm">
              <span className="w-2 h-2 rounded-full bg-white animate-ping" />
              LIVE CAMERA TRACK
            </span>
            <span className="text-amber-400 font-semibold text-[11px] hidden sm:inline">
              OFFSET X:{boxRect.panX} / Y:{boxRect.panY} · {boxRect.found ? 'LOCK ACTIVE' : 'CENTER SCAN'}
            </span>
          </div>

          <div className="flex items-center gap-4">
            {/* Audio Wave Sound Indicator */}
            {!isMuted && (
              <div className="flex items-center gap-0.5 h-3">
                <span className="w-0.5 h-3 bg-amber-400 animate-pulse" />
                <span className="w-0.5 h-2 bg-amber-400 animate-pulse" />
                <span className="w-0.5 h-4 bg-amber-400 animate-pulse" />
                <span className="w-0.5 h-1.5 bg-amber-400 animate-pulse" />
              </div>
            )}
            <span className="px-2.5 py-1 rounded bg-white/10 border border-white/20 text-[10px] text-stone-200">
              FEATURE {currentStepIndex + 1} OF {steps.length}
            </span>
          </div>
        </div>

        {/* Viewfinder Lens Corner Brackets */}
        <div className="absolute top-6 left-6 w-8 h-8 border-t-2 border-l-2 border-amber-400" />
        <div className="absolute top-6 right-6 w-8 h-8 border-t-2 border-r-2 border-amber-400" />
        <div className="absolute bottom-6 left-6 w-8 h-8 border-b-2 border-l-2 border-amber-400" />
        <div className="absolute bottom-6 right-6 w-8 h-8 border-b-2 border-r-2 border-amber-400" />
      </div>

      {/* FLOATING CAMERA CONTROL CARD */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 max-w-2xl w-[94%] bg-[#1A2233]/95 text-white rounded-3xl border border-white/20 p-6 shadow-2xl backdrop-blur-md space-y-4 z-30 animate-in slide-in-from-bottom-6 duration-300">
        
        {/* Header Bar */}
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <div className="flex items-center gap-2.5">
            <Camera className="w-5 h-5 text-[#F37023] animate-pulse" />
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 font-mono">
              VidyaDhara Moving Camera Tour
            </span>
            {isPanning && (
              <span className="px-2 py-0.5 rounded bg-amber-400/20 text-amber-300 text-[10px] font-mono animate-pulse">
                PANNING TO SECTION...
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            {/* Replay Speech Button */}
            <button
              onClick={() => speakNarration(currentStep.narrationText)}
              className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-stone-300 hover:text-white transition-colors"
              title="Speak Section Story Again"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>

            {/* Audio Voice Narration Mute Toggle */}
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
              title={isMuted ? 'Unmute Audio Voice Narration' : 'Mute Audio Voice Narration'}
            >
              {!isMuted ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>

            {/* Play/Pause Button */}
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors"
              title={isPlaying ? 'Pause Auto Tour' : 'Play Auto Tour'}
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            </button>

            {/* Exit Demo Button */}
            <button
              onClick={handleClose}
              className="p-2 rounded-xl bg-white/10 hover:bg-red-500 text-white transition-colors"
              title="Exit Camera Demo (ESC)"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Current Step Description */}
        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-[#F37023] text-white text-[10px] font-bold uppercase">
              {currentStep.badge}
            </span>
            <span className="text-xs text-white/60 font-mono">{currentStep.subtitle}</span>
          </div>

          <h3 className="text-lg font-editorial font-bold text-white tracking-tight">
            {currentStep.title}
          </h3>

          <p className="text-xs text-stone-300 leading-relaxed font-sans">
            {currentStep.description}
          </p>
        </div>

        {/* Key Highlights Bullets */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 border-t border-white/10 text-xs">
          {currentStep.keyHighlights.map((hl, idx) => (
            <div key={idx} className="flex items-center gap-2 text-stone-200">
              <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span className="text-[11px] truncate">{hl}</span>
            </div>
          ))}
        </div>

        {/* Bottom Navigation & Action Bar */}
        <div className="flex items-center justify-between pt-2 border-t border-white/10">
          <div className="flex items-center gap-1.5">
            <button
              onClick={handlePrev}
              className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold flex items-center gap-1 transition-colors"
            >
              <SkipBack className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Prev</span>
            </button>

            {/* Step Indicator Pills */}
            <div className="flex items-center gap-1 px-2">
              {steps.map((s, idx) => (
                <button
                  key={s.stepNumber}
                  onClick={() => setCurrentStepIndex(idx)}
                  className={`w-2.5 h-2.5 rounded-full transition-all ${
                    currentStepIndex === idx
                      ? 'bg-amber-400 w-6'
                      : 'bg-white/30 hover:bg-white/60'
                  }`}
                  title={`Jump to Step ${s.stepNumber}`}
                />
              ))}
            </div>

            <button
              onClick={handleNext}
              className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold flex items-center gap-1 transition-colors"
            >
              <span className="hidden sm:inline">Next</span>
              <SkipForward className="w-3.5 h-3.5" />
            </button>
          </div>

          <button
            onClick={handleAction}
            className="px-5 py-2.5 rounded-xl bg-[#F37023] hover:bg-[#D95F17] text-white text-xs font-bold shadow-md transition-all flex items-center gap-1.5 hover:scale-105"
          >
            <span>{currentStep.actionLabel}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
