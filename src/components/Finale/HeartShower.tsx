"use client";

import { useEffect, useRef } from "react";

interface Heart {
  x: number;
  y: number;
  size: number;
  speedY: number;
  swingSpeed: number;
  swingRange: number;
  swingAngle: number;
  opacity: number;
  color: string;
}

export default function HeartShower() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);
  const heartsRef = useRef<Heart[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    // Dynamic heart palette (warm reds, soft pinks, rose gold, golden sparks)
    const COLORS = [
      "rgba(226, 114, 144, ",  // Rose pink
      "rgba(243, 162, 183, ",  // Soft pink
      "rgba(183, 110, 121, ",  // Rose gold
      "rgba(212, 168, 83, ",   // Gold
      "rgba(239, 68, 68, ",    // Crimson Red
    ];

    // Initialize hearts
    const particleCount = 45;
    heartsRef.current = Array.from({ length: particleCount }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height - canvas.height, // Spawn above screen
      size: Math.random() * 15 + 8,
      speedY: Math.random() * 0.8 + 0.4,
      swingSpeed: Math.random() * 0.02 + 0.01,
      swingRange: Math.random() * 15 + 10,
      swingAngle: Math.random() * Math.PI * 2,
      opacity: Math.random() * 0.6 + 0.2,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
    }));

    // Helper to draw a heart path on canvas
    const drawHeart = (
      c: CanvasRenderingContext2D,
      x: number,
      y: number,
      size: number,
      color: string,
      opacity: number
    ) => {
      c.save();
      c.fillStyle = `${color}${opacity.toFixed(2)})`;
      
      // Shadow for subtle glow
      c.shadowBlur = 8;
      c.shadowColor = color.replace(/[^,\d\.]/g, "").split(",").slice(0,3).join(",") + ", 0.3)";
      
      c.beginPath();
      // Draw heart using bezier curves
      c.moveTo(x, y + size * 0.3);
      c.bezierCurveTo(x, y, x - size * 0.5, y, x - size * 0.5, y + size * 0.4);
      c.bezierCurveTo(
        x - size * 0.5,
        y + size * 0.75,
        x,
        y + size * 0.95,
        x,
        y + size * 1.15
      );
      c.bezierCurveTo(
        x,
        y + size * 0.95,
        x + size * 0.5,
        y + size * 0.75,
        x + size * 0.5,
        y + size * 0.4
      );
      c.bezierCurveTo(x + size * 0.5, y, x, y, x, y + size * 0.3);
      c.closePath();
      c.fill();
      c.restore();
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Read current audio beat intensity
      const beat = (window as any).__audioBeatIntensity || 0;
      
      // Pulse factor: hearts grow up to 35% on heavy beats
      const pulseFactor = 1 + beat * 0.35;
      // Speed multiplier: hearts drift down faster on beat
      const speedMultiplier = 1 + beat * 0.6;

      heartsRef.current.forEach((p) => {
        // Fall and sway calculations
        p.y += p.speedY * speedMultiplier;
        p.swingAngle += p.swingSpeed * (1 + beat * 0.4);
        
        const driftX = Math.sin(p.swingAngle) * p.swingRange;
        const currentX = p.x + driftX;

        // Reset particle when it goes off screen
        if (p.y > canvas.height + p.size) {
          p.y = -p.size - 10;
          p.x = Math.random() * canvas.width;
          p.swingAngle = Math.random() * Math.PI * 2;
          p.speedY = Math.random() * 0.8 + 0.4;
          p.size = Math.random() * 15 + 8;
        }

        // Draw particle with scale responsive to beats
        drawHeart(ctx, currentX, p.y, p.size * pulseFactor, p.color, p.opacity);
      });

      animRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animRef.current);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none z-0"
      style={{ opacity: 0.8 }}
    />
  );
}
