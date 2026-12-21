"use client";

import { useRef, useState } from "react";
import { PORTFOLIO } from "@/lib/portfolio";

/*
   Sommaire « Index des réalisations » (maquette D, choisi par Robin le
   2026-12-21), juste sous le hero. Au survol d'un nom, sa photo apparaît
   dans un cadre de viseur et suit la souris. Sur mobile : petite vignette.
*/
const SLUGS = ["domaine-du-castellet", "ivory-courchevel", "harmonie-yacht", "beltra-physical-therapy", "au-bistrot", "pyrenescape-coliving"];

const COURT: Record<string, string> = {
  "Restaurants & bars": "Restaurant",
  "Hôtels & hébergements": "Hôtel",
  "Bien-être & soins": "Bien-être",
  "Expériences & tourisme": "Expérience",
  "Boutiques & marques": "Marque",
  Destination: "Destination",
};

const LIGNES = SLUGS.flatMap((s) => {
  const p = PORTFOLIO.find((x) => x.slug === s);
  return p ? [{ p, img: p.items[0].image }] : [];
});

export default function IndexClients() {
  const [actif, setActif] = useState<number | null>(null);
  const box = useRef<HTMLDivElement>(null);
  const flot = useRef<HTMLSpanElement>(null);

  const suivre = (e: React.MouseEvent) => {
    const b = box.current?.getBoundingClientRect();
    if (!b || !flot.current) return;
    flot.current.style.transform = `translate3d(${e.clientX - b.left}px, ${e.clientY - b.top}px, 0) translate(-50%, -50%)`;
  };

  return (
    <section className="hx-ix" aria-labelledby="hx-ix-t">
      <div className="hx-ix__in" ref={box} onMouseMove={suivre} onMouseLeave={() => setActif(null)}>
        <h2 className="hx-ix__lab" id="hx-ix-t">
          Index des réalisations
        </h2>
        <ol className="hx-ix__list">
          {LIGNES.map(({ p, img }, i) => (
            <li key={p.slug}>
              <a href={`/realisations#${p.slug}`} className={actif === i ? "is-on" : undefined} onMouseEnter={() => setActif(i)} onFocus={() => setActif(i)} onBlur={() => setActif(null)}>
                <span className="hx-ix__n">{String(i + 1).padStart(2, "0")}</span>
                <img className="hx-ix__mini" src={img} alt="" loading="lazy" />
                <span className="hx-ix__nom">{p.client}</span>
                <span className="hx-ix__sec">
                  {COURT[p.secteur] ?? p.secteur}
                  {p.lieu ? ` · ${p.lieu}` : ""}
                </span>
              </a>
            </li>
          ))}
          <li>
            <a href="/realisations" className="hx-ix__tout">
              <span className="hx-ix__n">→</span>
              <span className="hx-ix__nom">
                Tout le portfolio <em>{PORTFOLIO.length} lieux</em>
              </span>
            </a>
          </li>
        </ol>
        <span className={`hx-ix__flot${actif !== null ? " is-on" : ""}`} ref={flot} aria-hidden="true">
          {LIGNES.map(({ p, img }, i) => (
            <img key={p.slug} src={img} alt="" loading="lazy" className={actif === i ? "is-on" : undefined} />
          ))}
          <span className="hx-fr">
            <i />
            <i />
            <i />
            <i />
          </span>
        </span>
      </div>
    </section>
  );
}
