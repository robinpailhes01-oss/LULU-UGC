import JuneV3Engine from "@/components/june/JuneV3Engine";
import SiteFooter from "@/components/june/SiteFooter";
import Split from "@/components/june/Split";
import Intro from "@/components/accueil/Intro";
import HeroTirages from "@/components/accueil/HeroTirages";
import IndexClients from "@/components/accueil/IndexClients";
import ApercuPortfolio from "@/components/accueil/ApercuPortfolio";
import DevisForm from "@/components/accueil/DevisForm";
import { DEVIS_DELAI } from "@/lib/site";

/*
   Accueil (2026-12-21, choix de Robin) : le hero « Tirages sur cuir »
   (maquette F), le sommaire « Index des réalisations » (maquette D), l'aperçu
   du portfolio en vidéo, puis la demande de devis.
*/
export default function Home() {
  return (
    <>
      <Intro />
      <JuneV3Engine />
      <main id="top" className="home-hx">
        <HeroTirages />
        <IndexClients />
        <ApercuPortfolio />
        <section className="devis night" id="devis" data-dark aria-labelledby="devis-t">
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
