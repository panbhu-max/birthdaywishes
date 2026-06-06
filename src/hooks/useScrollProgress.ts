"use client";

import { useEffect, useState, useCallback, useRef } from "react";

interface ScrollProgressReturn {
  /** 0–100 percentage of total page scrolled */
  progress: number;
  /** Raw scrollY value */
  scrollY: number;
  /** True when user is scrolling down */
  scrollingDown: boolean;
  /** Scroll to a specific Y position smoothly */
  scrollTo: (y: number) => void;
  /** Scroll to a DOM element by selector */
  scrollToElement: (selector: string) => void;
}

/**
 * useScrollProgress
 *
 * Tracks window scroll position and returns progress (0–100).
 * Designed to work alongside the track-switching logic in page.tsx
 * which reads raw scrollY to decide which music track to play.
 */
export function useScrollProgress(
  throttleMs = 50
): ScrollProgressReturn {
  const [progress, setProgress] = useState(0);
  const [scrollY, setScrollY] = useState(0);
  const [scrollingDown, setScrollingDown] = useState(true);
  const lastY = useRef(0);
  const ticking = useRef(false);
  const timer = useRef<NodeJS.Timeout | null>(null);

  const update = useCallback(() => {
    const y = window.scrollY;
    const docHeight =
      document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (y / docHeight) * 100 : 0;

    setScrollingDown(y > lastY.current);
    lastY.current = y;
    setScrollY(y);
    setProgress(Math.min(100, Math.max(0, pct)));
    ticking.current = false;
  }, []);

  const handleScroll = useCallback(() => {
    if (ticking.current) return;
    // Throttle via setTimeout instead of rAF so we don't over-render
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      update();
    }, throttleMs);
    ticking.current = true;
  }, [update, throttleMs]);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    // Run once on mount
    update();
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (timer.current) clearTimeout(timer.current);
    };
  }, [handleScroll, update]);

  const scrollTo = useCallback((y: number) => {
    window.scrollTo({ top: y, behavior: "smooth" });
  }, []);

  const scrollToElement = useCallback((selector: string) => {
    const el = document.querySelector(selector);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  }, []);

  return { progress, scrollY, scrollingDown, scrollTo, scrollToElement };
}