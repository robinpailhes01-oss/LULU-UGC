"use client";

import { useEffect, useRef, useState } from "react";
import type React from "react";
import { type PfItem, type PfProjet, SECTEURS_PF, vuesFr } from "@/lib/portfolio";

/* Une tuile : la photo dans un cadre de viseur (les quatre coins). Les vidéos se lancent quand elles sont à l'écran, sans son. */
function Tuile({ it, client }: { it: PfItem; client: string }) {
  const v = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const el = v.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? el.play().catch(() => {}) : el.pause()), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <a className="pft" href={it.href} target="_blank" rel="noopener noreferrer" aria-label={`${client} : voir la publication sur Instagram`} style={{ aspectRatio: `${it.w} / ${it.h}` } as React.CSSProperties}>
      <img src={it.image} alt={`${client}, ${it.type === "Vidéo" ? "extrait vidéo" : "photo"}`} width={it.w} height={it.h} loading="lazy" decoding="async" />
      {it.video && <video ref={v} src={it.video} poster={it.image} muted loop playsInline preload="none" aria-hidden="true" />}
      <span className="pft__fr" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
      </span>
      {it.video && <span className="pft__rec" aria-hidden="true">{it.vues ? `${vuesFr(it.vues)} vues` : "Reel"}</span>}
    </a>
  );
}

export default function PortfolioIG({ projets }: { projets: PfProjet[] }) {
  const [f, setF] = useState<string>("Tout");
  const n = (s: string) => projets.filter((p) => s === "Tout" || p.secteur === s).length;
  return (
    <section className="pfi" aria-label="Portfolio">
      <div className="wrap">
        <div className="pfi__chips" role="tablist" aria-label="Filtrer par secteur">
          {["Tout", ...SECTEURS_PF].map((s) => (
            <button key={s} type="button" role="tab" aria-selected={f === s} className={f === s ? "pfi__chip is-on" : "pfi__chip"} onClick={() => setF(s)}>
              {s} <sup>{n(s)}</sup>
            </button>
          ))}
        </div>
        {projets.map((p) => (
          <article className="pfp" id={p.slug} key={p.slug} hidden={f !== "Tout" && p.secteur !== f}>
            <header className="pfp__head">
              <h2 className="d pfp__t">{p.client}</h2>
              <p className="pfp__meta">
                {p.quoi}
                {p.lieu && ` · ${p.lieu}`}
              </p>
              <p className="pfp__txt">{p.texte}</p>
            </header>
            <div className="pfp__grid">
              {p.items.map((it) => (
                <Tuile it={it} client={p.client} key={it.image} />
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
