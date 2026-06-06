/**
 * lib/gsap.ts
 *
 * Central GSAP setup + reusable animation helpers.
 * Import from here rather than "gsap" directly so that
 * plugins are registered once and tree-shaken correctly.
 *
 * Usage:
 *   import { gsap, fadeIn, staggerReveal, scrollReveal } from "@/lib/gsap";
 */

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TextPlugin } from "gsap/TextPlugin";

// Register plugins (safe to call multiple times — GSAP dedupes)
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, TextPlugin);
}

export { gsap, ScrollTrigger };

// ── Default ease used throughout the story ──────────────────
export const EASE_CINEMATIC = "power2.inOut";
export const EASE_GENTLE    = "power1.out";
export const DURATION_SLOW  = 1.4;
export const DURATION_MED   = 0.9;

// ── Helper: fade an element in ──────────────────────────────
export function fadeIn(
  target: gsap.TweenTarget,
  options: gsap.TweenVars = {}
) {
  return gsap.fromTo(
    target,
    { opacity: 0 },
    { opacity: 1, duration: DURATION_MED, ease: EASE_GENTLE, ...options }
  );
}

// ── Helper: fade + slide up ─────────────────────────────────
export function fadeUp(
  target: gsap.TweenTarget,
  options: gsap.TweenVars = {}
) {
  return gsap.fromTo(
    target,
    { opacity: 0, y: 40 },
    {
      opacity: 1,
      y: 0,
      duration: DURATION_MED,
      ease: EASE_CINEMATIC,
      ...options,
    }
  );
}

// ── Helper: stagger reveal for lists ───────────────────────
export function staggerReveal(
  targets: gsap.TweenTarget,
  stagger = 0.12,
  options: gsap.TweenVars = {}
) {
  return gsap.fromTo(
    targets,
    { opacity: 0, y: 20 },
    {
      opacity: 1,
      y: 0,
      duration: DURATION_MED,
      ease: EASE_GENTLE,
      stagger,
      ...options,
    }
  );
}

// ── Helper: attach a ScrollTrigger fade-up to an element ───
export function scrollReveal(
  trigger: string | Element,
  targets?: string | Element | null,
  options: gsap.TweenVars & { scrub?: boolean } = {}
) {
  const { scrub = false, ...tweenOptions } = options;

  return gsap.fromTo(
    targets ?? trigger,
    { opacity: 0, y: 50 },
    {
      opacity: 1,
      y: 0,
      duration: DURATION_SLOW,
      ease: EASE_CINEMATIC,
      scrollTrigger: {
        trigger,
        start: "top 80%",
        end: "top 40%",
        scrub,
        toggleActions: scrub ? undefined : "play none none none",
      },
      ...tweenOptions,
    }
  );
}

// ── Helper: typewriter effect via TextPlugin ────────────────
export function typewrite(
  target: gsap.TweenTarget,
  text: string,
  duration = 2,
  options: gsap.TweenVars = {}
) {
  return gsap.to(target, {
    text: { value: text, delimiter: "" },
    duration,
    ease: "none",
    ...options,
  });
}

// ── Helper: gold glow pulse on an element ──────────────────
export function glowPulse(target: gsap.TweenTarget, repeat = -1) {
  return gsap.to(target, {
    textShadow:
      "0 0 30px rgba(201,169,110,1), 0 0 60px rgba(201,169,110,0.4)",
    duration: 1.2,
    yoyo: true,
    repeat,
    ease: "sine.inOut",
  });
}

// ── Helper: cinematic title reveal (letter by letter) ──────
export function titleReveal(
  target: gsap.TweenTarget,
  options: gsap.TweenVars = {}
) {
  return gsap.fromTo(
    target,
    { opacity: 0, letterSpacing: "0.5em", filter: "blur(8px)" },
    {
      opacity: 1,
      letterSpacing: "0.12em",
      filter: "blur(0px)",
      duration: DURATION_SLOW,
      ease: EASE_CINEMATIC,
      ...options,
    }
  );
}