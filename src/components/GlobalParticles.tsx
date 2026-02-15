"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

export default function GlobalParticles() {
    const shouldReduceMotion = useReducedMotion();
    const [mounted, setMounted] = useState(false);
    const [particles, setParticles] = useState<Array<{ id: number; x: number; size: number; duration: number; delay: number; opacity: number }>>([]);

    useEffect(() => {
        setMounted(true);
        if (shouldReduceMotion) return;

        setParticles(
            Array.from({ length: 60 }, (_, i) => ({
                id: i,
                x: Math.random() * 100,
                size: Math.random() * 3 + 1, // Tiny size: 1px - 4px
                duration: Math.random() * 20 + 15,
                delay: Math.random() * -30,
                opacity: 0.3 + Math.random() * 0.5,
            }))
        );
    }, [shouldReduceMotion]);

    if (!mounted || shouldReduceMotion) return null;

    return (
        <div className="fixed inset-0 z-50 pointer-events-none overflow-hidden mix-blend-screen" aria-hidden="true">
            {particles.map((p) => (
                <motion.div
                    key={p.id}
                    className="absolute rounded-full bg-yellow-400"
                    style={{
                        left: `${p.x}vw`,
                        top: "105vh",
                        width: p.size,
                        height: p.size,
                        boxShadow: `0 0 ${p.size + 4}px rgba(255, 200, 0, 0.4)`,
                    }}
                    animate={{
                        y: "-120vh",
                        opacity: [0, p.opacity, p.opacity, 0],
                    }}
                    transition={{
                        duration: p.duration,
                        repeat: Infinity,
                        ease: "linear",
                        delay: p.delay,
                    }}
                />
            ))}
        </div>
    );
}
