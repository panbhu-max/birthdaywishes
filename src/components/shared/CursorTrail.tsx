"use client";

import { useEffect, useRef } from "react";

export default function CursorTrail() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let points: { x: number; y: number; age: number; maxAge: number; size: number; color: string }[] = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const handleMouseMove = (e: MouseEvent) => {
      // Add a couple of particles for each mouse move
      points.push({
        x: e.clientX,
        y: e.clientY,
        age: 0,
        maxAge: 40,
        size: Math.random() * 3.5 + 1.5,
        color: Math.random() > 0.3 ? "rgba(212, 168, 83," : "rgba(232, 118, 138,",
      });
    };
    window.addEventListener("mousemove", handleMouseMove);

    let animId: number;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      points = points.filter(p => p.age < p.maxAge);
      points.forEach(p => {
        p.age++;
        const alpha = 1 - (p.age / p.maxAge);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * alpha, 0, Math.PI * 2);
        ctx.fillStyle = `${p.color} ${alpha * 0.75})`;
        ctx.fill();
        
        // Add a soft glow to some particles
        if (p.size > 3) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 2 * alpha, 0, Math.PI * 2);
          ctx.fillStyle = `${p.color} ${alpha * 0.15})`;
          ctx.fill();
        }
      });

      animId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        pointerEvents: "none",
        zIndex: 99999,
      }}
    />
  );
}
