
"use client";

import { motion } from "framer-motion";
import RainBackground from "./RainBackground";

export default function WelcomeScreen({ onEnter }) {
  return (
    <main className="welcome-screen">
      <RainBackground />

      <div className="window-glow" />
      <div className="room-overlay" />

      <motion.div
        className="welcome-content"
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
      >
        <span className="welcome-eyebrow">
          A LITTLE PLACE OF PEACE
        </span>

        <h1>
          Somewhere
          <br />
          <span>Safe.</span>
        </h1>

        <p>
          It's been a long day, hasn't it?
          <br />
          Come in. This little place is yours.
        </p>

        <button onClick={onEnter} className="enter-button">
          <span>Enter your little world</span>
          <span className="enter-arrow">↗</span>
        </button>

        <span className="welcome-footer">
          MADE WITH WARMTH, JUST FOR YOU
        </span>
      </motion.div>
    </main>
  );
}
