import type React from "react";
import Split from "@/components/june/Split";
import type { Carte, Famille } from "@/lib/accueil";

/* Une section par famille de travail : photos, UGC, reels. Le travail d'abord. */
function CarteMedia({ c, i, vertical }: { c: Carte; i: number; vertical: boolean }) {
  const external = c.href?.startsWith("http");
  const Tag = c.href ? "a" : "div";
  return (
    <Tag
      className={`fam__card rv${vertical ? " fam__card--v" : ""}`}
      style={{ "--rd": `${(i % 4) * 80}ms`, "--pos": c.pos ?? "50% 50%" } as React.CSSProperties}
      href={c.href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      aria-label={c.href ? `${c.client} : voir sur Instagram` : undefined}
    >
      <img src={c.image} alt={c.alt} width={c.w} height={c.h} loading="lazy" decoding="async" />
      {c.type === "Vidéo" && c.href && <span className="fam__play" aria-hidden="true" />}
      {c.vues && <span className="fam__vues">{c.vues} vues</span>}
      <span className="fam__cap">
        <b>{c.client}</b>
        <small>{c.secteur}</small>
      </span>
    </Tag>
  );
}

export default function Familles({ familles }: { familles: Famille[] }) {
  return (
    <>
      {familles.map((f, n) => {
        const vertical = f.id !== "photos";
        return (
          <section className={`fam ${n % 2 ? "sand" : "light"} fam--${f.id}`} id={f.id} key={f.id} aria-labelledby={`${f.id}-t`}>
            <div className="wrap">
              <div className="fam__head">
                <div>
                  <p className="k rv">
                    <span className="fam__n">0{n + 1}</span> {f.k}
                  </p>
                  <Split as="h2" className="d h2" delay={80} id={`${f.id}-t`}>
                    {f.titre} <em>{f.accent}</em>
                  </Split>
                </div>
                <p className="fam__txt rv">{f.texte}</p>
              </div>
              <div className={vertical ? "fam__grid fam__grid--v" : "fam__grid"}>
                {f.cartes.map((c, i) => (
                  <CarteMedia c={c} i={i} vertical={vertical} key={c.image} />
                ))}
              </div>
            </div>
          </section>
        );
      })}
    </>
  );
}
