"use client";

import { useEffect, useRef, useState } from "react";
import ParticleField from "@/components/shared/ParticleField";
import HeartShower from "@/components/Finale/HeartShower";

const MESSAGES = [
  "From the moment a song echoed your name…",
  "To the night you made it real.",
  "Every star was always pointing here.",
];

// Constellation points — two clusters spelling P & R with a heart between
const STARS = [
  // P cluster (left)
  { x: -3.5, y:  1.5, label: "P" },
  { x: -3.5, y:  0.5 },
  { x: -3.5, y: -0.5 },
  { x: -3.5, y: -1.5 },
  { x: -2.8, y:  1.5 },
  { x: -2.5, y:  0.8 },
  { x: -2.8, y:  0.1 },
  // Heart (center)
  { x: -0.8, y:  0.4 },
  { x:  0.0, y:  0.9, label: "❤" },
  { x:  0.8, y:  0.4 },
  { x:  1.2, y: -0.3 },
  { x:  0.0, y: -1.2 },
  { x: -1.2, y: -0.3 },
  // R cluster (right)
  { x:  2.5, y:  1.5, label: "R" },
  { x:  2.5, y:  0.5 },
  { x:  2.5, y: -0.5 },
  { x:  2.5, y: -1.5 },
  { x:  3.2, y:  1.5 },
  { x:  3.5, y:  0.8 },
  { x:  3.2, y:  0.1 },
  { x:  3.5, y: -0.5 },
  { x:  3.8, y: -1.5 },
];

const CONNECTIONS: [number, number][] = [
  [0, 1], [1, 2], [2, 3],          // P stem
  [0, 4], [4, 5], [5, 6], [6, 1], // P bowl
  [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [12, 7], // heart
  [13, 14], [14, 15], [15, 16],    // R stem
  [13, 17], [17, 18], [18, 19], [19, 14], // R bowl
  [19, 20], [20, 21],              // R leg
];

export default function GrandFinale() {
  const canvasRef = useRef<SVGSVGElement>(null);
  const ref       = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [msgIdx, setMsgIdx]   = useState(0);
  const [drawn, setDrawn]     = useState<boolean[]>([]);
  const [showNames, setShowNames] = useState(false);
  const [showBirthday, setShowBirthday] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  // Update beat-responsive CSS variable at 60fps
  useEffect(() => {
    let animId: number;
    const updateGlow = () => {
      const intensity = (window as any).__audioBeatIntensity || 0;
      if (ref.current) {
        ref.current.style.setProperty("--beat-intensity", `${intensity}`);
      }
      animId = requestAnimationFrame(updateGlow);
    };
    animId = requestAnimationFrame(updateGlow);
    return () => cancelAnimationFrame(animId);
  }, []);

  // Sequence messages
  useEffect(() => {
    if (!visible) return;
    const t = setInterval(() => {
      setMsgIdx((i) => (i < MESSAGES.length - 1 ? i + 1 : i));
    }, 3000);
    return () => clearInterval(t);
  }, [visible]);

  // Draw constellation lines one by one
  useEffect(() => {
    if (!visible) return;
    let i = 0;
    const t = setInterval(() => {
      setDrawn((prev) => [...prev, true]);
      i++;
      if (i >= CONNECTIONS.length) {
        clearInterval(t);
        setTimeout(() => setShowNames(true), 600);
        setTimeout(() => setShowBirthday(true), 1800);
      }
    }, 80);
    return () => clearInterval(t);
  }, [visible]);

  // SVG viewport: -5 to 5 in X, -2.5 to 2.5 in Y → 10×5 units
  const toSvgX = (x: number) => ((x + 5) / 10) * 100;
  const toSvgY = (y: number) => ((2.5 - y) / 5)  * 100;

  return (
    <section
      ref={ref}
      className="chapter-section py-32 flex-col transition-all duration-300"
      style={{
        background:
          "radial-gradient(ellipse at 50% 60%, rgba(13, 8, 32, calc(0.75 + var(--beat-intensity, 0) * 0.25)) 0%, #050508 70%)",
        minHeight: "100vh",
      }}
    >
      {/* Background particles */}
      <ParticleField
        count={120}
        colors={["rgba(212,168,83,", "rgba(255,255,255,", "rgba(183,110,121,"]}
        speed={0.15}
      />

      {/* Heart Shower Overlay */}
      <HeartShower />

      <div className="relative z-10 w-full max-w-3xl mx-auto px-6 flex flex-col items-center gap-12">

        {/* Chapter label */}
        <p
          className="chapter-label"
          style={{
            opacity: visible ? 1 : 0,
            transition: "opacity 1.5s ease",
          }}
        >
          ∞ — Grand Finale
        </p>

        {/* Cycling messages */}
        <div className="h-8 text-center">
          {MESSAGES.map((msg, i) => (
            <p
              key={i}
              className="font-elegant italic text-lg absolute left-1/2 -translate-x-1/2 w-full"
              style={{
                color: "rgba(245,240,232,0.6)",
                opacity: visible && msgIdx === i ? 1 : 0,
                transition: "opacity 1.5s ease",
                whiteSpace: "nowrap",
              }}
            >
              {msg}
            </p>
          ))}
        </div>

        {/* Constellation SVG */}
        <div
          className="w-full transition-all duration-100 ease-out"
          style={{
            opacity: visible ? 1 : 0,
            transition: "opacity 1s ease 0.5s",
            transform: "scale(calc(1 + var(--beat-intensity, 0) * 0.03))",
            filter: "drop-shadow(0 0 calc(10px + var(--beat-intensity, 0) * 25px) rgba(201,169,110,calc(0.1 + var(--beat-intensity, 0) * 0.45)))",
          }}
        >
          <svg
            ref={canvasRef}
            viewBox="0 0 100 100"
            preserveAspectRatio="xMidYMid meet"
            style={{ width: "100%", height: "300px" }}
          >
            {/* Connection lines */}
            {CONNECTIONS.map(([a, b], i) => (
              <line
                key={i}
                x1={`${toSvgX(STARS[a].x)}%`}
                y1={`${toSvgY(STARS[a].y)}%`}
                x2={`${toSvgX(STARS[b].x)}%`}
                y2={`${toSvgY(STARS[b].y)}%`}
                stroke="rgba(201,169,110,0.35)"
                strokeWidth="0.4"
                style={{
                  opacity: drawn[i] ? 1 : 0,
                  transition: "opacity 0.4s ease",
                }}
              />
            ))}

            {/* Stars */}
            {STARS.map((star, i) => {
              const isHeart = star.label === "❤";
              return (
                <g key={i}>
                  {/* Glow */}
                  <circle
                    cx={`${toSvgX(star.x)}%`}
                    cy={`${toSvgY(star.y)}%`}
                    r={isHeart ? "2.5" : "1.2"}
                    fill={isHeart ? "rgba(183,110,121,0.15)" : "rgba(201,169,110,0.08)"}
                    style={{
                      opacity: visible ? 1 : 0,
                      transition: `opacity 0.8s ease ${i * 0.05}s`,
                    }}
                  />
                  {/* Star dot */}
                  <circle
                    cx={`${toSvgX(star.x)}%`}
                    cy={`${toSvgY(star.y)}%`}
                    r={isHeart ? "1.2" : star.label ? "0.9" : "0.6"}
                    fill={isHeart ? "#B76E79" : "#C9A96E"}
                    style={{
                      opacity: visible ? 1 : 0,
                      transition: `opacity 0.6s ease ${i * 0.06}s`,
                      animation: `twinkle ${2 + (i % 3)}s ease-in-out infinite`,
                      animationDelay: `${i * 0.2}s`,
                    }}
                  />
                  {/* Label */}
                  {star.label && (
                    <text
                      x={`${toSvgX(star.x)}%`}
                      y={`${toSvgY(star.y) - 3}%`}
                      textAnchor="middle"
                      fontSize={isHeart ? "4" : "3"}
                      fill={isHeart ? "#B76E79" : "#C9A96E"}
                      style={{
                        opacity: showNames ? 1 : 0,
                        transition: "opacity 1s ease",
                        fontFamily: "'Cormorant Garamond', serif",
                      }}
                    >
                      {star.label}
                    </text>
                  )}
                </g>
              );
            })}
          </svg>
        </div>

        {/* Names */}
        {showNames && (
          <div
            className="text-center transition-all duration-100 ease-out"
            style={{
              animation: "fadeUp 1s ease forwards",
              transform: "scale(calc(1 + var(--beat-intensity, 0) * 0.04))",
            }}
          >
            <p
              className="font-cinematic tracking-[0.5em] uppercase text-xl md:text-2xl"
              style={{
                color: "var(--gold)",
                textShadow: "0 0 calc(15px + var(--beat-intensity, 0) * 30px) rgba(212,168,83,calc(0.5 + var(--beat-intensity, 0) * 0.5))",
              }}
            >
              Panbhu &nbsp;❤&nbsp; Ranjitha
            </p>
          </div>
        )}

        {/* Birthday message */}
        {showBirthday && (
          <div
            className="text-center space-y-4 mt-4 transition-all duration-100 ease-out"
            style={{
              animation: "fadeUp 1.2s ease forwards",
              transform: "scale(calc(1 + var(--beat-intensity, 0) * 0.025))",
            }}
          >
            <div
              className="cinematic-divider mx-auto"
              style={{ width: 80 }}
            />
            <p
              className="font-cinematic text-3xl md:text-5xl"
              style={{
                color: "var(--warm-cream)",
                letterSpacing: "0.08em",
                textShadow: "0 0 calc(10px + var(--beat-intensity, 0) * 20px) rgba(245,240,232,calc(0.3 + var(--beat-intensity, 0) * 0.7))",
              }}
            >
              Happy Birthday
            </p>
            <p
              className="font-cinematic text-4xl md:text-6xl gradient-text"
              style={{
                letterSpacing: "0.05em",
                filter: "drop-shadow(0 0 calc(12px + var(--beat-intensity, 0) * 24px) rgba(212,168,83,calc(0.4 + var(--beat-intensity, 0) * 0.6)))",
              }}
            >
              Ranjitha
            </p>
            <p
              className="font-elegant italic text-lg"
              style={{ color: "rgba(245,240,232,0.5)", marginTop: 8 }}
            >
              Turning 20 on June 7, 2026
            </p>
            <div
              className="cinematic-divider mx-auto mt-2"
              style={{ width: 80 }}
            />
            <p
              className="text-sm tracking-widest uppercase mt-6"
              style={{ color: "rgba(201,169,110,0.45)" }}
            >
              Made with 10,000 lines of love &nbsp;·&nbsp; Panbhu
            </p>
          </div>
        )}
      </div>
    </section>
  );
}