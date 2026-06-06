"use client";

import { useEffect, useRef, useState } from "react";

type Mode = "train" | "bus" | "flight";

const MODES: { key: Mode; label: string; icon: string; desc: string }[] = [
  { key: "train", label: "Train", icon: "🚂", desc: "Rails hum with anticipation" },
  { key: "bus", label: "Bus", icon: "🚌", desc: "Every mile closer to her" },
  { key: "flight", label: "Flight", icon: "✈️", desc: "Above the clouds, heart racing" },
];

export default function Chapter6_Journey() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<Mode>("train");
  const [animating, setAnimating] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !visible) setVisible(true);
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [visible]);

  const handleMode = (m: Mode) => {
    setMode(m);
    setAnimating(true);
    setProgress(0);
    let p = 0;
    const iv = setInterval(() => {
      p += 2;
      setProgress(p);
      if (p >= 100) {
        clearInterval(iv);
        setAnimating(false);
      }
    }, 40);
  };

  return (
    <section
      ref={ref}
      className="chapter-section py-24"
      style={{ background: "linear-gradient(180deg, #060810 0%, #0a0c18 100%)" }}
    >
      <div className="relative z-10 max-w-2xl mx-auto px-6">
        <div className="text-center mb-12">
          <p
            className="chapter-label mb-4"
            style={{ opacity: visible ? 1 : 0, transition: "opacity 1s ease" }}
          >
            Cuddalore &rarr; Dindigul
          </p>
          <p
            className="font-elegant italic text-lg"
            style={{
              color: "rgba(245,240,232,0.55)",
              opacity: visible ? 1 : 0,
              transition: "opacity 1s ease 0.3s",
            }}
          >
            Distance is just a test of how much you care.
          </p>
        </div>

        {/* Mode selector */}
        <div
          className="flex justify-center gap-3 mb-10"
          style={{ opacity: visible ? 1 : 0, transition: "opacity 1s ease 0.5s" }}
        >
          {MODES.map((m) => (
            <button
              key={m.key}
              onClick={() => handleMode(m.key)}
              style={{
                padding: "10px 20px",
                borderRadius: 8,
                background: mode === m.key ? "rgba(212,168,83,0.15)" : "rgba(255,255,255,0.04)",
                border: `1px solid ${mode === m.key ? "rgba(212,168,83,0.5)" : "rgba(255,255,255,0.1)"}`,
                color: mode === m.key ? "var(--gold)" : "rgba(245,240,232,0.55)",
                fontSize: 14,
                cursor: "pointer",
                transition: "all 0.3s ease",
                display: "flex",
                alignItems: "center",
                gap: 6,
              }}
            >
              <span>{m.icon}</span>
              <span>{m.label}</span>
            </button>
          ))}
        </div>

        {/* Map */}
        <div
          className="relative rounded-xl overflow-hidden"
          style={{
            background: "linear-gradient(135deg, #0a1220 0%, #08101c 100%)",
            border: "1px solid rgba(255,255,255,0.06)",
            height: 300,
            opacity: visible ? 1 : 0,
            transition: "opacity 1s ease 0.7s",
          }}
        >
          <svg width="100%" height="100%" viewBox="0 0 600 300" preserveAspectRatio="xMidYMid meet">
            {/* Grid lines */}
            {[...Array(8)].map((_, i) => (
              <line key={`v${i}`} x1={i * 85} y1={0} x2={i * 85} y2={300} stroke="rgba(255,255,255,0.03)" />
            ))}
            {[...Array(5)].map((_, i) => (
              <line key={`h${i}`} x1={0} y1={i * 75} x2={600} y2={i * 75} stroke="rgba(255,255,255,0.03)" />
            ))}

            {/* Coastline hint */}
            <path d="M 60 20 Q 80 60 70 100 Q 65 140 80 180 Q 90 220 70 280"
              stroke="rgba(100,150,200,0.12)" strokeWidth="1" fill="none" strokeDasharray="4 4" />

            {/* Cuddalore dot */}
            <circle cx="380" cy="140" r="8" fill="rgba(232,118,138,0.3)" />
            <circle cx="380" cy="140" r="4" fill="#e8768a" />
            <circle cx="380" cy="140" r="14" fill="none" stroke="rgba(232,118,138,0.3)"
              strokeWidth="1" style={{ animation: "pulse-slow 2s ease-in-out infinite" }} />
            <text x="390" y="135" fontSize="11" fill="rgba(245,240,232,0.6)" fontFamily="DM Sans">Cuddalore</text>

            {/* Dindigul dot */}
            <circle cx="200" cy="190" r="8" fill="rgba(212,168,83,0.3)" />
            <circle cx="200" cy="190" r="4" fill="#d4a853" />
            <circle cx="200" cy="190" r="14" fill="none" stroke="rgba(212,168,83,0.3)"
              strokeWidth="1" style={{ animation: "pulse-slow 2s ease-in-out infinite 1s" }} />
            <text x="145" y="185" fontSize="11" fill="rgba(245,240,232,0.6)" fontFamily="DM Sans">Dindigul</text>

            {/* Route based on mode */}
            {mode === "train" && (
              <>
                <path d="M 380 140 Q 300 170 200 190"
                  stroke="rgba(212,168,83,0.2)" strokeWidth="6" fill="none" strokeLinecap="round"/>
                <path d="M 380 140 Q 300 170 200 190"
                  stroke="rgba(212,168,83,0.7)" strokeWidth="2" fill="none" strokeLinecap="round"
                  strokeDasharray="1000"
                  strokeDashoffset={animating ? `${1000 - progress * 10}` : "0"}
                  style={{ transition: "stroke-dashoffset 0.05s linear" }}/>
                <text x={380 - progress * 1.8} y={145 + Math.sin(progress * 0.1) * 3}
                  fontSize="18">🚂</text>
              </>
            )}

            {mode === "bus" && (
              <>
                <path d="M 380 140 L 320 155 L 260 170 L 200 190"
                  stroke="rgba(212,168,83,0.2)" strokeWidth="4" fill="none" strokeLinecap="round"/>
                <path d="M 380 140 L 320 155 L 260 170 L 200 190"
                  stroke="rgba(212,168,83,0.7)" strokeWidth="2" fill="none" strokeLinecap="round"
                  strokeDasharray="1000"
                  strokeDashoffset={animating ? `${1000 - progress * 10}` : "0"}
                  style={{ transition: "stroke-dashoffset 0.05s linear" }} />
                <text x={380 - progress * 1.8} y={150} fontSize="18">🚌</text>
              </>
            )}

            {mode === "flight" && (
              <>
                <path d="M 380 140 Q 290 80 200 190"
                  stroke="rgba(212,168,83,0.2)" strokeWidth="1" fill="none" strokeDasharray="6 4"/>
                <path d="M 380 140 Q 290 80 200 190"
                  stroke="rgba(212,168,83,0.7)" strokeWidth="2" fill="none"
                  strokeDasharray="1000"
                  strokeDashoffset={animating ? `${1000 - progress * 10}` : "0"}
                  style={{ transition: "stroke-dashoffset 0.05s linear" }} />
                <ellipse cx="290" cy="90" rx="20" ry="8" fill="rgba(255,255,255,0.04)" />
                <text
                  x={380 - progress * 1.8}
                  y={140 - Math.sin(progress * 0.031416) * 50}
                  fontSize="18"
                >✈️</text>
              </>
            )}
          </svg>

          {/* Mode description */}
          <div style={{
            position: "absolute", bottom: 16, left: 0, right: 0, textAlign: "center",
          }}>
            <p style={{ color: "rgba(245,240,232,0.4)", fontSize: 12, fontStyle: "italic" }}>
              {MODES.find(m => m.key === mode)?.desc}
            </p>
          </div>
        </div>

        {/* Distance quote */}
        <p
          className="text-center font-elegant italic mt-10 text-base"
          style={{
            color: "rgba(245,240,232,0.45)",
            opacity: visible ? 1 : 0,
            transition: "opacity 1.2s ease 1s",
            lineHeight: 1.8,
          }}
        >
          ~250 km apart.<br />
          But every journey felt worth it.
        </p>
      </div>
    </section>
  );
}