import type { Metadata } from "next";
import { Caveat, Manrope, Newsreader } from "next/font/google";
import "./globals.css";
import "./scrollcraft.css";
import "./june.css";
import "./june-v1.css";
import "./june-v4.css";
import "./june-v5.css";
import "./june-v6.css";
import "./june-home.css";
import { SITE_NAME, SITE_URL } from "@/lib/site";

/* Titres : Newsreader, choisie par Robin le 2026-12-06 (remplace Fraunces). */
const display = Newsreader({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  style: ["normal", "italic"],
  axes: ["opsz"],
});

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-script",
  display: "swap",
  weight: ["400", "500"],
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "June Content Studio · Reels, photos et contenus pour hébergements indépendants et bien-être",
    template: `%s · ${SITE_NAME}`,
  },
  description:
    "Studio indépendant de création de contenu photo et vidéo pour les gîtes, maisons d'hôtes, chalets, boutique-hôtels, spas et expériences bien-être. Reels, photos et publications prêts à partager, sans avoir à les créer vous-même. Montpellier, Occitanie et Alpe d'Huez l'hiver 2026/27.",
  alternates: { canonical: SITE_URL },
  openGraph: {
    title: "June Content Studio",
    description: "Des contenus qui donnent envie de vivre votre expérience. Sans avoir à les créer vous-même. Hébergements indépendants et expériences bien-être.",
    url: SITE_URL,
    siteName: SITE_NAME,
    locale: "fr_FR",
    type: "website",
    images: [{ url: "/hero.jpg", width: 1672, height: 941, alt: "Ludivine, June Content Studio, photographie une chambre d'hôtel avec vue" }],
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${display.variable} ${manrope.variable} ${caveat.variable}`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
