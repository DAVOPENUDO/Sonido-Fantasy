"use client";

import { motion, useReducedMotion } from "framer-motion";
import SectionWrapper from "./SectionWrapper";

interface ServiceItem {
    title: string;
    description: string;
    icon: React.ReactNode;
    gradient: string;
}

const SERVICES: ServiceItem[] = [
    {
        title: "Cumpleaños",
        description:
            "Hacemos que tu celebración de cumpleaños sea inolvidable con la mejor música y ambiente.",
        icon: (
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M12 2C9.243 2 7 4.243 7 7v2H5a1 1 0 0 0-1 1v10a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V10a1 1 0 0 0-1-1h-2V7c0-2.757-2.243-5-5-5z" fill="none" stroke="currentColor" strokeWidth="1.5" />
                <path d="M12 6v4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                <circle cx="12" cy="5" r="1.5" fill="currentColor" opacity="0.8" />
                <rect x="6" y="14" width="12" height="2" rx="1" fill="currentColor" opacity="0.3" />
                <rect x="6" y="17" width="12" height="2" rx="1" fill="currentColor" opacity="0.15" />
            </svg>
        ),
        gradient: "from-yellow-400/20 to-amber-600/20",
    },
    {
        title: "Bodas",
        description:
            "El sonido perfecto para el día más importante. Música que acompaña cada momento especial.",
        icon: (
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M12 4C8 4 4 8 4 12c0 2 .8 3.8 2 5.2V20l2.5-1.5L12 20l3.5-1.5L18 20v-2.8c1.2-1.4 2-3.2 2-5.2 0-4-4-8-8-8z" stroke="currentColor" strokeWidth="1.5" fill="none" />
                <path d="M12 4c-2 2-3 4-3 6s1 4 3 6c2-2 3-4 3-6s-1-4-3-6z" stroke="currentColor" strokeWidth="1.2" fill="currentColor" opacity="0.15" />
                <circle cx="9" cy="11" r="1" fill="currentColor" opacity="0.6" />
                <circle cx="15" cy="11" r="1" fill="currentColor" opacity="0.6" />
            </svg>
        ),
        gradient: "from-amber-400/20 to-yellow-600/20",
    },
    {
        title: "Reuniones",
        description:
            "Ambiente profesional o casual para tus reuniones. Sonido de calidad para cualquier ocasión.",
        icon: (
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle cx="12" cy="7" r="3" stroke="currentColor" strokeWidth="1.5" />
                <circle cx="5" cy="10" r="2.5" stroke="currentColor" strokeWidth="1.2" opacity="0.7" />
                <circle cx="19" cy="10" r="2.5" stroke="currentColor" strokeWidth="1.2" opacity="0.7" />
                <path d="M12 12c-3 0-5 2-5 4v2h10v-2c0-2-2-4-5-4z" fill="currentColor" opacity="0.2" stroke="currentColor" strokeWidth="1.5" />
                <path d="M5 14c-2 0-3 1.5-3 3v1h4" stroke="currentColor" strokeWidth="1.2" opacity="0.5" />
                <path d="M19 14c2 0 3 1.5 3 3v1h-4" stroke="currentColor" strokeWidth="1.2" opacity="0.5" />
            </svg>
        ),
        gradient: "from-yellow-500/20 to-amber-500/20",
    },
    {
        title: "Bautizos",
        description:
            "Música y sonido que acompañan la celebración de fe y familia en un día tan especial.",
        icon: (
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M12 2v6M9 5h6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                <path d="M12 8c-4 0-7 3-7 6 0 2.5 1.5 4.5 4 5.5L12 22l3-2.5c2.5-1 4-3 4-5.5 0-3-3-6-7-6z" stroke="currentColor" strokeWidth="1.5" fill="currentColor" opacity="0.1" />
                <path d="M10 14c0 1.1.9 2 2 2s2-.9 2-2-.9-2-2-2-2 .9-2 2z" fill="currentColor" opacity="0.3" />
            </svg>
        ),
        gradient: "from-amber-400/20 to-yellow-500/20",
    },
    {
        title: "XV Años",
        description:
            "La fiesta de quinceañera merece el mejor sonido. Hacemos que la celebración sea espectacular.",
        icon: (
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M12 2l2.4 7.2H22l-6 4.8 2.4 7.2L12 16.8 5.6 21.2 8 14 2 9.2h7.6L12 2z" stroke="currentColor" strokeWidth="1.5" fill="currentColor" opacity="0.15" />
                <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.2" opacity="0.5" />
            </svg>
        ),
        gradient: "from-yellow-300/20 to-amber-500/20",
    },
    {
        title: "Eventos Especiales",
        description:
            "¿Tu evento es diferente? Nos adaptamos a cualquier tipo de celebración con el mejor sonido.",
        icon: (
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M3 18v-6a9 9 0 0 1 18 0v6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                <path d="M3 18a2 2 0 0 0 2 2h1a1 1 0 0 0 1-1v-4a1 1 0 0 0-1-1H4a2 2 0 0 0-2 2v2z" fill="currentColor" opacity="0.25" />
                <path d="M21 18a2 2 0 0 1-2 2h-1a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1h1a2 2 0 0 1 2 2v2z" fill="currentColor" opacity="0.25" />
                <path d="M8 12v1M12 10v3M16 12v1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
            </svg>
        ),
        gradient: "from-amber-500/20 to-yellow-400/20",
    },
];

function ServiceCard({
    service,
    index,
}: {
    service: ServiceItem;
    index: number;
}) {
    const shouldReduceMotion = useReducedMotion();

    return (
        <motion.div
            initial={shouldReduceMotion ? {} : { opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
                duration: shouldReduceMotion ? 0 : 0.5,
                delay: shouldReduceMotion ? 0 : index * 0.1,
                ease: [0.22, 1, 0.36, 1],
            }}
            whileHover={shouldReduceMotion ? {} : { y: -6, scale: 1.02 }}
            className="group relative"
        >
            <div
                className={`relative h-full p-6 sm:p-8 rounded-2xl card-gradient gold-border gold-border-hover transition-all duration-300
        hover:shadow-lg hover:shadow-yellow-500/10 overflow-hidden`}
            >
                {/* Background gradient on hover */}
                <div
                    className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl`}
                    aria-hidden="true"
                />

                {/* Icon */}
                <div className="relative z-10 mb-5">
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-yellow-400/10 to-amber-500/10 border border-yellow-500/15 flex items-center justify-center text-yellow-500 transition-all duration-300 group-hover:shadow-md group-hover:shadow-yellow-500/10">
                        {service.icon}
                    </div>
                </div>

                {/* Content */}
                <div className="relative z-10">
                    <h3 className="text-lg sm:text-xl font-bold text-white mb-2 group-hover:text-yellow-50 transition-colors">
                        {service.title}
                    </h3>
                    <p className="text-sm text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors">
                        {service.description}
                    </p>
                </div>

                {/* Corner accent */}
                <div
                    className="absolute top-0 right-0 w-16 h-16 overflow-hidden rounded-tr-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    aria-hidden="true"
                >
                    <div className="absolute -top-8 -right-8 w-16 h-16 bg-gradient-to-bl from-yellow-400/15 to-transparent rotate-45" />
                </div>
            </div>
        </motion.div>
    );
}

export default function Services() {
    return (
        <SectionWrapper id="servicios" className="py-20 sm:py-28 relative noise-overlay">
            {/* Background accents */}
            <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-yellow-500/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-yellow-500/10 to-transparent" />
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <div className="text-center mb-14 sm:mb-20">
                    <motion.span
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="inline-block text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase gold-text mb-4"
                    >
                        Lo que hacemos
                    </motion.span>

                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-5"
                    >
                        Nuestros{" "}
                        <span className="gold-text">Servicios</span>
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="text-gray-400 max-w-xl mx-auto text-sm sm:text-base leading-relaxed"
                    >
                        Creamos la atmósfera perfecta para cada celebración. Desde la elegancia de una boda hasta la energía de una gran fiesta, garantizamos una experiencia auditiva de primer nivel.
                    </motion.p>
                </div>

                {/* Cards Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
                    {SERVICES.map((service, i) => (
                        <ServiceCard key={service.title} service={service} index={i} />
                    ))}
                </div>

                {/* CTA below services */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="text-center mt-14 sm:mt-20"
                >
                    <p className="text-gray-400 text-sm mb-5">
                        ¿No ves tu evento? <span className="gold-text">¡Nos adaptamos a lo que necesites!</span>
                    </p>
                    <a
                        href="https://wa.me/522229071618?text=Hola%2C%20quiero%20cotizar%20para%20un%20evento%20el%20___%20en%20___%20(tipo%3A%20boda%2Fcumplea%C3%B1os)."
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-7 py-3.5 text-sm font-bold text-black rounded-full cta-gradient hover:scale-105 active:scale-95 transition-all duration-300 shadow-lg shadow-yellow-500/20"
                        id="services-whatsapp-cta"
                    >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                        </svg>
                        Cotiza tu Evento
                    </a>
                </motion.div>
            </div>
        </SectionWrapper>
    );
}
