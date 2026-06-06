"use client";

import { useEffect, useState } from "react";
import ParticleField from "@/components/shared/ParticleField";
import StartButton from "@/components/Opening/StartButton";
import Confetti from "@/components/shared/Confetti";

interface OpeningSceneProps {
  onStart: () => void;
}

export default function OpeningScene({ onStart }: OpeningSceneProps) {
  const [phase, setPhase] = useState(0);
  // 0: Birthday Wish visible → 1: Line 1 → 2: Line 2 → 3: Button

  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 1800);
    const t2 = setTimeout(() => setPhase(2), 3600);
    const t3 = setTimeout(() => setPhase(3), 5400);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, []);

  return (
    <div
      className="fixed inset-0 flex flex-col items-center justify-center z-50 overflow-hidden"
      style={{ background: "#050508" }}
    >
      {/* Floating Confetti Shower */}
      <Confetti />

      {/* Floating golden background dust */}
      <ParticleField
        count={50}
        colors={["rgba(212,168,83,", "rgba(255,255,255,"]}
        speed={0.15}
      />

      <div className="relative z-10 flex flex-col items-center gap-6 px-6 text-center max-w-2xl">
        
        {/* Happy Birthday Title */}
        <div 
          style={{
            animation: "scaleIn 1.2s cubic-bezier(0.34, 1.56, 0.64, 1) forwards",
            marginBottom: "0.5rem"
          }}
        >
          <h1 
            className="font-cinematic text-4xl md:text-5xl lg:text-6xl text-gold glow-gold font-bold tracking-wide"
            style={{
              lineHeight: 1.25,
              textShadow: "0 0 35px rgba(212,168,83,0.45)"
            }}
          >
            Happy Birthday, Ranjitha! 🎂💖
          </h1>
          <p className="text-[10px] tracking-widest uppercase text-white/45 mt-3" style={{ letterSpacing: "0.35em" }}>
            June 7, 2026 &bull; Happy 20th Birthday
          </p>
        </div>

        <div className="w-12 h-[1px] bg-gold/30 my-2" />

        {/* Quote line 1 */}
        <p
          className="font-elegant text-lg md:text-xl italic"
          style={{
            color: "#f5f0e8",
            transition: "all 1.2s ease",
            opacity: phase >= 1 ? 0.95 : 0,
            transform: phase >= 1 ? "translateY(0)" : "translateY(15px)",
            lineHeight: 1.6,
          }}
        >
          "Some stories begin with a conversation.
        </p>

        {/* Quote line 2 */}
        <p
          className="font-elegant text-lg md:text-xl italic"
          style={{
            color: "var(--gold)",
            transition: "all 1.2s ease",
            opacity: phase >= 2 ? 0.95 : 0,
            transform: phase >= 2 ? "translateY(0)" : "translateY(15px)",
            lineHeight: 1.6,
            textShadow: "0 0 20px rgba(212,168,83,0.35)",
          }}
        >
          Ours began with a name."
        </p>

        {/* Start button */}
        <div
          style={{
            transition: "all 1s ease",
            opacity: phase >= 3 ? 1 : 0,
            transform: phase >= 3 ? "scale(1)" : "scale(0.95)",
            marginTop: "1.5rem",
          }}
        >
          {phase >= 3 && <StartButton onStart={onStart} />}
        </div>
      </div>

      {/* Vignette corners for cinema feeling */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at center, transparent 40%, rgba(5,5,8,0.85) 100%)",
          zIndex: 3,
        }}
      />
    </div>
  );
}