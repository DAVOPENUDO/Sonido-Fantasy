"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

const NAV_LINKS = [
    { href: "#inicio", label: "Inicio" },
    { href: "#servicios", label: "Servicios" },
    { href: "#contacto", label: "Contacto" },
];

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileOpen, setIsMobileOpen] = useState(false);
    const shouldReduceMotion = useReducedMotion();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Close mobile menu on resize
    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth >= 768) setIsMobileOpen(false);
        };
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    // Lock body scroll when mobile menu is open
    useEffect(() => {
        if (isMobileOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "";
        }
        return () => {
            document.body.style.overflow = "";
        };
    }, [isMobileOpen]);

    const handleNavClick = () => {
        setIsMobileOpen(false);
    };

    return (
        <>
            <motion.nav
                initial={shouldReduceMotion ? {} : { y: -100 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
                    ? "glass-dark border-b border-yellow-500/10 shadow-lg shadow-black/20"
                    : "bg-transparent"
                    }`}
                role="navigation"
                aria-label="Navegación principal"
            >
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16 md:h-20">


                        {/* Desktop Links */}
                        <div className="hidden md:flex items-center gap-1">
                            {NAV_LINKS.map((link) => (
                                <a
                                    key={link.href}
                                    href={link.href}
                                    className="relative px-4 py-2 text-sm font-medium text-gray-300 hover:text-yellow-400 transition-colors duration-200 group"
                                >
                                    {link.label}
                                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-yellow-400 to-amber-500 transition-all duration-300 group-hover:w-3/4 rounded-full" />
                                </a>
                            ))}
                            <a
                                href="https://wa.me/522229071618?text=Hola%2C%20quiero%20cotizar%20para%20un%20evento%20el%20___%20en%20___%20(tipo%3A%20boda%2Fcumplea%C3%B1os)."
                                target="_blank"
                                rel="noopener noreferrer"
                                className="ml-3 px-5 py-2.5 text-sm font-semibold text-black rounded-full cta-gradient hover:scale-105 active:scale-95 transition-all duration-200 shadow-lg shadow-yellow-500/20"
                            >
                                Cotizar Ahora
                            </a>
                        </div>

                        {/* Mobile Hamburger */}
                        <button
                            onClick={() => setIsMobileOpen(!isMobileOpen)}
                            className="md:hidden relative w-10 h-10 flex items-center justify-center rounded-lg hover:bg-white/5 transition-colors"
                            aria-label={isMobileOpen ? "Cerrar menú" : "Abrir menú"}
                            aria-expanded={isMobileOpen}
                        >
                            <div className="w-6 flex flex-col gap-1.5">
                                <span
                                    className={`block h-0.5 bg-yellow-400 transition-all duration-300 origin-center ${isMobileOpen ? "rotate-45 translate-y-2" : ""
                                        }`}
                                />
                                <span
                                    className={`block h-0.5 bg-yellow-400 transition-all duration-300 ${isMobileOpen ? "opacity-0 scale-0" : ""
                                        }`}
                                />
                                <span
                                    className={`block h-0.5 bg-yellow-400 transition-all duration-300 origin-center ${isMobileOpen ? "-rotate-45 -translate-y-2" : ""
                                        }`}
                                />
                            </div>
                        </button>
                    </div>
                </div>
            </motion.nav>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isMobileOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="fixed inset-0 z-40 md:hidden"
                    >
                        {/* Backdrop */}
                        <div
                            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
                            onClick={handleNavClick}
                        />

                        {/* Menu Panel */}
                        <motion.div
                            initial={shouldReduceMotion ? {} : { x: "100%" }}
                            animate={{ x: 0 }}
                            exit={{ x: "100%" }}
                            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                            className="absolute right-0 top-0 bottom-0 w-72 bg-fantasy-dark border-l border-yellow-500/10 pt-20 px-6"
                        >
                            <div className="flex flex-col gap-2">
                                {NAV_LINKS.map((link, i) => (
                                    <motion.a
                                        key={link.href}
                                        href={link.href}
                                        onClick={handleNavClick}
                                        initial={shouldReduceMotion ? {} : { opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: i * 0.1 }}
                                        className="px-4 py-3 text-lg font-medium text-gray-300 hover:text-yellow-400 hover:bg-white/5 rounded-lg transition-all duration-200"
                                    >
                                        {link.label}
                                    </motion.a>
                                ))}

                                <div className="border-t border-yellow-500/10 mt-4 pt-4">
                                    <a
                                        href="https://wa.me/522229071618?text=Hola%2C%20quiero%20cotizar%20para%20un%20evento%20el%20___%20en%20___%20(tipo%3A%20boda%2Fcumplea%C3%B1os)."
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        onClick={handleNavClick}
                                        className="block w-full text-center px-5 py-3 text-base font-semibold text-black rounded-full cta-gradient shadow-lg shadow-yellow-500/20"
                                    >
                                        💬 Cotizar por WhatsApp
                                    </a>
                                </div>

                                {/* Phone numbers */}
                                <div className="mt-4 space-y-2">
                                    <a
                                        href="tel:2229071618"
                                        className="flex items-center gap-3 px-4 py-2 text-sm text-gray-400 hover:text-yellow-400 transition-colors"
                                    >
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                                            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.362 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.338 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                                        </svg>
                                        2229071618
                                    </a>
                                    <a
                                        href="tel:2223707512"
                                        className="flex items-center gap-3 px-4 py-2 text-sm text-gray-400 hover:text-yellow-400 transition-colors"
                                    >
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                                            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.362 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.338 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                                        </svg>
                                        2223707512
                                    </a>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
