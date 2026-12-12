import type React from "react";
import ApercuPortfolio from "@/components/accueil/ApercuPortfolio";
import { DEVIS_DELAI, EN_CE_MOMENT } from "@/lib/site";

/*
   Accueil (choix de Robin, 2026-12-12) : A Plein cadre, B Triptyque, puis l'aperçu
   du portfolio (C Cuir et D Nuancier retirés à sa demande). Repris de public/previews/heros.html, à améliorer.
   Animations en CSS seul (app/june-home.css), coupées en mouvement réduit.
*/
const Coins = () => (
  <span className="hx-fr" aria-hidden="true">
    <i />
    <i />
    <i />
    <i />
  </span>
);
const Logo = () => (
  <span className="hx-logo">
    <b>
      JUNE<i aria-hidden="true">✦</i>
    </b>
    <small>CONTENT STUDIO</small>
  </span>
);
const Phrase = () => (
  <>
    Vous faites vivre l&apos;expérience. <em>Je la raconte.</em>
  </>
);
const Live = ({ className = "" }: { className?: string }) =>
  EN_CE_MOMENT ? (
    <a className={`hx-live ${className}`} href="/realisations#alpe-d-huez">
      Alpe d&apos;Huez, cet hiver
    </a>
  ) : null;
const Cta = () => (
  <a className="hx-cta" href="#devis">
    Devis sous {DEVIS_DELAI}
  </a>
);
const pos = (p: string) => ({ objectPosition: p }) as React.CSSProperties;

const TRIPTYQUE = [
  { img: "/realisations/shooting-hotel-moment-a-deux.jpg", alt: "Un moment à deux sur le balcon d'un domaine", p: "50% 40%", nom: "Hôtels", href: "/realisations#domaine-du-castellet", sw: ["#c7c8d1", "#5e504a", "#2c1c14"] },
  { img: "/realisations/harmonie-yacht-shooting.jpg", alt: "Amis à bord d'un yacht au coucher du soleil", p: "50% 35%", nom: "Expériences", href: "/realisations#harmonie-yacht", sw: ["#717178", "#9b9a98", "#2b2625"], mid: true },
  { img: "/realisations/shooting-hotel-piscine.jpg", alt: "Piscine intérieure sous les arcades", p: "50% 60%", nom: "Bien-être", href: "/realisations#beltra-physical-therapy", sw: ["#a48b79", "#42473d", "#c2b3a6"] },
];

export default function Ecrans() {
  return (
    <>
      {/* A · Plein cadre */}
      <section className="hx hx-a" data-dark aria-label="June Content Studio">
        <div className="hx-a__bg">
          <img src="/hero.jpg" alt="Ludivine photographie un petit-déjeuner face aux montagnes" width={1672} height={941} fetchPriority="high" />
        </div>
        <Coins />
        <Live className="hx-a__rec" />
        <div className="hx-a__in">
          <div className="hx-a__top">
            <Logo />
          </div>
          <div />
          <div className="hx-a__bot">
            <h1 className="hx-ttl">
              Vous faites vivre l&apos;expérience.
              <br />
              <em>Je la raconte.</em>
            </h1>
            <Cta />
          </div>
        </div>
      </section>

      {/* B · Triptyque */}
      <section className="hx hx-b" aria-label="Hôtels, expériences, bien-être">
        <Logo />
        <div className="hx-b__row">
          {TRIPTYQUE.map((t) => (
            <a className="hx-b__fig" href={t.href} key={t.nom}>
              <span className={t.mid ? "hx-b__ph is-mid" : "hx-b__ph"}>
                <span className="hx-b__im">
                  <img src={t.img} alt={t.alt} loading="lazy" style={pos(t.p)} />
                </span>
                <Coins />
              </span>
              <span className="hx-b__sw" aria-hidden="true">
                {t.sw.map((c) => (
                  <i key={c} style={{ background: c }} />
                ))}
              </span>
              <span className="hx-b__cap">{t.nom}</span>
            </a>
          ))}
        </div>
        <div className="hx-b__bot">
          <p className="hx-ttl">
            <Phrase />
          </p>
          <a className="hx-cta" href="/realisations">
            Voir le portfolio
          </a>
        </div>
      </section>

      {/* Aperçu du portfolio, à la place des écrans C et D (demande de Robin, 2026-12-12). */}
      <ApercuPortfolio />
    </>
  );
}
