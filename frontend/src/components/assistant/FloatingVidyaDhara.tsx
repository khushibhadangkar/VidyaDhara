'use client';

import React, { useState, useEffect, useRef } from 'react';

interface FloatingVidyaDharaProps {
  onOpen: () => void;
}

// Particle positions (deterministic, no Math.random in render)
const PARTICLES = [
  { angle: 0,   radius: 46, size: 3.5, color: '#F37023', speed: 5.2,  delay: 0    },
  { angle: 72,  radius: 52, size: 2.5, color: '#264092', speed: 7.1,  delay: -1.4 },
  { angle: 144, radius: 44, size: 4,   color: '#FFA730', speed: 6.3,  delay: -2.8 },
  { angle: 216, radius: 50, size: 2,   color: '#138808', speed: 8.0,  delay: -0.9 },
  { angle: 288, radius: 48, size: 3,   color: '#264092', speed: 5.8,  delay: -3.5 },
  { angle: 36,  radius: 58, size: 2,   color: '#F37023', speed: 9.2,  delay: -1.1 },
  { angle: 108, radius: 42, size: 1.5, color: '#FFA730', speed: 6.7,  delay: -4.2 },
  { angle: 252, radius: 55, size: 2.5, color: '#138808', speed: 7.5,  delay: -2.0 },
];

export default function FloatingVidyaDhara({ onOpen }: FloatingVidyaDharaProps) {
  const [showBubble, setShowBubble] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [pulse, setPulse] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setShowBubble(true), 2500);
    return () => clearTimeout(t1);
  }, []);

  useEffect(() => {
    if (!showBubble) return;
    const t = setTimeout(() => setShowBubble(false), 9000);
    return () => clearTimeout(t);
  }, [showBubble]);

  // Periodic pulse to attract attention
  useEffect(() => {
    const interval = setInterval(() => {
      setPulse(true);
      setTimeout(() => setPulse(false), 700);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <style>{`
        /* ── Floating Bob ── */
        @keyframes vd-bob {
          0%,100% { transform: translateY(0px) rotate(0deg); }
          33%      { transform: translateY(-10px) rotate(1.5deg); }
          66%      { transform: translateY(-5px) rotate(-1deg); }
        }
        /* ── Gyro rings ── */
        @keyframes vd-ring-a {
          from { transform: rotateX(72deg) rotateZ(0deg); }
          to   { transform: rotateX(72deg) rotateZ(360deg); }
        }
        @keyframes vd-ring-b {
          from { transform: rotateX(20deg) rotateY(0deg) rotateZ(120deg); }
          to   { transform: rotateX(20deg) rotateY(360deg) rotateZ(120deg); }
        }
        @keyframes vd-ring-c {
          from { transform: rotateY(60deg) rotateZ(240deg); }
          to   { transform: rotateY(60deg) rotateZ(-360deg); }
        }
        /* ── Aurora core ── */
        @keyframes vd-aurora {
          0%   { filter: hue-rotate(0deg)   brightness(1);   }
          25%  { filter: hue-rotate(40deg)  brightness(1.15); }
          50%  { filter: hue-rotate(-30deg) brightness(1.05); }
          75%  { filter: hue-rotate(60deg)  brightness(1.2);  }
          100% { filter: hue-rotate(0deg)   brightness(1);   }
        }
        /* ── Outer corona ── */
        @keyframes vd-corona {
          0%,100% { opacity:0.3; transform:scale(1);    }
          50%      { opacity:0.7; transform:scale(1.18); }
        }
        /* ── Particles orbit ── */
        @keyframes vd-particle-orbit {
          from { transform: rotate(var(--start-angle)) translateX(var(--radius)) rotate(calc(-1 * var(--start-angle))); }
          to   { transform: rotate(calc(var(--start-angle) + 360deg)) translateX(var(--radius)) rotate(calc(-1 * (var(--start-angle) + 360deg))); }
        }
        /* ── Pulse ring ── */
        @keyframes vd-pulse-ring {
          0%   { transform:scale(1);   opacity:0.8; }
          100% { transform:scale(2.2); opacity:0;   }
        }
        /* ── Bubble slide in ── */
        @keyframes vd-bubble-slide {
          from { opacity:0; transform:translateX(16px) scale(0.88); }
          to   { opacity:1; transform:translateX(0)    scale(1);    }
        }
        /* ── Typing dots ── */
        @keyframes vd-dot {
          0%,80%,100% { transform:scale(0.6); opacity:0.4; }
          40%          { transform:scale(1);   opacity:1;   }
        }
        /* ── Specular shimmer ── */
        @keyframes vd-specular {
          0%   { opacity:0.6; transform:translate(-30%,-30%) rotate(0deg); }
          50%  { opacity:0.9; transform:translate(-25%,-25%) rotate(180deg); }
          100% { opacity:0.6; transform:translate(-30%,-30%) rotate(360deg); }
        }

        .vd-bob        { animation: vd-bob 4s ease-in-out infinite; }
        .vd-ring-a     { animation: vd-ring-a 5s linear infinite; }
        .vd-ring-b     { animation: vd-ring-b 7s linear infinite; }
        .vd-ring-c     { animation: vd-ring-c 9s linear infinite; }
        .vd-aurora     { animation: vd-aurora 8s ease-in-out infinite; }
        .vd-corona     { animation: vd-corona 3s ease-in-out infinite; }
        .vd-specular   { animation: vd-specular 6s linear infinite; }
        .vd-bubble     { animation: vd-bubble-slide 0.4s cubic-bezier(0.34,1.56,0.64,1) both; }

        .vd-pulse-ring {
          position:absolute; inset:0; border-radius:50%;
          border: 2px solid rgba(243,112,35,0.6);
          animation: vd-pulse-ring 0.7s ease-out forwards;
        }

        .vd-dot-1 { animation: vd-dot 1.2s ease-in-out infinite 0ms; }
        .vd-dot-2 { animation: vd-dot 1.2s ease-in-out infinite 200ms; }
        .vd-dot-3 { animation: vd-dot 1.2s ease-in-out infinite 400ms; }
      `}</style>

      <div
        className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-4"
        style={{ pointerEvents: 'none' }}
      >

        {/* ── Speech Bubble ── */}
        {showBubble && !dismissed && (
          <div className="vd-bubble" style={{ pointerEvents: 'auto' }}>
            <div
              style={{
                position: 'relative',
                background: 'rgba(255,255,255,0.96)',
                backdropFilter: 'blur(20px)',
                WebkitBackdropFilter: 'blur(20px)',
                border: '1px solid rgba(38,64,146,0.15)',
                borderRadius: '18px 18px 4px 18px',
                padding: '14px 16px 12px',
                maxWidth: 230,
                boxShadow: '0 12px 40px -4px rgba(38,64,146,0.22), 0 4px 16px -4px rgba(243,112,35,0.18), inset 0 1px 0 rgba(255,255,255,0.9)',
              }}
            >
              {/* Close */}
              <button
                onClick={() => setDismissed(true)}
                style={{
                  position:'absolute', top:-8, right:-8,
                  width:20, height:20, borderRadius:'50%',
                  background:'#F1F5F9', border:'1px solid #E2E8F0',
                  color:'#94A3B8', fontSize:9, fontWeight:700,
                  display:'flex', alignItems:'center', justifyContent:'center',
                  cursor:'pointer', lineHeight:1,
                }}
              >✕</button>

              {/* Tricolor accent bar */}
              <div style={{ display:'flex', gap:3, marginBottom:10 }}>
                <div style={{ width:18, height:3, borderRadius:4, background:'#F37023' }} />
                <div style={{ width:18, height:3, borderRadius:4, background:'#264092' }} />
                <div style={{ width:18, height:3, borderRadius:4, background:'#138808' }} />
              </div>

              <p style={{ fontSize:12, fontWeight:700, color:'#1A2233', lineHeight:1.45, margin:0 }}>
                Have a question on NSS sampling, CPI formulas, or Python microdata?
              </p>
              <p style={{ fontSize:10.5, color:'#64748B', marginTop:6, lineHeight:1.5 }}>
                Ask <strong style={{color:'#264092'}}>VidyaDhara</strong> — your statistical assistant.
              </p>

              {/* Typing dots */}
              <div style={{ display:'flex', gap:4, marginTop:8, alignItems:'center' }}>
                <span className="vd-dot-1" style={{ width:6, height:6, borderRadius:'50%', background:'#F37023', display:'inline-block' }} />
                <span className="vd-dot-2" style={{ width:6, height:6, borderRadius:'50%', background:'#264092', display:'inline-block' }} />
                <span className="vd-dot-3" style={{ width:6, height:6, borderRadius:'50%', background:'#138808', display:'inline-block' }} />
                <span style={{ fontSize:10, color:'#94A3B8', marginLeft:4 }}>Ask anything</span>
              </div>
            </div>
          </div>
        )}

        {/* ── Main 3D Button ── */}
        <button
          onClick={onOpen}
          onMouseEnter={() => { setHovered(true); if (!dismissed) { setShowBubble(true); } }}
          onMouseLeave={() => setHovered(false)}
          style={{
            pointerEvents: 'auto',
            position: 'relative',
            width: 72,
            height: 72,
            background: 'transparent',
            border: 'none',
            cursor: 'pointer',
            padding: 0,
            outline: 'none',
          }}
          aria-label="Ask VidyaDhara"
          title="Ask VidyaDhara"
        >
          <div className="vd-bob" style={{ position:'relative', width:72, height:72 }}>

            {/* Pulse ring on attention-grab */}
            {pulse && <div className="vd-pulse-ring" />}

            {/* Outer corona glow */}
            <div
              className="vd-corona"
              style={{
                position:'absolute',
                inset: -14,
                borderRadius: '50%',
                background: `radial-gradient(circle, rgba(243,112,35,0.22) 0%, rgba(38,64,146,0.18) 45%, transparent 72%)`,
                pointerEvents: 'none',
              }}
            />

            {/* ── Gyroscope ring A (equatorial, saffron) ── */}
            <div
              className="vd-ring-a"
              style={{
                position:'absolute', inset:0,
                borderRadius:'50%',
                border: '1.8px solid rgba(243,112,35,0.65)',
                boxShadow: '0 0 10px rgba(243,112,35,0.5), inset 0 0 6px rgba(243,112,35,0.2)',
                pointerEvents:'none',
              }}
            />
            {/* ── Gyroscope ring B (tilted, navy) ── */}
            <div
              className="vd-ring-b"
              style={{
                position:'absolute', inset:3,
                borderRadius:'50%',
                border: '1.5px solid rgba(38,64,146,0.55)',
                boxShadow: '0 0 8px rgba(38,64,146,0.4)',
                pointerEvents:'none',
              }}
            />
            {/* ── Gyroscope ring C (top-spin, green) ── */}
            <div
              className="vd-ring-c"
              style={{
                position:'absolute', inset:6,
                borderRadius:'50%',
                border: '1px solid rgba(19,136,8,0.4)',
                pointerEvents:'none',
              }}
            />

            {/* ── Floating orbital particles ── */}
            {PARTICLES.map((p, i) => (
              <div
                key={i}
                style={{
                  position:'absolute',
                  top: '50%', left: '50%',
                  width: p.size, height: p.size,
                  marginTop: -p.size / 2, marginLeft: -p.size / 2,
                  borderRadius: '50%',
                  background: p.color,
                  boxShadow: `0 0 ${p.size * 2}px ${p.color}`,
                  '--start-angle': `${p.angle}deg`,
                  '--radius': `${p.radius / 2}px`,
                  animation: `vd-particle-orbit ${p.speed}s linear ${p.delay}s infinite`,
                  pointerEvents: 'none',
                } as React.CSSProperties}
              />
            ))}

            {/* ── Core sphere ── */}
            <div
              className="vd-aurora"
              style={{
                position:'absolute', inset:10,
                borderRadius:'50%',
                background: `
                  radial-gradient(circle at 32% 28%,
                    rgba(255,255,255,0.95) 0%,
                    rgba(200,214,245,0.7)  14%,
                    rgba(38,64,146,1)      42%,
                    rgba(19,47,110,1)      68%,
                    rgba(8,20,60,1)        100%
                  )
                `,
                boxShadow: hovered
                  ? '0 0 0 2px rgba(243,112,35,0.7), 0 16px 48px -6px rgba(38,64,146,0.8), inset 0 -6px 12px rgba(0,0,0,0.4), inset 0 3px 8px rgba(255,255,255,0.3)'
                  : '0 0 0 1px rgba(38,64,146,0.3), 0 10px 36px -6px rgba(38,64,146,0.65), inset 0 -5px 10px rgba(0,0,0,0.35), inset 0 3px 8px rgba(255,255,255,0.25)',
                transition: 'transform 0.25s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.25s ease',
                transform: hovered ? 'scale(1.12)' : 'scale(1)',
                overflow: 'hidden',
              }}
            >
              {/* Specular shimmer sweep */}
              <div
                className="vd-specular"
                style={{
                  position:'absolute',
                  top:'10%', left:'15%',
                  width:'55%', height:'35%',
                  borderRadius:'50%',
                  background:'radial-gradient(ellipse, rgba(255,255,255,0.85) 0%, transparent 70%)',
                  filter:'blur(2px)',
                }}
              />
              {/* Bottom rim light */}
              <div style={{
                position:'absolute', bottom:'8%', left:'20%',
                width:'60%', height:'15%',
                borderRadius:'50%',
                background:'radial-gradient(ellipse, rgba(243,112,35,0.35) 0%, transparent 70%)',
              }} />
              {/* Text */}
              <div style={{
                position:'absolute', inset:0,
                display:'flex', flexDirection:'column',
                alignItems:'center', justifyContent:'center',
                gap:1,
              }}>
                <span style={{
                  fontFamily:'Merriweather, Georgia, serif',
                  fontSize:12, fontWeight:900,
                  color:'#FFFFFF', letterSpacing:'-0.02em',
                  textShadow:'0 1px 6px rgba(0,0,0,0.6)',
                  lineHeight:1,
                }}>VD</span>
                <span style={{
                  fontSize:6.5, fontWeight:800,
                  color:'rgba(255,167,48,0.98)',
                  letterSpacing:'0.15em',
                  textTransform:'uppercase',
                  textShadow:'0 1px 4px rgba(0,0,0,0.7)',
                }}>ASK</span>
              </div>
            </div>

            {/* Ground shadow */}
            <div style={{
              position:'absolute', bottom:-10, left:'50%',
              transform:'translateX(-50%)',
              width:'55%', height:10,
              borderRadius:'50%',
              background:'rgba(38,64,146,0.25)',
              filter:'blur(5px)',
              pointerEvents:'none',
            }} />
          </div>
        </button>
      </div>
    </>
  );
}
