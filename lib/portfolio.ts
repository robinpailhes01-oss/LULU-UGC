/**
 * Portfolio tiré du compte Instagram @junecontentstudio (récupéré le 2026-12-12,
 * trié par client et par secteur). Les données sont dans lib/portfolio.json,
 * les fichiers dans public/portfolio/<client>/. Les vidéos sont des extraits
 * de 14 s sans son ; le lien mène à la publication complète sur Instagram.
 * Les posts « studio » (présentation, conseils) ne sont pas repris ici.
 */
import data from "./portfolio.json";

export type PfItem = { image: string; w: number; h: number; href: string; type: "Photo" | "Vidéo"; post: string; date: string; video?: string; vues?: number };
export type PfProjet = { slug: string; client: string; secteur: string; lieu: string; quoi: string; texte: string; items: PfItem[] };

export const PORTFOLIO = data as PfProjet[];
export const SECTEURS_PF = ["Restaurants & bars", "Hôtels & hébergements", "Bien-être & soins", "Expériences & tourisme", "Boutiques & marques", "Destination"] as const;
export const INSTAGRAM_JUNE = "https://www.instagram.com/junecontentstudio/";
export const vuesFr = (n: number) => (n >= 1000 ? `${(n / 1000).toFixed(1).replace(".", ",").replace(",0", "")} k` : String(n));
