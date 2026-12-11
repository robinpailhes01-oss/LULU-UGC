import type React from "react";
import Split from "@/components/june/Split";
import type { Secteur } from "@/lib/accueil";

/* Secteurs accompagnés : chacun se reconnaît, voit les clients du même métier,
   et un clic prépare le formulaire de devis avec son secteur. */
export default function Secteurs({ secteurs }: { secteurs: Secteur[] }) {
  return (
    <section className="sect night" id="secteurs" data-dark aria-labelledby="secteurs-t">
      <div className="wrap">
        <div className="sect__head">
          <p className="k rv">Secteurs & clients accompagnés</p>
          <Split as="h2" className="d h2" delay={80} id="secteurs-t">
            Vous êtes <em>dans quel univers ?</em>
          </Split>
        </div>
        <ul className="sect__list">
          {secteurs.map((s, i) => (
            <li key={s.id} className="rv" style={{ "--rd": `${i * 70}ms` } as React.CSSProperties}>
              <a className="sect__card" href="#devis" data-secteur={s.nom}>
                <span className="sect__img" style={{ "--pos": s.pos ?? "50% 50%" } as React.CSSProperties}>
                  <img src={s.image} alt={s.alt} loading="lazy" decoding="async" />
                </span>
                <span className="sect__body">
                  <span className="sect__nom d">{s.nom}</span>
                  <span className="sect__pour">{s.pour}</span>
                  <span className="sect__clients">
                    {s.clients.map((c) => (
                      <span key={c}>{c}</span>
                    ))}
                  </span>
                  <span className="sect__go">Demander un devis</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
