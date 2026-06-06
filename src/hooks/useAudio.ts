"use client";

import { useEffect, useRef, useState, useCallback } from "react";

interface UseAudioOptions {
  src: string;
  loop?: boolean;
  volume?: number;
  autoPlay?: boolean;
}

interface UseAudioReturn {
  playing: boolean;
  muted: boolean;
  volume: number;
  play: () => void;
  pause: () => void;
  toggle: () => void;
  toggleMute: () => void;
  setVolume: (v: number) => void;
  crossfadeTo: (newSrc: string, durationMs?: number) => void;
}

export function useAudio({
  src,
  loop = true,
  volume = 0.35,
  autoPlay = false,
}: UseAudioOptions): UseAudioReturn {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeIntervalRef = useRef<NodeJS.Timeout | null>(null);

  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [vol, setVol] = useState(volume);

  // Initialize audio element once
  useEffect(() => {
    if (typeof window === "undefined") return;

    const audio = new Audio(src);
    audio.loop = loop;
    audio.volume = volume;
    audioRef.current = audio;

    if (autoPlay) {
      audio.play().then(() => setPlaying(true)).catch(() => {});
    }

    return () => {
      audio.pause();
      audio.src = "";
      if (fadeIntervalRef.current) clearInterval(fadeIntervalRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const play = useCallback(() => {
    audioRef.current?.play().then(() => setPlaying(true)).catch(() => {});
  }, []);

  const pause = useCallback(() => {
    audioRef.current?.pause();
    setPlaying(false);
  }, []);

  const toggle = useCallback(() => {
    if (playing) pause();
    else play();
  }, [playing, play, pause]);

  const toggleMute = useCallback(() => {
    if (!audioRef.current) return;
    const next = !muted;
    audioRef.current.muted = next;
    setMuted(next);
  }, [muted]);

  const setVolume = useCallback((v: number) => {
    const clamped = Math.max(0, Math.min(1, v));
    if (audioRef.current) audioRef.current.volume = clamped;
    setVol(clamped);
  }, []);

  /**
   * Crossfade from current track to newSrc over durationMs milliseconds.
   * Matches the pattern used in AudioController.tsx.
   */
  const crossfadeTo = useCallback(
    (newSrc: string, durationMs = 1500) => {
      const audio = audioRef.current;
      if (!audio || audio.src.endsWith(newSrc)) return;

      if (fadeIntervalRef.current) clearInterval(fadeIntervalRef.current);

      const step = (audio.volume / (durationMs / 100)) * 1.1;

      // Fade out current track
      fadeIntervalRef.current = setInterval(() => {
        if (!audioRef.current) return;
        const next = Math.max(0, audioRef.current.volume - step);
        audioRef.current.volume = next;

        if (next <= 0.01) {
          clearInterval(fadeIntervalRef.current!);
          audioRef.current.src = newSrc;
          audioRef.current.play().catch(() => {});

          // Fade in new track
          const targetVol = vol;
          const inStep = targetVol / (durationMs / 100);
          fadeIntervalRef.current = setInterval(() => {
            if (!audioRef.current) return;
            const nextIn = Math.min(targetVol, audioRef.current.volume + inStep);
            audioRef.current.volume = nextIn;
            if (nextIn >= targetVol) clearInterval(fadeIntervalRef.current!);
          }, 100);
        }
      }, 100);
    },
    [vol]
  );

  return { playing, muted, volume: vol, play, pause, toggle, toggleMute, setVolume, crossfadeTo };
}