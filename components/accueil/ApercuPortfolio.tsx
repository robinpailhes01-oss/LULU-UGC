"use client";

import { useEffect, useRef } from "react";
import { PORTFOLIO } from "@/lib/portfolio";

/*
   Aperçu du portfolio sur l'accueil (demande de Robin, 2026-12-12) : six
   travaux de secteurs différents, dans des cadres de viseur, puis « Voir plus »
   vers /realisations. Les vidéos se lancent à l'écran, sans son.
*/
const CHOIX: Array<[string, number]> = [
  ["ivory-courchevel", 0],
  ["domaine-du-castellet", 0],
  ["beltra-physical-therapy", 0],
  ["harmonie-yacht", 0],
  ["pyrenescape-coliving", 0],
  ["au-bistrot", 0],
];

const TUILES = CHOIX.flatMap(([slug, i]) => {
  const p = PORTFOLIO.find((x) => x.slug === slug);
  const it = p?.items[i];
  return p && it ? [{ p, it }] : [];
});

function Video({ src, poster }: { src: string; poster: string }) {
  const v = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const el = v.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? el.play().catch(() => {}) : el.pause()), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <video ref={v} src={src} poster={poster} muted loop playsInline preload="none" aria-hidden="true" />;
}

export default function ApercuPortfolio() {
  return (
    <section className="hx hx-pf" data-dark aria-labelledby="hx-pf-t">
      <div className="hx-pf__in">
        <header className="hx-pf__head">
          <h2 className="hx-pf__t" id="hx-pf-t">
            Portfolio<span aria-hidden="true">✦</span>
          </h2>
          <a className="hx-cta hx-pf__more" href="/realisations">
            Voir plus
          </a>
        </header>
        <div className="hx-pf__row">
          {TUILES.map(({ p, it }) => (
            <a className="hx-pf__fig" href={`/realisations#${p.slug}`} key={p.slug}>
              <span className="hx-pf__ph">
                <span className="hx-pf__im">
                  <img src={it.image} alt={`${p.client}, ${p.quoi}`} loading="lazy" />
                  {it.video && <Video src={it.video} poster={it.image} />}
                </span>
                <span className="hx-fr" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                  <i />
                </span>
              </span>
              <span className="hx-pf__cap">
                <b>{p.client}</b>
                <small>{p.secteur}</small>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
