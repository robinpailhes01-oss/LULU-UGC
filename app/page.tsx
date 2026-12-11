import type React from "react";
import JuneV3Engine from "@/components/june/JuneV3Engine";
import SiteNav from "@/components/june/SiteNav";
import SiteFooter from "@/components/june/SiteFooter";
import Split from "@/components/june/Split";
import Media from "@/components/june/Media";
import Intro from "@/components/accueil/Intro";
import Familles from "@/components/accueil/Familles";
import Secteurs from "@/components/accueil/Secteurs";
import Alpe from "@/components/accueil/Alpe";
import DevisForm from "@/components/accueil/DevisForm";
import { DEVIS_DELAI, EN_CE_MOMENT, LIEUX, SAISON, SURTITRE, VIDEO } from "@/lib/site";
import { OFFRE } from "@/lib/offres";
import { FAMILLES, SECTEURS } from "@/lib/accueil";

/*
   Accueil (2026-12-11, demande de Robin) : écran d'arrivée cuir + signature
   dorée, hero, le travail d'abord (photos, UGC, reels), les secteurs pour
   se reconnaître, l'Alpe d'Huez en ce moment, l'offre, Ludivine, puis la
   demande de devis en quatre étapes. Textes et données dans lib/.
*/
const rv = (ms: number) => ({ "--rd": `${ms}ms` }) as React.CSSProperties;

export default function Home() {
  return (
    <>
      <Intro />
      <JuneV3Engine />
      <SiteNav />
      <main id="top">
        {/* 01 — Hero */}
        <section className="hero" data-dark aria-label="June Content Studio">
          <Media video={VIDEO.hero} poster="/hero.jpg" alt="Ludivine photographie un petit-déjeuner dans une chambre d'hôte avec vue sur les montagnes" pos="72% 50%" w={1672} h={941} eager px={30} />
          <div className="hero__inner">
            <p className="k hero__k rise" style={{ "--d": "100ms" } as React.CSSProperties}>
              {SURTITRE[0]}
              <span className="hero__k2">{SURTITRE[1]}</span>
            </p>
            <Split as="h1" className="d hero__title hero__title--sm" delay={250}>
              Vous faites vivre l&apos;expérience. <em>Je m&apos;occupe de la raconter.</em>
            </Split>
            <p className="hero__lede rise" style={{ "--d": "700ms" } as React.CSSProperties}>
              Photos, Reels et contenus prêts à partager pour les hébergements indépendants et expériences bien-être. Une communication professionnelle, sans avoir à tout créer vous-même.
            </p>
            <div className="hero__ctas rise" style={{ "--d": "820ms" } as React.CSSProperties}>
              <a className="btn btn--light btn--up" href="#devis">
                Devis sous {DEVIS_DELAI}
              </a>
              <a className="link-arrow" href="#photos">
                Voir le travail
              </a>
            </div>
          </div>
          <div className="hero__foot rise" style={{ "--d": "950ms" } as React.CSSProperties}>
            {EN_CE_MOMENT ? (
              <a className="live" href="#alpe">
                <span className="alpe5__dot" aria-hidden="true" />
                {EN_CE_MOMENT}
              </a>
            ) : (
              <span>{LIEUX}</span>
            )}
          </div>
        </section>

        {/* 02 — Le travail : photos, UGC, reels */}
        <Familles familles={FAMILLES} />

        {/* 03 — Secteurs et clients accompagnés */}
        <Secteurs secteurs={SECTEURS} />

        {/* 04 — En ce moment : l'Alpe d'Huez */}
        <Alpe />

        {/* 05 — L'offre signature */}
        <section className="offre-sig sand" id="offre" aria-label="L'offre signature">
          <div className="wrap offre-sig__grid">
            <figure className="offre-sig__media rv rv--mask">
              <Media video={VIDEO.approche} poster="/wall/ugc-hotel.jpg" alt="Séjour vécu dans une chambre d'hôtel, contenu immersif" pos="50% 50%" w={393} h={622} px={16} />
            </figure>
            <div className="offre-sig__copy">
              <p className="k rv">L&apos;offre signature</p>
              <Split as="h2" className="d h2" delay={80}>
                {OFFRE.accroche}
              </Split>
              <p className="offre-sig__hook d rv" style={rv(140)}>{OFFRE.nom}</p>
              <ul className="livrables rv" style={rv(200)}>
                {OFFRE.livrables.map((l) => (
                  <li key={l.titre}>
                    <span className="livrables__n d">{l.n}</span>
                    <span>{l.titre}</span>
                  </li>
                ))}
                <li>
                  <span className="livrables__n d">✦</span>
                  <span>{OFFRE.board.titre} avec légendes, hooks, CTA et calendrier conseillé.</span>
                </li>
              </ul>
              <p className="muted rv" style={rv(260)}>{OFFRE.rythme}</p>
              <a className="btn btn--fill btn--up rv" style={rv(320)} href="/offre">
                Découvrir Experience Content Day
              </a>
            </div>
          </div>
        </section>

        {/* 06 — À propos (inchangé) */}
        <section className="about sand" id="apropos" aria-label="Behind June">
          <div className="wrap about__grid">
            <figure className="about__media plate plate--photo rv rv--mask" data-dev>
              <img src="/ludivine.jpg" alt="Ludivine, fondatrice de June Content Studio, caméra en main" width={1111} height={1415} loading="lazy" decoding="async" style={{ "--pos": "50% 35%" } as React.CSSProperties} />
            </figure>
            <div className="about__copy">
              <p className="k rv">À propos</p>
              <Split as="h2" className="d h2" delay={80}>
                Derrière June, <em>il y a Ludivine.</em>
              </Split>
              <div className="ed rv" style={rv(200)}>
                <p>J&apos;ai créé June pour raconter ce qui ne se voit pas toujours au premier regard : l&apos;ambiance d&apos;un lieu, un geste, un détail, le moment dont vos clients se souviendront.</p>
                <p>Quand j&apos;arrive chez vous, je regarde d&apos;abord ce que l&apos;on y vit. Ensuite seulement, je sors la caméra.</p>
                <p className="turn">Je travaille seule, de près, et je prends le temps.</p>
              </div>
              <p className="about__place rv" style={rv(260)}>{SAISON}</p>
            </div>
          </div>
        </section>

        {/* 07 — Demande de devis */}
        <section className="devis night" id="devis" data-dark aria-labelledby="devis-t">
          <div className="wrap devis__grid">
            <div className="devis__copy">
              <p className="k rv">Demande de devis</p>
              <Split as="h2" className="d h2" delay={80} id="devis-t">
                Votre devis <em>{`sous ${DEVIS_DELAI}.`}</em>
              </Split>
              <p className="devis__txt rv">Quatre questions, une minute. Je regarde votre lieu et je vous réponds avec une proposition.</p>
            </div>
            <div className="devis__form rv">
              <DevisForm />
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
