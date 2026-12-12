# Analyse : faire du site de June un magazine-portfolio

Date : 2026-12-12. Planche : `docs/inspirations-agences/planche-magazine.jpg`.

## 1. Ce qu'on a regardé

On a regardé 25 sites : des magazines, des photographes hôtellerie/intérieur et des agences hospitality. 13 ont pu être capturés ; les autres bloquent les robots (Aesop, Design Hotels, Mr Porter, Sézane…).

| Site | Type | Ce qu'on garde |
|---|---|---|
| Kinfolk | magazine | Le numéro comme couverture. Un titre de reportage en capitales, une seule photo dessous, beaucoup de blanc. |
| Openhouse | magazine | Ouverture plein cadre, serif avec un mot en italique. Ensuite des photos décalées à hauteurs différentes, chacune avec une légende de 2 lignes. |
| Cereal | magazine | Archive en index : numéro, titre, petite photo. Tout est rangé, rien ne crie. |
| Monocle | magazine | Rubriques nommées comme un sommaire (Affairs, Design, Travel…). On sait toujours où on est. |
| Read McKendree | photographe | Portfolio rangé par secteurs (Homes, Hospitality, Travel) dans un menu à gauche, grille serrée de photos. |
| Nicole Franzen | photographe | Fond sable, photos toutes en portrait, même hauteur. Le calme vient de la régularité. |
| Gentl & Hyers | photographes | Grille libre avec des tailles mélangées : plus vivant, comme une planche contact. |
| Cassandra | photographe | Une matière (loupe de bois) sert de couleur de marque, en écho direct à notre cuir. |
| Experimental Group | hôtels | Une seule phrase sur la vidéo, un mot en italique. |
| Hospo Creative | agence | Les secteurs hôtel / restaurant en cartes. Clair, mais trop « agence marketing » pour nous. |

## 2. Les 6 règles communes aux meilleurs

1. **Une idée par écran.** Chaque écran porte un titre, une image et au plus une phrase. Le texte long vit dans des pages à part.
2. **Le sommaire fait la navigation.** Les rubriques ont des noms de magazine et sont numérotées (01, 02…). Le visiteur sent qu'il lit un numéro, pas un site.
3. **Deux polices, pas plus.** Une serif pour les titres, avec un mot en italique comme signature. Une sans-serif petite et espacée (capitales, interlettrage large) pour les étiquettes et les légendes.
4. **Trois couleurs, et la photo fait le reste.** Un fond clair (ivoire ou sable), une couleur sombre de matière (pour nous : le cuir) et un accent utilisé avec parcimonie (pour nous : l'or).
5. **Les photos suivent une règle de format.**
   - Le portrait 4:5 domine.
   - Un plein cadre sert d'ouverture de chapitre.
   - Les grilles sont soit régulières (Franzen), soit en planche contact (Gentl & Hyers), jamais les deux sur la même page.
6. **Chaque photo a sa légende.** Lieu, client et ville, en petites capitales. C'est ce qui transforme une galerie en magazine.

## 3. Ce que ça donne pour June : la structure proposée

L'idée : le site devient **« June, le numéro »**, avec un sommaire en 5 rubriques.

| N° | Rubrique | Page | Contenu |
|---|---|---|---|
| — | Couverture | `/` | Écran A (plein cadre et une phrase), puis le sommaire en 5 lignes numérotées avec une vignette chacune, puis l'aperçu du portfolio, puis le devis. |
| 01 | Portfolio | `/realisations` | Déjà fait. On ajoute une légende magazine sous chaque projet (lieu · secteur · année). |
| 02 | Reportages | `/realisations/[projet]` (nouveau) | Un projet = un article. Titre, plein cadre, 3 à 6 photos en planche, une citation du client si Ludivine en a une. |
| 03 | L'offre | `/offre` | Mise en page de magazine : un bloc par formule, avec une photo en portrait à côté. |
| 04 | Le studio | `/studio` (nouveau) | Ludivine : portrait, sa façon de travailler, le matériel, Montpellier et Alpe d'Huez. |
| 05 | Contact / devis | `/contact` | Formulaire court, fond cuir. |

Le **Journal Alpe d'Huez** (saison 2026/27) pourrait devenir une rubrique à part. À décider plus tard, s'il y a assez de contenu.

## 4. Charte d'harmonie (à appliquer partout)

**Typo**
- Titres en Newsreader : poids normal, 1 mot en italique max, taille fluide de 2,4 à 6 rem.
- Étiquettes en Manrope : 0,72 rem, capitales, interlettrage 0,18 em.
- Texte courant en Manrope 1 rem, interligne 1,6, 60 caractères par ligne au maximum.
- Numéros de rubrique (01–05) en Newsreader italique, couleur or.

**Couleurs**

| Rôle | Couleur |
|---|---|
| Fond principal | ivoire `#f5f0e9` |
| Fond alterné | sable `#e9e0d4` |
| Chapitres sombres | cuir `#3a2d25` / `#2b231d` |
| Accent (numéros, filets, un bouton) | or `#e0b354`, jamais en grand aplat |

**Photos**
- Le portrait 4:5 est le format par défaut. Le plein cadre 16:9 est réservé aux ouvertures.
- Les coins-cadrans (déjà aimés par Robin) sont la signature : sur les photos importantes seulement, pas partout.
- Chaque photo a une légende en petites capitales : `LIEU · SECTEUR`.
- Les vidéos sont muettes, en boucle, et se lancent seulement quand elles sont visibles.

## 5. Ce qui manque pour le faire bien

- Une photo portrait de Ludivine pour la page Studio.
- Les années des projets (pour les légendes) : on ne les invente pas, il faut les demander à Ludivine.
- Des citations clients, si elle en a.
