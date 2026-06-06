"use client";

import { useEffect, useRef, useState } from "react";

const STARS = Array.from({ length: 80 }, (_, i) => ({
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: Math.random() * 2.5 + 0.5,
  delay: Math.random() * 4,
  duration: 2 + Math.random() * 3,
}));

const TIMELINE = [
  { year: "2023", text: "He hears her name like a song" },
  { year: "2024", text: "Paths cross in silence" },
  { year: "2025", text: "Courage finally finds words" },
  { year: "Now", text: "The dream becomes real" },
];

export default function Chapter4_Manifestation() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [timelineStep, setTimelineStep] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !visible) {
          setVisible(true);
          TIMELINE.forEach((_, i) => {
            setTimeout(() => setTimelineStep(i + 1), 1000 + i * 900);
          });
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
      style={{ background: "radial-gradient(ellipse at top, #201330 0%, #0a0612 100%)" }}
    >
      {/* Stars */}
      {STARS.map((s, i) => (
        <div
          key={i}
          className="star"
          style={{
            left: `${s.x}%`,
            top: `${s.y}%`,
            width: s.size,
            height: s.size,
            "--duration": `${s.duration}s`,
            "--delay": `${s.delay}s`,
            opacity: visible ? undefined : 0,
          } as React.CSSProperties}
        />
      ))}

      {/* Moon glow */}
      <div style={{
        position: "absolute",
        top: "5%",
        right: "10%",
        width: 80,
        height: 80,
        borderRadius: "50%",
        background: "rgba(212,168,83,0.08)",
        boxShadow: "0 0 60px 30px rgba(212,168,83,0.06)",
      }} />

      <div className="relative z-10 max-w-xl mx-auto px-6 text-center">
        <p
          className="chapter-label mb-10"
          style={{ opacity: visible ? 1 : 0, transition: "opacity 1s ease" }}
        >
          A silent wish
        </p>

        <p
          className="font-elegant italic text-xl md:text-2xl mb-4"
          style={{
            color: "rgba(245,240,232,0.7)",
            lineHeight: 1.8,
            opacity: visible ? 1 : 0,
            transition: "opacity 1.2s ease 0.3s",
          }}
        >
          "I believed someday<br />
          she would be part of my life."
        </p>

        <div
          className="cinematic-divider mb-12"
          style={{ opacity: visible ? 1 : 0, transition: "opacity 1s ease 0.6s" }}
        />

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div style={{
            position: "absolute",
            left: "50%",
            top: 0,
            bottom: 0,
            width: 1,
            background: "linear-gradient(180deg, transparent, rgba(212,168,83,0.3), transparent)",
            transform: "translateX(-50%)",
          }} />

          <div className="space-y-8">
            {TIMELINE.map((item, i) => (
              <div
                key={i}
                className="flex items-center gap-6"
                style={{
                  opacity: timelineStep > i ? 1 : 0,
                  transform: timelineStep > i ? "translateY(0)" : "translateY(20px)",
                  transition: "all 0.8s ease",
                  justifyContent: i % 2 === 0 ? "flex-start" : "flex-end",
                }}
              >
                {i % 2 === 0 ? (
                  <>
                    <div className="text-right flex-1">
                      <p className="text-xs tracking-widest uppercase mb-1" style={{ color: "var(--gold)", opacity: 0.7 }}>{item.year}</p>
                      <p className="text-sm" style={{ color: "rgba(245,240,232,0.65)", lineHeight: 1.6 }}>{item.text}</p>
                    </div>
                    <div style={{
                      width: 10, height: 10, borderRadius: "50%",
                      background: "var(--gold)",
                      flexShrink: 0,
                      boxShadow: "0 0 10px rgba(212,168,83,0.6)",
                    }} />
                    <div className="flex-1" />
                  </>
                ) : (
                  <>
                    <div className="flex-1" />
                    <div style={{
                      width: 10, height: 10, borderRadius: "50%",
                      background: "var(--gold)",
                      flexShrink: 0,
                      boxShadow: "0 0 10px rgba(212,168,83,0.6)",
                    }} />
                    <div className="text-left flex-1">
                      <p className="text-xs tracking-widest uppercase mb-1" style={{ color: "var(--gold)", opacity: 0.7 }}>{item.year}</p>
                      <p className="text-sm" style={{ color: "rgba(245,240,232,0.65)", lineHeight: 1.6 }}>{item.text}</p>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Closing */}
        <p
          className="font-cinematic text-2xl mt-16"
          style={{
            color: "var(--gold)",
            opacity: timelineStep >= 4 ? 1 : 0,
            transition: "opacity 1.2s ease",
            textShadow: "0 0 30px rgba(212,168,83,0.4)",
          }}
        >
          Manifest it and it will come.
        </p>
      </div>
    </section>
  );
}