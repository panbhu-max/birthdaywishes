"use client";

import { useEffect, useRef, useState } from "react";

const NAMES = [
  "Arun Kumar", "Divya S", "Karthik R", "Priya M", "Surya N",
  "Deepika A", "Vijay T", "Nithya K", "Rahul P", "Sneha L",
  "RANJITHA PRABHA",
  "Arjun V", "Kavitha S", "Manoj B", "Pooja R",
];

export default function Chapter1_TheSong() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !visible) {
          setVisible(true);
          setTimeout(() => setPhase(1), 500);
          setTimeout(() => setPhase(2), 2000);
          setTimeout(() => setPhase(3), 4000);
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
      className="chapter-section py-24"
      style={{ background: "linear-gradient(180deg, #0a0612 0%, #140b20 100%)" }}
    >
      {/* Floating music notes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {["♪", "♫", "♩", "♬", "♭"].map((note, i) => (
          <span
            key={i}
            className="absolute font-cinematic select-none"
            style={{
              left: `${10 + i * 18}%`,
              top: `${20 + (i % 3) * 20}%`,
              fontSize: `${20 + i * 8}px`,
              color: "rgba(212,168,83,0.15)",
              animation: `float ${4 + i}s ease-in-out infinite`,
              animationDelay: `${i * 0.8}s`,
              "--rot": `${-10 + i * 5}deg`,
            } as React.CSSProperties}
          >
            {note}
          </span>
        ))}
      </div>

      <div className="relative z-10 max-w-2xl mx-auto px-6 text-center">
        {/* Era label */}
        <p
          className="chapter-label mb-8"
          style={{
            opacity: visible ? 1 : 0,
            transition: "opacity 1s ease",
          }}
        >
          August 2023
        </p>

        {/* Vinyl record */}
        <div
          className="mx-auto mb-12 relative"
          style={{
            width: 120,
            height: 120,
            opacity: visible ? 1 : 0,
            transition: "opacity 1s ease 0.3s",
          }}
        >
          <div
            style={{
              width: "100%",
              height: "100%",
              borderRadius: "50%",
              background: "radial-gradient(circle, #2a2020 20%, #1a1010 40%, #0d0808 60%, #1a1010 80%)",
              border: "2px solid rgba(212,168,83,0.3)",
              animation: "spin 8s linear infinite",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 0 30px rgba(212,168,83,0.2)",
            }}
          >
            <div style={{
              width: 24,
              height: 24,
              borderRadius: "50%",
              background: "var(--gold)",
              opacity: 0.8,
            }} />
          </div>
          <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
        </div>

        {/* Story text */}
        <div className="space-y-6">
          <p
            className="font-cinematic text-xl md:text-2xl"
            style={{
              color: "#f5f0e8",
              opacity: phase >= 1 ? 1 : 0,
              transform: phase >= 1 ? "translateY(0)" : "translateY(20px)",
              transition: "all 1s ease",
            }}
          >
            College begins. A new chapter.
          </p>

          <p
            className="text-base md:text-lg"
            style={{
              color: "rgba(245,240,232,0.65)",
              opacity: phase >= 1 ? 1 : 0,
              transition: "opacity 1s ease 0.3s",
              lineHeight: 1.8,
            }}
          >
            The Tamil movie{" "}
            <span style={{ color: "var(--gold)" }}>Varisu</span> is everywhere.
            Its song <span style={{ color: "var(--gold)" }}>Ranjithame</span> plays
            in every corner — phones, cafés, classrooms.
          </p>

          <p
            className="font-elegant italic text-lg md:text-xl mt-8"
            style={{
              color: "rgba(245,240,232,0.5)",
              opacity: phase >= 2 ? 1 : 0,
              transition: "opacity 1s ease",
            }}
          >
            Then, one day, during an online class...
          </p>
        </div>

        {/* Virtual classroom */}
        {phase >= 2 && (
          <div
            className="mt-12 glass rounded-lg p-6 text-left"
            style={{
              animation: "fadeIn 1s ease forwards",
              border: "1px solid rgba(255,255,255,0.08)",
            }}
          >
            <div className="flex items-center gap-2 mb-4">
              <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#ef4444" }} />
              <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#f59e0b" }} />
              <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#22c55e" }} />
              <span className="text-xs ml-2" style={{ color: "rgba(255,255,255,0.3)" }}>
                Chemistry — Online Class
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {NAMES.map((name, i) => {
                const isTarget = name === "RANJITHA PRABHA";
                return (
                  <div
                    key={i}
                    className="text-xs px-2 py-1 rounded text-center"
                    style={{
                      background: isTarget
                        ? "rgba(212,168,83,0.15)"
                        : "rgba(255,255,255,0.04)",
                      color: isTarget
                        ? "var(--gold)"
                        : phase >= 3
                        ? "rgba(255,255,255,0.1)"
                        : "rgba(255,255,255,0.5)",
                      border: isTarget
                        ? "1px solid rgba(212,168,83,0.5)"
                        : "1px solid transparent",
                      fontFamily: isTarget ? "'Playfair Display', serif" : "inherit",
                      fontSize: isTarget ? "13px" : "11px",
                      fontWeight: isTarget ? 600 : 400,
                      transition: "all 1s ease",
                      textShadow: isTarget ? "0 0 20px rgba(212,168,83,0.8)" : "none",
                      transform: isTarget && phase >= 3 ? "scale(1.05)" : "scale(1)",
                      animation: isTarget && phase >= 3 ? "pulse-slow 2s ease-in-out infinite" : "none",
                    }}
                  >
                    {name}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Name highlight moment */}
        {phase >= 3 && (
          <div
            className="mt-12"
            style={{ animation: "fadeUp 1s ease forwards" }}
          >
            <p className="font-elegant italic text-lg" style={{ color: "rgba(245,240,232,0.6)" }}>
              He paused.
            </p>
            <p className="font-cinematic text-2xl md:text-3xl mt-3 glow-gold" style={{ color: "var(--gold)" }}>
              Ranjitha.
            </p>
            <p className="font-elegant italic text-base mt-3" style={{ color: "rgba(245,240,232,0.5)" }}>
              Like the song. Like a sign.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}