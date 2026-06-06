"use client";

import { useEffect, useRef, useState } from "react";

export default function Chapter11_Reunion() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !visible) {
          setVisible(true);
          setTimeout(() => setPhase(1), 600);
          setTimeout(() => setPhase(2), 2000);
          setTimeout(() => setPhase(3), 3500);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [visible]);

  return (
    <section
      ref={ref}
      className="chapter-section py-24 relative overflow-hidden"
      style={{
        background: phase >= 2
          ? "linear-gradient(180deg, #0d0617 0%, #201330 50%, #0a0612 100%)"
          : "linear-gradient(180deg, #0d0617 0%, #11081f 100%)",
        transition: "background 2s ease",
      }}
    >
      {/* Rain stops */}
      {phase < 2 && Array.from({ length: 20 }, (_, i) => (
        <div
          key={i}
          className="rain-drop"
          style={{
            left: `${Math.random() * 100}%`,
            height: `${30 + Math.random() * 40}px`,
            opacity: phase === 0 ? 0.5 : 0,
            transition: "opacity 2s ease",
            "--duration": `${0.8 + Math.random()}s`,
            "--delay": `${Math.random() * 2}s`,
          } as React.CSSProperties}
        />
      ))}

      {/* Sunlight rays */}
      {phase >= 2 && (
        <div style={{
          position: "absolute",
          top: 0,
          left: "50%",
          transform: "translateX(-50%)",
          width: 2,
          height: "60%",
          background: "linear-gradient(180deg, rgba(212,168,83,0.4), transparent)",
          boxShadow: "0 0 80px 40px rgba(212,140,40,0.1)",
          animation: "fadeIn 2s ease forwards",
          pointerEvents: "none",
        }} />
      )}

      {/* Warm particles when reunited */}
      {phase >= 3 && Array.from({ length: 20 }, (_, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: `${20 + Math.random() * 60}%`,
            top: `${20 + Math.random() * 60}%`,
            width: 3 + Math.random() * 3,
            height: 3 + Math.random() * 3,
            borderRadius: "50%",
            background: "rgba(212,168,83,0.5)",
            animation: `twinkle ${2 + Math.random() * 2}s ease-in-out infinite`,
            animationDelay: `${Math.random() * 2}s`,
            pointerEvents: "none",
          }}
        />
      ))}

      <div className="relative z-10 max-w-xl mx-auto px-6 text-center">
        {/* Rain stops visual */}
        <div
          style={{
            opacity: phase >= 1 ? 1 : 0,
            transition: "opacity 1.2s ease",
          }}
        >
          <p className="chapter-label mb-6">The clouds part</p>
        </div>

        {/* Path merge animation */}
        <div
          className="flex justify-center mb-12"
          style={{ opacity: phase >= 1 ? 1 : 0, transition: "opacity 1.2s ease 0.3s" }}
        >
          <svg width="280" height="120" viewBox="0 0 280 120">
            {/* Left path (him) */}
            <path
              d="M 20 20 Q 80 20 140 60"
              stroke={phase >= 2 ? "rgba(212,168,83,0.6)" : "rgba(150,180,220,0.3)"}
              strokeWidth="2"
              fill="none"
              strokeDasharray="200"
              strokeDashoffset={phase >= 1 ? "0" : "200"}
              style={{ transition: "all 1.5s ease" }}
            />
            {/* Right path (her) */}
            <path
              d="M 260 20 Q 200 20 140 60"
              stroke={phase >= 2 ? "rgba(212,168,83,0.6)" : "rgba(232,118,138,0.3)"}
              strokeWidth="2"
              fill="none"
              strokeDasharray="200"
              strokeDashoffset={phase >= 1 ? "0" : "200"}
              style={{ transition: "all 1.5s ease 0.3s" }}
            />
            {/* Meeting point glow */}
            <circle
              cx="140"
              cy="60"
              r={phase >= 2 ? "14" : "6"}
              fill={phase >= 2 ? "rgba(212,168,83,0.2)" : "rgba(212,168,83,0.05)"}
              style={{ transition: "all 1s ease" }}
            />
            <circle
              cx="140"
              cy="60"
              r="5"
              fill={phase >= 2 ? "rgba(212,168,83,0.9)" : "rgba(212,168,83,0.3)"}
              style={{
                transition: "all 1s ease",
                filter: phase >= 2 ? "drop-shadow(0 0 8px rgba(212,168,83,0.8))" : "none",
              }}
            />
            {/* Merged path */}
            <path
              d="M 140 60 L 140 100"
              stroke={phase >= 2 ? "rgba(212,168,83,0.6)" : "transparent"}
              strokeWidth="2"
              fill="none"
              style={{ transition: "stroke 1s ease 0.5s" }}
            />
            {/* Labels */}
            <text x="20" y="14" fontSize="11" fill="rgba(245,240,232,0.4)" fontFamily="DM Sans">Panbhu</text>
            <text x="210" y="14" fontSize="11" fill="rgba(245,240,232,0.4)" fontFamily="DM Sans">Ranjitha</text>
            <text x="108" y="115" fontSize="11" fill="rgba(212,168,83,0.6)" fontFamily="DM Sans">Together</text>
          </svg>
        </div>

        {/* Quote */}
        <p
          className="font-elegant italic text-xl md:text-2xl"
          style={{
            color: "rgba(245,240,232,0.7)",
            lineHeight: 1.9,
            opacity: phase >= 2 ? 1 : 0,
            transform: phase >= 2 ? "translateY(0)" : "translateY(20px)",
            transition: "all 1.2s ease",
          }}
        >
          "No matter how far they went,<br />
          they always found their way back."
        </p>

        <div
          className="cinematic-divider mt-8"
          style={{ opacity: phase >= 2 ? 1 : 0, transition: "opacity 1s ease 0.5s" }}
        />

        <p
          className="font-cinematic text-xl mt-8"
          style={{
            color: "var(--gold)",
            opacity: phase >= 3 ? 1 : 0,
            transition: "opacity 1.2s ease",
            textShadow: "0 0 20px rgba(212,168,83,0.4)",
          }}
        >
          Some loves are just inescapable.
        </p>
      </div>
    </section>
  );
}