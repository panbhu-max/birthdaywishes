"use client";

import { useEffect, useRef, useState } from "react";

const TRACKS = [
  { name: "Ranjithame", src: "/assets/music/ranjithame.mp3", desc: "Varisu" },
  { name: "Enna Nenache", src: "/assets/music/una-nenachan.mp3", desc: "Chokka Thangam" },
  { name: "Oorum Blood", src: "/assets/music/oorum-blood.mp3", desc: "Dude" },
];

interface AudioControllerProps {
  started?: boolean;
}

export default function AudioController({ started = false }: AudioControllerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isExpanded, setIsExpanded] = useState(false);
  const [volume, setVolume] = useState(0.45);
  const [muted, setMuted] = useState(false);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const sourceRef = useRef<MediaElementAudioSourceNode | null>(null);

  const initAudioAnalysis = () => {
    if (audioCtxRef.current || !audioRef.current) return;

    try {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      const ctx = new AudioContextClass();
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      
      const source = ctx.createMediaElementSource(audioRef.current);
      source.connect(analyser);
      analyser.connect(ctx.destination);

      audioCtxRef.current = ctx;
      analyserRef.current = analyser;
      sourceRef.current = source;
    } catch (err) {
      console.error("Failed to initialize audio analysis:", err);
    }
  };

  useEffect(() => {
    audioRef.current = new Audio(TRACKS[currentTrackIndex].src);
    audioRef.current.volume = volume;
    audioRef.current.loop = false; // Turn off loop to allow auto-advance

    const handleEnded = () => {
      // Auto-advance to the next track when a song finishes
      setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    };

    audioRef.current.addEventListener("ended", handleEnded);

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.removeEventListener("ended", handleEnded);
      }
    };
  }, []);

  // Sync track src changes
  useEffect(() => {
    if (!audioRef.current) return;
    const wasPlaying = isPlaying;
    audioRef.current.pause();
    audioRef.current.src = TRACKS[currentTrackIndex].src;
    audioRef.current.load();
    if (wasPlaying) {
      audioRef.current.play().catch(() => {});
    }
  }, [currentTrackIndex]);

  // Sync play/pause state
  useEffect(() => {
    if (!audioRef.current) return;
    if (isPlaying) {
      initAudioAnalysis();
      if (audioCtxRef.current && audioCtxRef.current.state === "suspended") {
        audioCtxRef.current.resume();
      }
      audioRef.current.play().catch((err) => {
        console.log("Autoplay blocked, waiting for user gesture.", err);
      });
    } else {
      audioRef.current.pause();
    }
  }, [isPlaying]);

  // Listen for first interaction to bypass autoplay block if needed
  useEffect(() => {
    const startPlayOnInteraction = () => {
      if (audioRef.current && isPlaying && audioRef.current.paused) {
        initAudioAnalysis();
        if (audioCtxRef.current && audioCtxRef.current.state === "suspended") {
          audioCtxRef.current.resume();
        }
        audioRef.current.play()
          .then(() => {
            // Success, clean up listeners
            removeListeners();
          })
          .catch(() => {});
      }
    };

    const removeListeners = () => {
      window.removeEventListener("click", startPlayOnInteraction);
      window.removeEventListener("touchstart", startPlayOnInteraction);
      window.removeEventListener("keydown", startPlayOnInteraction);
    };

    window.addEventListener("click", startPlayOnInteraction);
    window.addEventListener("touchstart", startPlayOnInteraction);
    window.addEventListener("keydown", startPlayOnInteraction);

    return () => removeListeners();
  }, [isPlaying]);

  // Beat updates frame loop
  useEffect(() => {
    let animId: number;
    let lastBeatIntensity = 0;

    const updateBeat = () => {
      if (analyserRef.current) {
        const bufferLength = analyserRef.current.frequencyBinCount;
        const dataArray = new Uint8Array(bufferLength);
        analyserRef.current.getByteFrequencyData(dataArray);

        // Low frequency range for beats (drum/bass ranges)
        let sum = 0;
        const binsToAnalyze = Math.min(12, bufferLength);
        for (let i = 0; i < binsToAnalyze; i++) {
          sum += dataArray[i];
        }
        const average = sum / binsToAnalyze;

        // Scale & normalize (255 max value)
        let targetIntensity = average / 170;
        if (targetIntensity > 1) targetIntensity = 1;

        // Apply a smooth decay so visuals feel fluid
        const decayRate = 0.08;
        let intensity = lastBeatIntensity;
        if (targetIntensity > intensity) {
          intensity = targetIntensity;
        } else {
          intensity = intensity - decayRate;
          if (intensity < 0) intensity = 0;
        }
        lastBeatIntensity = intensity;

        (window as any).__audioBeatIntensity = intensity;
      } else {
        (window as any).__audioBeatIntensity = 0;
      }
      animId = requestAnimationFrame(updateBeat);
    };

    if (isPlaying) {
      animId = requestAnimationFrame(updateBeat);
    } else {
      (window as any).__audioBeatIntensity = 0;
    }

    return () => {
      cancelAnimationFrame(animId);
      (window as any).__audioBeatIntensity = 0;
    };
  }, [isPlaying]);

  // Sync mute state
  useEffect(() => {
    if (!audioRef.current) return;
    audioRef.current.muted = muted;
  }, [muted]);

  // Sync volume state
  useEffect(() => {
    if (!audioRef.current) return;
    audioRef.current.volume = volume;
  }, [volume]);

  const togglePlay = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsPlaying(!isPlaying);
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    setMuted(!muted);
  };

  const handleTrackSelect = (index: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentTrackIndex(index);
    setIsPlaying(true);
  };

  if (!started) return null;

  return (
    <div 
      className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2"
      style={{ fontFamily: "'DM Sans', sans-serif" }}
    >
      {/* Playlist panel */}
      {isExpanded && (
        <div 
          className="glass-gold rounded-xl p-4 w-64 shadow-2xl flex flex-col gap-3"
          style={{
            animation: "scaleIn 0.3s cubic-bezier(0.34, 1.56, 0.64, 1) forwards",
            border: "1px solid rgba(212,168,83,0.35)",
            background: "rgba(10, 10, 15, 0.95)",
            backdropFilter: "blur(12px)",
          }}
        >
          <div className="flex justify-between items-center border-b border-gold/20 pb-2">
            <span className="text-xs uppercase tracking-widest text-gold font-bold">Soundtrack</span>
            <button 
              onClick={(e) => { e.stopPropagation(); setIsExpanded(false); }}
              className="text-gold/60 hover:text-gold text-xs cursor-pointer"
            >
              ✕ Close
            </button>
          </div>
          <div className="flex flex-col gap-1">
            {TRACKS.map((track, idx) => {
              const isActive = idx === currentTrackIndex;
              return (
                <button
                  key={idx}
                  onClick={(e) => handleTrackSelect(idx, e)}
                  className={`flex flex-col text-left p-2 rounded transition-all cursor-pointer ${
                    isActive ? "bg-gold/15 text-gold border-l-2 border-gold" : "hover:bg-white/5 text-white/70"
                  }`}
                  style={{ borderBottom: "1px solid rgba(255,255,255,0.03)" }}
                >
                  <span className="text-sm font-semibold">{track.name}</span>
                  <span className="text-[10px] text-white/40">{track.desc}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Mini Player Bar */}
      <div 
        className="glass-gold rounded-full px-4 py-2 flex items-center gap-4 shadow-xl cursor-pointer hover:border-gold/60 transition-all"
        onClick={() => setIsExpanded(!isExpanded)}
        style={{
          border: "1px solid rgba(212,168,83,0.35)",
          background: "rgba(5, 5, 8, 0.88)",
          backdropFilter: "blur(10px)",
        }}
      >
        {/* Track Title */}
        <div className="flex flex-col">
          <span className="text-xs font-bold text-white/90 leading-tight">
            {TRACKS[currentTrackIndex].name}
          </span>
          <span className="text-[9px] text-gold/80 leading-none">
            {isPlaying ? "Playing..." : "Paused"}
          </span>
        </div>

        {/* Animated wave visualizer when playing */}
        {isPlaying ? (
          <div className="flex items-end gap-[2px] h-3 px-1">
            <div className="w-[2px] bg-gold animate-bounce" style={{ height: "60%", animationDuration: "0.6s" }} />
            <div className="w-[2px] bg-gold animate-bounce" style={{ height: "100%", animationDuration: "0.4s" }} />
            <div className="w-[2px] bg-gold animate-bounce" style={{ height: "40%", animationDuration: "0.8s" }} />
          </div>
        ) : (
          <div className="flex items-end gap-[2px] h-3 px-1">
            <div className="w-[2px] bg-gold/30 h-[20%]" />
            <div className="w-[2px] bg-gold/30 h-[20%]" />
            <div className="w-[2px] bg-gold/30 h-[20%]" />
          </div>
        )}

        {/* Play/Pause Button */}
        <button 
          onClick={togglePlay}
          className="w-8 h-8 rounded-full bg-gold/15 hover:bg-gold/30 border border-gold/40 flex items-center justify-center cursor-pointer transition-all"
        >
          {isPlaying ? (
            <svg width="10" height="10" viewBox="0 0 24 24" fill="var(--gold)">
              <rect x="4" y="4" width="4" height="16" />
              <rect x="16" y="4" width="4" height="16" />
            </svg>
          ) : (
            <svg width="10" height="10" viewBox="0 0 24 24" fill="var(--gold)">
              <polygon points="5,3 19,12 5,21" />
            </svg>
          )}
        </button>

        {/* Mute Button */}
        <button 
          onClick={toggleMute}
          className="text-gold/80 hover:text-gold cursor-pointer"
        >
          {muted ? (
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M11 5L6 9H2v6h4l5 4V5z"/>
              <line x1="23" y1="9" x2="17" y2="15"/>
              <line x1="17" y1="9" x2="23" y2="15"/>
            </svg>
          ) : (
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M11 5L6 9H2v6h4l5 4V5z"/>
              <path d="M19.07 4.93a10 10 0 010 14.14"/>
            </svg>
          )}
        </button>

        {/* Playlist Toggle */}
        <button 
          onClick={(e) => { e.stopPropagation(); setIsExpanded(!isExpanded); }}
          className="text-gold/80 hover:text-gold cursor-pointer"
        >
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="8" y1="6" x2="21" y2="6" />
            <line x1="8" y1="12" x2="21" y2="12" />
            <line x1="8" y1="18" x2="21" y2="18" />
            <line x1="3" y1="6" x2="3.01" y2="6" />
            <line x1="3" y1="12" x2="3.01" y2="12" />
            <line x1="3" y1="18" x2="3.01" y2="18" />
          </svg>
        </button>
      </div>
    </div>
  );
}