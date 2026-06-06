"use client";

import { useEffect, useRef, useState } from "react";

export default function Chapter3_ChemistryLab() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [mixedFlasks, setMixedFlasks] = useState<number[]>([]);
  const [frozen, setFrozen] = useState(false);
  const [reaction, setReaction] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !visible) {
          setVisible(true);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [visible]);

  const handleFlaskClick = (index: number) => {
    if (frozen || reaction) return;
    if (mixedFlasks.includes(index)) return;
    
    const newMixed = [...mixedFlasks, index];
    setMixedFlasks(newMixed);
    
    if (newMixed.length >= 2) {
      setReaction(true);
      setTimeout(() => {
        setFrozen(true);
      }, 1500);
    }
  };

  return (
    <section
      ref={ref}
      className="chapter-section py-24"
      style={{ background: "linear-gradient(180deg, #080812 0%, #0a0e16 100%)" }}
    >
      <div className="relative z-10 max-w-2xl mx-auto px-6">
        {/* Lab bench illustration */}
        <div
          className="relative rounded-xl overflow-hidden mb-12"
          style={{
            background: "linear-gradient(135deg, #0d1520 0%, #0a1218 100%)",
            border: "1px solid rgba(150,180,220,0.15)",
            padding: "3.5rem 2rem",
            opacity: visible ? 1 : 0,
            transition: "opacity 1.2s ease",
          }}
        >
          {/* Ambient lab light */}
          <div style={{
            position: "absolute", top: 0, left: "50%", transform: "translateX(-50%)",
            width: 200, height: 2,
            background: reaction ? "rgba(212,168,83,0.8)" : "rgba(180,220,255,0.3)",
            boxShadow: reaction 
              ? "0 0 80px 40px rgba(212,168,83,0.35)" 
              : "0 0 60px 30px rgba(150,200,255,0.12)",
            transition: "all 0.8s ease",
          }} />

          {/* Interactive Instruction Banner */}
          {!reaction && !frozen && (
            <div className="text-center mb-6" style={{ animation: "pulse-slow 2s infinite" }}>
              <p className="text-xs uppercase tracking-widest text-gold opacity-80" style={{ letterSpacing: "0.2em" }}>
                {mixedFlasks.length === 0 
                  ? "🧪 Click two chemicals to start the reaction" 
                  : `🧪 Mixed ${mixedFlasks.length}/2 chemicals. Click another one!`}
              </p>
            </div>
          )}

          {/* Flasks row */}
          <div className="flex justify-center items-end gap-8 mb-8">
            {[
              { id: 0, name: "Liquid Gold", h: 80, color: "rgba(212,168,83,0.75)", bubble: true },
              { id: 1, name: "Introvert Essence", h: 100, color: "rgba(200,120,80,0.75)", bubble: false },
              { id: 2, name: "Sparkling Chemistry", h: 70, color: "rgba(120,160,220,0.75)", bubble: true },
            ].map((flask, i) => {
              const isMixed = mixedFlasks.includes(flask.id);
              return (
                <div 
                  key={i} 
                  className="flex flex-col items-center gap-1 cursor-pointer"
                  onClick={() => handleFlaskClick(flask.id)}
                  style={{
                    transform: isMixed ? "translateY(-15px) scale(1.05)" : "translateY(0) scale(1)",
                    transition: "all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)",
                    opacity: reaction && !isMixed ? 0.3 : 1,
                  }}
                >
                  {/* Tooltip name */}
                  <span className="text-[10px] text-gold tracking-widest uppercase opacity-0 hover:opacity-100 transition-opacity mb-1" style={{ fontSize: '9px' }}>
                    {flask.name}
                  </span>
                  
                  {/* Flask */}
                  <div style={{ position: "relative" }}>
                    <svg width="50" height={flask.h} viewBox={`0 0 50 ${flask.h}`}>
                      {/* Neck */}
                      <rect x="18" y="0" width="14" height="25" rx="2" fill="rgba(150,200,220,0.1)" stroke="rgba(150,200,220,0.3)" strokeWidth="1"/>
                      {/* Body */}
                      <ellipse cx="25" cy={flask.h - 15} rx="22" ry="18" fill={isMixed && reaction ? "rgba(212,168,83,0.9)" : flask.color} style={{ transition: "fill 0.8s ease" }} />
                      <ellipse cx="25" cy={flask.h - 15} rx="22" ry="18" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="1"/>
                      {/* Shine */}
                      <ellipse cx="18" cy={flask.h - 20} rx="6" ry="4" fill="rgba(255,255,255,0.15)" />
                    </svg>
                    {/* Bubbles */}
                    {(flask.bubble || isMixed) && (
                      <div style={{ position: "absolute", top: 30, left: "50%", transform: "translateX(-50%)" }}>
                        {[0, 1, 2].map(b => (
                          <div key={b} style={{
                            position: "absolute",
                            width: isMixed ? 6 : 4, 
                            height: isMixed ? 6 : 4,
                            borderRadius: "50%",
                            background: isMixed ? "rgba(212,168,83,0.8)" : "rgba(255,255,255,0.4)",
                            left: `${b * 8 - 8}px`,
                            animation: `float ${1.0 + b * 0.3}s ease-in-out infinite`,
                            animationDelay: `${b * 0.5}s`,
                          }} />
                        ))}
                      </div>
                    )}
                  </div>
                  <div style={{ width: 60, height: 2, background: isMixed ? "var(--gold)" : "rgba(150,200,220,0.2)", transition: "background 0.4s ease" }} />
                </div>
              );
            })}
          </div>

          {/* Reaction glow animation */}
          {reaction && !frozen && (
            <div 
              style={{
                position: "absolute",
                inset: 0,
                background: "rgba(212,168,83,0.15)",
                boxShadow: "inset 0 0 100px rgba(212,168,83,0.6)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                animation: "pulse-fast 0.5s ease-in-out infinite alternate",
                zIndex: 20,
              }}
            >
              <div className="font-cinematic text-xl text-gold-light tracking-widest uppercase">
                Mixing Magic...
              </div>
            </div>
          )}

          {/* The memory card overlay */}
          {frozen && (
            <div
              className="absolute inset-0 flex items-center justify-center z-30"
              style={{
                background: "rgba(5,5,8,0.85)",
                backdropFilter: "blur(6px)",
                animation: "fadeIn 1s ease forwards",
              }}
            >
              <div
                className="text-center p-8 glass-gold"
                style={{
                  border: "1px solid rgba(212,168,83,0.45)",
                  borderRadius: 12,
                  maxWidth: 300,
                  boxShadow: "0 10px 40px rgba(212,168,83,0.15)",
                  animation: "scaleIn 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) forwards",
                }}
              >
                <p className="chapter-label mb-3">Memory Unlocked 🔓</p>
                <div className="cinematic-divider mb-4" />
                <p className="font-cinematic text-2xl" style={{ color: "#f5f0e8" }}>
                  First Conversation
                </p>
                <p className="text-sm mt-3" style={{ color: "rgba(245,240,232,0.65)", lineHeight: 1.7 }}>
                  Chemistry Laboratory.<br />
                  A small exchange. A few words.<br />
                  But it stayed.
                </p>
                <p className="font-elegant italic text-sm mt-4" style={{ color: "var(--gold)" }}>
                  — It always does.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Quote */}
        <div
          className="text-center"
          style={{
            opacity: visible ? 1 : 0,
            transition: "opacity 1s ease 0.5s",
          }}
        >
          <p className="font-elegant italic text-xl md:text-2xl" style={{ color: "rgba(245,240,232,0.7)", lineHeight: 1.8 }}>
            "The smallest conversations sometimes<br />
            carry the heaviest memories."
          </p>
        </div>
      </div>
    </section>
  );
}