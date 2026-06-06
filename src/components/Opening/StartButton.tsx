"use client";

import { useState } from "react";

interface StartButtonProps {
  onStart: () => void;
}

export default function StartButton({ onStart }: StartButtonProps) {
  const [hovered, setHovered] = useState(false);
  const [clicked, setClicked] = useState(false);

  const handleClick = () => {
    setClicked(true);
    setTimeout(onStart, 600);
  };

  return (
    <button
      onClick={handleClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: "relative",
        padding: "14px 44px",
        background: "transparent",
        border: `1px solid rgba(212,168,83,${hovered ? "0.8" : "0.45"})`,
        borderRadius: "2px",
        color: hovered ? "#d4a853" : "rgba(212,168,83,0.7)",
        fontFamily: "'DM Sans', sans-serif",
        fontSize: "13px",
        letterSpacing: "0.3em",
        textTransform: "uppercase",
        cursor: "pointer",
        transition: "all 0.4s ease",
        boxShadow: hovered ? "0 0 30px rgba(212,168,83,0.15), inset 0 0 30px rgba(212,168,83,0.05)" : "none",
        opacity: clicked ? 0 : 1,
        transform: clicked ? "scale(0.95)" : "scale(1)",
        animation: "fadeIn 0.8s ease forwards",
      }}
    >
      {/* Corner accents */}
      <span style={{
        position: "absolute", top: -1, left: -1,
        width: 10, height: 10,
        borderTop: "2px solid rgba(212,168,83,0.8)",
        borderLeft: "2px solid rgba(212,168,83,0.8)",
      }} />
      <span style={{
        position: "absolute", top: -1, right: -1,
        width: 10, height: 10,
        borderTop: "2px solid rgba(212,168,83,0.8)",
        borderRight: "2px solid rgba(212,168,83,0.8)",
      }} />
      <span style={{
        position: "absolute", bottom: -1, left: -1,
        width: 10, height: 10,
        borderBottom: "2px solid rgba(212,168,83,0.8)",
        borderLeft: "2px solid rgba(212,168,83,0.8)",
      }} />
      <span style={{
        position: "absolute", bottom: -1, right: -1,
        width: 10, height: 10,
        borderBottom: "2px solid rgba(212,168,83,0.8)",
        borderRight: "2px solid rgba(212,168,83,0.8)",
      }} />

      Start Journey
    </button>
  );
}