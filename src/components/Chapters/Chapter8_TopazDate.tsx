"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

const CANDLE_PARTICLES = Array.from({ length: 20 }, (_, i) => ({
  x: 30 + Math.random() * 40,
  delay: Math.random() * 2,
  size: 3 + Math.random() * 4,
  duration: 1.5 + Math.random() * 2,
}));

export default function Chapter8_TopazDate() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [photoLoaded, setPhotoLoaded] = useState(false);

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
      style={{ background: "linear-gradient(180deg, #0d0808 0%, #180d06 50%, #0d0808 100%)" }}
    >
      {/* Warm candle glow background */}
      <div style={{
        position: "absolute",
        top: "30%",
        left: "50%",
        transform: "translateX(-50%)",
        width: 400,
        height: 400,
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(212,100,30,0.08) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      {/* Candle particles */}
      {visible && CANDLE_PARTICLES.map((p, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: `calc(50% + ${p.x - 50}px)`,
            bottom: "45%",
            width: p.size,
            height: p.size,
            borderRadius: "50%",
            background: "rgba(255,140,40,0.6)",
            animation: `heartFloat ${p.duration}s ease-out infinite`,
            animationDelay: `${p.delay}s`,
            pointerEvents: "none",
          }}
        />
      ))}

      <div className="relative z-10 max-w-xl mx-auto px-6 text-center">
        <p
          className="chapter-label mb-4"
          style={{ opacity: visible ? 1 : 0, transition: "opacity 1s ease" }}
        >
          First Date
        </p>

        <p
          className="font-cinematic text-3xl md:text-4xl mb-10"
          style={{
            color: "var(--gold)",
            opacity: visible ? 1 : 0,
            transition: "opacity 1.2s ease 0.3s",
            textShadow: "0 0 40px rgba(212,100,30,0.4)",
          }}
        >
          Topaz
        </p>

        {/* Glass framed photo */}
        <div
          style={{
            position: "relative",
            display: "inline-block",
            opacity: visible ? 1 : 0,
            transition: "opacity 1.5s ease 0.6s",
          }}
        >
          {/* Outer frame */}
          <div
            style={{
              padding: 3,
              background: "linear-gradient(135deg, rgba(212,168,83,0.8), rgba(212,168,83,0.2), rgba(212,168,83,0.8))",
              borderRadius: 12,
              boxShadow: "0 20px 60px rgba(0,0,0,0.6), 0 0 40px rgba(212,100,30,0.2)",
            }}
          >
            <div
              style={{
                width: 280,
                height: 360,
                borderRadius: 10,
                overflow: "hidden",
                position: "relative",
                background: "linear-gradient(135deg, #3d1a00 0%, #2a1200 100%)",
              }}
            >
              <Image
                src="/assets/images/topaz-date.jpeg"
                alt="Topaz Date"
                fill
                style={{ objectFit: "cover" }}
                onLoad={() => setPhotoLoaded(true)}
                onError={() => {}}
              />

              {/* Fallback when no image */}
              {!photoLoaded && (
                <div style={{
                  position: "absolute", inset: 0,
                  display: "flex", flexDirection: "column",
                  alignItems: "center", justifyContent: "center",
                  gap: 12,
                }}>
                  <span style={{ fontSize: 48 }}>🕯️</span>
                  <p style={{ color: "rgba(212,168,83,0.6)", fontSize: 13, fontStyle: "italic" }}>
                    Topaz Date Photo
                  </p>
                </div>
              )}

              {/* Glass reflection overlay */}
              <div style={{
                position: "absolute", inset: 0,
                background: "linear-gradient(135deg, rgba(255,255,255,0.06) 0%, transparent 50%)",
                pointerEvents: "none",
              }} />

              {/* Candle warm overlay */}
              <div style={{
                position: "absolute", inset: 0,
                background: "radial-gradient(ellipse at 50% 80%, rgba(212,100,30,0.15) 0%, transparent 70%)",
                pointerEvents: "none",
              }} />
            </div>
          </div>

          {/* Date tag */}
          <div style={{
            position: "absolute",
            bottom: -16,
            left: "50%",
            transform: "translateX(-50%)",
            background: "rgba(212,168,83,0.12)",
            border: "1px solid rgba(212,168,83,0.3)",
            borderRadius: 20,
            padding: "4px 16px",
            whiteSpace: "nowrap",
          }}>
            <span style={{ color: "var(--gold)", fontSize: 11, letterSpacing: "0.2em" }}>
              FIRST DATE
            </span>
          </div>
        </div>

        {/* Caption */}
        <p
          className="font-elegant italic text-base mt-14"
          style={{
            color: "rgba(245,240,232,0.5)",
            lineHeight: 1.8,
            opacity: visible ? 1 : 0,
            transition: "opacity 1.5s ease 1.2s",
          }}
        >
          Candlelight. Biryani. Nervous laughter.<br />
          The kind of evening you replay forever.
        </p>
      </div>
    </section>
  );
}