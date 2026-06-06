"use client";

import { useState, useEffect } from "react";
import OpeningScene from "@/components/Opening/OpeningScene";
import AudioController from "@/components/shared/AudioController";
import ChapterTransition from "@/components/shared/ChapterTransition";

import Chapter1_TheSong from "@/components/Chapters/Chapter1_TheSong";
import Chapter2_TheIntrovert from "@/components/Chapters/Chapter2_TheIntrovert";
import Chapter3_ChemistryLab from "@/components/Chapters/Chapter3_ChemistryLab";
import Chapter4_Manifestation from "@/components/Chapters/Chapter4_Manifestation";
import Chapter5_TheMessage from "@/components/Chapters/Chapter5_TheMessage";
import Chapter6_Journey from "@/components/Chapters/Chapter6_Journey";
import Chapter7_FallingInLove from "@/components/Chapters/Chapter7_FallingInLove";
import Chapter8_TopazDate from "@/components/Chapters/Chapter8_TopazDate";
import Chapter9_Proposal from "@/components/Chapters/Chapter9_Proposal";
import Chapter10_Storms from "@/components/Chapters/Chapter10_Storms";
import Chapter11_Reunion from "@/components/Chapters/Chapter11_Reunion";
import Chapter12_HerWorld from "@/components/Chapters/Chapter12_HerWorld";
import GrandFinale from "@/components/Finale/GrandFinale";

const CHAPTERS = [
  { number: "I", title: "The Song", Component: Chapter1_TheSong },
  { number: "II", title: "The Introvert", Component: Chapter2_TheIntrovert },
  { number: "III", title: "Chemistry Lab", Component: Chapter3_ChemistryLab },
  { number: "IV", title: "Manifestation", Component: Chapter4_Manifestation },
  { number: "V", title: "The Message", Component: Chapter5_TheMessage },
  { number: "VI", title: "Journey Between Cities", Component: Chapter6_Journey },
  { number: "VII", title: "Falling in Love", Component: Chapter7_FallingInLove },
  { number: "VIII", title: "Topaz Date", Component: Chapter8_TopazDate },
  { number: "IX", title: "The Proposal", Component: Chapter9_Proposal },
  { number: "X", title: "Storms", Component: Chapter10_Storms },
  { number: "XI", title: "Finding Each Other Again", Component: Chapter11_Reunion },
  { number: "XII", title: "Her World", Component: Chapter12_HerWorld },
  { number: "∞", title: "Grand Finale", Component: GrandFinale }
];

export default function Home() {
  const [started, setStarted] = useState(false);
  const [activeChapterIndex, setActiveChapterIndex] = useState(0);
  const [showTransition, setShowTransition] = useState(false);

  // Trigger transition overlay when the experience starts
  useEffect(() => {
    if (started) {
      setShowTransition(true);
      const timer = setTimeout(() => {
        setShowTransition(false);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [started]);

  const handleNext = () => {
    if (activeChapterIndex < CHAPTERS.length - 1) {
      setShowTransition(true);
      setTimeout(() => {
        setActiveChapterIndex((prev) => prev + 1);
        window.scrollTo({ top: 0, behavior: "instant" });
      }, 500); // Wait for transition fade-in to complete
      
      setTimeout(() => {
        setShowTransition(false);
      }, 2200);
    }
  };

  const handleBack = () => {
    if (activeChapterIndex > 0) {
      setShowTransition(true);
      setTimeout(() => {
        setActiveChapterIndex((prev) => prev - 1);
        window.scrollTo({ top: 0, behavior: "instant" });
      }, 500);
      
      setTimeout(() => {
        setShowTransition(false);
      }, 2200);
    }
  };

  const currentChapter = CHAPTERS[activeChapterIndex];
  const ActiveComponent = currentChapter.Component;

  // Calculate story progress percentage
  const progress = ((activeChapterIndex + 1) / CHAPTERS.length) * 100;

  return (
    <main className="relative min-h-screen bg-night text-white overflow-x-hidden">
      {/* Story Progress Bar */}
      {started && (
        <div
          className="story-progress"
          style={{ width: `${progress}%` }}
        />
      )}

      {/* Audio Controller */}
      <AudioController started={started} />

      {/* Opening scene or chapter slide container */}
      {!started ? (
        <OpeningScene onStart={() => setStarted(true)} />
      ) : (
        <div className="relative min-h-screen">
          {showTransition ? (
            <div 
              className="fixed inset-0 flex items-center justify-center z-30"
              style={{
                background: "#050508",
                animation: "fadeIn 0.5s ease-out forwards",
              }}
            >
              <ChapterTransition 
                number={currentChapter.number} 
                title={currentChapter.title} 
              />
            </div>
          ) : (
            <div 
              style={{
                animation: "fadeIn 0.8s ease-in forwards",
              }}
            >
              <ActiveComponent />
            </div>
          )}

          {/* Navigation Controls */}
          {!showTransition && (
            <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 flex items-center gap-6">
              {activeChapterIndex > 0 && (
                <button
                  onClick={handleBack}
                  className="glass-gold px-5 py-2.5 rounded-full text-xs tracking-widest uppercase text-gold/80 hover:text-gold hover:border-gold/60 hover:scale-105 active:scale-95 transition-all cursor-pointer flex items-center gap-2"
                  style={{
                    background: "rgba(5, 5, 8, 0.75)",
                    backdropFilter: "blur(8px)",
                  }}
                >
                  ← Back
                </button>
              )}
              {activeChapterIndex < CHAPTERS.length - 1 && (
                <button
                  onClick={handleNext}
                  className="glass-gold px-6 py-2.5 rounded-full text-xs tracking-widest uppercase text-gold/80 hover:text-gold hover:border-gold/60 hover:scale-105 active:scale-95 transition-all cursor-pointer flex items-center gap-2 font-bold"
                  style={{
                    background: "rgba(5, 5, 8, 0.75)",
                    backdropFilter: "blur(8px)",
                  }}
                >
                  Next →
                </button>
              )}
            </div>
          )}
        </div>
      )}
    </main>
  );
}