# Fingerprints

Every site you build with **scrollcraft** gets one row here, appended after it
ships. The registry exists so your next build can prove it is a different page
rather than a re-skin of one you already made.

This file is **yours**. It starts empty on purpose: the gate is about not
repeating *yourself*, so it has nothing to say until you have built something.

The rules and the gate live in the skill's
`references/uniqueness.md`. Short version:

**A new build must differ from EVERY row below on at least 4 of the 6
dimensions.** Four against each row individually, not four on average across the
table. If a planned build fails, change the plan. Never edit a row to make room
for it.

The six dimensions are: **grammar**, **nav treatment**, **hero device**,
**act-sequence shape**, **close pattern**, **signature move**.

Dimension 6 is free, because a signature move is unique by definition. So the
gate really asks for three more out of the remaining five, and a build that
changes only grammar and world will fail it.

---

## The registry

| Build | Grammar | Nav treatment | Hero device | Act-sequence shape | Close pattern | Signature move | World | Port |
|---|---|---|---|---|---|---|---|---|
| june (2026-08) | Galerie / catalogue | Index d'objets fixe en haut, saute par ancres, s'éteint au crépuscule | Objet un déjà en vue, déjà étiqueté : pin + zoom lent, étiquette de musée en greet | pin, pan, pin (pic bespoke), reveal/flow, flow, pin — 6 actes, ~12.7vh | Plaque du soir : la page arrive au crépuscule (fond espresso), formulaire de demande composé comme une étiquette, tient jusqu'au bout | Le soleil de la page : le scroll est l'heure du jour, fond + halo + voile chaud regradés d'un coup via --day | Photographique, vraies photos de la créatrice, lumière golden hour | Landing Next.js (app/page.tsx) |
| june-univers (2026-12) | Magazine en chapitres (couverture, page de titre, I à IV, colophon) | Folio dans la barre en verre du bas : chapitre en cours + chiffres romains cliquables ; pas de nav en haut | Page de titre typographique sur ivoire, sans image, avec sommaire (après la couverture cuir) | intro, flow, reveal + parallaxe, flow + parallaxe (double page), pin bespoke ~4.2vh (pic), flow, flow tenu — 7 temps, ~12.5vh | Colophon cuir : demande de devis 4 étapes, préréglée par l'univers choisi, tient jusqu'au bout | Le scroll devient un cadreur : viseur qui cadre, fait le point, passe en REC avec timecode piloté par le scroll, sur l'univers choisi | Photographique, vraies photos ; vidéos de Ludivine à venir | Landing Next.js (app/page.tsx) |

---

## What is taken

Add a bullet here whenever a build claims something a later build should avoid
reusing: a grammar, a nav treatment, a close pattern, a signature move, an
act-count-and-length band. The shared columns are what the next build inherits
as a constraint, so writing them down is the whole point.

- june-univers (2026-12) prend : la grammaire « magazine en chapitres » (chiffres romains), le folio dans une barre en verre, le viseur caméra piloté par le scroll (cadrage, mise au point, REC + timecode). Partage avec june (2026-08) : le monde photographique et la clôture par un formulaire qui tient.

- **june** prend : la grammaire galerie / catalogue ; l'index d'objets qui s'éteint en fin de page ; le héros objet-déjà-étiqueté ; la clôture en plaque crépusculaire avec formulaire-étiquette ; le move « le scroll est l'heure du jour » ; la bande 6 actes / ~12.7vh.

---

## Appending a row

After shipping, add one line to the table and one bullet to **What is taken** if
the build claimed something new. Fill every column. Say what the build shares
with existing rows.

Rows are append-only. A build that has been superseded stays in the table,
because the space it occupies is still occupied.

---

## Worked example

The skill's author kept a registry of twelve builds across eight page grammars.
If you want to see what a filled-in table looks like, and which shapes tend to
collide, read `EXAMPLES.md` in the scrollcraft repository. Treat it as
illustration only: those rows are somebody else's builds and they do **not**
constrain yours.
