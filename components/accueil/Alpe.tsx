import Split from "@/components/june/Split";
import Media from "@/components/june/Media";
import { EN_CE_MOMENT, SAISON } from "@/lib/site";

/* En ce moment : Ludivine est à l'Alpe d'Huez. Se masque si EN_CE_MOMENT est vide. */
export default function Alpe() {
  if (!EN_CE_MOMENT) return null;
  return (
    <section className="alpe5" id="alpe" data-dark aria-labelledby="alpe-t">
      <Media poster="/alpe.jpg" alt="Chalet sous la neige face aux montagnes de l'Oisans" pos="60% 55%" w={1080} h={1616} px={24} />
      <div className="wrap alpe5__in">
        <p className="alpe5__live rv">
          <span className="alpe5__dot" aria-hidden="true" /> En ce moment
        </p>
        <Split as="h2" className="d h2" delay={80} id="alpe-t">
          {`${EN_CE_MOMENT},`} <em>cet hiver.</em>
        </Split>
        <p className="alpe5__txt rv">{SAISON} Vous êtes à l&apos;Alpe d&apos;Huez ou dans l&apos;Oisans ? Je peux venir créer vos contenus pendant la saison.</p>
        <a className="btn btn--light btn--up rv" href="#devis" data-lieu="Alpe d'Huez">
          Demander un devis
        </a>
      </div>
    </section>
  );
}
