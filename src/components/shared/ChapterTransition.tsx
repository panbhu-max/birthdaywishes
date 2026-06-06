"use client";

import { useEffect, useRef, useState } from "react";

interface ChapterTransitionProps {
  number: string;
  title: string;
}

export default function ChapterTransition({ number, title }: ChapterTransitionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="flex flex-col items-center justify-center py-20 relative"
      style={{ background: "linear-gradient(180deg, #050508 0%, #0f0f1a 50%, #050508 100%)" }}
    >
      {/* Horizontal lines */}
      <div className="flex items-center gap-6 w-full max-w-sm px-8">
        <div className="flex-1 h-px" style={{ background: "linear-gradient(90deg, transparent, rgba(212,168,83,0.4))" }} />
        <span
          className="font-cinematic text-xs tracking-[0.4em] uppercase"
          style={{
            color: "rgba(212,168,83,0.5)",
            transition: "opacity 1s ease",
            opacity: visible ? 1 : 0,
          }}
        >
          Chapter {number}
        </span>
        <div className="flex-1 h-px" style={{ background: "linear-gradient(90deg, rgba(212,168,83,0.4), transparent)" }} />
      </div>

      <h3
        className="font-cinematic text-2xl md:text-3xl mt-3 text-center"
        style={{
          color: "#f5f0e8",
          transition: "opacity 1s ease 0.3s, transform 1s ease 0.3s",
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(20px)",
        }}
      >
        {title}
      </h3>

      <div
        className="cinematic-divider mt-4"
        style={{
          transition: "opacity 1s ease 0.6s",
          opacity: visible ? 1 : 0,
        }}
      />
    </div>
  );
}