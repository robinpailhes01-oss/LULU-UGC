import type React from "react";
import JuneV3Engine from "@/components/june/JuneV3Engine";
import SiteFooter from "@/components/june/SiteFooter";
import Split from "@/components/june/Split";
import Intro from "@/components/accueil/Intro";
import Viseur from "@/components/accueil/Viseur";
import DevisForm from "@/components/accueil/DevisForm";
import { DEVIS_DELAI, EN_CE_MOMENT, SAISON } from "@/lib/site";
import { OFFRE } from "@/lib/offres";
import { FAMILLES, type Carte } from "@/lib/accueil";

/*
   Accueil « tous les univers » (scrollcraft, 2026-12-11, demande de Robin) :
   un magazine en chapitres. Couverture cuir (Intro), page de titre, I. Ludivine,
   II. Le travail, III. Votre univers (le viseur : le pic de la page),
   IV. L'offre, puis le colophon avec la demande de devis. Le brief et la
   courbe de sentiment sont dans scrollcraft/builds/june-univers/BRIEF.md.
*/
const rv = (ms: number) => ({ "--rd": `${ms}ms` }) as React.CSSProperties;

const SOMMAIRE: Array<[string, string, string]> = [
  ["I", "Ludivine", "#ludivine"],
  ["II", "Le travail", "#travail"],
  ["III", "Votre univers", "#univers"],
  ["IV", "L'offre", "#offre"],
];

/* Chapitre II : combien de cartes par colonne, et la vitesse de glisse de chaque colonne. */
const COLONNES = { photos: { n: 3, px: 0 }, ugc: { n: 3, px: 70 }, reels: { n: 3, px: 34 } } as const;

function Carte({ c, i }: { c: Carte; i: number }) {
  const external = c.href?.startsWith("http");
  const inner = (
    <>
      <span className="sp__img">
        <img src={c.image} alt={c.alt} width={c.w} height={c.h} loading="lazy" decoding="async" style={{ "--pos": c.pos ?? "50% 50%" } as React.CSSProperties} />
        {c.vues && <span className="sp__vues">{c.vues} vues</span>}
      </span>
      <span className="sp__cap">
        <b>{c.client}</b> {c.secteur}
      </span>
    </>
  );
  const cls = "sp__card rv";
  const st = rv(i * 90);
  return c.href ? (
    <a className={cls} style={st} href={c.href} target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined} aria-label={`${c.client} : voir sur Instagram`}>
      {inner}
    </a>
  ) : (
    <figure className={cls} style={st}>
      {inner}
    </figure>
  );
}

function Intertitre({ n, titre, children }: { n: string; titre: React.ReactNode; children?: React.ReactNode }) {
  return (
    <header className="ch__head">
      <p className="ch__n d rv" aria-hidden="true">
        {n}.
      </p>
      <h2 className="d ch__t rv" style={rv(80)}>
        {titre}
      </h2>
      {children && (
        <p className="ch__dek rv" style={rv(160)}>
          {children}
        </p>
      )}
    </header>
  );
}

export default function Home() {
  return (
    <>
      <Intro />
      <JuneV3Engine />
      <main id="top" className="mag">
        {/* Page de titre : du texte seul, sur papier ivoire. */}
        <section className="tp" aria-label="June Content Studio">
          <div className="wrap tp__in">
            <p className="tp__run rise" style={{ "--d": "100ms" } as React.CSSProperties}>
              <span>June Content Studio</span>
              {EN_CE_MOMENT && (
                <a className="live" href="#ludivine">
                  <span className="alpe5__dot" aria-hidden="true" />
                  {EN_CE_MOMENT}
                </a>
              )}
            </p>
            <Split as="h1" className="d tp__title" delay={250}>
              Vous faites vivre l&apos;expérience. <em>Je la raconte.</em>
            </Split>
            <div className="tp__foot">
              <p className="tp__lede rise" style={{ "--d": "700ms" } as React.CSSProperties}>
                Photos, vidéos UGC et Reels pour les restaurants et les bars, les hôtels, les gîtes, le bien-être, les activités et les expériences. Une communication professionnelle, sans avoir à tout créer vous-même.
              </p>
              <nav className="toc rise" style={{ "--d": "820ms" } as React.CSSProperties} aria-label="Sommaire">
                {SOMMAIRE.map(([n, t, h]) => (
                  <a key={h} href={h}>
                    <span className="toc__n d">{n}</span>
                    <span className="toc__t">{t}</span>
                  </a>
                ))}
                <a href="#devis" className="toc__devis">
                  <span className="toc__n d">✦</span>
                  <span className="toc__t">Votre devis sous {DEVIS_DELAI}</span>
                </a>
              </nav>
            </div>
          </div>
        </section>

        {/* I. Ludivine */}
        <section className="ch ch--lud sand" id="ludivine" data-folio="I. Ludivine" aria-labelledby="ludivine-t">
          <div className="wrap lud__grid">
            <figure className="lud__media rv rv--mask">
              <img src="/ludivine.jpg" alt="Ludivine, fondatrice de June Content Studio, caméra en main" width={1111} height={1415} loading="lazy" decoding="async" data-px="22" />
            </figure>
            <div className="lud__copy">
              <p className="ch__n d rv" aria-hidden="true">
                I.
              </p>
              <h2 className="d ch__t rv" style={rv(80)} id="ludivine-t">
                Derrière June, <em>il y a Ludivine.</em>
              </h2>
              <div className="ed lud__ed rv" style={rv(180)}>
                <p>J&apos;ai créé June pour raconter ce qui ne se voit pas toujours au premier regard : l&apos;ambiance d&apos;un lieu, un geste, un détail, le moment dont vos clients se souviendront.</p>
                <p>Quand j&apos;arrive chez vous, je regarde d&apos;abord ce que l&apos;on y vit. Ensuite seulement, je sors la caméra.</p>
                <p className="turn">Je travaille seule, de près, et je prends le temps.</p>
              </div>
              {EN_CE_MOMENT && (
                <figure className="lud__alpe rv" style={rv(260)}>
                  <img src="/alpe.jpg" alt="Chalet sous la neige face aux montagnes de l'Oisans" width={1080} height={1616} loading="lazy" decoding="async" />
                  <figcaption>
                    <span className="live">
                      <span className="alpe5__dot" aria-hidden="true" />
                      En ce moment
                    </span>
                    <span>{SAISON}</span>
                    <a href="#devis" data-lieu="Alpe d'Huez">
                      Un devis à l&apos;Alpe d&apos;Huez
                    </a>
                  </figcaption>
                </figure>
              )}
            </div>
          </div>
        </section>

        {/* II. Le travail : une double page, trois rubriques. Posé, sans pin. */}
        <section className="ch ch--travail" id="travail" data-folio="II. Le travail" aria-labelledby="travail-t">
          <div className="wrap">
            <Intertitre n="II" titre={<span id="travail-t">Le travail</span>}>
              Des shootings photo, des vidéos UGC et des Reels, pour des lieux et des expériences qui ont chacun leur caractère.
            </Intertitre>
            <div className="sp">
              {FAMILLES.map((f) => {
                const col = COLONNES[f.id];
                return (
                  <div className={`sp__col sp__col--${f.id}`} id={f.id} key={f.id} data-px={col.px || undefined}>
                    <div className="sp__head rv">
                      <p className="sp__rub">{f.k}</p>
                      <h3 className="d sp__t">
                        {f.titre} <em>{f.accent}</em>
                      </h3>
                      <p className="sp__txt">{f.texte}</p>
                    </div>
                    {f.cartes.slice(0, col.n).map((c, i) => (
                      <Carte c={c} i={i} key={c.image} />
                    ))}
                  </div>
                );
              })}
            </div>
            <p className="sp__more rv">
              <a className="link-arrow" href="/realisations">
                Toutes les réalisations
              </a>
            </p>
          </div>
        </section>

        {/* III. Votre univers : le viseur, le pic de la page. */}
        <Viseur />

        {/* IV. L'offre */}
        <section className="ch ch--offre" id="offre" data-folio="IV. L'offre" aria-labelledby="offre-t">
          <div className="wrap of__grid">
            <Intertitre n="IV" titre={<span id="offre-t">{OFFRE.accroche}</span>} />
            <div className="of__body">
              <p className="of__nom d rv">{OFFRE.nom}</p>
              <ul className="livrables rv" style={rv(120)}>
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
              <p className="muted rv" style={rv(180)}>
                {OFFRE.rythme} Un besoin plus simple, une seule vidéo ou un shooting photo : c&apos;est possible aussi.
              </p>
              <div className="of__ctas rv" style={rv(240)}>
                <a className="btn btn--fill btn--up" href="#devis">
                  Devis sous {DEVIS_DELAI}
                </a>
                <a className="link-arrow" href="/offre">
                  Tout le détail de l&apos;offre
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Colophon : la demande de devis, déjà réglée sur l'univers choisi. La page tient. */}
        <section className="colo devis night" id="devis" data-dark data-folio="Votre devis" aria-labelledby="devis-t">
          <div className="wrap devis__grid">
            <div className="devis__copy">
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
