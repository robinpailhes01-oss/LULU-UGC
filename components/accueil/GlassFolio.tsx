"use client";

import { useEffect, useState } from "react";
import { BARRE, CTA, CTA_HREF, DEVIS_DELAI } from "@/lib/site";

/*
   Barre en verre en bas d'écran. Sur l'accueil, elle devient le folio du
   magazine : elle affiche le chapitre en cours (lu dans [data-folio]) et
   les chiffres des chapitres pour sauter de l'un à l'autre. Sur les autres
   pages, elle garde les raccourcis habituels.
*/
type Ch = { id: string; label: string };

export default function GlassFolio() {
  const [chs, setChs] = useState<Ch[]>([]);
  const [cur, setCur] = useState(-1);

  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-folio]"));
    if (!els.length) return;
    setChs(els.map((el) => ({ id: el.id, label: el.dataset.folio || "" })));
    let raf = 0;
    const tick = () => {
      raf = 0;
      const mid = innerHeight * 0.5;
      let i = -1;
      els.forEach((el, n) => {
        if (el.getBoundingClientRect().top <= mid) i = n;
      });
      setCur(i);
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    tick();
    addEventListener("scroll", on, { passive: true });
    addEventListener("resize", on);
    return () => {
      removeEventListener("scroll", on);
      removeEventListener("resize", on);
      cancelAnimationFrame(raf);
    };
  }, []);

  const folio = chs.length > 0;
  const now = cur >= 0 ? chs[cur] : null;

  return (
    <nav className={folio ? "glass glass--folio" : "glass"} aria-label={folio ? "Chapitres" : "Raccourcis"}>
      <a className="glass__mark" href="/" aria-label="June Content Studio, accueil">
        JUNE<span aria-hidden="true">✦</span>
      </a>
      {folio ? (
        <>
          <span className="glass__now" aria-live="polite">
            {now ? now.label.replace(/^[IVX]+\.\s*/, "") : "Sommaire"}
          </span>
          <span className="glass__chs">
            {chs.map((c, i) => (
              <a key={c.id} href={`#${c.id}`} className={i === cur ? "is-on" : undefined} aria-current={i === cur ? "true" : undefined} aria-label={c.label}>
                {c.label.match(/^[IVX]+/)?.[0] ?? "✦"}
              </a>
            ))}
          </span>
        </>
      ) : (
        <span className="glass__links">
          {BARRE.map(([label, h]) => (
            <a key={h} href={h}>
              {label}
            </a>
          ))}
        </span>
      )}
      <a className="glass__cta" href={CTA_HREF}>
        {CTA}
        <small> · sous {DEVIS_DELAI}</small>
      </a>
    </nav>
  );
}
