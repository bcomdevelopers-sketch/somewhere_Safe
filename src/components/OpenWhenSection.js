
"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CloudRain,
  Star,
  Moon,
  Cat,
  X,
  ArrowRight,
  Mail,
} from "lucide-react";

const letters = [
  {
    id: "bad-day",
    title: "Open when you're having a bad day",
    subtitle: "For the days that feel a little heavier.",
    icon: CloudRain,
    message: [
      "Hey, you. ♡",
      "Not every day needs to be productive, perfect or figured out. Some days are simply harder than others, and that's okay.",
      "You don't have to solve everything today. Take a breath, get some rest, and give yourself permission to slow down.",
      "One difficult day doesn't define your life. Tomorrow is another little chance to begin again.",
      "Be kind to yourself. You deserve that, especially on the difficult days.",
    ],
  },
  {
    id: "doubt",
    title: "Open when you doubt yourself",
    subtitle: "A little reminder of how far you've come.",
    icon: Star,
    message: [
      "A little reminder for you. ♡",
      "I hope you never measure your worth by how much you achieve in a day.",
      "Look at how much you've already learned, how many things you've figured out, and how many moments you've made it through.",
      "You are allowed to grow slowly. You are allowed to make mistakes. You are allowed to be a work in progress.",
      "Keep going at your own pace. There's still so much beautiful life ahead.",
    ],
  },
  {
    id: "sleep",
    title: "Open when you can't sleep",
    subtitle: "A tiny pause before the world gets quiet.",
    icon: Moon,
    message: [
      "It's okay to put everything down for tonight. ♡",
      "Whatever happened today, it can wait until tomorrow.",
      "You don't need to replay every conversation or plan every little thing right now.",
      "Get comfortable, take a slow breath, and let the day come to an end.",
      "I hope your mind feels lighter and your sleep is peaceful. Goodnight.",
    ],
  },
  {
    id: "smile",
    title: "Open when you need a smile",
    subtitle: "The kitten has something important to say.",
    icon: Cat,
    message: [
      "Psst... hey, you! 🐾",
      "The tiny kitten has inspected your day and has reached an important conclusion.",
      "You need: one smile, a little snack, some water, and at least five minutes of doing absolutely nothing.",
      "This is a very serious kitten recommendation. No arguments allowed.",
      "Sending you a tiny virtual paw-pat. ♡",
    ],
  },
];

export default function OpenWhenSection({ onContinue }) {
  const [selectedLetter, setSelectedLetter] = useState(null);

  return (
    <section className="open-when-section">
      <div className="open-when-content">
        <motion.div
          className="open-when-heading"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <span className="open-when-eyebrow">
            <Mail size={14} />
            A LITTLE SOMETHING FOR YOU
          </span>

          <h2>Open when you need it.</h2>

          <p>
            Not every day feels the same.
            So here's a little note for a few different kinds of days.
          </p>
        </motion.div>

        <div className="open-when-grid">
          {letters.map((letter, index) => {
            const Icon = letter.icon;

            return (
              <motion.button
                key={letter.id}
                type="button"
                className="letter-card"
                onClick={() => setSelectedLetter(letter)}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.12 }}
                whileHover={{ y: -7 }}
                whileTap={{ scale: 0.97 }}
              >
                <div className="letter-icon">
                  <Icon size={25} strokeWidth={1.4} />
                </div>

                <div className="letter-envelope">
                  <div className="envelope-flap" />
                  <Mail size={37} strokeWidth={1} />
                  <span className="envelope-seal">♡</span>
                </div>

                <h3>{letter.title}</h3>
                <p>{letter.subtitle}</p>

                <span className="letter-open">
                  Open letter <ArrowRight size={14} />
                </span>
              </motion.button>
            );
          })}
        </div>

        <motion.button
          type="button"
          className="open-when-continue"
          onClick={onContinue}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
        >
          Continue
          <ArrowRight size={16} />
        </motion.button>
      </div>

      <AnimatePresence>
        {selectedLetter && (
          <motion.div
            className="letter-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedLetter(null)}
          >
            <motion.div
              className="letter-modal"
              initial={{ opacity: 0, y: 35, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.96 }}
              transition={{ duration: 0.35 }}
              onClick={(event) => event.stopPropagation()}
            >
              <button
                type="button"
                className="letter-close"
                onClick={() => setSelectedLetter(null)}
                aria-label="Close letter"
              >
                <X size={19} />
              </button>

              <span className="letter-modal-heart">♡</span>

              <span className="letter-modal-label">
                A LITTLE NOTE FOR YOU
              </span>

              <h2>{selectedLetter.title}</h2>

              <div className="letter-divider" />

              <div className="letter-message">
                {selectedLetter.message.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              <button
                type="button"
                className="letter-finish"
                onClick={() => setSelectedLetter(null)}
              >
                Keep this little note close ♡
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
