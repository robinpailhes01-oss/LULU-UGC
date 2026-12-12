import JuneV3Engine from "@/components/june/JuneV3Engine";
import SiteFooter from "@/components/june/SiteFooter";
import Split from "@/components/june/Split";
import Intro from "@/components/accueil/Intro";
import Ecrans from "@/components/accueil/Ecrans";
import DevisForm from "@/components/accueil/DevisForm";
import { DEVIS_DELAI } from "@/lib/site";

/*
   Accueil (2026-12-12, choix de Robin) : l'écran d'arrivée cuir, puis les
   4 écrans A Plein cadre, B Triptyque, C Cuir, D Nuancier à la suite, puis
   la demande de devis. Le portfolio complet est sur /realisations.
*/
export default function Home() {
  return (
    <>
      <Intro />
      <JuneV3Engine />
      <main id="top" className="home-hx">
        <Ecrans />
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
