# État du site June — 2026-12-11

## Où on en est
- Branche de travail : `claude/quirky-noether-kg2780`. **Rien n'est en ligne** : la mise en ligne attend l'OK de Robin.
- Titres en **Newsreader** partout (choix de Robin), parties sombres couleur **cuir** du logo, accents **jaune doré**.
- Cibles élargies (2026-12-11) : tous les établissements et expériences (restaurants, bars, hôtels, gîtes, bien-être, activités, tourisme).
- Accueil (`app/page.tsx`, 2026-12-12, choix de Robin) : écran d'arrivée cuir, puis A Plein cadre et B Triptyque (`components/accueil/Ecrans.tsx`, styles `app/june-home.css`), puis un aperçu du portfolio avec « Voir plus » (`components/accueil/ApercuPortfolio.tsx`), puis la demande de devis en 4 étapes. Version de départ, à améliorer avec Robin.
- Barre en verre en bas : sur l'accueil, elle affiche le chapitre en cours (`components/accueil/GlassFolio.tsx`) ; ailleurs, les raccourcis.
- Styles : `app/june-v5.css` (thème cuir) et `app/june-v6.css` (chapitres, viseur).

- Portfolio `/realisations` (2026-12-12) : 21 clients tirés de l'Instagram @junecontentstudio, filtres par secteur, vidéos en extraits muets. Les textes de chaque client sont repris des légendes Instagram, à relire par Ludivine.
- Les propositions d'origine restent visibles sur `public/previews/heros.html`.

## À faire / en attente
- Logo en bonne qualité (PNG ou SVG) : le logo du site est encore écrit en texte.
- Supabase n'est pas branché : sans lui, l'envoi du devis ouvre un email prérempli vers junecontentstudio@gmail.com.
- Les vidéos ne sont pas encore déposées. Pour le viseur : une vidéo par univers dans `public/video/univers/` (mp4 sans son), puis renseigner `video` dans `lib/univers.ts`. Les photos actuelles des restaurants, gîtes et yacht sont petites (captures Instagram, ~390 px de large) : un peu floues en grand. Les cartes : les cartes montrent l'image et renvoient vers Instagram.
- La page `/contact` garde l'ancien formulaire (le bouton du site mène au devis de l'accueil).
- Les vues Instagram affichées sur les cartes sont celles lues sur les captures, à confirmer.

## Analyse magazine (2026-12-12)
- `docs/analyse-structure-magazine.md` + `docs/inspirations-agences/planche-magazine.jpg` : structure en 5 rubriques proposée, rien de reconstruit tant que Robin n’a pas validé.

## Accueil (2026-12-21)
Hero « Tirages sur cuir » (`components/accueil/HeroTirages.tsx`, fond `public/accueil/cuir.jpg`, pince `pince-laiton.png`, générés avec Higgsfield) → « Index des réalisations » (`IndexClients.tsx`, photo qui suit la souris) → aperçu portfolio vidéo → devis. `Ecrans.tsx` supprimé.
