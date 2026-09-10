'use client';

import React, { useState, useEffect } from 'react';

interface FloatingVidyaDharaProps {
  onOpen: () => void;
}

export default function FloatingVidyaDhara({ onOpen }: FloatingVidyaDharaProps) {
  const [showBubble, setShowBubble] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [hovered, setHovered] = useState(false);

  // Show the message bubble after 2 seconds on mount
  useEffect(() => {
    const timer = setTimeout(() => setShowBubble(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  // Auto-hide bubble after 8 seconds
  useEffect(() => {
    if (!showBubble) return;
    const timer = setTimeout(() => setShowBubble(false), 8000);
    return () => clearTimeout(timer);
  }, [showBubble]);

  return (
    <>
      <style>{`
        @keyframes vd-float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
        }
        @keyframes vd-orbit {
          from { transform: rotateX(70deg) rotateZ(0deg); }
          to { transform: rotateX(70deg) rotateZ(360deg); }
        }
        @keyframes vd-glow-pulse {
          0%, 100% { opacity: 0.5; transform: scale(1); }
          50% { opacity: 0.85; transform: scale(1.12); }
        }
        @keyframes vd-shimmer {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        @keyframes vd-bubble-in {
          from { opacity: 0; transform: translateX(12px) scale(0.92); }
          to { opacity: 1; transform: translateX(0) scale(1); }
        }
        @keyframes vd-dot-bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-3px); }
        }
        .vd-float { animation: vd-float 3.2s ease-in-out infinite; }
        .vd-orbit { animation: vd-orbit 4s linear infinite; }
        .vd-glow { animation: vd-glow-pulse 2.4s ease-in-out infinite; }
        .vd-shimmer { animation: vd-shimmer 6s linear infinite; }
        .vd-bubble-in { animation: vd-bubble-in 0.35s cubic-bezier(0.34,1.56,0.64,1) forwards; }
        .vd-dot-1 { animation: vd-dot-bounce 1s ease-in-out infinite 0ms; }
        .vd-dot-2 { animation: vd-dot-bounce 1s ease-in-out infinite 150ms; }
        .vd-dot-3 { animation: vd-dot-bounce 1s ease-in-out infinite 300ms; }
      `}</style>

      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3 select-none">

        {/* Speech Bubble */}
        {showBubble && !dismissed && (
          <div className="vd-bubble-in flex items-end gap-2">
            <div
              className="relative bg-white border border-[#E6DFD3] rounded-2xl rounded-br-sm px-4 py-3 shadow-lg max-w-[220px]"
              style={{ boxShadow: '0 8px 32px -4px rgba(38,64,146,0.18), 0 2px 8px -2px rgba(243,112,35,0.12)' }}
            >
              <button
                onClick={() => setDismissed(true)}
                className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-[#F1F5F9] border border-[#E2E8F0] text-[#94A3B8] hover:text-[#475569] flex items-center justify-center text-[9px] font-bold leading-none transition-colors"
              >
                ✕
              </button>
              <p className="text-[11px] font-semibold text-[#1A2233] leading-snug">
                Have a question on NSS sampling or CPI formulas?
              </p>
              <p className="text-[10px] text-[#64748B] mt-1">
                Ask VidyaDhara — your statistical assistant.
              </p>
              {/* Typing dots */}
              <div className="flex items-center gap-1 mt-2">
                <span className="vd-dot-1 w-1.5 h-1.5 rounded-full bg-[#264092] inline-block" />
                <span className="vd-dot-2 w-1.5 h-1.5 rounded-full bg-[#F37023] inline-block" />
                <span className="vd-dot-3 w-1.5 h-1.5 rounded-full bg-[#138808] inline-block" />
              </div>
            </div>
          </div>
        )}

        {/* 3D Floating Orb Button */}
        <button
          onClick={onOpen}
          onMouseEnter={() => { setHovered(true); setShowBubble(true); setDismissed(false); }}
          onMouseLeave={() => setHovered(false)}
          className="relative vd-float focus:outline-none"
          style={{ width: 68, height: 68 }}
          title="Ask VidyaDhara"
          aria-label="Ask VidyaDhara"
        >
          {/* Outer ambient glow */}
          <div
            className="vd-glow absolute inset-0 rounded-full pointer-events-none"
            style={{
              background: 'radial-gradient(circle, rgba(243,112,35,0.35) 0%, rgba(38,64,146,0.25) 50%, transparent 75%)',
              transform: 'scale(1.5)',
            }}
          />

          {/* Rotating orbital ring */}
          <div
            className="vd-orbit absolute inset-0 pointer-events-none"
            style={{
              perspective: '200px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <div
              style={{
                width: '100%',
                height: '100%',
                borderRadius: '50%',
                border: '2px solid rgba(243,112,35,0.5)',
                boxShadow: '0 0 12px rgba(243,112,35,0.4), inset 0 0 8px rgba(38,64,146,0.2)',
                position: 'absolute',
              }}
            />
            {/* Orbital dot */}
            <div
              style={{
                position: 'absolute',
                top: -4,
                left: '50%',
                marginLeft: -5,
                width: 10,
                height: 10,
                borderRadius: '50%',
                background: '#F37023',
                boxShadow: '0 0 8px rgba(243,112,35,0.9)',
              }}
            />
          </div>

          {/* Main 3D sphere */}
          <div
            className="absolute inset-2 rounded-full transition-transform duration-300"
            style={{
              transform: hovered ? 'scale(1.1)' : 'scale(1)',
              background: `
                radial-gradient(circle at 35% 30%,
                  rgba(255,255,255,0.95) 0%,
                  rgba(238,242,251,0.8) 18%,
                  rgba(38,64,146,0.95) 50%,
                  rgba(26,47,110,1) 80%,
                  rgba(15,28,72,1) 100%
                )
              `,
              boxShadow: hovered
                ? '0 0 0 2px rgba(243,112,35,0.6), 0 12px 40px -4px rgba(38,64,146,0.7), inset 0 -4px 8px rgba(0,0,0,0.3), inset 0 2px 6px rgba(255,255,255,0.4)'
                : '0 0 0 1.5px rgba(38,64,146,0.25), 0 8px 28px -4px rgba(38,64,146,0.55), inset 0 -4px 8px rgba(0,0,0,0.25), inset 0 2px 5px rgba(255,255,255,0.35)',
            }}
          >
            {/* Shimmer overlay */}
            <div
              className="vd-shimmer absolute inset-0 rounded-full pointer-events-none overflow-hidden"
              style={{ opacity: 0.15 }}
            >
              <div style={{
                position: 'absolute',
                top: '-50%', left: '-50%',
                width: '200%', height: '200%',
                background: 'conic-gradient(from 0deg, transparent 0%, rgba(255,167,48,0.8) 20%, transparent 40%)',
              }} />
            </div>

            {/* Top highlight (specular) */}
            <div
              style={{
                position: 'absolute',
                top: '12%', left: '22%',
                width: '35%', height: '22%',
                borderRadius: '50%',
                background: 'radial-gradient(ellipse, rgba(255,255,255,0.9) 0%, transparent 100%)',
                filter: 'blur(1px)',
              }}
            />

            {/* Initials / Logo text */}
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span
                style={{
                  fontFamily: 'Merriweather, Georgia, serif',
                  fontSize: 13,
                  fontWeight: 900,
                  color: '#FFFFFF',
                  letterSpacing: '-0.02em',
                  lineHeight: 1,
                  textShadow: '0 1px 4px rgba(0,0,0,0.5)',
                }}
              >
                VD
              </span>
              <span style={{
                fontSize: 7,
                fontWeight: 700,
                color: 'rgba(255,167,48,0.95)',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                marginTop: 2,
                textShadow: '0 1px 3px rgba(0,0,0,0.6)',
              }}>
                Ask
              </span>
            </div>
          </div>

          {/* Bottom shadow */}
          <div
            style={{
              position: 'absolute',
              bottom: -6,
              left: '50%',
              transform: 'translateX(-50%)',
              width: '60%',
              height: 8,
              borderRadius: '50%',
              background: 'rgba(38,64,146,0.2)',
              filter: 'blur(4px)',
            }}
          />
        </button>
      </div>
    </>
  );
}
