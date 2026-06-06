"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

const INFO_CARDS = [
  { icon: "🍛", label: "Favorite Food", value: "Biryani", color: "rgba(212,120,40,0.12)", border: "rgba(212,120,40,0.3)" },
  { icon: "🎵", label: "Favorite Song", value: "Una Nenachan", color: "rgba(150,80,220,0.12)", border: "rgba(150,80,220,0.3)" },
  { icon: "💫", label: "Song of Us", value: "Oorum Blood", color: "rgba(232,118,138,0.12)", border: "rgba(232,118,138,0.3)" },
  { icon: "🎂", label: "Birthday", value: "June 7, 2006", color: "rgba(212,168,83,0.12)", border: "rgba(212,168,83,0.3)" },
];

export default function Chapter12_HerWorld() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [photoLoaded, setPhotoLoaded] = useState(false);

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

  useEffect(() => {
    if (!visible || hovered) return;
    const iv = setInterval(() => {
      setRotation(r => (r + 0.3) % 360);
    }, 16);
    return () => clearInterval(iv);
  }, [visible, hovered]);

  return (
    <section
      ref={ref}
      className="chapter-section py-24 relative overflow-hidden"
      style={{ background: "radial-gradient(ellipse at center, #2c0e35 0%, #0a0612 100%)" }}
    >
      {/* Ambient stars */}
      {Array.from({ length: 50 }, (_, i) => (
        <div
          key={i}
          className="star"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            width: Math.random() * 1.5 + 0.5,
            height: Math.random() * 1.5 + 0.5,
            "--duration": `${2 + Math.random() * 3}s`,
            "--delay": `${Math.random() * 4}s`,
          } as React.CSSProperties}
        />
      ))}

      <div className="relative z-10 max-w-2xl mx-auto px-6">
        <div className="text-center mb-12">
          <p
            className="chapter-label mb-3"
            style={{ opacity: visible ? 1 : 0, transition: "opacity 1s ease" }}
          >
            Her World
          </p>
          <p
            className="font-cinematic text-3xl md:text-4xl"
            style={{
              color: "var(--gold)",
              opacity: visible ? 1 : 0,
              transition: "opacity 1.2s ease 0.3s",
              textShadow: "0 0 30px rgba(212,168,83,0.4)",
            }}
          >
            Ranjitha Prabha
          </p>
        </div>

        {/* 3D Portrait with rotating ring */}
        <div
          className="flex justify-center mb-14"
          style={{ opacity: visible ? 1 : 0, transition: "opacity 1.5s ease 0.5s" }}
        >
          <div
            style={{ position: "relative", width: 220, height: 220 }}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
          >
            {/* Rotating ring */}
            <div style={{
              position: "absolute",
              inset: -12,
              borderRadius: "50%",
              border: "1px solid transparent",
              backgroundImage: `conic-gradient(from ${rotation}deg, rgba(212,168,83,0.8), rgba(232,118,138,0.4), rgba(150,80,220,0.4), rgba(212,168,83,0.8))`,
              WebkitMask: "radial-gradient(farthest-side, transparent calc(100% - 2px), black calc(100% - 2px))",
              mask: "radial-gradient(farthest-side, transparent calc(100% - 2px), black calc(100% - 2px))",
            }} />

            {/* Second rotating ring (opposite) */}
            <div style={{
              position: "absolute",
              inset: -22,
              borderRadius: "50%",
              border: "none",
              backgroundImage: `conic-gradient(from ${360 - rotation * 0.6}deg, rgba(212,168,83,0.3), transparent, rgba(232,118,138,0.3), transparent)`,
              WebkitMask: "radial-gradient(farthest-side, transparent calc(100% - 1px), black calc(100% - 1px))",
              mask: "radial-gradient(farthest-side, transparent calc(100% - 1px), black calc(100% - 1px))",
            }} />

            {/* Portrait */}
            <div style={{
              width: 220,
              height: 220,
              borderRadius: "50%",
              overflow: "hidden",
              background: "linear-gradient(135deg, #2a0a3a 0%, #1a0a2e 100%)",
              border: "3px solid rgba(212,168,83,0.4)",
              position: "relative",
            }}>
              <Image
                src="/assets/images/ranjitha 3d image.jpeg"
                alt="Ranjitha"
                fill
                style={{ objectFit: "cover" }}
                onLoad={() => setPhotoLoaded(true)}
                onError={() => {}}
              />
              {/* Fallback */}
              {!photoLoaded && (
                <div style={{
                  position: "absolute", inset: 0,
                  display: "flex", flexDirection: "column",
                  alignItems: "center", justifyContent: "center",
                  fontSize: 64,
                }}>
                  👸
                </div>
              )}
            </div>

            {/* Orbiting dot */}
            <div style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              width: 10,
              height: 10,
              marginTop: -5,
              marginLeft: -5,
              borderRadius: "50%",
              background: "var(--gold)",
              transform: `rotate(${rotation}deg) translateX(120px)`,
              boxShadow: "0 0 10px rgba(212,168,83,0.8)",
            }} />
          </div>
        </div>

        {/* Info cards */}
        <div
          className="grid grid-cols-2 gap-4"
          style={{ opacity: visible ? 1 : 0, transition: "opacity 1.5s ease 1s" }}
        >
          {INFO_CARDS.map((card, i) => (
            <div
              key={i}
              className="rounded-xl p-4 text-center"
              style={{
                background: card.color,
                border: `1px solid ${card.border}`,
                transform: visible ? "translateY(0)" : "translateY(20px)",
                transition: `all 0.8s ease ${0.2 * i + 1}s`,
                animation: `float ${5 + i}s ease-in-out infinite`,
                animationDelay: `${i * 1.2}s`,
              }}
            >
              <div style={{ fontSize: 28, marginBottom: 8 }}>{card.icon}</div>
              <p style={{ fontSize: 10, letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(245,240,232,0.4)", marginBottom: 4 }}>
                {card.label}
              </p>
              <p style={{ fontSize: 14, fontFamily: "'Playfair Display', serif", color: "rgba(245,240,232,0.9)" }}>
                {card.value}
              </p>
            </div>
          ))}
        </div>

        {/* Birthday banner */}
        <div
          className="mt-10 text-center glass-gold rounded-xl p-6"
          style={{
            opacity: visible ? 1 : 0,
            transition: "opacity 2s ease 1.5s",
          }}
        >
          <p style={{ fontSize: 11, letterSpacing: "0.3em", textTransform: "uppercase", color: "rgba(212,168,83,0.6)", marginBottom: 8 }}>
            Special Occasion
          </p>
          <p
            className="font-cinematic text-2xl"
            style={{
              color: "var(--gold)",
              textShadow: "0 0 20px rgba(212,168,83,0.4)",
            }}
          >
            Happy 20th Birthday 🎂
          </p>
          <p style={{ color: "rgba(245,240,232,0.5)", fontSize: 14, marginTop: 8, fontStyle: "italic" }}>
            June 7, 2026
          </p>
        </div>
      </div>
    </section>
  );
}