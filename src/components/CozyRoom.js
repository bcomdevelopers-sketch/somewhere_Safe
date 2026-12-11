
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Lamp,
  X,
  ArrowRight,
  Mail,
} from "lucide-react";

export default function CozyRoom({ onContinue }) {
  const [lampOn, setLampOn] = useState(true);
  const [messageOpen, setMessageOpen] = useState(false);

  const toggleLamp = () => {
    setLampOn((previous) => !previous);
  };

  return (
    <motion.main
      className={`cozy-room ${lampOn ? "lamp-on" : "lamp-off"}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.2, ease: "easeInOut" }}
    >
      {/* Ambient lighting */}
      <div className="room-light" />

      {/* Fireplace glow */}
      <div className="fireplace-glow" />

      {/* Main room content */}
      <div className="room-content">

        {/* Welcome message */}
        <motion.div
          className="room-heading"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 1.2,
            delay: 0.5,
            ease: "easeOut",
          }}
        >
          <span>A MOMENT JUST FOR YOU</span>

          <h1>Take a deep breath.</h1>

          <p>
            There's nowhere you need to be.
            <br />
            Nothing you need to figure out.
          </p>
        </motion.div>

        {/* Interactive lamp */}
        <motion.button
          type="button"
          className="room-lamp"
          onClick={toggleLamp}
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.94 }}
          aria-label={
            lampOn
              ? "Turn off room light"
              : "Turn on room light"
          }
          aria-pressed={lampOn}
        >
          <Lamp size={48} strokeWidth={1} />

          <span>
            {lampOn
              ? "Turn off the light"
              : "Turn on the light"}
          </span>
        </motion.button>

        {/* Little note */}
        <motion.button
          type="button"
          className="table-note"
          onClick={() => setMessageOpen(true)}
          whileHover={{ y: -5 }}
          whileTap={{ scale: 0.96 }}
        >
          <span className="note-icon">
            <Mail size={23} strokeWidth={1.4} />
          </span>

          <span>A little note for you</span>
        </motion.button>

        {/* Note popup */}
        <AnimatePresence>
          {messageOpen && (
            <motion.div
              className="note-modal"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMessageOpen(false)}
            >
              <motion.div
                className="note-paper"
                initial={{
                  opacity: 0,
                  y: 35,
                  scale: 0.94,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                  scale: 1,
                }}
                exit={{
                  opacity: 0,
                  y: 20,
                  scale: 0.96,
                }}
                transition={{ duration: 0.4 }}
                onClick={(event) => event.stopPropagation()}
              >
                <button
                  type="button"
                  className="note-close"
                  onClick={() => setMessageOpen(false)}
                  aria-label="Close note"
                >
                  <X size={21} />
                </button>

                <span>A SMALL REMINDER</span>

                <h2>You deserve gentle days.</h2>

                <p>
                  You don't have to be strong every single moment.
                  It's okay to pause, breathe and take things slowly.
                  Be kind to yourself.
                </p>

                <span className="note-heart">♡</span>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Begin the journey */}
        <motion.button
          type="button"
          className="memory-button"
          onClick={onContinue}
          whileHover={{
            scale: 1.04,
            y: -3,
          }}
          whileTap={{ scale: 0.97 }}
        >
          <span>Begin the little journey</span>
          <ArrowRight size={17} />
        </motion.button>
      </div>
    </motion.main>
  );
}
