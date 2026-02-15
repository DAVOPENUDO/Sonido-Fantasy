"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ReactNode } from "react";

interface SectionWrapperProps {
    children: ReactNode;
    id?: string;
    className?: string;
    delay?: number;
}

export default function SectionWrapper({
    children,
    id,
    className = "",
    delay = 0,
}: SectionWrapperProps) {
    const shouldReduceMotion = useReducedMotion();

    return (
        <motion.section
            id={id}
            className={`relative ${className}`}
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 40 }}
            whileInView={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{
                duration: shouldReduceMotion ? 0 : 0.7,
                delay: shouldReduceMotion ? 0 : delay,
                ease: [0.22, 1, 0.36, 1],
            }}
        >
            {children}
        </motion.section>
    );
}
