
"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Heart } from "lucide-react";
import ParticleReveal from "./ParticleReveal";

export default function BirthdayEnding() {
    const [candleLit, setCandleLit] = useState(true);
    const [blowing, setBlowing] = useState(false);

    const [kittenAssembled, setKittenAssembled] = useState(false);
    const [videoReady, setVideoReady] = useState(false);
    const [videoVisible, setVideoVisible] = useState(false);

    const kittenVideoRef = useRef(null);
    const blowTimerRef = useRef(null);

    // Start kitten video after particle assembly.
    useEffect(() => {
        if (!kittenAssembled || !videoReady) return;

        const video = kittenVideoRef.current;

        if (!video) return;

        video.currentTime = 0;

        const playVideo = async () => {
            try {
                await video.play();
            } catch (error) {
                console.warn(
                    "Kitten video could not autoplay:",
                    error
                );
            }
        };

        playVideo();
    }, [kittenAssembled, videoReady]);

    // Clean up candle timer.
    useEffect(() => {
        return () => {
            if (blowTimerRef.current) {
                clearTimeout(blowTimerRef.current);
            }
        };
    }, []);

    // Blow out candle.
    const blowOutCandle = () => {
        if (!candleLit || blowing) return;

        setBlowing(true);

        blowTimerRef.current = setTimeout(() => {
            setCandleLit(false);
            setBlowing(false);
            blowTimerRef.current = null;
        }, 750);
    };

    // Light candle again.
    const relightCandle = () => {
        if (blowing || candleLit) return;

        setCandleLit(true);
    };

    return (
        <main className="birthday-ending">
            <div className="birthday-glow" />

            <motion.div
                className="birthday-content"
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                    duration: 1.1,
                    ease: "easeOut",
                }}
            >
                {/* HEADING */}

                <span className="birthday-eyebrow">
                    TODAY IS ALL ABOUT YOU
                </span>

                <h1>
                    Happy Birthday
                    <br />
                    <span>Beautiful soul.</span>
                </h1>

                <p className="birthday-intro">
                    A little moment, made just for you.
                    Take a breath, make a wish, and let today
                    be filled with the things that make you smile.
                </p>

                {/* KITTEN + CAKE SCENE */}

                <div className="birthday-scene">

                    {/* KITTEN */}

                    <div className="birthday-kitten">

                        {/* PARTICLE REVEAL */}

                        <motion.div
                            className="birthday-kitten-particles"
                            animate={{
                                opacity: videoVisible ? 0 : 1,
                            }}
                            transition={{
                                duration: 1.8,
                                ease: "easeInOut",
                            }}
                        >
                            <ParticleReveal
                                src="/images/cute_kitten.png"
                                active={!kittenAssembled}
                                duration={5000}
                                onComplete={() => {
                                    setKittenAssembled(true);
                                }}
                            />
                        </motion.div>

                        {/* KITTEN VIDEO */}

                        <motion.video
                            ref={kittenVideoRef}
                            className="birthday-kitten-image"
                            src="/images/kitten-idle.webm"
                            autoPlay={false}
                            loop
                            muted
                            playsInline
                            preload="auto"
                            onCanPlay={() => {
                                setVideoReady(true);
                            }}
                            onPlaying={() => {
                                setVideoVisible(true);
                            }}
                            initial={{ opacity: 0 }}
                            animate={{
                                opacity: videoVisible ? 1 : 0,
                            }}
                            transition={{
                                duration: 1.8,
                                ease: "easeInOut",
                            }}
                        />
                    </div>

                    {/* CAKE */}

                    <div className="birthday-cake">

                        {/* CANDLE */}

                        <div className="cake-candle">

                            {/* FLAME */}

                            <AnimatePresence>
                                {candleLit && (
                                    <motion.div
                                        key="candle-flame"
                                        className="candle-flame"

                                        initial={{
                                            opacity: 0,
                                            scale: 0.3,
                                            y: 5,
                                        }}

                                        animate={
                                            blowing
                                                ? {
                                                    opacity: [
                                                        1,
                                                        0.95,
                                                        0.65,
                                                        0,
                                                    ],
                                                    scale: [
                                                        1,
                                                        1.2,
                                                        0.7,
                                                        0.05,
                                                    ],
                                                    x: [
                                                        0,
                                                        4,
                                                        11,
                                                        18,
                                                    ],
                                                    y: [
                                                        0,
                                                        -3,
                                                        -9,
                                                        -17,
                                                    ],
                                                    rotate: [
                                                        0,
                                                        15,
                                                        40,
                                                        75,
                                                    ],
                                                }
                                                : {
                                                    opacity: [
                                                        0.9,
                                                        1,
                                                        0.88,
                                                        1,
                                                    ],
                                                    scale: [
                                                        1,
                                                        1.1,
                                                        0.95,
                                                        1,
                                                    ],
                                                    x: [
                                                        0,
                                                        -0.5,
                                                        0.5,
                                                        0,
                                                    ],
                                                    y: [
                                                        0,
                                                        -1,
                                                        0,
                                                        -0.5,
                                                    ],
                                                    rotate: [
                                                        -2,
                                                        2,
                                                        -1,
                                                        1,
                                                    ],
                                                }
                                        }

                                        exit={{
                                            opacity: 0,
                                            scale: 0,
                                            transition: {
                                                duration: 0.1,
                                            },
                                        }}

                                        transition={
                                            blowing
                                                ? {
                                                    duration: 0.75,
                                                    ease: "easeOut",
                                                }
                                                : {
                                                    duration: 1.8,
                                                    repeat: Infinity,
                                                    ease: "easeInOut",
                                                }
                                        }

                                        style={{
                                            transformOrigin:
                                                "bottom center",
                                        }}
                                    />
                                )}
                            </AnimatePresence>

                            {/* SMOKE */}

                            <AnimatePresence>
                                {!candleLit && (
                                    <motion.div
                                        key="candle-smoke"
                                        className="candle-smoke"

                                        initial={{
                                            opacity: 0,
                                            scale: 0.4,
                                            y: 0,
                                        }}

                                        animate={{
                                            opacity: [
                                                0,
                                                0.65,
                                                0.35,
                                                0,
                                            ],
                                            scale: [
                                                0.4,
                                                0.9,
                                                1.2,
                                                1.5,
                                            ],
                                            y: [
                                                0,
                                                -12,
                                                -25,
                                                -40,
                                            ],
                                            x: [
                                                0,
                                                -3,
                                                4,
                                                7,
                                            ],
                                        }}

                                        exit={{
                                            opacity: 0,
                                        }}

                                        transition={{
                                            duration: 1.8,
                                            ease: "easeOut",
                                        }}
                                    />
                                )}
                            </AnimatePresence>

                            <div className="candle-stick" />
                        </div>

                        {/* CAKE TOP */}

                        <div className="cake-top">
                            <span>♥</span>
                            <span>♥</span>
                            <span>♥</span>
                        </div>

                        <div className="cake-middle" />
                        <div className="cake-bottom" />
                        <div className="cake-plate" />
                    </div>
                </div>

                {/* CANDLE BUTTON */}

                <motion.button
                    type="button"
                    className="candle-button"

                    onClick={
                        candleLit
                            ? blowOutCandle
                            : relightCandle
                    }

                    disabled={blowing}

                    whileHover={{
                        y: -3,
                    }}

                    whileTap={{
                        scale: 0.97,
                    }}
                >
                    {blowing
                        ? "Make a wish..."
                        : candleLit
                            ? "Make a wish and blow out the candle"
                            : "Light the candle again"}
                </motion.button>

                {/* BIRTHDAY MESSAGE */}

                <motion.section
                    className="birthday-message"

                    initial={{
                        opacity: 0,
                        y: 20,
                    }}

                    whileInView={{
                        opacity: 1,
                        y: 0,
                    }}

                    viewport={{
                        once: true,
                        amount: 0.4,
                    }}

                    transition={{
                        duration: 0.8,
                    }}
                >
                    <p>
                        Never forget how much there is to love about being you. Your little quirks, your dreams, your laughter, and all the things that make you who you are
                    </p>

                    <span className="flex items-center justify-evenly">
                        Keep being wonderfully yourself. <Heart />
                    </span>
                </motion.section>

                {/* FINAL BIRTHDAY WISH */}

                <motion.section
                    className="birthday-final-wish"

                    initial={{
                        opacity: 0,
                        y: 25,
                    }}

                    whileInView={{
                        opacity: 1,
                        y: 0,
                    }}

                    viewport={{
                        once: true,
                        amount: 0.4,
                    }}

                    transition={{
                        duration: 1,
                    }}
                >
                    <Heart
                        className="final-wish-heart"
                        size={22}
                        strokeWidth={1.3}
                    />

                    <h2>Here's to you.</h2>

                    <p>
                        I hope this new chapter brings you quieter mornings, lighter days,
                    </p>
                    <p>
                        genuine smiles and moments that make you forget everything stressful for a while.
                    </p>

                    <p>
                        You deserve happiness, not just on your birthday, but on ordinary Tuesdays too.

                    </p>
                    <p>

                        Take care of yourself. Always."
                    </p>

                    <span>Happy Birthday. ♡</span>
                </motion.section>

                {/* FOOTER */}

                <footer className="birthday-footer">
                    A LITTLE MOMENT, JUST FOR YOU
                </footer>
            </motion.div>
        </main>
    );
}
