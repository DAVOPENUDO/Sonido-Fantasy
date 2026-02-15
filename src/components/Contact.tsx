"use client";

import { motion, useReducedMotion } from "framer-motion";
import SectionWrapper from "./SectionWrapper";

export default function Contact() {
    const shouldReduceMotion = useReducedMotion();

    return (
        <SectionWrapper
            id="contacto"
            className="py-20 sm:py-28 relative noise-overlay"
        >
            {/* Top line */}
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-yellow-500/20 to-transparent" aria-hidden="true" />

            <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <div className="text-center mb-12 sm:mb-16">
                    <motion.span
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="inline-block text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase gold-text mb-4"
                    >
                        Contáctanos
                    </motion.span>

                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-5"
                    >
                        Haz tu{" "}
                        <span className="gold-text">Evento Realidad</span>
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="text-gray-400 max-w-lg mx-auto text-sm sm:text-base leading-relaxed"
                    >
                        Presupuesto sin compromiso. Comunícate con nosotros y te atendemos de inmediato.
                    </motion.p>
                </div>

                {/* Contact Card */}
                <motion.div
                    initial={shouldReduceMotion ? {} : { opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                    className="relative card-gradient gold-border rounded-3xl p-8 sm:p-12 overflow-hidden"
                >
                    {/* Decorative gradient */}
                    <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/5 via-transparent to-amber-500/5 pointer-events-none" aria-hidden="true" />

                    {/* Corner slashes */}
                    <div className="absolute top-0 right-0 w-32 h-32 overflow-hidden rounded-tr-3xl pointer-events-none" aria-hidden="true">
                        <div className="absolute -top-4 -right-4 w-24 h-px bg-gradient-to-l from-yellow-500/30 to-transparent origin-right rotate-[-35deg]" />
                        <div className="absolute top-2 -right-4 w-20 h-px bg-gradient-to-l from-yellow-500/20 to-transparent origin-right rotate-[-35deg]" />
                        <div className="absolute top-8 -right-4 w-16 h-px bg-gradient-to-l from-yellow-500/10 to-transparent origin-right rotate-[-35deg]" />
                    </div>

                    <div className="relative z-10 text-center space-y-8">
                        {/* Servidor signature */}
                        <div>

                            <h3 className="text-2xl sm:text-3xl font-bold gold-text">
                                Víctor García
                            </h3>
                        </div>

                        {/* Divider */}
                        <div className="flex items-center justify-center gap-4">
                            <div className="h-px w-16 bg-gradient-to-r from-transparent to-yellow-500/30" />
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="text-yellow-500" aria-hidden="true">
                                <path d="M3 9v6h4l5 5V4L7 9H3z" fill="currentColor" />
                                <path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02z" fill="currentColor" opacity="0.6" />
                            </svg>
                            <div className="h-px w-16 bg-gradient-to-l from-transparent to-yellow-500/30" />
                        </div>

                        {/* Phone Numbers */}
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
                            <a
                                href="tel:2229071618"
                                className="group flex items-center gap-3 px-6 py-4 rounded-xl bg-white/[0.03] border border-yellow-500/10 hover:border-yellow-400/30 hover:bg-yellow-400/5 transition-all duration-300 w-full sm:w-auto justify-center"
                                id="contact-phone-1"
                            >
                                <div className="w-10 h-10 rounded-full bg-yellow-500/10 flex items-center justify-center group-hover:bg-yellow-500/20 transition-colors">
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-yellow-400" aria-hidden="true">
                                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.362 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.338 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                                    </svg>
                                </div>
                                <div className="text-left">
                                    <span className="block text-xs text-gray-500 font-medium">Principal</span>
                                    <span className="block text-base font-semibold text-white group-hover:text-yellow-400 transition-colors tracking-wide">
                                        222 907 1618
                                    </span>
                                </div>
                            </a>

                            <a
                                href="tel:2223707512"
                                className="group flex items-center gap-3 px-6 py-4 rounded-xl bg-white/[0.03] border border-yellow-500/10 hover:border-yellow-400/30 hover:bg-yellow-400/5 transition-all duration-300 w-full sm:w-auto justify-center"
                                id="contact-phone-2"
                            >
                                <div className="w-10 h-10 rounded-full bg-yellow-500/10 flex items-center justify-center group-hover:bg-yellow-500/20 transition-colors">
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-yellow-400" aria-hidden="true">
                                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.362 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.338 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                                    </svg>
                                </div>
                                <div className="text-left">
                                    <span className="block text-xs text-gray-500 font-medium">Secundario</span>
                                    <span className="block text-base font-semibold text-white group-hover:text-yellow-400 transition-colors tracking-wide">
                                        222 370 7512
                                    </span>
                                </div>
                            </a>
                        </div>

                        {/* WhatsApp main CTA */}
                        <div className="pt-4">
                            <a
                                href="https://wa.me/522229071618?text=Hola%2C%20quiero%20cotizar%20para%20un%20evento%20el%20___%20en%20___%20(tipo%3A%20boda%2Fcumplea%C3%B1os)."
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group inline-flex items-center gap-3 px-10 py-4 text-base sm:text-lg font-bold text-black rounded-full cta-gradient hover:scale-105 active:scale-95 transition-all duration-300 shadow-xl shadow-yellow-500/25 hover:shadow-yellow-500/40"
                                id="contact-whatsapp-cta"
                            >
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                                </svg>
                                Cotiza por WhatsApp
                            </a>
                        </div>

                        {/* Presupuesto badge */}
                        <p className="text-sm gold-text font-medium tracking-wide">
                            ✦ Presupuesto sin compromiso ✦
                        </p>
                    </div>
                </motion.div>

                {/* Footer text */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="text-center mt-16 pt-8 border-t border-yellow-500/10"
                >
                    <div className="flex items-center justify-center gap-2 mb-3">
                        <div className="w-7 h-7 rounded-md bg-gradient-to-br from-yellow-400 to-amber-600 flex items-center justify-center">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                                <path d="M3 9v6h4l5 5V4L7 9H3z" fill="#0A0A0A" />
                                <path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02z" fill="#0A0A0A" opacity="0.7" />
                            </svg>
                        </div>
                        <span className="text-base font-bold tracking-wider gold-text">
                            SONIDO FANTASY
                        </span>
                    </div>
                    <p className="text-xs text-gray-600">
                        © {new Date().getFullYear()} SONIDO FANTASY. Todos los derechos reservados.
                    </p>
                </motion.div>
            </div>
        </SectionWrapper>
    );
}
