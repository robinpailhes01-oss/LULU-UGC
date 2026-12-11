/**
 * Les univers du chapitre « Votre univers » (le viseur). Chaque univers
 * reprend un secteur de lib/accueil.ts (même nom, pour préremplir le devis),
 * ses vrais clients, la description réelle de leur projet (lib/projets.ts)
 * et ses vraies images. `video` : à déposer dans public/video/univers/
 * (mp4 sans son), puis renseigner le chemin ici. Tant qu'il est vide,
 * les photos défilent à la place.
 */
import { PROJETS } from "@/lib/projets";

export type Plan = { image: string; alt: string; pos?: string };
export type Univers = { id: string; nom: string; court: string; clients: string[]; texte: string; plans: Plan[]; video?: string };

const desc = (slug: string) => PROJETS.find((p) => p.slug === slug)?.description ?? "";

export const UNIVERS: Univers[] = [
  {
    id: "restaurant",
    nom: "Restaurants & bars",
    court: "Restaurant",
    clients: ["Una Mas · Carnon"],
    texte: desc("una-mas"),
    plans: [
      { image: "/wall/unamas.jpg", alt: "Amis qui trinquent en terrasse chez Una Mas", pos: "50% 40%" },
      { image: "/realisations/una-mas-carnon.jpg", alt: "Cocktails servis en terrasse chez Una Mas", pos: "50% 45%" },
    ],
  },
  {
    id: "hotel",
    nom: "Hôtels & spas",
    court: "Hôtel",
    clients: ["Hôtel & spa"],
    texte: desc("hotel-spa"),
    plans: [
      { image: "/realisations/shooting-hotel-piscine-ext.jpg", alt: "Piscine extérieure d'un hôtel & spa entourée de pins", pos: "50% 55%" },
      { image: "/realisations/shooting-hotel-chambre.jpg", alt: "Chambre d'hôtel baignée de lumière" },
      { image: "/realisations/shooting-hotel-piscine.jpg", alt: "Piscine intérieure sous les arcades", pos: "50% 60%" },
      { image: "/realisations/shooting-hotel-moment-a-deux.jpg", alt: "Un moment à deux sur le balcon", pos: "50% 40%" },
    ],
  },
  {
    id: "hebergement",
    nom: "Gîtes & hébergements",
    court: "Gîte",
    clients: ["Gîte de l'Abric · Cévennes"],
    texte: desc("gite-de-l-abric"),
    plans: [
      { image: "/wall/gite.jpg", alt: "Petit-déjeuner sous la treille au Gîte de l'Abric, face aux Cévennes", pos: "50% 30%" },
      { image: "/realisations/gite-abric-cevennes.jpg", alt: "La terrasse du Gîte de l'Abric face aux Cévennes", pos: "50% 40%" },
    ],
  },
  {
    id: "bien-etre",
    nom: "Bien-être & soins",
    court: "Bien-être",
    clients: ["Beltra Physical Therapy"],
    texte: desc("beltra-physical-therapy"),
    plans: [
      { image: "/realisations/beltra-therapy.jpg", alt: "Séance de thérapie chez Beltra" },
      { image: "/wall/beltra.jpg", alt: "Le geste du soin chez Beltra" },
    ],
  },
  {
    id: "experience",
    nom: "Expériences & tourisme",
    court: "Activité",
    clients: ["Harmonie Yacht", "Next Yacht"],
    texte: desc("harmonie-yacht"),
    plans: [
      { image: "/realisations/harmonie-yacht-shooting.jpg", alt: "Groupe d'amis à bord au coucher du soleil", pos: "50% 35%" },
      { image: "/wall/yacht-reel.jpg", alt: "Petit-déjeuner servi à bord face à la mer", pos: "50% 50%" },
      { image: "/wall/ugc-bateau.jpg", alt: "Sortie en mer, chapeau de paille et bateau au large", pos: "50% 40%" },
    ],
  },
];
