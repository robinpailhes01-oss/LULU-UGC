"use client";

import { useEffect, useRef, useState } from "react";
import type React from "react";
import { UNIVERS } from "@/lib/univers";

/*
   Signature du site : « le scroll devient un cadreur ».
   Le visiteur choisit son univers, puis la molette tient la caméra de
   Ludivine : le viseur se resserre sur la scène (cadrage), fait le point
   (le flou se lève), passe en REC (le timecode avance avec le scroll) et
   les plans de son univers défilent. Tout est piloté par la progression
   du chapitre (0 → 1), écrite en variables CSS. Mouvement réduit : l'état
   final s'affiche directement.
*/
const clamp = (v: number, a = 0, b = 1) => Math.min(Math.max(v, a), b);
const ease = (t: number) => 1 - Math.pow(1 - t, 3);
// Phases : silence 0–0.1, cadrage 0.1–0.42, mise au point 0.42–0.6, REC 0.6–0.94, tenue jusqu'à 1.
const phase = (p: number, a: number, b: number) => ease(clamp((p - a) / (b - a)));

export default function Viseur() {
  const [u, setU] = useState(0);
  const [shot, setShot] = useState(0);
  const [rec, setRec] = useState(false);
  const sec = useRef<HTMLElement>(null);
  const tc = useRef<HTMLSpanElement>(null);
  const vid = useRef<HTMLVideoElement>(null);
  const univers = UNIVERS[u];
  const cur = Math.min(shot, univers.plans.length - 1);

  useEffect(() => {
    const el = sec.current;
    if (!el) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    const tick = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const run = Math.max(r.height - innerHeight, 1);
      const p = reduce ? 1 : clamp(-r.top / run);
      const frame = phase(p, 0.1, 0.42);
      const focus = phase(p, 0.42, 0.6);
      const on = p >= 0.6;
      el.style.setProperty("--vp", p.toFixed(4));
      el.style.setProperty("--frame", frame.toFixed(4));
      el.style.setProperty("--focus", focus.toFixed(4));
      el.style.setProperty("--copy", phase(p, 0.62, 0.74).toFixed(4));
      setRec(on);
      // Les plans défilent pendant le REC, au rythme du scroll.
      const n = UNIVERS[Number(el.dataset.u) || 0].plans.length;
      const t = clamp((p - 0.6) / 0.34);
      setShot(on ? Math.min(n - 1, Math.floor(t * n)) : 0);
      // Timecode : 25 images/s, piloté par le scroll (12 secondes sur la phase REC).
      if (tc.current) {
        const f = Math.round(t * 12 * 25);
        const s = Math.floor(f / 25);
        tc.current.textContent = `00:00:${String(s).padStart(2, "0")}:${String(f % 25).padStart(2, "0")}`;
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    tick();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => {
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  // Vidéo de l'univers (quand elle existe) : elle tourne seulement en REC.
  useEffect(() => {
    const v = vid.current;
    if (!v) return;
    if (rec) v.play().catch(() => {});
    else v.pause();
  }, [rec, u]);

  const choose = (i: number) => {
    setU(i);
    if (sec.current) sec.current.dataset.u = String(i);
  };

  return (
    <section className="vf" id="univers" ref={sec} data-u="0" data-folio="III. Votre univers" data-dark aria-labelledby="univers-t">
      <div className="vf__stage">
        <div className="vf__head">
          <p className="ch__n d" aria-hidden="true">
            III.
          </p>
          <h2 className="d vf__q" id="univers-t">
            Et vous, <em>quel est votre lieu ?</em>
          </h2>
          <div className="vf__chips" role="radiogroup" aria-label="Choisir votre univers">
            {UNIVERS.map((x, i) => (
              <button key={x.id} type="button" role="radio" aria-checked={i === u} className={i === u ? "vf__chip is-on" : "vf__chip"} onClick={() => choose(i)}>
                {x.nom}
              </button>
            ))}
          </div>
        </div>

        <div className={rec ? "vf__frame is-rec" : "vf__frame"}>
          <div className="vf__scene" aria-live="polite">
            {univers.plans.map((pl, i) => (
              <img key={univers.id + pl.image} src={pl.image} alt={i === cur ? pl.alt : ""} aria-hidden={i !== cur} className={i === cur ? "is-on" : undefined} style={{ "--pos": pl.pos ?? "50% 50%" } as React.CSSProperties} loading="lazy" decoding="async" />
            ))}
            {univers.video && <video key={univers.video} ref={vid} className={rec ? "is-on" : undefined} src={univers.video} muted loop playsInline preload="metadata" aria-hidden="true" />}
          </div>
          {/* Le viseur : coins, point de mise au point, informations de prise de vue. */}
          <div className="vf__ui" aria-hidden="true">
            <span className="vf__c vf__c--tl" />
            <span className="vf__c vf__c--tr" />
            <span className="vf__c vf__c--bl" />
            <span className="vf__c vf__c--br" />
            <span className="vf__af" />
            <span className="vf__rec">
              <i /> REC <span ref={tc}>00:00:00:00</span>
            </span>
            <span className="vf__info">{rec ? "Mise au point" : "Cadrage"} · June</span>
          </div>
        </div>

        <div className="vf__copy">
          <p className="vf__nom d">{univers.nom}</p>
          <p className="vf__txt">{univers.texte}</p>
          <p className="vf__clients">
            {univers.clients.map((c) => (
              <span key={c}>{c}</span>
            ))}
          </p>
          <a className="vf__cta" href="#devis" data-secteur={univers.nom}>
            Un devis pour mon lieu
          </a>
        </div>
      </div>
    </section>
  );
}
