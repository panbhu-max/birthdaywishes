"use client";

import { useEffect, useRef, useState } from "react";

const UNSENT = [
  { text: "Hi...", delay: 0 },
  { text: "Hello Ranjitha...", delay: 2000 },
  { text: "Hey, I noticed your name is—", delay: 4500 },
  { text: "Do you know the song Ranjithame?", delay: 7500 },
  { text: "I just wanted to say...", delay: 10500 },
];

export default function Chapter2_TheIntrovert() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [activeMsg, setActiveMsg] = useState(-1);
  const [deleting, setDeleting] = useState(false);
  const [typed, setTyped] = useState("");
  const [msgIndex, setMsgIndex] = useState(0);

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

  useEffect(() => {
    if (!visible) return;
    let timeout: ReturnType<typeof setTimeout>;
    let charIndex = 0;
    const msg = UNSENT[msgIndex]?.text || "";

    const typeChar = () => {
      if (charIndex <= msg.length) {
        setTyped(msg.slice(0, charIndex));
        charIndex++;
        timeout = setTimeout(typeChar, 80);
      } else {
        // Pause then delete
        timeout = setTimeout(() => {
          setDeleting(true);
          let di = msg.length;
          const del = () => {
            if (di >= 0) {
              setTyped(msg.slice(0, di));
              di--;
              timeout = setTimeout(del, 50);
            } else {
              setDeleting(false);
              const next = msgIndex + 1;
              if (next < UNSENT.length) {
                timeout = setTimeout(() => {
                  charIndex = 0;
                  setMsgIndex(next);
                }, 600);
              }
            }
          };
          del();
        }, 1200);
      }
    };

    timeout = setTimeout(typeChar, msgIndex === 0 ? 800 : 400);
    return () => clearTimeout(timeout);
  }, [visible, msgIndex]);

  return (
    <section
      ref={ref}
      className="chapter-section py-24"
      style={{ background: "linear-gradient(180deg, #0d0a18 0%, #080812 100%)" }}
    >
      <div className="relative z-10 max-w-sm mx-auto px-6 text-center">
        <p
          className="chapter-label mb-10"
          style={{ opacity: visible ? 1 : 0, transition: "opacity 1s ease" }}
        >
          He wanted to say something
        </p>

        {/* Phone frame */}
        <div
          className="mx-auto"
          style={{
            width: 280,
            background: "#0a0a0f",
            borderRadius: 32,
            border: "6px solid #1a1a2e",
            boxShadow: "0 30px 80px rgba(0,0,0,0.8), 0 0 0 1px rgba(255,255,255,0.05)",
            overflow: "hidden",
            opacity: visible ? 1 : 0,
            transition: "opacity 1s ease 0.4s",
          }}
        >
          {/* Status bar */}
          <div style={{ background: "#075e54", padding: "10px 16px", display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 32, height: 32, borderRadius: "50%", background: "#128c7e", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <span style={{ color: "white", fontSize: 14 }}>R</span>
            </div>
            <div>
              <p style={{ color: "white", fontSize: 13, fontWeight: 500 }}>Ranjitha Prabha</p>
              <p style={{ color: "rgba(255,255,255,0.6)", fontSize: 11 }}>online</p>
            </div>
          </div>

          {/* Chat area */}
          <div
            style={{
              minHeight: 280,
              background: "#0d1117",
              padding: "16px 12px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "flex-end",
              gap: 8,
            }}
          >
            {/* Typing bubble */}
            <div style={{ display: "flex", justifyContent: "flex-end" }}>
              <div className="whatsapp-bubble-sent" style={{ fontSize: 13, lineHeight: 1.5, minHeight: 40 }}>
                <span style={{ color: "rgba(255,255,255,0.9)" }}>
                  {typed}
                  <span
                    style={{
                      display: "inline-block",
                      width: 2,
                      height: 14,
                      background: "rgba(255,255,255,0.7)",
                      marginLeft: 2,
                      verticalAlign: "middle",
                      animation: "blink 0.8s step-end infinite",
                    }}
                  />
                </span>
                <div style={{ textAlign: "right", marginTop: 4 }}>
                  {deleting && (
                    <span style={{ fontSize: 10, color: "rgba(255,255,255,0.4)", display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 3 }}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                        <path d="M9 12l2 2 4-4" stroke="#ef4444" strokeWidth="2" strokeLinecap="round"/>
                      </svg>
                      deleted
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Input bar */}
          <div style={{
            background: "#1a1a2e",
            padding: "8px 12px",
            display: "flex",
            alignItems: "center",
            gap: 8,
          }}>
            <div style={{
              flex: 1,
              background: "#2a2a3e",
              borderRadius: 20,
              padding: "8px 14px",
              fontSize: 13,
              color: "rgba(255,255,255,0.4)",
            }}>
              Message...
            </div>
          </div>
        </div>

        <style>{`@keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }`}</style>

        {/* Emotional caption */}
        <p
          className="font-elegant italic text-base mt-10"
          style={{
            color: "rgba(245,240,232,0.45)",
            opacity: visible ? 1 : 0,
            transition: "opacity 1.5s ease 1s",
            lineHeight: 1.8,
          }}
        >
          He typed. He deleted.<br />
          He typed again. He deleted again.<br />
          <span style={{ color: "rgba(212,168,83,0.6)", display: "block", marginTop: 12 }}>
            Some feelings are too big for a first message.
          </span>
        </p>
      </div>
    </section>
  );
}