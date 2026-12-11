# État du site June — 2026-12-11

## Où on en est
- Branche de travail : `claude/quirky-noether-kg2780`. **Rien n'est en ligne** : la mise en ligne attend l'OK de Robin.
- Titres en **Newsreader** partout (choix de Robin), parties sombres couleur **cuir** du logo, accents **jaune doré**.
- Accueil (`app/page.tsx`), dans l'ordre :
  1. Écran d'arrivée cuir + logo + signature dorée (`components/accueil/Intro.tsx`), une fois par visite, un clic le passe.
  2. Hero avec la pastille « Actuellement à l'Alpe d'Huez » et le bouton « Devis sous 48 h ».
  3. Shootings photo, Vidéos UGC, Reels (`components/accueil/Familles.tsx`, données dans `lib/accueil.ts`).
  4. Secteurs & clients accompagnés : un clic sur un secteur remplit l'étape 1 du devis.
  5. Alpe d'Huez en ce moment (`EN_CE_MOMENT` dans `lib/site.ts` : vider pour masquer).
  6. L'offre Experience Content Day, puis Ludivine.
  7. Demande de devis en 4 étapes (`components/accueil/DevisForm.tsx`).
- Barre en verre en bas de l'écran sur toutes les pages (`components/june/SiteFooter.tsx`).
- Styles nouveaux : `app/june-v5.css`.

## À faire / en attente
- Logo en bonne qualité (PNG ou SVG) : le logo du site est encore écrit en texte.
- Supabase n'est pas branché : sans lui, l'envoi du devis ouvre un email prérempli vers junecontentstudio@gmail.com.
- Les vidéos (`public/video/`) ne sont pas encore déposées : les cartes montrent l'image et renvoient vers Instagram.
- La page `/contact` garde l'ancien formulaire (le bouton du site mène au devis de l'accueil).
- Les vues Instagram affichées sur les cartes sont celles lues sur les captures, à confirmer.
