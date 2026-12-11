/**
 * Sélections de l'accueil : les trois familles de travail (photos, UGC, reels)
 * et les secteurs accompagnés. Uniquement des contenus et des clients réels,
 * repris de lib/projets.ts. Les descriptions des familles viennent de
 * lib/realisations.ts (textes déjà validés).
 */
import { PROJETS, type Media } from "@/lib/projets";

export type Carte = Media & { client: string; secteur: string };

const projet = (slug: string) => {
  const p = PROJETS.find((x) => x.slug === slug);
  if (!p) throw new Error(`Projet inconnu : ${slug}`);
  return p;
};
/** Un média d'un projet, repéré par un morceau de son chemin d'image. */
const media = (slug: string, part: string, client?: string): Carte => {
  const p = projet(slug);
  const m = [p.cover, ...p.medias].find((x) => x.image.includes(part));
  if (!m) throw new Error(`Média introuvable : ${slug} / ${part}`);
  // Les fichiers vidéo locaux ne sont pas encore déposés : on garde l'image et le lien Instagram.
  return { ...m, video: undefined, client: client ?? (p.lieu ? `${p.titre} · ${p.lieu}` : p.titre), secteur: p.sousCategorie };
};

export type Famille = { id: "photos" | "ugc" | "reels"; k: string; titre: string; accent: string; texte: string; cartes: Carte[] };

export const FAMILLES: Famille[] = [
  {
    id: "photos",
    k: "Shootings photo",
    titre: "Construire",
    accent: "votre image.",
    texte: "Des images naturelles et travaillées pour alimenter vos réseaux, votre site et vos différents supports.",
    cartes: [
      media("hotel-spa", "piscine-ext"),
      media("hotel-spa", "chambre"),
      media("harmonie-yacht", "harmonie-yacht-shooting"),
      media("hotel-spa", "moment-a-deux"),
      media("hotel-spa", "terrasse.jpg"),
      media("harmonie-yacht", "next-yacht", "Next Yacht · shooting en mer"),
      media("hotel-spa", "piscine.jpg"),
      media("hotel-spa", "balcon-fleuri"),
      media("hotel-spa", "jardins-vue"),
      media("hotel-spa", "couple-terrasse"),
    ],
  },
  {
    id: "ugc",
    k: "Vidéos UGC",
    titre: "Faire",
    accent: "vivre.",
    texte: "Un contenu plus humain et incarné, construit autour d'un angle et d'un message : expérience, recommandation, démonstration, storytelling, face caméra ou voix off.",
    cartes: [media("sejour-vecu-hotel", "ugc-hotel"), media("harmonie-yacht", "ugc-bateau", "Sortie en mer"), media("una-mas", "unamas")],
  },
  {
    id: "reels",
    k: "Reels",
    titre: "Faire",
    accent: "ressentir.",
    texte: "Des vidéos immersives et esthétiques qui racontent votre univers : l'ambiance, les détails, le lieu, le produit ou l'expérience.",
    cartes: [media("harmonie-yacht", "yacht-reel"), media("gite-de-l-abric", "gite"), media("beltra-physical-therapy", "beltra")],
  },
];

/** Secteurs accompagnés : de quoi se reconnaître, avec les clients réels de chacun. */
export type Secteur = { id: string; nom: string; pour: string; clients: string[]; image: string; alt: string; pos?: string };

export const SECTEURS: Secteur[] = [
  { id: "hotel", nom: "Hôtels & spas", pour: "Hôtel, boutique-hôtel, spa", clients: ["Hôtel & spa"], image: "/realisations/shooting-hotel-piscine.jpg", alt: "Piscine intérieure d'un hôtel & spa", pos: "50% 60%" },
  { id: "hebergement", nom: "Gîtes & hébergements", pour: "Gîte, maison d'hôtes, chalet", clients: ["Gîte de l'Abric · Cévennes"], image: "/wall/gite.jpg", alt: "Petit-déjeuner sous la treille au Gîte de l'Abric", pos: "50% 30%" },
  { id: "bien-etre", nom: "Bien-être & soins", pour: "Cabinet, institut, retraite", clients: ["Beltra Physical Therapy"], image: "/realisations/beltra-therapy.jpg", alt: "Séance de thérapie chez Beltra" },
  { id: "restaurant", nom: "Restaurants & bars", pour: "Restaurant, bar, lieu de vie", clients: ["Una Mas · Carnon"], image: "/wall/unamas.jpg", alt: "Amis qui trinquent en terrasse chez Una Mas", pos: "50% 40%" },
  { id: "experience", nom: "Expériences & tourisme", pour: "Sortie en mer, activité, événement", clients: ["Harmonie Yacht", "Next Yacht"], image: "/realisations/harmonie-yacht-shooting.jpg", alt: "Groupe d'amis à bord au coucher du soleil", pos: "50% 35%" },
];

/** Options du formulaire de devis. */
export const BESOINS = ["Shooting photo", "Vidéos UGC", "Reels", "Experience Content Day", "Couverture d'un événement", "Je ne sais pas encore"] as const;
export const QUAND = ["Dès que possible", "Dans le mois", "Dans les 3 mois", "Pas encore de date"] as const;
