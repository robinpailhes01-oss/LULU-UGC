# État du site June — 2026-12-11

## Où on en est
- Branche de travail : `claude/quirky-noether-kg2780`. **Rien n'est en ligne** : la mise en ligne attend l'OK de Robin.
- Titres en **Newsreader** partout (choix de Robin), parties sombres couleur **cuir** du logo, accents **jaune doré**.
- Cibles élargies (2026-12-11) : tous les établissements et expériences (restaurants, bars, hôtels, gîtes, bien-être, activités, tourisme).
- Accueil (`app/page.tsx`), refait avec la méthode scrollcraft : un magazine en chapitres (brief : `scrollcraft/builds/june-univers/BRIEF.md`).
  1. Couverture : écran d'arrivée cuir + signature dorée (`components/accueil/Intro.tsx`), une fois par visite.
  2. Page de titre : « Vous faites vivre l'expérience. Je la raconte. », la liste des types de lieux, le sommaire, la pastille Alpe d'Huez.
  3. I. Ludivine : portrait, son texte, « en ce moment à l'Alpe d'Huez ».
  4. II. Le travail : double page photos / UGC / Reels (données dans `lib/accueil.ts`).
  5. III. Votre univers (le moment fort) : le visiteur choisit son type de lieu ; en descendant, le viseur cadre, fait le point, passe en REC (`components/accueil/Viseur.tsx`, données dans `lib/univers.ts`). Le bouton « Un devis pour mon lieu » préremplit le devis.
  6. IV. L'offre Experience Content Day, sans prix.
  7. Colophon : demande de devis en 4 étapes (`components/accueil/DevisForm.tsx`).
- Barre en verre en bas : sur l'accueil, elle affiche le chapitre en cours (`components/accueil/GlassFolio.tsx`) ; ailleurs, les raccourcis.
- Styles : `app/june-v5.css` (thème cuir) et `app/june-v6.css` (chapitres, viseur).

- Portfolio `/realisations` (2026-12-12) : 21 clients tirés de l'Instagram @junecontentstudio, filtres par secteur, vidéos en extraits muets. Les textes de chaque client sont repris des légendes Instagram, à relire par Ludivine.
- Propositions de première page : `public/previews/heros.html` (A à D), en attente du choix de Robin.

## À faire / en attente
- Logo en bonne qualité (PNG ou SVG) : le logo du site est encore écrit en texte.
- Supabase n'est pas branché : sans lui, l'envoi du devis ouvre un email prérempli vers junecontentstudio@gmail.com.
- Les vidéos ne sont pas encore déposées. Pour le viseur : une vidéo par univers dans `public/video/univers/` (mp4 sans son), puis renseigner `video` dans `lib/univers.ts`. Les photos actuelles des restaurants, gîtes et yacht sont petites (captures Instagram, ~390 px de large) : un peu floues en grand. Les cartes : les cartes montrent l'image et renvoient vers Instagram.
- La page `/contact` garde l'ancien formulaire (le bouton du site mène au devis de l'accueil).
- Les vues Instagram affichées sur les cartes sont celles lues sur les captures, à confirmer.
