"use client";

import { useEffect, useRef, useState } from "react";

const GOLD_PARTICLES = Array.from({ length: 40 }, (_, i) => ({
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: 2 + Math.random() * 4,
  delay: Math.random() * 3,
  duration: 2 + Math.random() * 4,
}));

export default function Chapter9_Proposal() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !visible) {
          setVisible(true);
          setTimeout(() => setPhase(1), 800);
          setTimeout(() => setPhase(2), 2500);
          setTimeout(() => setPhase(3), 4500);
          setTimeout(() => setPhase(4), 6500);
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
      style={{ background: "radial-gradient(ellipse at center, #2e1328 0%, #0a0612 100%)" }}
    >
      {/* Stars */}
      {Array.from({ length: 60 }, (_, i) => (
        <div
          key={i}
          className="star"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            width: Math.random() * 2 + 0.5,
            height: Math.random() * 2 + 0.5,
            "--duration": `${2 + Math.random() * 3}s`,
            "--delay": `${Math.random() * 4}s`,
          } as React.CSSProperties}
        />
      ))}

      {/* Gold particles burst in phase 3+ */}
      {phase >= 3 && GOLD_PARTICLES.map((p, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            borderRadius: "50%",
            background: `rgba(212,168,83,${0.3 + Math.random() * 0.4})`,
            animation: `twinkle ${p.duration}s ease-in-out infinite`,
            animationDelay: `${p.delay}s`,
            pointerEvents: "none",
          }}
        />
      ))}

      <div className="relative z-10 max-w-xl mx-auto px-6 text-center">
        {/* Date */}
        <div
          style={{
            opacity: phase >= 1 ? 1 : 0,
            transform: phase >= 1 ? "translateY(0)" : "translateY(30px)",
            transition: "all 1.2s ease",
          }}
        >
          <p className="chapter-label mb-3">October 2025</p>
          <p
            className="font-cinematic text-4xl md:text-5xl"
            style={{ color: "rgba(245,240,232,0.8)" }}
          >
            Something changed.
          </p>
        </div>

        {/* Heartbeat ring */}
        {phase >= 2 && (
          <div
            className="flex justify-center my-12"
            style={{ animation: "fadeIn 1s ease forwards" }}
          >
            <div style={{ position: "relative", width: 100, height: 100 }}>
              {[1, 2, 3].map(ring => (
                <div
                  key={ring}
                  style={{
                    position: "absolute",
                    inset: 0,
                    borderRadius: "50%",
                    border: "1px solid rgba(232,118,138,0.3)",
                    animation: `pulse-slow ${ring * 0.8}s ease-in-out infinite`,
                    animationDelay: `${ring * 0.3}s`,
                  }}
                />
              ))}
              <div style={{
                position: "absolute",
                inset: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 40,
                animation: "heartbeat 1.5s ease-in-out infinite",
              }}>
                💗
              </div>
            </div>
          </div>
        )}

        {/* She said yes */}
        {phase >= 3 && (
          <div
            className="space-y-6"
            style={{ animation: "fadeUp 1.2s ease forwards" }}
          >
            <p
              className="font-elegant italic text-xl"
              style={{ color: "rgba(245,240,232,0.65)", lineHeight: 1.8 }}
            >
              She turned to him.
            </p>

            <p
              className="font-cinematic text-5xl md:text-6xl"
              style={{
                color: "var(--rose-mid, #fb7185)",
                textShadow: "0 0 40px rgba(232,118,138,0.6), 0 0 80px rgba(232,118,138,0.3)",
              }}
            >
              She said yes.
            </p>
          </div>
        )}

        {/* Final revelation */}
        {phase >= 4 && (
          <div
            className="mt-12 space-y-4"
            style={{ animation: "fadeUp 1.5s ease forwards" }}
          >
            <div className="cinematic-divider" />
            <p
              className="font-cinematic text-2xl md:text-3xl mt-6"
              style={{
                color: "var(--gold)",
                textShadow: "0 0 30px rgba(212,168,83,0.5)",
                lineHeight: 1.6,
              }}
            >
              The manifestation<br />became reality.
            </p>
            <p
              className="font-elegant italic text-base mt-4"
              style={{ color: "rgba(245,240,232,0.4)" }}
            >
              Two years, one wish, one answer.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}