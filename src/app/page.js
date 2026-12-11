
"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

import WelcomeScreen from "@/components/WelcomeScreen";
import CozyRoom from "@/components/CozyRoom";
import OpenWhenSection from "@/components/OpenWhenSection";
import KittenCorner from "@/components/KittenCorner";
import BirthdayEnding from "@/components/BirthdayEnding";

export default function Home() {
  const [screen, setScreen] = useState("welcome");
  const [soundEnabled, setSoundEnabled] = useState(true);

  const musicRef = useRef(null);
  const soundEnabledRef = useRef(true);

  const screens = [
    "welcome",
    "room",
    "letters",
    "kitten",
    "birthday",
  ];

  // Play background music
  const startMusic = useCallback(async () => {
    const audio = musicRef.current;

    if (!audio || !soundEnabledRef.current) return;

    audio.volume = 0.5;

    try {
      await audio.play();
      console.log("Background music started");
    } catch (error) {
      console.warn("Autoplay blocked. Waiting for interaction.", error);
    }
  }, []);

  // Attempt autoplay as soon as the page loads
  useEffect(() => {
    const audio = musicRef.current;

    if (!audio) return;

    audio.volume = 0.5;

    // Initial autoplay attempt
    startMusic();

    // Retry after the visitor interacts
    const handleInteraction = () => {
      if (soundEnabledRef.current && audio.paused) {
        startMusic();
      }
    };

    window.addEventListener("pointerdown", handleInteraction);
    window.addEventListener("keydown", handleInteraction);

    return () => {
      window.removeEventListener("pointerdown", handleInteraction);
      window.removeEventListener("keydown", handleInteraction);
    };
  }, [startMusic]);

  // Enter experience
  const startExperience = () => {
    setScreen("room");
    startMusic();
  };

  // Global sound toggle
  const toggleSound = async () => {
    const audio = musicRef.current;

    if (!audio) return;

    if (soundEnabledRef.current) {
      audio.pause();
      soundEnabledRef.current = false;
      setSoundEnabled(false);
    } else {
      audio.volume = 0.5;

      try {
        await audio.play();
        soundEnabledRef.current = true;
        setSoundEnabled(true);
      } catch (error) {
        console.error("Could not enable music:", error);
      }
    }
  };

  // Back navigation
  const goBack = () => {
    setScreen((current) => {
      const index = screens.indexOf(current);
      return index > 0 ? screens[index - 1] : current;
    });
  };

  return (
    <div className="app-shell">
      <audio
        ref={musicRef}
        src="/sounds/background-music.mp3"
        loop
        preload="auto"
        onCanPlay={() => console.log("Background music ready")}
        onError={(event) => {
          console.error(
            "Audio loading error:",
            event.currentTarget.error
          );
        }}
      />

      {/* Global sound button */}
      <button
        type="button"
        className="sound-toggle"
        onClick={toggleSound}
        aria-label={soundEnabled ? "Mute music" : "Enable music"}
        aria-pressed={soundEnabled}
      >
        {soundEnabled ? (
          <Volume2 size={18} />
        ) : (
          <VolumeX size={18} />
        )}

        <span>
          {soundEnabled ? "Sound on" : "Sound off"}
        </span>
      </button>

      {/* Back navigation */}
      {screen !== "welcome" && (
        <button
          type="button"
          className="back-navigation"
          onClick={goBack}
        >
          <span>←</span>
          <span>Back</span>
        </button>
      )}

      {screen === "welcome" && (
        <WelcomeScreen onEnter={startExperience} />
      )}

      {screen === "room" && (
        <CozyRoom onContinue={() => setScreen("letters")} />
      )}

      {screen === "letters" && (
        <OpenWhenSection onContinue={() => setScreen("kitten")} />
      )}

      {screen === "kitten" && (
        <KittenCorner onContinue={() => setScreen("birthday")} />
      )}

      {screen === "birthday" && <BirthdayEnding />}
    </div>
  );
}
