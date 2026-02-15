import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import GlobalParticles from "@/components/GlobalParticles";
import BackgroundMusic from "@/components/BackgroundMusic";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "SONIDO FANTASY — Amenización de Eventos | Cumpleaños, Bodas, Reuniones, Bautizos",
  description:
    "SONIDO FANTASY se pone a sus órdenes, amenizamos sus eventos: cumpleaños, bodas, reuniones, bautizos. Presupuesto sin compromiso. Víctor García.",
  keywords: [
    "sonido",
    "fantasy",
    "sonido fantasy",
    "amenización de eventos",
    "sonido para fiestas",
    "bodas",
    "cumpleaños",
    "bautizos",
    "reuniones",
    "Víctor García",
    "Puebla",
  ],
  openGraph: {
    title: "SONIDO FANTASY — Amenización de Eventos",
    description:
      "Amenizamos sus eventos: cumpleaños, bodas, reuniones, bautizos. Presupuesto sin compromiso. Víctor García.",
    type: "website",
    locale: "es_MX",
    siteName: "SONIDO FANTASY",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="scroll-smooth">
      <body className={`${outfit.variable} antialiased selection:bg-yellow-500/30 selection:text-white`}>
        <GlobalParticles />
        <BackgroundMusic />
        {children}
      </body>
    </html>
  );
}
