import type { Metadata } from "next";
import JuneV3Engine from "@/components/june/JuneV3Engine";
import SiteNav from "@/components/june/SiteNav";
import SiteFooter from "@/components/june/SiteFooter";
import PortfolioIG from "@/components/portfolio/PortfolioIG";
import { INSTAGRAM_JUNE, PORTFOLIO } from "@/lib/portfolio";
import { CTA_HREF, DEVIS_DELAI, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Portfolio · photos, Reels et vidéos UGC pour restaurants, hôtels et expériences",
  description: "Le portfolio de June Content Studio : photos, Reels et vidéos UGC créés pour des restaurants, bars, hôtels, gîtes, lieux de bien-être, expériences et boutiques. Alpe d'Huez, Courchevel, Montpellier.",
  alternates: { canonical: `${SITE_URL}/realisations` },
};

export default function RealisationsPage() {
  return (
    <>
      <JuneV3Engine />
      <SiteNav />
      <main id="top" className="pfi-page">
        <section className="pfi__top" aria-labelledby="pf-t">
          <div className="wrap">
            <h1 className="d pfi__title" id="pf-t">
              Portfolio<span aria-hidden="true">✦</span>
            </h1>
            <p className="pfi__lede">Chaque lieu, chaque expérience, raconté à sa façon.</p>
          </div>
        </section>
        <PortfolioIG projets={PORTFOLIO} />
        <section className="pfi__end" aria-label="Contact">
          <div className="wrap">
            <p className="d pfi__endt">
              Le vôtre, <em>ensuite ?</em>
            </p>
            <div className="pfi__ends">
              <a className="btn btn--fill btn--up" href={CTA_HREF}>
                Devis sous {DEVIS_DELAI}
              </a>
              <a className="link-arrow" href={INSTAGRAM_JUNE} target="_blank" rel="noopener noreferrer">
                @junecontentstudio
              </a>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
