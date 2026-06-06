"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

export default function Chapter5_TheMessage() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !visible) {
          setVisible(true);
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
      style={{ background: "linear-gradient(180deg, #11081f 0%, #150a26 100%)" }}
    >
      <div className="relative z-10 max-w-xl mx-auto px-6 text-center">
        {/* Title */}
        <div
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(20px)",
            transition: "all 1s ease",
          }}
        >
          <p className="chapter-label">The Turning Point</p>
          <p
            className="font-cinematic text-4xl md:text-5xl mt-3 text-gold"
            style={{ textShadow: "0 0 30px rgba(220,179,109,0.3)" }}
          >
            August 30
          </p>
        </div>

        {/* Real Screenshot Phone Mockup */}
        <div
          className="mx-auto mt-12 cursor-pointer"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          style={{
            width: 250,
            borderRadius: 32,
            border: "8px solid #201330",
            background: "#0d0617",
            boxShadow: hovered 
              ? "0 30px 70px rgba(226,114,144,0.25), 0 0 40px rgba(220,179,109,0.15)"
              : "0 20px 50px rgba(0,0,0,0.7)",
            transform: hovered ? "translateY(-10px) rotate(1deg) scale(1.02)" : "translateY(0) rotate(0deg) scale(1)",
            transition: "all 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)",
            overflow: "hidden",
            opacity: visible ? 1 : 0,
          }}
        >
          {/* Status bar */}
          <div className="flex justify-between items-center px-4 py-2 text-[9px] text-white/40">
            <span>10:47 PM</span>
            <div className="flex items-center gap-1">
              <span>📶</span>
              <span>🔋</span>
            </div>
          </div>

          {/* Screenshot Display */}
          <div 
            style={{ 
              position: "relative", 
              width: "100%", 
              height: 420,
              background: "rgba(0,0,0,0.2)"
            }}
          >
            <Image
              src="/assets/images/whatsapp-screenshot.jpeg"
              alt="WhatsApp Conversation"
              fill
              style={{ objectFit: "cover", objectPosition: "top" }}
              onError={() => {}}
            />
          </div>
        </div>

        {/* Caption */}
        <div
          className="mt-12 space-y-4"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(20px)",
            transition: "all 1s ease 0.6s",
          }}
        >
          <p className="font-elegant italic text-base md:text-lg" style={{ color: "rgba(245,240,232,0.65)", lineHeight: 1.8 }}>
            His heart was racing.<br />
            His hands were shaking.<br />
            He pressed send.
          </p>
          <p
            className="font-cinematic text-xl text-gold"
            style={{ letterSpacing: "0.05em" }}
          >
            That message changed everything.
          </p>
        </div>
      </div>
    </section>
  );
}