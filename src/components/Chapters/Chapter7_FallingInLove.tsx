"use client";

import { useEffect, useRef, useState } from "react";

const HEARTS = Array.from({ length: 15 }, (_, i) => ({
  left: `${Math.random() * 90}%`,
  delay: `${Math.random() * 3}s`,
  duration: `${4 + Math.random() * 4}s`,
  size: Math.floor(12 + Math.random() * 14),
}));

const CONSTELLATION_STARS = [
  { x: 150, y: 120, label: "First Text" },
  { x: 200, y: 70, label: "Midnight Talks" },
  { x: 300, y: 70, label: "Shared Songs" },
  { x: 350, y: 120, label: "Daily Calls" },
  { x: 290, y: 180, label: "Inside Jokes" },
  { x: 250, y: 220, label: "Falling in Love" },
  { x: 210, y: 180, label: "Trust Built" },
];

export default function Chapter7_FallingInLove() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [hoveredStar, setHoveredStar] = useState<number | null>(null);
  const [heartConnect, setHeartConnect] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !visible) setVisible(true);
      },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [visible]);

  return (
    <section
      ref={ref}
      className="chapter-section py-24 relative overflow-hidden"
      style={{ background: "linear-gradient(180deg, #0d0617 0%, #180a22 100%)" }}
    >
      {/* Floating hearts */}
      {visible && HEARTS.map((h, i) => (
        <div
          key={i}
          className="star"
          style={{
            position: "absolute",
            left: h.left,
            bottom: 0,
            fontSize: h.size,
            animation: `twinkle ${h.duration} ease-in-out infinite`,
            animationDelay: h.delay,
            color: "rgba(226,114,144,0.35)",
            pointerEvents: "none",
          }}
        >
          ♥
        </div>
      ))}

      <div className="relative z-10 max-w-2xl mx-auto px-6">
        <div className="text-center mb-12">
          <p
            className="chapter-label mb-3"
            style={{ opacity: visible ? 1 : 0, transition: "opacity 1s ease" }}
          >
            Daily Conversations
          </p>
          <p
            className="font-elegant italic text-xl"
            style={{
              color: "rgba(245,240,232,0.6)",
              opacity: visible ? 1 : 0,
              transition: "opacity 1s ease 0.3s",
            }}
          >
            Friendship slowly growing into something more.
          </p>
        </div>

        {/* Constellation visualizer */}
        <div
          className="relative rounded-xl overflow-hidden mb-12 flex justify-center items-center"
          onMouseEnter={() => setHeartConnect(true)}
          onMouseLeave={() => setHeartConnect(false)}
          style={{
            background: "rgba(16, 6, 32, 0.45)",
            border: "1px solid rgba(226, 114, 144, 0.15)",
            padding: "2rem",
            height: 320,
            opacity: visible ? 1 : 0,
            transition: "opacity 1.2s ease 0.5s",
          }}
        >
          {/* Constellation SVG */}
          <svg width="500" height="280" viewBox="0 0 500 280" className="relative z-10">
            {/* Connection lines (forming a heart shape when hovered) */}
            {heartConnect && (
              <path
                d="M 150 120 L 200 70 L 300 70 L 350 120 L 290 180 L 250 220 L 210 180 Z"
                fill="rgba(226,114,144,0.04)"
                stroke="rgba(226,114,144,0.45)"
                strokeWidth="1.5"
                strokeDasharray="4 4"
                style={{ animation: "pulse-slow 2s infinite" }}
              />
            )}

            {/* Stars */}
            {CONSTELLATION_STARS.map((star, idx) => (
              <g
                key={idx}
                onMouseEnter={() => setHoveredStar(idx)}
                onMouseLeave={() => setHoveredStar(null)}
                style={{ cursor: "pointer" }}
              >
                {/* Glowing ring around star */}
                <circle
                  cx={star.x}
                  cy={star.y}
                  r={hoveredStar === idx ? 12 : 6}
                  fill="rgba(220,179,109,0.15)"
                  style={{ transition: "all 0.3s ease" }}
                />
                {/* Core Star */}
                <circle
                  cx={star.x}
                  cy={star.y}
                  r="3.5"
                  fill={hoveredStar === idx ? "#e27290" : "#dcb36d"}
                  style={{ transition: "all 0.3s ease" }}
                />
                
                {/* Star label */}
                <text
                  x={star.x}
                  y={star.y - 12}
                  textAnchor="middle"
                  fontSize="10"
                  fill={hoveredStar === idx ? "#e27290" : "rgba(245,240,232,0.45)"}
                  style={{
                    transition: "all 0.3s ease",
                    fontFamily: "var(--font-cinematic)",
                    letterSpacing: "0.1em",
                    fontSize: hoveredStar === idx ? "11px" : "9px",
                  }}
                >
                  {star.label}
                </text>
              </g>
            ))}
          </svg>

          {/* Prompt banner */}
          <div className="absolute bottom-4 left-0 right-0 text-center pointer-events-none">
            <span className="text-[10px] uppercase tracking-widest text-gold opacity-60">
              {heartConnect ? "💖 Connection Established" : "✨ Hover to connect the memory stars"}
            </span>
          </div>
        </div>

        {/* Emotion text */}
        <p
          className="text-center font-cinematic text-xl text-gold"
          style={{
            opacity: visible ? 1 : 0,
            transition: "opacity 1.5s ease 1s",
          }}
        >
          Every good morning was a prayer answered.
        </p>
      </div>
    </section>
  );
}