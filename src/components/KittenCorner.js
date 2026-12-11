
"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Heart, Moon, MessageCircle } from "lucide-react";

const kittenStates = {
    normal: {
        image: "/images/kitten/kitten_normal.png",
        message: "You're here! I was waiting for you. ♡",
    },
    patting: {
        image: "/images/kitten/kitten_patting.png",
        message: "Hehe! That feels nice. ♡",
    },
    sleeping: {
        image: "/images/kitten/kitten_sleeping.png",
        message: "Five more minutes... zZ",
    },
};

export default function KittenCorner({ onContinue }) {
    const [state, setState] = useState("normal");

    const current = kittenStates[state];

    return (
        <section className="kitten-corner">
            <div className="kitten-corner-content">

                <div className="kitten-corner-heading">
                    <span className="kitten-corner-eyebrow">
                        A TINY VISITOR
                    </span>

                    <h2>The kitten's corner.</h2>

                    <p>
                        Someone small wanted to spend
                        a little time with you.
                    </p>
                </div>

                <div className="kitten-play-area">

                    <AnimatePresence mode="wait">
                        <motion.div
                            key={state}
                            className="kitten-image-state"
                            initial={{ opacity: 0, scale: 0.92, y: 12 }}
                            animate={{
                                opacity: 1,
                                scale: 1,
                                y: 0,
                            }}
                            exit={{
                                opacity: 0,
                                scale: 0.96,
                                y: -8,
                            }}
                            transition={{
                                duration: 0.65,
                                ease: [0.22, 1, 0.36, 1],
                            }}
                        >
                            <img
                                src={current.image}
                                alt={`Kitten ${state}`}
                                className="kitten-state-image"
                            />
                        </motion.div>
                    </AnimatePresence>

                    <AnimatePresence mode="wait">
                        <motion.div
                            key={current.message}
                            className="kitten-speech-bubble"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }}
                            transition={{ duration: 0.3 }}
                        >
                            {current.message}
                        </motion.div>
                    </AnimatePresence>

                </div>

                <div className="kitten-actions">

                    <button
                        className="kitten-action"
                        onClick={() => setState("normal")}
                    >
                        <MessageCircle size={16} />
                        Say hello
                    </button>

                    <button
                        className="kitten-action kitten-action-primary"
                        onClick={() => setState("patting")}
                    >
                        <Heart size={16} />
                        Pet the kitten
                    </button>

                    <button
                        className="kitten-action"
                        onClick={() => setState("sleeping")}
                    >
                        <Moon size={16} />
                        Sleepy time
                    </button>

                </div>

                <button
                    className="kitten-continue"
                    onClick={onContinue}
                >
                    Continue to your birthday surprise →
                </button>

            </div>
        </section>
    );
}
