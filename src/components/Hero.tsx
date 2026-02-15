"use client";



import { motion, useReducedMotion } from "framer-motion";



/* ────── Abstract Claw Slash Decorations ────── */
function ClawSlashes() {
    const shouldReduceMotion = useReducedMotion();

    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
            {/* Top-right diagonal slashes */}
            {[1, 2, 3].map((i) => (
                <motion.div
                    key={`slash-tr-${i}`}
                    className="absolute bg-gradient-to-r from-yellow-400/10 to-transparent"
                    style={{
                        top: `${5 + i * 8}%`,
                        right: `${-5 + i * 3}%`,
                        width: "300px",
                        height: "3px",
                        transform: "rotate(-35deg)",
                        transformOrigin: "right center",
                    }}
                    initial={shouldReduceMotion ? { opacity: 0.15 } : { scaleX: 0, opacity: 0 }}
                    animate={{ scaleX: 1, opacity: 0.15 }}
                    transition={{
                        duration: shouldReduceMotion ? 0 : 1.2,
                        delay: shouldReduceMotion ? 0 : 0.5 + i * 0.2,
                        ease: [0.22, 1, 0.36, 1],
                    }}
                />
            ))}

            {/* Bottom-left diagonal slashes */}
            {[1, 2].map((i) => (
                <motion.div
                    key={`slash-bl-${i}`}
                    className="absolute bg-gradient-to-l from-amber-500/8 to-transparent"
                    style={{
                        bottom: `${10 + i * 12}%`,
                        left: `${-2 + i * 2}%`,
                        width: "250px",
                        height: "2px",
                        transform: "rotate(25deg)",
                        transformOrigin: "left center",
                    }}
                    initial={shouldReduceMotion ? { opacity: 0.1 } : { scaleX: 0, opacity: 0 }}
                    animate={{ scaleX: 1, opacity: 0.1 }}
                    transition={{
                        duration: shouldReduceMotion ? 0 : 1,
                        delay: shouldReduceMotion ? 0 : 1 + i * 0.3,
                        ease: [0.22, 1, 0.36, 1],
                    }}
                />
            ))}
        </div>
    );
}

/* ────── Hero Component ────── */
export default function Hero() {
    const shouldReduceMotion = useReducedMotion();

    const fadeUp = (delay: number) => ({
        initial: shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 },
        animate: { opacity: 1, y: 0 },
        transition: {
            duration: shouldReduceMotion ? 0 : 0.8,
            delay: shouldReduceMotion ? 0 : delay,
            ease: [0.22, 1, 0.36, 1] as const,
        },
    });

    return (
        <section
            id="inicio"
            className="relative min-h-screen flex items-center justify-center overflow-hidden noise-overlay"
        >
            {/* Background gradient layers */}
            <div className="absolute inset-0" aria-hidden="true">
                <div className="absolute inset-0 bg-gradient-to-b from-black via-fantasy-dark to-black" />
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(255,215,0,0.08)_0%,_transparent_70%)]" />
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[radial-gradient(circle,_rgba(255,215,0,0.06)_0%,_transparent_60%)] blur-3xl" />
            </div>

            <ClawSlashes />


            {/* Content */}
            <div className="relative z-10 text-center px-4 sm:px-6 max-w-4xl mx-auto pt-20 pb-16">
                {/* Badge */}


                {/* Main Title */}
                <motion.h1
                    {...fadeUp(0.4)}
                    className="relative w-full max-w-4xl mx-auto h-[150px] sm:h-[220px] md:h-[300px] lg:h-[350px] flex items-center justify-center mb-10"
                >
                    <span className="absolute w-px h-px p-0 -m-px overflow-hidden whitespace-nowrap border-0">SONIDO FANTASY</span>

                    {/* Shiny Glow Background - Outer */}
                    <div className="absolute inset-0 bg-yellow-500/30 blur-[60px] sm:blur-[100px] rounded-full animate-pulse" aria-hidden="true" />

                    {/* Shiny Glow Background - Inner Core */}
                    <div className="absolute inset-1/4 bg-amber-400/40 blur-[40px] rounded-full animate-pulse delay-75" aria-hidden="true" />

                    {/* Logo Image */}
                    <img
                        src="/logosonidofantasy.png"
                        alt="Logotipo Sonido Fantasy"
                        className="relative z-10 w-full h-full object-contain drop-shadow-[0_0_50px_rgba(255,200,0,0.8)]"
                    />
                </motion.h1>

                {/* Decorative line */}
                <motion.div
                    {...fadeUp(0.5)}
                    className="flex items-center justify-center gap-3 my-6"
                >
                    <div className="h-px w-12 sm:w-20 bg-gradient-to-r from-transparent to-yellow-500/50" />
                    <div className="w-2 h-2 rotate-45 bg-yellow-500/60" />
                    <div className="h-px w-12 sm:w-20 bg-gradient-to-l from-transparent to-yellow-500/50" />
                </motion.div>

                {/* Subtitle */}
                <motion.p
                    {...fadeUp(0.6)}
                    className="text-base sm:text-lg md:text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed mb-4"
                >
                    Transformamos tu celebración en una experiencia inolvidable. <br className="hidden sm:block" />
                    Llevamos la mejor energía, audio profesional y ambiente exclusivo a tu evento.
                </motion.p>
                <span className="text-sm sm:text-base md:text-lg gold-text font-medium tracking-wide mb-10">
                    Cumpleaños · Bodas · Reuniones · Bautizos
                </span>

                {/* CTA Buttons */}
                <motion.div
                    {...fadeUp(0.8)}
                    className="flex flex-col sm:flex-row items-center justify-center gap-4"
                >
                    {/* WhatsApp CTA */}
                    <a
                        href="https://wa.me/522229071618?text=Hola%2C%20quiero%20cotizar%20para%20un%20evento%20el%20___%20en%20___%20(tipo%3A%20boda%2Fcumplea%C3%B1os)."
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group relative inline-flex items-center gap-3 px-8 py-4 text-base font-bold text-black rounded-full cta-gradient shadow-xl shadow-yellow-500/25 hover:shadow-yellow-500/40 hover:scale-105 active:scale-95 transition-all duration-300"
                        id="hero-whatsapp-cta"
                    >
                        <svg
                            width="22"
                            height="22"
                            viewBox="0 0 24 24"
                            fill="currentColor"
                            aria-hidden="true"
                        >
                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                        </svg>
                        Cotiza por WhatsApp
                    </a>

                    {/* Call CTA */}
                    <a
                        href="tel:2229071618"
                        className="group inline-flex items-center gap-3 px-8 py-4 text-base font-semibold gold-text rounded-full border-2 border-yellow-500/30 hover:border-yellow-400/60 hover:bg-yellow-400/5 hover:scale-105 active:scale-95 transition-all duration-300"
                        id="hero-call-cta"
                    >
                        <svg
                            width="20"
                            height="20"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                        >
                            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.362 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.338 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                        </svg>
                        Llamar Ahora
                    </a>
                </motion.div>

                {/* Firma */}
                <motion.p
                    {...fadeUp(1.0)}
                    className="mt-10 text-sm text-gray-500 italic"
                >
                    <span className="gold-text not-italic font-medium">Víctor García</span>
                </motion.p>
            </div>

            {/* Bottom gradient fade */}
            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-fantasy-black to-transparent pointer-events-none" aria-hidden="true" />
        </section>
    );
}
