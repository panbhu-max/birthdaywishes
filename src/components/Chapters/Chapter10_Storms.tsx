"use client";

import { useEffect, useRef, useState } from "react";

const RAIN_DROPS = Array.from({ length: 40 }, (_, i) => ({
  left: `${Math.random() * 100}%`,
  height: `${40 + Math.random() * 60}px`,
  delay: `${Math.random() * 2}s`,
  duration: `${0.7 + Math.random() * 0.8}s`,
}));

const BROKEN_MESSAGES = [
  "I don't understand you",
  "Why won't you just—",
  "Maybe we need space",
  "I miss you though",
  "Are you even there?",
];

export default function Chapter10_Storms() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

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

  return (
    <section
      ref={ref}
      className="chapter-section py-24 relative overflow-hidden"
      style={{ background: "linear-gradient(180deg, #150a26 0%, #0d0617 100%)" }}
    >
      {/* Rain */}
      {visible && RAIN_DROPS.map((drop, i) => (
        <div
          key={i}
          className="rain-drop"
          style={{
            left: drop.left,
            height: drop.height,
            "--duration": drop.duration,
            "--delay": drop.delay,
          } as React.CSSProperties}
        />
      ))}

      {/* Lightning flash */}
      {visible && (
        <div style={{
          position: "absolute",
          inset: 0,
          background: "rgba(150,180,255,0.03)",
          animation: "lightning 8s ease-in-out infinite",
          pointerEvents: "none",
        }} />
      )}

      <style>{`
        @keyframes lightning {
          0%, 94%, 100% { opacity: 0; }
          95%, 97% { opacity: 1; }
          96%, 98% { opacity: 0; }
          99% { opacity: 0.5; }
        }
        @keyframes crack {
          0% { transform: scaleX(1); opacity: 1; }
          50% { transform: scaleX(0.9) skew(-5deg); opacity: 0.7; }
          100% { transform: scaleX(0.8) skew(-8deg); opacity: 0.4; }
        }
      `}</style>

      <div className="relative z-10 max-w-lg mx-auto px-6 text-center">
        <p
          className="chapter-label mb-8"
          style={{ opacity: visible ? 1 : 0, transition: "opacity 1s ease" }}
        >
          Not every chapter is easy
        </p>

        {/* Broken message bubbles */}
        <div className="space-y-4 mb-10">
          {BROKEN_MESSAGES.map((msg, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                justifyContent: i % 2 === 0 ? "flex-end" : "flex-start",
                opacity: visible ? (1 - i * 0.15) : 0,
                transform: visible
                  ? `translateY(0) rotate(${(i % 2 === 0 ? 1 : -1) * i * 0.5}deg)`
                  : "translateY(20px)",
                transition: `all 0.8s ease ${i * 0.2}s`,
              }}
            >
              <div style={{
                background: i % 2 === 0 ? "rgba(100,100,140,0.12)" : "rgba(80,80,120,0.08)",
                border: `1px solid rgba(150,150,200,${0.15 - i * 0.02})`,
                borderRadius: i % 2 === 0 ? "12px 12px 2px 12px" : "12px 12px 12px 2px",
                padding: "8px 14px",
                maxWidth: "70%",
                filter: `blur(${i * 0.3}px)`,
                position: "relative",
                overflow: "hidden",
              }}>
                <p style={{
                  fontSize: 13,
                  color: `rgba(245,240,232,${0.6 - i * 0.08})`,
                  textDecoration: i > 2 ? "line-through" : "none",
                }}>
                  {msg}
                </p>
                {/* Crack effect on some bubbles */}
                {i > 1 && (
                  <div style={{
                    position: "absolute", inset: 0,
                    background: "linear-gradient(135deg, transparent 40%, rgba(100,120,200,0.06) 50%, transparent 60%)",
                  }} />
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Storm quote */}
        <div
          className="cinematic-divider mb-6"
          style={{ opacity: visible ? 1 : 0, transition: "opacity 1s ease 1s" }}
        />

        <p
          className="font-elegant italic text-lg"
          style={{
            color: "rgba(245,240,232,0.45)",
            lineHeight: 1.9,
            opacity: visible ? 1 : 0,
            transition: "opacity 1.2s ease 1.2s",
          }}
        >
          Misunderstandings.<br />
          Silence that stretched too long.<br />
          Distance that felt like goodbye.
        </p>

        <p
          className="font-cinematic text-xl mt-6"
          style={{
            color: "rgba(150,180,220,0.5)",
            opacity: visible ? 1 : 0,
            transition: "opacity 1.2s ease 1.8s",
          }}
        >
          But storms don't last forever.
        </p>
      </div>
    </section>
  );
}