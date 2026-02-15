"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function BackgroundMusic() {
    const audioRef = useRef<HTMLAudioElement>(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [hasInteracted, setHasInteracted] = useState(false);
    const [isHovered, setIsHovered] = useState(false);

    useEffect(() => {
        // Attempt to play on mount
        const playAudio = async () => {
            if (audioRef.current) {
                try {
                    audioRef.current.volume = 0.5;
                    await audioRef.current.play();
                    setIsPlaying(true);
                } catch (err) {
                    // Autoplay blocked, waiting for interaction
                    // console.log("Autoplay blocked"); 
                }
            }
        };

        playAudio();

        // One-time interaction listener to unlock audio
        const handleInteraction = () => {
            if (!hasInteracted && audioRef.current && audioRef.current.paused) {
                audioRef.current.play()
                    .then(() => {
                        setIsPlaying(true);
                        setHasInteracted(true);
                    })
                    .catch(() => {
                        // Autoplay failed, likely due to browser policy. 
                        // Staying silent to avoid console errors.
                    });
            }
        };

        // Listen for any user interaction
        const events = ["click", "scroll", "mousemove", "touchstart", "keydown"];
        events.forEach(event => window.addEventListener(event, handleInteraction, { once: true }));

        return () => {
            events.forEach(event => window.removeEventListener(event, handleInteraction));
        };
    }, [hasInteracted]);

    const togglePlay = (e?: React.MouseEvent) => {
        e?.stopPropagation();
        if (audioRef.current) {
            if (isPlaying) {
                audioRef.current.pause();
            } else {
                audioRef.current.play();
            }
            setIsPlaying(!isPlaying);
            setHasInteracted(true);
        }
    };

    return (
        <div className="fixed bottom-6 left-6 z-[100] flex items-center gap-3">
            <audio ref={audioRef} src="/sonido.mp3" loop />

            <motion.button
                onClick={togglePlay}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className={`w-12 h-12 rounded-full flex items-center justify-center border-2 transition-all duration-300 shadow-lg ${isPlaying
                    ? "bg-yellow-500 border-yellow-400 text-black shadow-yellow-500/40 animate-pulse-slow"
                    : "bg-black/60 border-yellow-500/50 text-yellow-500 hover:bg-yellow-500/20"
                    }`}
                aria-label={isPlaying ? "Pausar música" : "Reproducir música"}
            >
                {isPlaying ? (
                    /* Pause Icon */
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                        <rect x="6" y="4" width="4" height="16" rx="1" />
                        <rect x="14" y="4" width="4" height="16" rx="1" />
                    </svg>
                ) : (
                    /* Play/Music Icon */
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M9 18V5l12-2v13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                        <circle cx="6" cy="18" r="3" stroke="currentColor" strokeWidth="2" />
                        <circle cx="18" cy="16" r="3" stroke="currentColor" strokeWidth="2" />
                    </svg>
                )}
            </motion.button>

            <AnimatePresence>
                {(isHovered || !isPlaying) && (
                    <motion.div
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -10 }}
                        className="bg-black/80 backdrop-blur-md text-yellow-500 text-xs py-1 px-3 rounded-full border border-yellow-500/30 font-medium whitespace-nowrap"
                    >
                        {isPlaying ? "Sonando ♪" : "Activar Sonido"}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
